/**
 * Paints the scene that lives underneath the water surface.
 *
 * A single 2D canvas keeps the underwater world crisp and rich at a very low
 * cost: the WebGL pass only samples this texture three times per pixel
 * instead of evaluating a large procedural shader. Everything is drawn in
 * the portfolio palette so the water feels part of the page rather than a
 * separate demo.
 */

type Ctx = CanvasRenderingContext2D;

function glow(
  ctx: Ctx,
  width: number,
  height: number,
  x: number,
  y: number,
  radius: number,
  color: string,
) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, "rgba(255, 248, 245, 0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
}

function petal(ctx: Ctx, x: number, y: number, size: number, angle: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.ellipse(0, 0, size * 0.42, size, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function paintWaterScene(canvas: HTMLCanvasElement, aspect: number) {
  const base = 720;
  let width: number;
  let height: number;

  if (aspect >= 1) {
    height = base;
    width = Math.round(base * Math.min(aspect, 1.9));
  } else {
    width = base;
    height = Math.round(base / Math.max(aspect, 0.55));
  }

  width = Math.max(360, Math.min(1360, width));
  height = Math.max(360, Math.min(1360, height));
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return false;

  const rand = (() => {
    let seed = 0x9e3779b9;
    return () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  })();

  /* Warm studio-light base. */
  const baseGradient = ctx.createLinearGradient(0, 0, 0, height);
  baseGradient.addColorStop(0, "#fff8f5");
  baseGradient.addColorStop(0.5, "#fbe9e7");
  baseGradient.addColorStop(1, "#e6e4e4");
  ctx.fillStyle = baseGradient;
  ctx.fillRect(0, 0, width, height);

  const aqua = ctx.createLinearGradient(0, height * 0.45, 0, height);
  aqua.addColorStop(0, "rgba(176, 218, 212, 0)");
  aqua.addColorStop(1, "rgba(176, 218, 212, 0.24)");
  ctx.fillStyle = aqua;
  ctx.fillRect(0, height * 0.45, width, height * 0.55);

  /* Large, soft light pools. */
  glow(ctx, width, height, width * 0.2, height * 0.38, width * 0.5, "rgba(216,195,213,0.62)");
  glow(ctx, width, height, width * 0.82, height * 0.16, width * 0.46, "rgba(232,168,184,0.52)");
  glow(ctx, width, height, width * 0.64, height * 1.02, width * 0.5, "rgba(184,224,216,0.46)");
  glow(ctx, width, height, width * 0.42, height * 0.86, width * 0.36, "rgba(255,252,250,0.62)");

  const centerX = width * 0.7;
  const centerY = height * 0.42;

  /* Concentric rings — the clearest read of the water's refraction. */
  ctx.save();
  ctx.lineWidth = 1;
  for (let i = 1; i <= 22; i += 1) {
    const radius = 14 + i * i * 1.05;
    if (radius > width * 1.1) break;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(84, 43, 74, ${Math.max(0.014, 0.072 - i * 0.0026)})`;
    ctx.stroke();
  }

  const accentRadius = Math.min(width, height) * 0.3;
  ctx.beginPath();
  ctx.arc(centerX, centerY, accentRadius, -Math.PI * 1.02, Math.PI * 0.06);
  ctx.strokeStyle = "rgba(232, 168, 184, 0.58)";
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.restore();

  /* A five-petal sakura line drawing at the heart of the rings. */
  const flowerRadius = Math.min(width, height) * 0.19;
  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(84, 43, 74, 0.145)";
  for (let i = 0; i < 5; i += 1) {
    ctx.save();
    ctx.rotate((i / 5) * Math.PI * 2);
    ctx.beginPath();
    ctx.ellipse(
      0,
      -flowerRadius * 0.58,
      flowerRadius * 0.31,
      flowerRadius * 0.57,
      0,
      0,
      Math.PI * 2,
    );
    ctx.stroke();
    ctx.restore();
  }

  ctx.beginPath();
  ctx.arc(0, 0, flowerRadius * 0.14, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(150, 61, 85, 0.16)";
  ctx.stroke();

  for (let i = 0; i < 7; i += 1) {
    const angle = (i / 7) * Math.PI * 2;
    const distance = flowerRadius * (0.24 + (i % 3) * 0.05);
    ctx.beginPath();
    ctx.arc(
      Math.cos(angle) * distance,
      Math.sin(angle) * distance,
      flowerRadius * 0.016,
      0,
      Math.PI * 2,
    );
    ctx.fillStyle = "rgba(150, 61, 85, 0.2)";
    ctx.fill();
  }
  ctx.restore();

  /* Botanical stem sweeping in from the lower left. */
  ctx.save();
  ctx.strokeStyle = "rgba(84, 43, 74, 0.1)";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-width * 0.04, height * 0.98);
  ctx.bezierCurveTo(
    width * 0.16,
    height * 0.78,
    width * 0.34,
    height * 0.76,
    width * 0.5,
    height * 0.56,
  );
  ctx.stroke();

  for (let i = 0; i < 4; i += 1) {
    const t = 0.18 + i * 0.19;
    const x = width * (0.1 + t * 0.42);
    const y = height * (0.96 - t * 0.34);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.9 + i * 0.35);
    ctx.beginPath();
    ctx.ellipse(0, -height * 0.028, height * 0.011, height * 0.032, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(84, 43, 74, 0.08)";
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  /* Loose petals drifting just under the surface. */
  ctx.save();
  for (let i = 0; i < 12; i += 1) {
    const x = width * (0.08 + rand() * 0.84);
    const y = height * (0.1 + rand() * 0.8);
    const size = Math.min(width, height) * (0.012 + rand() * 0.022);
    ctx.fillStyle = `rgba(232, 168, 184, ${0.1 + rand() * 0.16})`;
    petal(ctx, x, y, size, rand() * Math.PI * 2);
  }
  ctx.restore();

  /* Fine grain so refracted highlights have something to catch. */
  const noise = document.createElement("canvas");
  noise.width = 160;
  noise.height = 160;
  const noiseCtx = noise.getContext("2d");
  if (noiseCtx) {
    const image = noiseCtx.createImageData(noise.width, noise.height);
    for (let i = 0; i < image.data.length; i += 4) {
      const value = 118 + Math.round(rand() * 64);
      image.data[i] = value;
      image.data[i + 1] = value;
      image.data[i + 2] = value;
      image.data[i + 3] = 26;
    }
    noiseCtx.putImageData(image, 0, 0);
    ctx.save();
    ctx.globalCompositeOperation = "overlay";
    ctx.globalAlpha = 0.5;
    ctx.drawImage(noise, 0, 0, width, height);
    ctx.restore();
  }

  return true;
}
