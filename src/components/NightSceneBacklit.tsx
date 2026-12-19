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
    const petalCount = isMobile ? 35 : 60;

    // Precompute normalized blossom coordinates along the right-side canopy (x: 0.48..1.0, y: 0.02..0.46)
    const flowerX = new Float32Array(flowerCount);
    const flowerY = new Float32Array(flowerCount);
    const flowerAlpha = new Float32Array(flowerCount);
    const flowerSize = new Float32Array(flowerCount);

    for (let i = 0; i < flowerCount; i++) {
      const t = Math.random();
      const branch = i % 3;
      const baseX =
        branch === 0
          ? 0.52 + t * 0.48
          : branch === 1
            ? 0.58 + t * 0.42
            : 0.66 + t * 0.34;
      const baseY =
        branch === 0
          ? 0.06 + Math.sin(t * Math.PI * 0.85) * 0.16
          : branch === 1
            ? 0.16 + Math.cos(t * Math.PI * 0.7) * 0.14
            : 0.24 + Math.sin(t * Math.PI * 0.9) * 0.15;

      const spreadX = (Math.random() - 0.5) * 0.16;
      const spreadY = (Math.random() - 0.5) * 0.14;
      flowerX[i] = Math.min(1, Math.max(0.48, baseX + spreadX));
      flowerY[i] = Math.min(0.46, Math.max(0.02, baseY + spreadY));
      flowerAlpha[i] = 0.14 + Math.random() * 0.52;
      flowerSize[i] = Math.random() < 0.16 ? 1.8 : 1.1;
    }

    const petals: Petal[] = Array.from({ length: petalCount }, () => ({
      x: width * (0.48 + Math.random() * 0.52),
      y: Math.random() * height,
      vx: -0.35 - Math.random() * 0.55,
      vy: 0.35 + Math.random() * 0.65,
      size: 2.2 + Math.random() * 3.2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.03,
      alpha: 0.28 + Math.random() * 0.52,
    }));

    // Offscreen canvas for one-time static tree, haze, and blossom bake
    const offscreen = document.createElement('canvas');
    const offCtx = offscreen.getContext('2d');

    const bakeStaticScene = () => {
      if (!offCtx) return;
      offscreen.width = Math.floor(width * dpr);
      offscreen.height = Math.floor(height * dpr);
      offCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // 1. Emerald background
      offCtx.fillStyle = COLORS.background;
      offCtx.fillRect(0, 0, width, height);

      // 2. Right-side moonlit haze
      const hazeGrad = offCtx.createRadialGradient(
        width * 0.78,
        height * 0.22,
        12,
        width * 0.78,
        height * 0.22,
        Math.max(width, height) * 0.52
      );
      hazeGrad.addColorStop(0, COLORS.hazeColor);
      hazeGrad.addColorStop(1, 'rgba(7, 36, 27, 0)');
      offCtx.fillStyle = hazeGrad;
      offCtx.fillRect(0, 0, width, height);

      // 3. Curved branches anchored along top-right / right edge
      offCtx.strokeStyle = COLORS.branchColor;
      offCtx.lineCap = 'round';
      offCtx.lineWidth = 4.5;
      offCtx.beginPath();
      offCtx.moveTo(width * 1.0, height * 0.05);
      offCtx.quadraticCurveTo(width * 0.78, height * 0.14, width * 0.52, height * 0.1);
      offCtx.moveTo(width * 1.0, height * 0.18);
      offCtx.quadraticCurveTo(width * 0.8, height * 0.28, width * 0.58, height * 0.24);
      offCtx.moveTo(width * 0.96, height * 0.02);
      offCtx.quadraticCurveTo(width * 0.84, height * 0.32, width * 0.68, height * 0.4);
      offCtx.stroke();

      // 4. Baked golden blossoms
      offCtx.fillStyle = COLORS.blossomColor;
      for (let i = 0; i < flowerCount; i++) {
        offCtx.globalAlpha = flowerAlpha[i];
        const s = flowerSize[i];
        offCtx.fillRect(flowerX[i] * width, flowerY[i] * height, s, s);
      }
      offCtx.globalAlpha = 1;
    };

    const resize = () => {
      if (!container || !canvas) return;
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bakeStaticScene();
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId = 0;
    let isVisible = true;
    let time = 0;

    const drawPetalsAndComposite = (animate: boolean) => {
      time += 0.015;

      // Blit pre-baked background, haze, branches, and blossoms in 1 call
      ctx.drawImage(offscreen, 0, 0, width, height);

      // Draw drifting ivory petals
      ctx.fillStyle = COLORS.petalColor;
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        if (animate) {
          p.x += p.vx + Math.sin(time + i) * 0.16;
          p.y += p.vy;
          p.rot += p.vRot;
          if (p.y > height + 10) {
            p.y = -10;
            p.x = width * (0.48 + Math.random() * 0.52);
          }
          if (p.x < width * 0.25) {
            p.x = width + 8;
            p.y = Math.random() * height * 0.65;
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
    };

    const tick = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      drawPetalsAndComposite(true);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!prefersReduced && isVisible && rafId === 0) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    // Pause rAF whenever Hero (#top) is scrolled out of view
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    if (prefersReduced) {
      drawPetalsAndComposite(false);
    } else {
      startLoop();
    }

    return () => {
      stopLoop();
      io.disconnect();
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
