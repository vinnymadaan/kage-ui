import { useEffect, useRef } from 'react';

export interface BlossomFieldProps {
  /** Number of actively falling petals & leaves */
  count?: number;
  /** Number of petals & leaves resting on the ground */
  groundCount?: number;
  className?: string;
}

type ParticleKind = 'petal' | 'leaf';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  vAngle: number;
  flip: number;
  vFlip: number;
  swayPhase: number;
  swaySpeed: number;
  swayAmp: number;
  groundY: number;
  settled: boolean;
  settleTime: number;
  opacity: number;
  targetOpacity: number;
  kind: ParticleKind;
  color: string;
  shade: string;
  vein: string;
  fadingOut: boolean;
}

const PETAL_PALETTE = [
  { color: '#DFC5BE', shade: '#B98F88', vein: '#E8D8CE' },
  { color: '#CFA9A1', shade: '#A47870', vein: '#FBF7F4' },
  { color: '#E8D8CE', shade: '#C59F97', vein: '#FBF7F4' },
  { color: '#B98F88', shade: '#8F6A63', vein: '#E8D8CE' },
];

const LEAF_PALETTE = [
  { color: '#7A6258', shade: '#524039', vein: '#B98F88' },
  { color: '#8E7368', shade: '#5E4B43', vein: '#D9C3B8' },
  { color: '#5A463E', shade: '#3B2F2A', vein: '#9D8378' },
  { color: '#A38379', shade: '#7A6258', vein: '#E8D8CE' },
];

function createParticle(width: number, height: number, initialMode: 'ground' | 'air' | 'top'): Particle {
  const isLeaf = Math.random() < 0.34;
  const palette = isLeaf
    ? LEAF_PALETTE[Math.floor(Math.random() * LEAF_PALETTE.length)]
    : PETAL_PALETTE[Math.floor(Math.random() * PETAL_PALETTE.length)];

  const groundBand = Math.min(68, Math.max(32, height * 0.075));
  const groundY = height - 8 - Math.pow(Math.random(), 1.35) * groundBand;
  const size = isLeaf ? 8 + Math.random() * 7 : 6.5 + Math.random() * 6;

  let x = Math.random() * width;
  let y = -20 - Math.random() * 80;
  let settled = false;

  if (initialMode === 'ground') {
    y = groundY;
    settled = true;
  } else if (initialMode === 'air') {
    y = Math.random() * (height - groundBand);
  } else {
    x = Math.random() * (width + 120) - 60;
  }

  return {
    x,
    y,
    vx: settled ? 0 : (Math.random() - 0.5) * 0.45,
    vy: settled ? 0 : (isLeaf ? 0.52 : 0.38) + Math.random() * 0.45,
    size,
    angle: Math.random() * Math.PI * 2,
    vAngle: settled ? 0 : (Math.random() - 0.5) * 0.025,
    flip: Math.random() * Math.PI * 2,
    vFlip: settled ? 0 : 0.018 + Math.random() * 0.028,
    swayPhase: Math.random() * Math.PI * 2,
    swaySpeed: 0.012 + Math.random() * 0.016,
    swayAmp: 0.25 + Math.random() * 0.45,
    groundY,
    settled,
    settleTime: settled ? Math.random() * 400 : 0,
    opacity: initialMode === 'top' ? 0 : 0.72 + Math.random() * 0.22,
    targetOpacity: 0.72 + Math.random() * 0.22,
    kind: isLeaf ? 'leaf' : 'petal',
    color: palette.color,
    shade: palette.shade,
    vein: palette.vein,
    fadingOut: false,
  };
}

function drawPetal(ctx: CanvasRenderingContext2D, p: Particle) {
  const s = p.size;
  const flipScale = p.settled ? 0.72 : 0.45 + 0.55 * Math.abs(Math.cos(p.flip));

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.angle);
  ctx.scale(1, flipScale);
  ctx.globalAlpha = Math.max(0, Math.min(1, p.opacity));

  // Soft ground shadow when resting
  if (p.settled) {
    ctx.save();
    ctx.translate(1.5, 2.5);
    ctx.fillStyle = 'rgba(59, 47, 42, 0.14)';
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.85);
    ctx.bezierCurveTo(s * 0.85, -s * 0.6, s * 0.85, s * 0.55, 0, s * 0.9);
    ctx.bezierCurveTo(-s * 0.85, s * 0.55, -s * 0.85, -s * 0.6, 0, -s * 0.85);
    ctx.fill();
    ctx.restore();
  }

  const grad = ctx.createLinearGradient(-s, -s, s, s);
  grad.addColorStop(0, p.color);
  grad.addColorStop(1, p.shade);
  ctx.fillStyle = grad;

  // Sakura notched petal silhouette
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.65);
  ctx.bezierCurveTo(s * 0.35, -s * 1.05, s * 0.95, -s * 0.45, s * 0.78, s * 0.25);
  ctx.bezierCurveTo(s * 0.62, s * 0.78, s * 0.18, s * 0.98, 0, s * 0.95);
  ctx.bezierCurveTo(-s * 0.18, s * 0.98, -s * 0.62, s * 0.78, -s * 0.78, s * 0.25);
  ctx.bezierCurveTo(-s * 0.95, -s * 0.45, -s * 0.35, -s * 1.05, 0, -s * 0.65);
  ctx.closePath();
  ctx.fill();

  // Delicate center crease
  ctx.strokeStyle = p.vein;
  ctx.globalAlpha = Math.max(0, p.opacity * 0.38);
  ctx.lineWidth = 0.65;
  ctx.beginPath();
  ctx.moveTo(0, -s * 0.5);
  ctx.quadraticCurveTo(s * 0.08, s * 0.1, 0, s * 0.78);
  ctx.stroke();

  ctx.restore();
}

function drawLeaf(ctx: CanvasRenderingContext2D, p: Particle) {
  const s = p.size;
  const flipScale = p.settled ? 0.68 : 0.38 + 0.62 * Math.abs(Math.cos(p.flip));

  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.angle);
  ctx.scale(1, flipScale);
  ctx.globalAlpha = Math.max(0, Math.min(1, p.opacity));

  if (p.settled) {
    ctx.save();
    ctx.translate(1.5, 2.5);
    ctx.fillStyle = 'rgba(59, 47, 42, 0.18)';
    ctx.beginPath();
    ctx.moveTo(-s * 1.25, 0);
    ctx.quadraticCurveTo(0, -s * 0.62, s * 1.25, 0);
    ctx.quadraticCurveTo(0, s * 0.62, -s * 1.25, 0);
    ctx.fill();
    ctx.restore();
  }

  const grad = ctx.createLinearGradient(-s * 1.2, 0, s * 1.2, 0);
  grad.addColorStop(0, p.shade);
  grad.addColorStop(0.55, p.color);
  grad.addColorStop(1, p.shade);
  ctx.fillStyle = grad;

  // Slender bamboo / autumn ninja leaf
  ctx.beginPath();
  ctx.moveTo(-s * 1.28, 0);
  ctx.bezierCurveTo(-s * 0.55, -s * 0.56, s * 0.55, -s * 0.52, s * 1.28, 0);
  ctx.bezierCurveTo(s * 0.55, s * 0.52, -s * 0.55, s * 0.56, -s * 1.28, 0);
  ctx.closePath();
  ctx.fill();

  // Central vein
  ctx.strokeStyle = p.vein;
  ctx.globalAlpha = Math.max(0, p.opacity * 0.45);
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(-s * 1.05, 0);
  ctx.lineTo(s * 1.05, 0);
  ctx.stroke();

  ctx.restore();
}

export function BlossomField({ count = 20, groundCount = 58, className = '' }: BlossomFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const prevHeight = height;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Keep settled leaves anchored to the new bottom edge
      const deltaH = height - prevHeight;
      for (const p of particles) {
        p.groundY = Math.min(height - 6, Math.max(height - 76, p.groundY + deltaH));
        if (p.settled) p.y = p.groundY;
      }
    };

    const fallingTarget = Math.max(6, Math.min(count, 48));
    const settledTarget = Math.max(18, Math.min(groundCount, 90));
    const particles: Particle[] = [];

    for (let i = 0; i < settledTarget; i++) {
      particles.push(createParticle(width, height, 'ground'));
    }
    for (let i = 0; i < fallingTarget; i++) {
      particles.push(createParticle(width, height, 'air'));
    }

    resize();

    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
      lastX: -9999,
      lastY: -9999,
      lastTime: performance.now(),
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      const dt = Math.max(8, now - pointer.lastTime);
      if (pointer.active) {
        const rawVx = ((e.clientX - pointer.lastX) / dt) * 16;
        const rawVy = ((e.clientY - pointer.lastY) / dt) * 16;
        pointer.vx = pointer.vx * 0.45 + Math.max(-22, Math.min(22, rawVx)) * 0.55;
        pointer.vy = pointer.vy * 0.45 + Math.max(-22, Math.min(22, rawVy)) * 0.55;
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.lastX = e.clientX;
      pointer.lastY = e.clientY;
      pointer.lastTime = now;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
      pointer.vx = 0;
      pointer.vy = 0;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('blur', onPointerLeave);

    let rafId = 0;
    let time = 0;
    let lastFrame = performance.now();

    const step = (now: number) => {
      const dt = Math.min(2.2, Math.max(0.5, (now - lastFrame) / 16.667));
      lastFrame = now;
      time += 0.016 * dt;

      // Decay pointer velocity smoothly when cursor stops moving
      pointer.vx *= Math.pow(0.84, dt);
      pointer.vy *= Math.pow(0.84, dt);

      ctx.clearRect(0, 0, width, height);

      const pointerSpeed = Math.hypot(pointer.vx, pointer.vy);
      const windRadius = 115 + Math.min(55, pointerSpeed * 2.2);

      let activeAirCount = 0;
      let activeGroundCount = 0;

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        if (p.fadingOut) {
          p.opacity -= 0.012 * dt;
          if (p.opacity <= 0.01) {
            particles.splice(i, 1);
            continue;
          }
        } else if (p.opacity < p.targetOpacity) {
          p.opacity = Math.min(p.targetOpacity, p.opacity + 0.02 * dt);
        }

        // Cursor brush interaction (sweeping leaves like real hand motion)
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < windRadius && dist > 0.1) {
            const proximity = 1 - dist / windRadius;
            const force = proximity * proximity;
            const nx = dx / dist;
            const ny = dy / dist;

            // Directional push from cursor velocity + subtle radial scatter
            const swipePushX = pointer.vx * 0.24 * force;
            const swipePushY = pointer.vy * 0.2 * force;
            const radialMag = (0.35 + Math.min(2.4, pointerSpeed * 0.14)) * force;

            if (p.settled && (pointerSpeed > 0.7 || proximity > 0.45)) {
              // Lift settled ground leaves into a natural flutter!
              p.settled = false;
              p.settleTime = 0;
              p.vx += swipePushX + nx * radialMag * 1.45;
              p.vy = Math.min(-0.8, swipePushY - (1.6 + Math.random() * 2.1) * force - Math.min(2.4, pointerSpeed * 0.12) * force);
              p.vAngle = (pointer.vx * 0.016 + (Math.random() - 0.5) * 0.14) * proximity;
              p.vFlip = 0.06 + Math.random() * 0.08;
            } else if (!p.settled) {
              p.vx += (swipePushX + nx * radialMag * 0.85) * dt;
              p.vy += (swipePushY + ny * radialMag * 0.55 - 0.18 * force) * dt;
              p.vAngle += pointer.vx * 0.0022 * force * dt;
            }
          }
        }

        if (p.settled) {
          activeGroundCount++;
          p.settleTime += dt;
          // Very subtle ground breathing / friction
          p.vx *= Math.pow(0.76, dt);
          p.x += p.vx * dt;
          p.vAngle *= Math.pow(0.75, dt);
          p.angle += p.vAngle * dt;
        } else {
          activeAirCount++;
          // Gentle ambient breeze + gravity + air drag
          const ambientBreeze = Math.sin(time * 0.7 + p.swayPhase) * p.swayAmp * 0.04;
          const gravity = p.kind === 'leaf' ? 0.032 : 0.021;
          const maxFall = p.kind === 'leaf' ? 1.45 : 1.05;

          p.swayPhase += p.swaySpeed * dt;
          p.vx += ambientBreeze * dt;
          p.vy += gravity * dt;

          // Air resistance keeps everything buoyant and natural
          p.vx *= Math.pow(0.972, dt);
          p.vy *= Math.pow(0.985, dt);
          if (p.vy > maxFall) {
            p.vy += (maxFall - p.vy) * 0.08 * dt;
          }

          // Natural leaf flutter horizontal sway
          const flutterX = Math.cos(p.swayPhase) * p.swayAmp * 0.5;
          p.x += (p.vx + flutterX) * dt;
          p.y += p.vy * dt;

          // Smooth angular & flip damping
          p.vAngle = p.vAngle * Math.pow(0.97, dt) + Math.sin(p.swayPhase) * 0.0012 * dt;
          p.angle += p.vAngle * dt;
          p.vFlip = Math.max(0.015, p.vFlip * Math.pow(0.985, dt));
          p.flip += p.vFlip * dt;

          // Wrap horizontally if blown far off screen
          if (p.x < -50) p.x = width + 40;
          if (p.x > width + 50) p.x = -40;

          // Soft landing on the ground
          if (p.y >= p.groundY && p.vy > 0) {
            p.y = p.groundY;
            p.vy = 0;
            p.vx *= 0.4;
            p.vAngle *= 0.35;
            p.settled = true;
            p.settleTime = 0;
          }
        }

        if (p.kind === 'leaf') {
          drawLeaf(ctx, p);
        } else {
          drawPetal(ctx, p);
        }
      }

      // Replenish falling leaves/petals steadily so some are always gently drifting down
      if (activeAirCount < fallingTarget && Math.random() < 0.08 * dt) {
        particles.push(createParticle(width, height, 'top'));
      }

      // Gracefully fade out oldest settled leaves if ground pile gets too dense
      if (activeGroundCount > settledTarget + 16) {
        let oldestIdx = -1;
        let maxAge = -1;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (p.settled && !p.fadingOut && p.settleTime > maxAge) {
            maxAge = p.settleTime;
            oldestIdx = i;
          }
        }
        if (oldestIdx >= 0) {
          particles[oldestIdx].fadingOut = true;
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
    };
  }, [count, groundCount]);

  return (
    <canvas
      ref={canvasRef}
      className={`blossom-canvas ${className}`}
      aria-hidden="true"
    />
  );
}
