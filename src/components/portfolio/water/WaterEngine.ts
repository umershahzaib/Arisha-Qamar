import {
  FULLSCREEN_VERTEX,
  RENDER_FRAGMENT,
  SIMULATION_FRAGMENT,
} from "./shaders";
import { paintWaterScene } from "./scene";

type Target = {
  texture: WebGLTexture;
  framebuffer: WebGLFramebuffer;
  width: number;
  height: number;
};

type SimUniforms = {
  state: WebGLUniformLocation | null;
  texel: WebGLUniformLocation | null;
  aspect: WebGLUniformLocation | null;
  damping: WebGLUniformLocation | null;
  wave: WebGLUniformLocation | null;
  splats: WebGLUniformLocation | null;
};

type RenderUniforms = {
  state: WebGLUniformLocation | null;
  scene: WebGLUniformLocation | null;
  texel: WebGLUniformLocation | null;
  aspect: WebGLUniformLocation | null;
  time: WebGLUniformLocation | null;
  normal: WebGLUniformLocation | null;
  refraction: WebGLUniformLocation | null;
};

export type WaterEngineOptions = {
  reducedMotion?: boolean;
};

const MAX_SIM_SIZE = 384;
const MAX_DEVICE_RATIO = 1.75;
const DESKTOP_PIXEL_BUDGET = 2_400_000;
const MOBILE_PIXEL_BUDGET = 1_300_000;
const SPLAT_BUDGET = 4;

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string,
) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Unable to create shader");

  gl.shaderSource(shader, source);
  gl.compileShader(shader);

  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(info || "Shader compilation failed");
  }

  return shader;
}

function createProgram(
  gl: WebGL2RenderingContext,
  vertexSource: string,
  fragmentSource: string,
) {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();

  if (!program) throw new Error("Unable to create program");

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.bindAttribLocation(program, 0, "aPosition");
  gl.linkProgram(program);

  gl.deleteShader(vertex);
  gl.deleteShader(fragment);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const info = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error(info || "Program link failed");
  }

  return program;
}

function getSplatLocation(
  gl: WebGL2RenderingContext,
  program: WebGLProgram,
) {
  return (
    gl.getUniformLocation(program, "uSplats") ??
    gl.getUniformLocation(program, "uSplats[0]")
  );
}

/**
 * GPU water surface.
 *
 * - A 384px-max half-float height field is stepped with the wave equation,
 *   ping-ponging between two render targets.
 * - Pointer movement is sampled every frame and injected as a trail of
 *   pressure splats, so fast gestures stay continuous instead of dotted.
 * - A render pass derives surface normals via central differences, then
 *   refracts a procedural underwater scene with chromatic fringing,
 *   fresnel sky reflection and a sharp sun highlight.
 *
 * The engine never touches React state; it is created imperatively and is
 * fully torn down on unmount. It stops stepping when the tab is hidden or
 * the canvas is off-screen.
 */
export class WaterEngine {
  private readonly canvas: HTMLCanvasElement;
  private readonly gl: WebGL2RenderingContext;
  private readonly simProgram: WebGLProgram;
  private readonly renderProgram: WebGLProgram;
  private readonly simUniforms: SimUniforms;
  private readonly renderUniforms: RenderUniforms;
  private readonly vao: WebGLVertexArrayObject;
  private readonly sceneCanvas: HTMLCanvasElement;
  private readonly sceneTexture: WebGLTexture;
  private targets: Target[] = [];
  private current = 0;
  private cancelFrame = 0;
  private lastFrame = 0;
  private accumulator = 0;
  private time = 0;
  private ambientTimer = 0.9;
  private pendingSplats: number[] = [];
  private width = 1;
  private height = 1;
  private reducedMotion: boolean;
  private running = false;
  private visible = true;
  private disposed = false;

  private pointer = {
    clientX: 0,
    clientY: 0,
    hasPosition: false,
    active: false,
    prevX: 0.5,
    prevY: 0.5,
    pressed: false,
    pressPending: false,
  };

  private constructor(
    gl: WebGL2RenderingContext,
    canvas: HTMLCanvasElement,
    options: WaterEngineOptions,
  ) {
    this.gl = gl;
    this.canvas = canvas;
    this.reducedMotion = Boolean(options.reducedMotion);

    this.simProgram = createProgram(
      gl,
      FULLSCREEN_VERTEX,
      SIMULATION_FRAGMENT,
    );
    this.renderProgram = createProgram(
      gl,
      FULLSCREEN_VERTEX,
      RENDER_FRAGMENT,
    );

    this.simUniforms = {
      state: gl.getUniformLocation(this.simProgram, "uState"),
      texel: gl.getUniformLocation(this.simProgram, "uTexel"),
      aspect: gl.getUniformLocation(this.simProgram, "uAspect"),
      damping: gl.getUniformLocation(this.simProgram, "uDamping"),
      wave: gl.getUniformLocation(this.simProgram, "uWave"),
      splats: getSplatLocation(gl, this.simProgram),
    };

    this.renderUniforms = {
      state: gl.getUniformLocation(this.renderProgram, "uState"),
      scene: gl.getUniformLocation(this.renderProgram, "uScene"),
      texel: gl.getUniformLocation(this.renderProgram, "uTexel"),
      aspect: gl.getUniformLocation(this.renderProgram, "uAspect"),
      time: gl.getUniformLocation(this.renderProgram, "uTime"),
      normal: gl.getUniformLocation(this.renderProgram, "uNormal"),
      refraction: gl.getUniformLocation(this.renderProgram, "uRefraction"),
    };

    this.sceneCanvas = document.createElement("canvas");
    this.sceneCanvas.width = 2;
    this.sceneCanvas.height = 2;

    const sceneTexture = gl.createTexture();
    if (!sceneTexture) throw new Error("Unable to create scene texture");
    this.sceneTexture = sceneTexture;

    gl.bindTexture(gl.TEXTURE_2D, sceneTexture);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([255, 248, 245, 255]),
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const vao = gl.createVertexArray();
    if (!vao) throw new Error("Unable to create vertex array");
    this.vao = vao;

    const buffer = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);

    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    gl.disable(gl.BLEND);
    gl.clearColor(1, 0.9725, 0.9608, 1);

    this.resize();
  }

  static create(
    canvas: HTMLCanvasElement,
    options: WaterEngineOptions = {},
  ): WaterEngine | null {
    let gl: WebGL2RenderingContext | null = null;

    try {
      gl = canvas.getContext("webgl2", {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        premultipliedAlpha: false,
        preserveDrawingBuffer: false,
        powerPreference: "high-performance",
      });
    } catch {
      return null;
    }

    if (!gl) return null;

    const floatTargets =
      Boolean(gl.getExtension("EXT_color_buffer_float")) ||
      Boolean(gl.getExtension("EXT_color_buffer_half_float"));

    if (!floatTargets) return null;

    try {
      return new WaterEngine(gl, canvas, options);
    } catch (error) {
      console.warn("Water surface disabled:", error);
      return null;
    }
  }

  /* ---------------------------------------------------------------- input */

  moveTo(clientX: number, clientY: number) {
    if (this.disposed) return;
    this.pointer.clientX = clientX;
    this.pointer.clientY = clientY;
    this.pointer.hasPosition = true;
  }

  press(clientX: number, clientY: number) {
    this.moveTo(clientX, clientY);
    this.pointer.pressed = true;
    this.pointer.pressPending = true;
  }

  release() {
    this.pointer.pressed = false;
  }

  leave() {
    this.pointer.hasPosition = false;
    this.pointer.active = false;
    this.pointer.pressed = false;
  }

  /* -------------------------------------------------------------- lifecycle */

  setVisible(visible: boolean) {
    this.visible = visible;
    if (visible && !this.running && !this.reducedMotion && !this.disposed) {
      this.start();
    }
  }

  start() {
    if (this.running || this.disposed) return;
    this.running = true;

    if (this.reducedMotion) {
      /* A single serene frame for visitors who prefer reduced motion. */
      this.renderStill();
      return;
    }

    this.lastFrame = performance.now();
    this.cancelFrame = requestAnimationFrame(this.tick);
  }

  stop() {
    this.running = false;
    if (this.cancelFrame) {
      cancelAnimationFrame(this.cancelFrame);
      this.cancelFrame = 0;
    }
  }

  resize() {
    if (this.disposed) return;
    const rect = this.canvas.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;

    const mobile =
      typeof navigator !== "undefined" &&
      (navigator.maxTouchPoints > 0 || window.innerWidth < 720);
    const ratio = Math.min(
      window.devicePixelRatio || 1,
      MAX_DEVICE_RATIO,
      mobile ? 1.5 : MAX_DEVICE_RATIO,
    );
    const budget = mobile ? MOBILE_PIXEL_BUDGET : DESKTOP_PIXEL_BUDGET;

    let width = Math.max(2, Math.round(rect.width * ratio));
    let height = Math.max(2, Math.round(rect.height * ratio));
    const total = width * height;

    if (total > budget) {
      const scale = Math.sqrt(budget / total);
      width = Math.max(2, Math.round(width * scale));
      height = Math.max(2, Math.round(height * scale));
    }

    if (width === this.width && height === this.height) return;

    this.width = width;
    this.height = height;
    this.canvas.width = width;
    this.canvas.height = height;
    this.gl.viewport(0, 0, width, height);

    this.createTargets(width / height);
    this.updateScene(width / height);

    if (this.reducedMotion) {
      this.renderStill();
    } else {
      this.renderFrame();
    }
  }

  dispose() {
    if (this.disposed) return;
    this.stop();
    this.disposed = true;

    const gl = this.gl;
    this.targets.forEach((target) => {
      gl.deleteFramebuffer(target.framebuffer);
      gl.deleteTexture(target.texture);
    });
    this.targets = [];

    gl.deleteTexture(this.sceneTexture);
    gl.deleteProgram(this.simProgram);
    gl.deleteProgram(this.renderProgram);
    gl.deleteVertexArray(this.vao);
  }

  private updateScene(aspect: number) {
    const gl = this.gl;
    if (!paintWaterScene(this.sceneCanvas, aspect)) return;

    gl.bindTexture(gl.TEXTURE_2D, this.sceneTexture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      this.sceneCanvas,
    );
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  }

  /* ----------------------------------------------------------------- frame */

  private tick = (now: number) => {
    if (!this.running || this.disposed) return;
    this.cancelFrame = requestAnimationFrame(this.tick);

    const hidden =
      typeof document !== "undefined" && document.visibilityState === "hidden";

    if (!this.visible || hidden) {
      this.lastFrame = now;
      return;
    }

    const delta = Math.min(0.05, Math.max(0.001, (now - this.lastFrame) / 1000));
    this.lastFrame = now;
    this.time += delta;

    /* Fixed 60 Hz simulation keeps wave speed identical on 60, 120 and
       144 Hz displays while rendering every available frame. */
    this.accumulator = Math.min(this.accumulator + delta, 0.1);
    let steps = 0;
    while (this.accumulator >= 1 / 60 && steps < 3) {
      this.step(1 / 60);
      this.accumulator -= 1 / 60;
      steps += 1;
    }

    this.renderFrame();
  };

  private renderStill() {
    /* A single serene frame for visitors who prefer reduced motion. */
    this.time = 0.35;
    this.queueSplat(0.3, 0.52, -0.55, 0.05);
    this.queueSplat(0.68, 0.44, -0.42, 0.045);
    this.queueSplat(0.52, 0.7, -0.3, 0.06);

    for (let i = 0; i < 110; i += 1) this.simulate(1 / 60);
    this.renderFrame();
  }

  private createTargets(aspect: number) {
    const gl = this.gl;

    this.targets.forEach((target) => {
      gl.deleteFramebuffer(target.framebuffer);
      gl.deleteTexture(target.texture);
    });

    let simWidth: number;
    let simHeight: number;

    if (aspect >= 1) {
      simWidth = MAX_SIM_SIZE;
      simHeight = Math.max(64, Math.round(MAX_SIM_SIZE / aspect));
    } else {
      simHeight = MAX_SIM_SIZE;
      simWidth = Math.max(64, Math.round(MAX_SIM_SIZE * aspect));
    }

    const makeTarget = (width: number, height: number): Target => {
      const texture = gl.createTexture();
      if (!texture) throw new Error("Unable to create water texture");

      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA16F,
        width,
        height,
        0,
        gl.RGBA,
        gl.HALF_FLOAT,
        null,
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

      const framebuffer = gl.createFramebuffer();
      if (!framebuffer) throw new Error("Unable to create water framebuffer");

      gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_2D,
        texture,
        0,
      );

      const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
      if (status !== gl.FRAMEBUFFER_COMPLETE) {
        throw new Error(`Water framebuffer incomplete (${status})`);
      }

      return { texture, framebuffer, width, height };
    };

    this.targets = [
      makeTarget(simWidth, simHeight),
      makeTarget(simWidth, simHeight),
    ];
    this.current = 0;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  private queueSplat(x: number, y: number, strength: number, radius: number) {
    if (this.pendingSplats.length >= SPLAT_BUDGET * 4) return;
    this.pendingSplats.push(x, y, strength, radius);
  }

  private step(delta: number) {
    this.emitPointerSplats();

    this.ambientTimer -= delta;
    if (
      this.ambientTimer <= 0 &&
      this.pendingSplats.length <= SPLAT_BUDGET * 4 - 4
    ) {
      this.ambientTimer = 2.6 + Math.random() * 3.4;
      this.queueSplat(
        0.14 + Math.random() * 0.72,
        0.16 + Math.random() * 0.68,
        -0.32 - Math.random() * 0.2,
        0.04 + Math.random() * 0.04,
      );
    }

    this.simulate(delta);
  }

  private simulate(delta: number) {
    const gl = this.gl;
    const source = this.targets[this.current];
    const destination = this.targets[1 - this.current];

    const splats = new Float32Array(SPLAT_BUDGET * 4);
    for (let i = 0; i < SPLAT_BUDGET; i += 1) {
      const offset = i * 4;
      if (offset + 3 < this.pendingSplats.length) {
        splats[offset] = this.pendingSplats[offset];
        splats[offset + 1] = this.pendingSplats[offset + 1];
        splats[offset + 2] = this.pendingSplats[offset + 2];
        splats[offset + 3] = this.pendingSplats[offset + 3];
      }
    }
    this.pendingSplats.length = 0;

    const damping = Math.pow(
      0.9925,
      Math.max(0.5, Math.min(2.5, delta * 60)),
    );

    gl.bindFramebuffer(gl.FRAMEBUFFER, destination.framebuffer);
    gl.viewport(0, 0, destination.width, destination.height);
    gl.useProgram(this.simProgram);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, source.texture);
    gl.uniform1i(this.simUniforms.state, 0);
    gl.uniform2f(
      this.simUniforms.texel,
      1 / source.width,
      1 / source.height,
    );
    gl.uniform2f(
      this.simUniforms.aspect,
      this.width / this.height,
      1,
    );
    gl.uniform1f(this.simUniforms.damping, damping);
    gl.uniform1f(this.simUniforms.wave, 1.75);
    gl.uniform4fv(this.simUniforms.splats, splats);

    gl.bindVertexArray(this.vao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindVertexArray(null);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.current = 1 - this.current;
  }

  private emitPointerSplats() {
    if (!this.pointer.hasPosition) {
      this.pointer.active = false;
      return;
    }

    const rect = this.canvas.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;

    const inside =
      this.pointer.clientX >= rect.left &&
      this.pointer.clientX <= rect.right &&
      this.pointer.clientY >= rect.top &&
      this.pointer.clientY <= rect.bottom;

    if (!inside) {
      this.pointer.active = false;
      this.pointer.pressed = false;
      this.pointer.pressPending = false;
      return;
    }

    const x = (this.pointer.clientX - rect.left) / rect.width;
    const y = 1 - (this.pointer.clientY - rect.top) / rect.height;

    if (!this.pointer.active) {
      this.pointer.active = true;
      this.pointer.prevX = x;
      this.pointer.prevY = y;
      this.pointer.pressPending = this.pointer.pressed;
    }

    const dx = x - this.pointer.prevX;
    const dy = y - this.pointer.prevY;
    const distance = Math.hypot(dx, dy);

    if (distance > 0.0015) {
      const segments = Math.min(4, Math.max(1, Math.ceil(distance / 0.012)));
      const force = Math.min(1, distance * 34);
      const strength = -(0.42 + force * 0.7) * (this.pointer.pressed ? 1.4 : 1);
      const radius = 0.018 + Math.min(0.03, distance * 0.1);

      for (let i = 1; i <= segments; i += 1) {
        const t = i / segments;
        this.queueSplat(
          this.pointer.prevX + dx * t,
          this.pointer.prevY + dy * t,
          strength,
          radius,
        );
      }

      this.pointer.prevX = x;
      this.pointer.prevY = y;
    } else {
      this.pointer.prevX = x;
      this.pointer.prevY = y;
    }

    if (this.pointer.pressed && this.pointer.pressPending) {
      this.pointer.pressPending = false;
      this.queueSplat(x, y, -2, 0.06);
    }
  }

  private renderFrame() {
    if (!this.targets.length) return;
    const gl = this.gl;
    const state = this.targets[this.current];

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.width, this.height);
    gl.useProgram(this.renderProgram);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, state.texture);
    gl.uniform1i(this.renderUniforms.state, 0);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.sceneTexture);
    gl.uniform1i(this.renderUniforms.scene, 1);
    gl.activeTexture(gl.TEXTURE0);

    gl.uniform2f(
      this.renderUniforms.texel,
      1 / state.width,
      1 / state.height,
    );
    gl.uniform1f(
      this.renderUniforms.aspect,
      this.width / this.height,
    );
    gl.uniform1f(this.renderUniforms.time, this.time);
    gl.uniform1f(this.renderUniforms.normal, 11);
    gl.uniform1f(this.renderUniforms.refraction, 0.065);

    gl.bindVertexArray(this.vao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindVertexArray(null);
  }
}
