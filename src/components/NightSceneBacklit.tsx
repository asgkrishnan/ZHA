import React, { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  alpha: number;
}

const COLORS = {
  background: '#07241B',
  blossomColor: '#E8CC75',
  petalColor: '#F6F3EC',
  branchColor: '#0D3B2E',
  hazeColor: '#144B3B',
} as const;

export const NightSceneBacklit: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = rootRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = Math.max(1, container.clientWidth);
    let height = Math.max(1, container.clientHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const isMobile = window.innerWidth < 768;
    const flowerCount = isMobile ? 4500 : 7500;
    const petalCount = isMobile ? 55 : 90;

    // Precompute blossom coordinates in normalized [0..1] space along sweeping canopy arcs
    const flowerX = new Float32Array(flowerCount);
    const flowerY = new Float32Array(flowerCount);
    const flowerAlpha = new Float32Array(flowerCount);
    const flowerSize = new Float32Array(flowerCount);

    for (let i = 0; i < flowerCount; i++) {
      const t = Math.random();
      const canopy = i % 3;
      const baseX = canopy === 0 ? 0.12 + t * 0.72 : canopy === 1 ? 0.45 + t * 0.55 : t * 0.5;
      const baseY =
        canopy === 0
          ? 0.08 + Math.sin(t * Math.PI * 1.1) * 0.24
          : canopy === 1
            ? 0.14 + Math.cos(t * Math.PI * 0.9) * 0.22
            : 0.28 + Math.sin(t * Math.PI) * 0.26;

      const spread = (Math.random() - 0.5) * 0.24;
      const spreadY = (Math.random() - 0.5) * 0.18;
      flowerX[i] = Math.min(1, Math.max(0, baseX + spread));
      flowerY[i] = Math.min(0.88, Math.max(0, baseY + spreadY));
      flowerAlpha[i] = 0.12 + Math.random() * 0.48;
      flowerSize[i] = Math.random() < 0.15 ? 1.8 : 1.05;
    }

    const petals: Petal[] = Array.from({ length: petalCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: -0.35 - Math.random() * 0.55,
      vy: 0.35 + Math.random() * 0.65,
      size: 2.2 + Math.random() * 3.4,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.03,
      alpha: 0.25 + Math.random() * 0.55,
    }));

    const resize = () => {
      if (!container || !canvas) return;
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId = 0;
    let time = 0;

    const renderFrame = (animate: boolean) => {
      time += 0.015;

      // Background + subtle emerald moonlit haze
      ctx.fillStyle = COLORS.background;
      ctx.fillRect(0, 0, width, height);

      const hazeGrad = ctx.createRadialGradient(
        width * 0.72,
        height * 0.24,
        10,
        width * 0.72,
        height * 0.24,
        Math.max(width, height) * 0.65
      );
      hazeGrad.addColorStop(0, COLORS.hazeColor);
      hazeGrad.addColorStop(1, 'rgba(7, 36, 27, 0)');
      ctx.fillStyle = hazeGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle dark emerald canopy branches
      ctx.strokeStyle = COLORS.branchColor;
      ctx.lineCap = 'round';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(width * 0.04, height * 0.04);
      ctx.quadraticCurveTo(width * 0.36, height * 0.24, width * 0.78, height * 0.12);
      ctx.moveTo(width * 0.96, height * 0.08);
      ctx.quadraticCurveTo(width * 0.66, height * 0.28, width * 0.38, height * 0.36);
      ctx.stroke();

      // Golden blossom points
      ctx.fillStyle = COLORS.blossomColor;
      for (let i = 0; i < flowerCount; i++) {
        const pulse = animate
          ? 0.75 + 0.25 * Math.sin(time * 1.4 + (i % 31))
          : 1;
        ctx.globalAlpha = flowerAlpha[i] * pulse;
        const s = flowerSize[i];
        ctx.fillRect(flowerX[i] * width, flowerY[i] * height, s, s);
      }

      // Drifting ivory petals
      ctx.fillStyle = COLORS.petalColor;
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        if (animate) {
          p.x += p.vx + Math.sin(time + i) * 0.18;
          p.y += p.vy;
          p.rot += p.vRot;
          if (p.y > height + 10) {
            p.y = -10;
            p.x = Math.random() * width;
          }
          if (p.x < -10) {
            p.x = width + 10;
          }
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1;

      if (animate) {
        rafId = requestAnimationFrame(() => renderFrame(true));
      }
    };

    if (prefersReduced) {
      renderFrame(false);
    } else {
      rafId = requestAnimationFrame(() => renderFrame(true));
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      style={{
        minWidth: 0,
        minHeight: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
        }}
      />
    </div>
  );
};
