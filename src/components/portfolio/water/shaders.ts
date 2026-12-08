/**
 * GLSL ES 3.00 shaders for the interactive water surface.
 *
 * The simulation is a GPU height-field wave solver. Each frame writes
 * `height`, `previous height` and a slowly decaying `energy` (dye) channel
 * into a half-float texture, then the render pass samples that texture to
 * build a normal map, refract a painted underwater scene and add fresnel,
 * specular and caustic highlights.
 */

export const FULLSCREEN_VERTEX = /* glsl */ `#version 300 es
precision highp float;

in vec2 aPosition;
out vec2 vUv;

void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

export const SIMULATION_FRAGMENT = /* glsl */ `#version 300 es
precision highp float;

uniform sampler2D uState;
uniform vec2 uTexel;
uniform vec2 uAspect;
uniform float uDamping;
uniform float uWave;
uniform vec4 uSplats[4];

in vec2 vUv;
out vec4 outColor;

void main() {
  vec4 state = texture(uState, vUv);
  float height = state.r;
  float previous = state.g;
  float energy = state.b;

  float left = texture(uState, vUv - vec2(uTexel.x, 0.0)).r;
  float right = texture(uState, vUv + vec2(uTexel.x, 0.0)).r;
  float up = texture(uState, vUv + vec2(0.0, uTexel.y)).r;
  float down = texture(uState, vUv - vec2(0.0, uTexel.y)).r;

  float laplacian = (left + right + up + down) * 0.25 - height;
  float next = (2.0 * height - previous) + laplacian * uWave;
  next *= uDamping;

  float dye = energy * 0.982;

  for (int i = 0; i < 4; i++) {
    vec4 splat = uSplats[i];
    if (abs(splat.z) > 0.00001) {
      vec2 delta = (vUv - splat.xy) * uAspect;
      float radius = splat.w * splat.w;
      float falloff = exp(-dot(delta, delta) / radius);
      next += splat.z * falloff;
      dye += abs(splat.z) * falloff * 0.4;
    }
  }

  /* Absorbing border keeps waves from bouncing off the sim edges. */
  vec2 edge = smoothstep(vec2(0.0), vec2(0.05), vUv)
            * smoothstep(vec2(0.0), vec2(0.05), 1.0 - vUv);
  next *= mix(0.955, 1.0, edge.x * edge.y);

  outColor = vec4(clamp(next, -1.6, 1.6), height, clamp(dye, 0.0, 4.0), 1.0);
}
`;

export const RENDER_FRAGMENT = /* glsl */ `#version 300 es
precision highp float;

uniform sampler2D uState;
uniform sampler2D uScene;
uniform vec2 uTexel;
uniform float uAspect;
uniform float uTime;
uniform float uNormal;
uniform float uRefraction;

in vec2 vUv;
out vec4 outColor;

const vec3 CREAM = vec3(1.0, 0.9725, 0.9608);
const vec3 PLUM = vec3(0.3294, 0.1686, 0.2902);
const vec3 CAUSTIC = vec3(1.0, 0.9725, 0.9294);

float causticPattern(vec2 uv, float t) {
  vec2 p = uv * vec2(uAspect, 1.0) * 7.2;
  float a = sin(p.x + t * 0.55 + sin(p.y * 1.35 + t * 0.4));
  float b = sin(p.y * 1.12 - t * 0.48 + sin(p.x * 0.92 - t * 0.34));
  float c = sin((p.x + p.y) * 0.62 + t * 0.3);
  return pow(clamp(0.5 + 0.5 * a * b * c, 0.0, 1.0), 5.0);
}

void main() {
  vec2 uv = vUv;
  float t = uTime;

  vec4 state = texture(uState, uv);
  float left = texture(uState, uv - vec2(uTexel.x, 0.0)).r;
  float right = texture(uState, uv + vec2(uTexel.x, 0.0)).r;
  float up = texture(uState, uv + vec2(0.0, uTexel.y)).r;
  float down = texture(uState, uv - vec2(0.0, uTexel.y)).r;

  vec2 gradient = vec2(right - left, up - down) * 0.5;

  /* Slow ambient currents keep the surface alive between gestures. */
  vec2 flow = vec2(
    sin(uv.y * 7.0 + t * 0.42) + 0.5 * sin(uv.y * 13.0 - t * 0.66),
    cos(uv.x * 6.0 - t * 0.36) + 0.5 * cos(uv.x * 11.0 + t * 0.58)
  );
  gradient += flow * 0.0016;

  vec3 normal = normalize(vec3(-gradient * uNormal, 1.0));

  /* Slight drift makes the scene feel suspended in moving water. */
  vec2 sceneUv = uv + vec2(
    sin(t * 0.07) * 0.004,
    cos(t * 0.055) * 0.005
  );

  /* Deeper water refracts a little more strongly towards the bottom. */
  float depth = mix(0.7, 1.45, smoothstep(0.0, 1.0, uv.y));
  vec2 offset = normal.xy * uRefraction * depth;

  vec3 refrR = texture(uScene, clamp(sceneUv + offset * 1.12, 0.002, 0.998)).rgb;
  vec3 refrB = texture(uScene, clamp(sceneUv + offset * 0.86, 0.002, 0.998)).rgb;
  vec3 refrG = texture(uScene, clamp(sceneUv + offset, 0.002, 0.998)).rgb;
  vec3 refracted = vec3(refrR.r, refrG.g, refrB.b);

  /* Fresnel reflection of a warm studio sky. */
  float fresnel = pow(1.0 - clamp(normal.z, 0.0, 1.0), 3.0);
  vec3 sky = mix(vec3(1.0, 0.99, 0.98), vec3(0.92, 0.895, 0.93), smoothstep(0.0, 0.9, uv.y));
  vec3 col = mix(refracted, sky, clamp(fresnel, 0.0, 0.6) * 0.5);

  /* Moving caustics — the light net that makes a surface read as water. */
  float caustic = causticPattern(sceneUv, t);
  col += CAUSTIC * caustic * 0.075;

  /* A whisper of aqua in the shallows keeps the pool reading as water. */
  col = mix(col, vec3(0.86, 0.94, 0.925), smoothstep(0.35, 1.0, uv.y) * 0.12);

  /* Specular highlight from a soft key light. */
  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  vec3 lightDir = normalize(vec3(-0.45, 0.62, 0.65));
  vec3 halfDir = normalize(lightDir + viewDir);
  float spec = pow(max(dot(normal, halfDir), 0.0), 120.0);
  col += vec3(1.0, 0.965, 0.93) * spec * 0.75;

  float sheen = pow(max(dot(normal, halfDir), 0.0), 14.0);
  col += vec3(1.0, 0.92, 0.92) * sheen * 0.045;

  /* Energy trails glow faintly like reflected light on moving water. */
  col += vec3(1.0, 0.97, 0.94) * state.b * 0.04;

  /* Plunge the steepest slopes into a plum shadow. */
  float slope = smoothstep(0.16, 0.62, length(gradient) * uNormal);
  col = mix(col, PLUM, slope * 0.06);

  /* Feather into the surrounding page colour near the canvas edges. */
  vec2 edge = smoothstep(vec2(0.0), vec2(0.11), uv)
            * smoothstep(vec2(0.0), vec2(0.11), 1.0 - uv);
  float feather = edge.x * edge.y;
  col = mix(CREAM, col, mix(0.5, 1.0, feather));

  col = clamp(col, 0.0, 1.0);
  outColor = vec4(col, 1.0);
}
`;
