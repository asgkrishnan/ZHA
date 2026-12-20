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
  color: string;
}

const COLORS = {
  background: '#07241B',
  branchBase: '#134E3C',
  branchHighlight: 'rgba(212, 175, 55, 0.42)',
  blossomColor: '#E8CC75',
  blossomAccent: '#F6F3EC',
  petalIvory: '#F6F3EC',
  petalGold: '#E8CC75',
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
    const clusterCount = isMobile ? 420 : 680;
    const petalCount = isMobile ? 35 : 55;

    // Precompute clustered circular blossom coordinates along top-right / right branches (x: 0.48..1.0, y: 0.02..0.46)
    const blossomX = new Float32Array(clusterCount);
    const blossomY = new Float32Array(clusterCount);
    const blossomR = new Float32Array(clusterCount);
    const blossomAlpha = new Float32Array(clusterCount);
    const blossomAccent = new Uint8Array(clusterCount);

    for (let i = 0; i < clusterCount; i++) {
      const t = Math.random();
      const branch = i % 3;
      const cx =
        branch === 0
          ? 0.52 + t * 0.48
          : branch === 1
            ? 0.58 + t * 0.42
            : 0.68 + t * 0.32;
      const cy =
        branch === 0
          ? 0.06 + Math.sin(t * Math.PI * 0.85) * 0.14
          : branch === 1
            ? 0.16 + Math.cos(t * Math.PI * 0.7) * 0.12
            : 0.24 + Math.sin(t * Math.PI * 0.9) * 0.14;

      const spreadX = (Math.random() - 0.5) * 0.11;
      const spreadY = (Math.random() - 0.5) * 0.09;
      blossomX[i] = Math.min(0.99, Math.max(0.48, cx + spreadX));
      blossomY[i] = Math.min(0.46, Math.max(0.02, cy + spreadY));
      blossomR[i] = 2.0 + Math.random() * 1.5; // 2.0px to 3.5px soft circular blossoms
      blossomAlpha[i] = 0.45 + Math.random() * 0.48;
      blossomAccent[i] = i % 6 === 0 ? 1 : 0;
    }

    const petals: Petal[] = Array.from({ length: petalCount }, (_, idx) => ({
      x: width * (0.48 + Math.random() * 0.52),
      y: Math.random() * height,
      vx: -0.35 - Math.random() * 0.5,
      vy: 0.35 + Math.random() * 0.6,
      size: 2.4 + Math.random() * 3.0,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.03,
      alpha: 0.38 + Math.random() * 0.48,
      color: idx % 3 === 0 ? COLORS.petalGold : COLORS.petalIvory,
    }));

    // Offscreen canvas for one-time static tree, haze, and blossom bake
    const offscreen = document.createElement('canvas');
    const offCtx = offscreen.getContext('2d');

    const drawBranchStroke = (
      targetCtx: CanvasRenderingContext2D,
      strokeStyle: string,
      lineWidth: number,
      offsetY: number
    ) => {
      targetCtx.strokeStyle = strokeStyle;
      targetCtx.lineCap = 'round';
      targetCtx.lineWidth = lineWidth;
      targetCtx.beginPath();
      // Main bough sweeping from top-right
      targetCtx.moveTo(width * 1.0, height * 0.06 + offsetY);
      targetCtx.quadraticCurveTo(
        width * 0.78,
        height * 0.16 + offsetY,
        width * 0.52,
        height * 0.1 + offsetY
      );
      // Mid-right bough
      targetCtx.moveTo(width * 1.0, height * 0.19 + offsetY);
      targetCtx.quadraticCurveTo(
        width * 0.8,
        height * 0.3 + offsetY,
        width * 0.58,
        height * 0.24 + offsetY
      );
      // Upper-right dipping twig
      targetCtx.moveTo(width * 0.96, height * 0.02 + offsetY);
      targetCtx.quadraticCurveTo(
        width * 0.84,
        height * 0.32 + offsetY,
        width * 0.68,
        height * 0.4 + offsetY
      );
      targetCtx.stroke();
    };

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
        14,
        width * 0.78,
        height * 0.22,
        Math.max(width, height) * 0.5
      );
      hazeGrad.addColorStop(0, COLORS.hazeColor);
      hazeGrad.addColorStop(1, 'rgba(7, 36, 27, 0)');
      offCtx.fillStyle = hazeGrad;
      offCtx.fillRect(0, 0, width, height);

      // 3. Rich dark-emerald branches + subtle gold highlight stroke
      drawBranchStroke(offCtx, COLORS.branchBase, 7, 0);
      drawBranchStroke(offCtx, COLORS.branchHighlight, 2.2, -2);

      // 4. Baked 2px-3.5px circular Champagne Gold & Ivory blossoms
      for (let i = 0; i < clusterCount; i++) {
        offCtx.globalAlpha = blossomAlpha[i];
        offCtx.fillStyle =
          blossomAccent[i] === 1 ? COLORS.blossomAccent : COLORS.blossomColor;
        offCtx.beginPath();
        offCtx.arc(
          blossomX[i] * width,
          blossomY[i] * height,
          blossomR[i],
          0,
          Math.PI * 2
        );
        offCtx.fill();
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

      // Draw drifting ivory-gold petals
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
          if (p.x < width * 0.28) {
            p.x = width + 8;
            p.y = Math.random() * height * 0.65;
          }
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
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
