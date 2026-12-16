import type { OlfactoryStage, Perfume } from "@/data/perfumes";
import { normalizeMonogram, type BottleVolume } from "@/lib/format";

export interface MistParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  color: string;
  life: number;
  decay: number;
  label: string;
}

export interface FlaconPhysicsState {
  dragging: boolean;
  lastX: number;
  lastY: number;
  tilt: number;
  targetTilt: number;
  tiltVel: number;
  pitch: number;
  targetPitch: number;
  slosh: number;
  sloshVel: number;
  capLift: number;
  sprayPulse: number;
  refillLevel: number;
  mistParticles: MistParticle[];
}

export interface FlaconRenderParams {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  dt: number;
  elapsed: number;
  perfume: Perfume;
  studioSize: BottleVolume;
  engraveText: string;
  uncapped: boolean;
  zoomed: boolean;
  reducedMotion: boolean;
  physics: FlaconPhysicsState;
}

const CAP_PALETTE = {
  stops: ["#08090c", "#1c2028", "#3c4454", "#101318", "#252a34"],
  collar: ["#12151a", "#424b5c", "#101317"],
  rib: "rgba(255, 255, 255, 0.1)",
} as const;

export function createFlaconPhysics(uncapped: boolean): FlaconPhysicsState {
  return {
    dragging: false,
    lastX: 0,
    lastY: 0,
    tilt: 0,
    targetTilt: 0,
    tiltVel: 0,
    pitch: 0,
    targetPitch: 0,
    slosh: 0,
    sloshVel: 0,
    capLift: uncapped ? 1 : 0,
    sprayPulse: 0,
    refillLevel: 0.78,
    mistParticles: [],
  };
}

export function spawnMistBurst(
  physics: FlaconPhysicsState,
  perfume: Perfume,
  activeNoteStage: OlfactoryStage,
): void {
  physics.sprayPulse = 1.0;
  physics.sloshVel += 0.24;

  const activeNote = perfume.notes[activeNoteStage] || perfume.notes.top;

  for (let i = 0; i < 42; i++) {
    const spread = (Math.random() - 0.5) * 140;
    physics.mistParticles.push({
      x: (Math.random() - 0.5) * 14,
      y: -152,
      vx: spread * (0.65 + Math.random() * 0.7),
      vy: -(115 + Math.random() * 145),
      r: 4 + Math.random() * 14,
      alpha: 0.78 + Math.random() * 0.2,
      color:
        i % 3 === 0
          ? "#ffffff"
          : i % 2 === 0
            ? perfume.meniscus
            : perfume.liquidTop,
      life: 1.0,
      decay: 0.85 + Math.random() * 0.45,
      label: i === 0 ? `✦ ${activeNote}` : "",
    });
  }
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  if (typeof ctx.roundRect === "function") {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    return;
  }
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

/**
 * Renders one frame of the sculpted crystal twel:ve flacon directly ported
 * from the HTML prototype with responsive viewport framing and water movement.
 */
export function renderCrystalFlaconFrame({
  ctx,
  width,
  height,
  dt,
  elapsed,
  perfume,
  studioSize,
  engraveText,
  uncapped,
  zoomed,
  reducedMotion,
  physics,
}: FlaconRenderParams): void {
  const k = physics.dragging ? 160 : 72;
  const damp = physics.dragging ? 16 : 8.5;
  const accel =
    (physics.targetTilt - physics.tilt) * k - physics.tiltVel * damp;
  physics.tiltVel += accel * dt;
  physics.tilt += physics.tiltVel * dt;
  physics.pitch += (physics.targetPitch - physics.pitch) * Math.min(1, dt * 10);

  const sloshAccel = -accel * 0.36 - physics.slosh * 36 - physics.sloshVel * 3.2;
  physics.sloshVel += sloshAccel * dt;
  physics.slosh += physics.sloshVel * dt;

  physics.refillLevel += (0.78 - physics.refillLevel) * Math.min(1, dt * 5.2);
  const targetCapLift = uncapped ? 1 : 0;
  physics.capLift += (targetCapLift - physics.capLift) * Math.min(1, dt * 8.0);
  physics.sprayPulse = Math.max(0, physics.sprayPulse - dt * 4.5);

  ctx.clearRect(0, 0, width, height);

  const zoomBoost = zoomed ? 1.24 : 1.0;
  const sizeBoost = studioSize === "10" ? 0.92 : 1.02;
  const baseScale = Math.min(width / 430, height / 525) * zoomBoost * sizeBoost;

  const bw = 200;
  const bh = 256;
  const wall = 17;
  const baseThick = 56;
  const iw = bw - wall * 2;
  const ih = bh - wall - baseThick;
  const cavityTop = -bh / 2 + wall;

  const idleBob = reducedMotion ? 0 : Math.sin(elapsed * 1.4) * 3.0;
  const centerX = width / 2 + (zoomed ? 0 : physics.capLift * 28 * baseScale);
  const centerY = height * (zoomed ? 0.59 : 0.61) + idleBob;

  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.scale(baseScale, baseScale);

  // 1. Ground Contact Shadow & Fragrance Caustic Glow
  ctx.save();
  ctx.translate(Math.sin(physics.tilt) * 38, bh / 2 + 26);
  ctx.scale(1, 0.2);

  const contactGrad = ctx.createRadialGradient(0, 0, 12, 0, 0, 125);
  contactGrad.addColorStop(0, "rgba(23, 22, 20, 0.28)");
  contactGrad.addColorStop(0.55, "rgba(23, 22, 20, 0.11)");
  contactGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = contactGrad;
  ctx.beginPath();
  ctx.arc(0, 0, 125, 0, Math.PI * 2);
  ctx.fill();

  const causticGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, 68);
  causticGrad.addColorStop(0, `${perfume.liquidTop}66`);
  causticGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = causticGrad;
  ctx.beginPath();
  ctx.arc(0, 0, 68, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.rotate(physics.tilt);

  // 2. Wide Black Rectangular Cuboid Cap (168px Wide) + Atomizer Nozzle
  const capW = 168;
  const capH = 52;
  const collarW = 64;
  const collarH = 13;
  const neckH = 7;
  const capY = -bh / 2 - neckH - collarH - capH;
  const perspX = Math.sin(physics.tilt) * 8.5;
  const perspTop = Math.max(3, 6.0 - physics.pitch * 4.5);

  const pumpDepress = physics.sprayPulse * 4;
  ctx.fillStyle = "#c8cfd6";
  ctx.strokeStyle = "rgba(23, 22, 20, 0.35)";
  ctx.lineWidth = 1;
  ctx.fillRect(-10, -bh / 2 - neckH - collarH - 12 + pumpDepress, 20, 12);
  ctx.strokeRect(-10, -bh / 2 - neckH - collarH - 12 + pumpDepress, 20, 12);
  ctx.fillStyle = "#16191c";
  ctx.beginPath();
  ctx.arc(0, -bh / 2 - neckH - collarH - 7 + pumpDepress, 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
  ctx.strokeStyle = "rgba(23, 22, 20, 0.32)";
  ctx.lineWidth = 1.4;
  drawRoundedRectPath(ctx, -22, -bh / 2 - neckH, 44, neckH + 3, 2);
  ctx.fill();
  ctx.stroke();

  const collarGrad = ctx.createLinearGradient(-collarW / 2, 0, collarW / 2, 0);
  collarGrad.addColorStop(0.0, CAP_PALETTE.collar[0]);
  collarGrad.addColorStop(0.22, CAP_PALETTE.collar[1]);
  collarGrad.addColorStop(0.5, CAP_PALETTE.collar[2]);
  collarGrad.addColorStop(0.82, CAP_PALETTE.collar[1]);
  collarGrad.addColorStop(1.0, CAP_PALETTE.collar[0]);
  ctx.fillStyle = collarGrad;
  drawRoundedRectPath(ctx, -collarW / 2, -bh / 2 - neckH - collarH, collarW, collarH, 2.5);
  ctx.fill();
  ctx.strokeStyle = "rgba(23, 22, 20, 0.42)";
  ctx.lineWidth = 1.1;
  ctx.stroke();

  const lift = physics.capLift;
  ctx.save();
  ctx.translate(-lift * 96, -lift * 34);
  ctx.rotate(-lift * 0.36);

  const capGrad = ctx.createLinearGradient(-capW / 2, capY, capW / 2, capY + capH);
  capGrad.addColorStop(0.0, CAP_PALETTE.stops[0]);
  capGrad.addColorStop(0.2, CAP_PALETTE.stops[2]);
  capGrad.addColorStop(0.52, CAP_PALETTE.stops[1]);
  capGrad.addColorStop(0.82, CAP_PALETTE.stops[4]);
  capGrad.addColorStop(1.0, CAP_PALETTE.stops[3]);
  ctx.fillStyle = capGrad;
  drawRoundedRectPath(ctx, -capW / 2, capY, capW, capH, 5);
  ctx.fill();

  if (Math.abs(perspX) > 0.6) {
    const isTiltedRight = perspX > 0;
    const sideEdgeX = isTiltedRight ? -capW / 2 : capW / 2;
    const sideOuterX = sideEdgeX - perspX;
    ctx.beginPath();
    ctx.moveTo(sideEdgeX, capY + 2);
    ctx.lineTo(sideOuterX, capY + perspTop);
    ctx.lineTo(sideOuterX, capY + capH - 2);
    ctx.lineTo(sideEdgeX, capY + capH - 1);
    ctx.closePath();
    ctx.fillStyle = isTiltedRight ? CAP_PALETTE.stops[0] : CAP_PALETTE.stops[3];
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.moveTo(-capW / 2 + 2.5, capY + 1);
  ctx.lineTo(-capW / 2 + 7 - perspX * 0.75, capY - perspTop);
  ctx.lineTo(capW / 2 - 7 - perspX * 0.75, capY - perspTop);
  ctx.lineTo(capW / 2 - 2.5, capY + 1);
  ctx.closePath();
  const topFaceGrad = ctx.createLinearGradient(-capW / 2, capY - perspTop, capW / 2, capY);
  topFaceGrad.addColorStop(0.0, CAP_PALETTE.stops[1]);
  topFaceGrad.addColorStop(0.45, CAP_PALETTE.stops[2]);
  topFaceGrad.addColorStop(1.0, CAP_PALETTE.stops[4]);
  ctx.fillStyle = topFaceGrad;
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
  ctx.lineWidth = 1.1;
  ctx.stroke();

  ctx.strokeStyle = CAP_PALETTE.rib;
  ctx.lineWidth = 0.85;
  for (let ry = capY + 5; ry <= capY + capH - 4; ry += 3.5) {
    ctx.beginPath();
    ctx.moveTo(-capW / 2 + 4, ry);
    ctx.lineTo(capW / 2 - 4, ry);
    ctx.stroke();
  }

  const leftChamfer = ctx.createLinearGradient(-capW / 2, 0, -capW / 2 + 10, 0);
  leftChamfer.addColorStop(0, "rgba(255, 255, 255, 0.28)");
  leftChamfer.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = leftChamfer;
  ctx.fillRect(-capW / 2 + 1, capY + 2, 9, capH - 4);

  const rightChamfer = ctx.createLinearGradient(capW / 2 - 9, 0, capW / 2, 0);
  rightChamfer.addColorStop(0, "rgba(0, 0, 0, 0)");
  rightChamfer.addColorStop(1, "rgba(0, 0, 0, 0.42)");
  ctx.fillStyle = rightChamfer;
  ctx.fillRect(capW / 2 - 9, capY + 2, 8, capH - 4);

  ctx.strokeStyle = "rgba(10, 12, 16, 0.75)";
  ctx.lineWidth = 1.4;
  drawRoundedRectPath(ctx, -capW / 2, capY, capW, capH, 5);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(-capW / 2 + 4, capY + 1.2);
  ctx.lineTo(capW / 2 - 4, capY + 1.2);
  ctx.stroke();
  ctx.restore();

  // 3. Outer Crystal Glass Shell
  drawRoundedRectPath(ctx, -bw / 2, -bh / 2, bw, bh, 14);
  const outerGlassGrad = ctx.createLinearGradient(-bw / 2, -bh / 2, bw / 2, bh / 2);
  outerGlassGrad.addColorStop(0, "rgba(255, 255, 255, 0.78)");
  outerGlassGrad.addColorStop(0.35, "rgba(255, 255, 255, 0.34)");
  outerGlassGrad.addColorStop(0.75, "rgba(230, 226, 218, 0.42)");
  outerGlassGrad.addColorStop(1, "rgba(255, 255, 255, 0.82)");
  ctx.fillStyle = outerGlassGrad;
  ctx.fill();

  // 4. Inner Cavity & Gravity-Leveled Sloshing Water-Like Fragrance Liquid
  ctx.save();
  drawRoundedRectPath(ctx, -iw / 2, cavityTop, iw, ih, 8);
  ctx.clip();

  ctx.fillStyle = "rgba(255, 255, 255, 0.28)";
  ctx.fillRect(-iw, -bh, iw * 2, bh * 2);

  ctx.strokeStyle = "rgba(60, 56, 50, 0.34)";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, cavityTop - 4);
  ctx.quadraticCurveTo(3, 8, 22, cavityTop + ih - 4);
  ctx.stroke();

  ctx.save();
  ctx.rotate(-physics.tilt + physics.slosh);

  const liquidLevelY =
    cavityTop + ih * (1 - physics.refillLevel) + physics.pitch * 18;
  const waveAmp = reducedMotion
    ? 0
    : 2.6 + Math.min(9.5, Math.abs(physics.sloshVel) * 4.5);

  // Back meniscus wave layer
  ctx.beginPath();
  ctx.moveTo(-300, 300);
  for (let lx = -300; lx <= 300; lx += 8) {
    ctx.lineTo(
      lx,
      liquidLevelY - 4.5 + Math.sin(lx * 0.042 + elapsed * 3.8) * waveAmp,
    );
  }
  ctx.lineTo(300, 300);
  ctx.closePath();
  ctx.fillStyle = perfume.liquidTop;
  ctx.fill();

  // Primary fragrance liquid volume
  const liqGrad = ctx.createLinearGradient(0, liquidLevelY, 0, 145);
  liqGrad.addColorStop(0, perfume.liquidTop);
  liqGrad.addColorStop(0.65, perfume.liquidBot);
  liqGrad.addColorStop(1, perfume.liquidTop);
  ctx.beginPath();
  ctx.moveTo(-300, 300);
  for (let lx = -300; lx <= 300; lx += 8) {
    ctx.lineTo(
      lx,
      liquidLevelY +
        Math.cos(lx * 0.048 - elapsed * 3.2) * (waveAmp * 0.85) +
        Math.sin(lx * 0.085 + elapsed * 4.8) * (waveAmp * 0.24),
    );
  }
  ctx.lineTo(300, 300);
  ctx.closePath();
  ctx.fillStyle = liqGrad;
  ctx.fill();

  // Subtle internal water caustic wave shimmer
  if (!reducedMotion) {
    ctx.strokeStyle = "rgba(255, 255, 255, 0.09)";
    ctx.lineWidth = 8;
    ctx.beginPath();
    for (let lx = -120; lx <= 120; lx += 12) {
      const cy =
        liquidLevelY +
        36 +
        Math.sin(lx * 0.035 + elapsed * 2.1) * (4 + waveAmp * 0.4);
      if (lx === -120) ctx.moveTo(lx, cy);
      else ctx.lineTo(lx, cy);
    }
    ctx.stroke();
  }

  // Luminous meniscus surface rim line
  ctx.strokeStyle = perfume.meniscus;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  for (let lx = -280; lx <= 280; lx += 8) {
    const wy =
      liquidLevelY +
      Math.cos(lx * 0.048 - elapsed * 3.2) * (waveAmp * 0.85) +
      Math.sin(lx * 0.085 + elapsed * 4.8) * (waveAmp * 0.24);
    if (lx === -280) ctx.moveTo(lx, wy);
    else ctx.lineTo(lx, wy);
  }
  ctx.stroke();

  ctx.restore();
  ctx.restore();

  // 5. Heavy Solid Glass Base Refraction Block
  const baseTopY = bh / 2 - baseThick;
  ctx.save();
  drawRoundedRectPath(ctx, -bw / 2, -bh / 2, bw, bh, 14);
  ctx.clip();

  const baseGrad = ctx.createLinearGradient(0, baseTopY, 0, bh / 2);
  baseGrad.addColorStop(0, "rgba(255, 255, 255, 0.68)");
  baseGrad.addColorStop(0.5, `${perfume.liquidBot}38`);
  baseGrad.addColorStop(1, "rgba(23, 22, 20, 0.18)");
  ctx.fillStyle = baseGrad;
  ctx.fillRect(-bw / 2, baseTopY, bw, baseThick + 4);

  ctx.strokeStyle = "rgba(23, 22, 20, 0.28)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-iw / 2 + 6, baseTopY);
  ctx.lineTo(iw / 2 - 6, baseTopY);
  ctx.stroke();
  ctx.restore();

  // 6. Crisp Square Chamfered Corner Bevels & Sidewall Refraction
  ctx.strokeStyle = "rgba(255, 255, 255, 0.82)";
  ctx.lineWidth = 1.6;
  drawRoundedRectPath(ctx, -bw / 2 + 7, -bh / 2 + 7, bw - 14, bh - 14, 10);
  ctx.stroke();

  const leftWallRefraction = ctx.createLinearGradient(-bw / 2 + 2, 0, -iw / 2, 0);
  leftWallRefraction.addColorStop(0, "rgba(255, 255, 255, 0.35)");
  leftWallRefraction.addColorStop(0.55, "rgba(255, 255, 255, 0.06)");
  leftWallRefraction.addColorStop(1, "rgba(255, 255, 255, 0.32)");
  ctx.fillStyle = leftWallRefraction;
  ctx.fillRect(-bw / 2 + 2, -bh / 2 + 12, wall - 2, bh - 24);

  const rightWallRefraction = ctx.createLinearGradient(iw / 2, 0, bw / 2 - 2, 0);
  rightWallRefraction.addColorStop(0, "rgba(255, 255, 255, 0.3)");
  rightWallRefraction.addColorStop(0.45, "rgba(255, 255, 255, 0.05)");
  rightWallRefraction.addColorStop(1, "rgba(255, 255, 255, 0.35)");
  ctx.fillStyle = rightWallRefraction;
  ctx.fillRect(iw / 2, -bh / 2 + 12, wall - 2, bh - 24);

  // 7. Outer & Inner Crystal Rim Outlines + Studio Softbox Highlights
  drawRoundedRectPath(ctx, -bw / 2, -bh / 2, bw, bh, 14);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = "rgba(23, 22, 20, 0.44)";
  ctx.stroke();

  drawRoundedRectPath(ctx, -iw / 2, cavityTop, iw, ih, 8);
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = "rgba(23, 22, 20, 0.28)";
  ctx.stroke();

  const leftSpec = ctx.createLinearGradient(-bw / 2 + 4, 0, -bw / 2 + 18, 0);
  leftSpec.addColorStop(0, "rgba(255, 255, 255, 0.88)");
  leftSpec.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = leftSpec;
  ctx.fillRect(-bw / 2 + 4, -bh / 2 + 18, 14, bh - 36);

  const rightSpec = ctx.createLinearGradient(bw / 2 - 14, 0, bw / 2 - 4, 0);
  rightSpec.addColorStop(0, "rgba(255, 255, 255, 0)");
  rightSpec.addColorStop(1, "rgba(255, 255, 255, 0.58)");
  ctx.fillStyle = rightSpec;
  ctx.fillRect(bw / 2 - 14, -bh / 2 + 20, 10, bh - 40);

  // 8. Silk-Screened Glass Typography ("twel:ve" or custom monogram)
  const monogram = normalizeMonogram(engraveText);
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.shadowColor = "rgba(0, 0, 0, 0.42)";
  ctx.shadowBlur = 7;

  ctx.font = '700 28px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(monogram, 0, 2);

  ctx.font = '600 9.5px "Inter", sans-serif';
  ctx.fillStyle = "rgba(255, 255, 255, 0.96)";
  ctx.fillText(perfume.name.toUpperCase(), 0, 21);

  ctx.font = '400 7.5px "Inter", sans-serif';
  ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
  ctx.fillText(`${perfume.no}  •  ${studioSize} ML`, 0, 35);

  ctx.shadowBlur = 0;

  // 9. High-Contrast Atomizer Vapor Mist Plume
  for (let i = physics.mistParticles.length - 1; i >= 0; i--) {
    const p = physics.mistParticles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 0.96;
    p.vy *= 0.96;
    p.r += 16 * dt;
    p.life -= p.decay * dt;

    if (p.life <= 0) {
      physics.mistParticles.splice(i, 1);
      continue;
    }

    const alpha = Math.max(0, p.life * p.alpha);
    ctx.save();
    ctx.globalAlpha = alpha;
    const mGrad = ctx.createRadialGradient(p.x, p.y, 0.5, p.x, p.y, p.r);
    mGrad.addColorStop(0, p.color);
    mGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = mGrad;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();

    if (p.label) {
      ctx.font = '600 11px "Inter", sans-serif';
      ctx.fillStyle = "#16191c";
      ctx.textAlign = "center";
      ctx.fillText(p.label, p.x, p.y - p.r - 6);
    }
    ctx.restore();
  }

  ctx.restore();
}
