import React, { useEffect, useState } from 'react';

interface SplashPreloaderProps {
  onComplete: () => void;
}

export const SplashPreloader: React.FC<SplashPreloaderProps> = ({ onComplete }) => {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onComplete();
      return;
    }

    const exitTimer = window.setTimeout(() => setExiting(true), 4450);
    const doneTimer = window.setTimeout(() => onComplete(), 5050);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setExiting(true);
    window.setTimeout(onComplete, 260);
  };

  return (
    <div
      role="status"
      aria-label="Loading Zha Aesthetic Salon"
      className={`splash-curtain ${exiting ? 'splash-curtain-exit' : ''}`}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        background:
          'radial-gradient(circle at 50% 45%, #071e16 0%, #03100b 52%, #000000 100%)',
        display: 'grid',
        placeItems: 'center',
        padding: '20px',
        overflow: 'hidden',
      }}
    >
      {/* Beat 1: Converging Mirror-Arch & Silk-Strand Light Beams */}
      <svg
        className="splash-beams-svg"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="beamGoldL" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="rgba(201,164,107,0)" />
            <stop offset="60%" stopColor="rgba(209,175,121,0.55)" />
            <stop offset="100%" stopColor="#F5DFB5" />
          </linearGradient>
          <linearGradient id="beamGoldR" x1="100%" y1="50%" x2="0%" y2="50%">
            <stop offset="0%" stopColor="rgba(201,164,107,0)" />
            <stop offset="60%" stopColor="rgba(209,175,121,0.55)" />
            <stop offset="100%" stopColor="#F5DFB5" />
          </linearGradient>
        </defs>

        <path
          className="splash-beam-track"
          d="M -40 220 C 200 220, 320 265, 470 300"
          stroke="rgba(209, 175, 121, 0.2)"
        />
        <path
          className="splash-beam-hot"
          d="M -40 220 C 200 220, 320 265, 470 300"
          stroke="url(#beamGoldL)"
        />

        <path
          className="splash-beam-track"
          d="M 1240 380 C 1000 380, 880 335, 730 300"
          stroke="rgba(209, 175, 121, 0.2)"
        />
        <path
          className="splash-beam-hot splash-beam-delay"
          d="M 1240 380 C 1000 380, 880 335, 730 300"
          stroke="url(#beamGoldR)"
        />

        <path
          className="splash-beam-track splash-arch-draw"
          d="M 180 560 Q 600 40 1020 560"
          stroke="rgba(209, 175, 121, 0.14)"
        />
      </svg>

      <button type="button" onClick={handleSkip} className="splash-skip-btn">
        Skip Intro &rarr;
      </button>

      {/* Center Stage: Exact ZHA Crest Image + Laser Ring + Mirror Sheen */}
      <div className="splash-center-stack">
        <div className="crest-wrap">
          <div className="crest-ambient-halo" aria-hidden="true" />

          {/* Laser-Draw Outer Ring Guide */}
          <svg viewBox="0 0 320 320" className="crest-guide-svg" aria-hidden="true">
            <circle cx="160" cy="160" r="144" className="guide-ring-outer" />
            <circle cx="160" cy="160" r="96" className="guide-ring-inner" />
          </svg>

          {/* Exact Crest Image: Stage 1 Center "ழ" Reveal -> Stage 2 Full Crest Radial Wipe */}
          <div className="exact-crest-inner-reveal">
            <img
              src="/zha-crest-logo.png?v=7"
              alt="Zha Aesthetic Salon Unisex"
              className="exact-crest-img"
            />
          </div>

          <div className="exact-crest-full-reveal">
            <img
              src="/zha-crest-logo.png?v=7"
              alt=""
              aria-hidden="true"
              className="exact-crest-img"
            />
          </div>

          {/* Diagonal Mirror Sheen Sweep */}
          <div className="crest-sheen-mask" aria-hidden="true">
            <div className="crest-sheen-bar" />
          </div>
        </div>

        <div className="splash-tagline">
          HAIR <span className="dot">&bull;</span> SKIN <span className="dot">&bull;</span> BRIDAL <span className="dot">&bull;</span> MOHANUR
        </div>

        <div className="splash-progress-track" aria-hidden="true">
          <div className="splash-progress-fill" />
        </div>
      </div>

      <style>{`
        .splash-curtain {
          opacity: 1;
          transform: translateY(0);
          transition: opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1),
                      transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .splash-curtain-exit {
          opacity: 0;
          transform: translateY(-18px) scale(1.02);
          pointer-events: none;
        }

        .splash-skip-btn {
          position: absolute;
          top: 18px;
          right: 18px;
          z-index: 10;
          padding: 8px 16px;
          border-radius: 999px;
          border: 1px solid rgba(209, 175, 121, 0.4);
          background: rgba(7, 36, 27, 0.72);
          backdrop-filter: blur(10px);
          color: #D1AF79;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .splash-skip-btn:hover {
          background: rgba(209, 175, 121, 0.18);
          transform: translateY(-1px);
        }

        /* Beat 1: Beams */
        .splash-beams-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }
        .splash-beam-track {
          fill: none;
          stroke-width: 1.3;
          stroke-dasharray: 820;
          stroke-dashoffset: 820;
          animation: zhaTraceIn 1.35s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .splash-arch-draw {
          animation-duration: 1.8s;
          animation-delay: 0.2s;
        }
        .splash-beam-hot {
          fill: none;
          stroke-width: 2.6;
          stroke-linecap: round;
          stroke-dasharray: 130 820;
          stroke-dashoffset: 950;
          filter: drop-shadow(0 0 8px #D1AF79) drop-shadow(0 0 18px rgba(209,175,121,0.65));
          animation: zhaBeamSweep 1.35s ease-in-out forwards;
        }
        .splash-beam-delay {
          animation-delay: 0.14s;
        }

        /* Center Crest */
        .splash-center-stack {
          position: relative;
          z-index: 4;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 16px;
        }
        .crest-wrap {
          position: relative;
          width: min(265px, 72vw);
          aspect-ratio: 1 / 1;
          display: grid;
          place-items: center;
        }
        .crest-ambient-halo {
          position: absolute;
          inset: 8%;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(209, 175, 121, 0.22) 0%, transparent 68%);
          opacity: 0;
          animation: fadeInSimple 1s ease 1.4s forwards;
        }

        .crest-guide-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 2;
        }
        .guide-ring-outer, .guide-ring-inner {
          fill: none;
          stroke: rgba(209, 175, 121, 0.65);
          stroke-linecap: round;
          filter: drop-shadow(0 0 8px rgba(209, 175, 121, 0.6));
        }
        .guide-ring-outer {
          stroke-width: 1.5;
          stroke-dasharray: 910;
          stroke-dashoffset: 910;
          animation: zhaTraceIn 1.15s cubic-bezier(0.22, 1, 0.36, 1) 0.9s forwards,
                     guideFadeOut 0.7s ease 2.9s forwards;
        }
        .guide-ring-inner {
          stroke-width: 1.2;
          stroke-dasharray: 610;
          stroke-dashoffset: 610;
          animation: zhaTraceIn 1.0s cubic-bezier(0.22, 1, 0.36, 1) 0.7s forwards,
                     guideFadeOut 0.7s ease 2.7s forwards;
        }

        /* Exact Crest Staged Reveal (preserves exact font & antique gold color) */
        .exact-crest-inner-reveal,
        .exact-crest-full-reveal {
          position: absolute;
          inset: 0;
          display: grid;
          place-items: center;
          filter: drop-shadow(0 0 18px rgba(209, 175, 121, 0.25));
        }
        .exact-crest-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          user-select: none;
        }
        /* Beat 2: Center Tamil "ழ" emerges first inside inner circle */
        .exact-crest-inner-reveal {
          clip-path: circle(0% at 50% 50%);
          opacity: 0;
          animation:
            innerCrestReveal 1.05s cubic-bezier(0.22, 1, 0.36, 1) 1.25s forwards;
        }
        /* Beat 3: Full Crest ("Zha Aesthetic Salon", "Unisex", filigree) expands outward */
        .exact-crest-full-reveal {
          clip-path: circle(22% at 50% 50%);
          opacity: 0;
          animation:
            fullCrestExpand 1.25s cubic-bezier(0.22, 1, 0.36, 1) 2.25s forwards;
        }

        .crest-sheen-mask {
          position: absolute;
          inset: 2%;
          border-radius: 50%;
          overflow: hidden;
          pointer-events: none;
          z-index: 6;
        }
        .crest-sheen-bar {
          position: absolute;
          top: -20%;
          left: -75%;
          width: 48%;
          height: 140%;
          background: linear-gradient(
            105deg,
            transparent 20%,
            rgba(255, 244, 214, 0.35) 50%,
            transparent 80%
          );
          transform: skewX(-18deg);
          animation: sheenSweep 0.95s cubic-bezier(0.22, 1, 0.36, 1) 3.25s forwards;
        }

        .splash-tagline {
          font-size: 0.76rem;
          font-weight: 700;
          letter-spacing: 0.24em;
          color: #D1AF79;
          text-transform: uppercase;
          text-align: center;
          opacity: 0;
          transform: translateY(8px);
          animation: tagSlideUp 0.65s ease 3.0s forwards;
        }
        .splash-tagline .dot {
          color: #FFF4CC;
          margin: 0 4px;
        }

        .splash-progress-track {
          width: 170px;
          height: 2px;
          border-radius: 99px;
          background: rgba(209, 175, 121, 0.18);
          overflow: hidden;
          opacity: 0;
          animation: fadeInSimple 0.4s ease 0.4s forwards;
        }
        .splash-progress-fill {
          height: 100%;
          width: 0%;
          background: linear-gradient(90deg, #9F7C49, #F5DFB5);
          animation: progressFill 4.4s linear forwards;
        }

        @keyframes zhaTraceIn { to { stroke-dashoffset: 0; } }
        @keyframes guideFadeOut { to { opacity: 0; } }
        @keyframes zhaBeamSweep {
          0% { stroke-dashoffset: 950; opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { stroke-dashoffset: -130; opacity: 0; }
        }
        @keyframes innerCrestReveal {
          0% { clip-path: circle(0% at 50% 50%); opacity: 0; transform: scale(0.92); }
          40% { opacity: 1; }
          100% { clip-path: circle(24% at 50% 50%); opacity: 1; transform: scale(1); }
        }
        @keyframes fullCrestExpand {
          0% { clip-path: circle(22% at 50% 50%); opacity: 0.2; }
          30% { opacity: 1; }
          100% { clip-path: circle(72% at 50% 50%); opacity: 1; }
        }
        @keyframes fadeInSimple { to { opacity: 1; } }
        @keyframes sheenSweep { to { left: 135%; } }
        @keyframes tagSlideUp { to { opacity: 1; transform: translateY(0); } }
        @keyframes progressFill { to { width: 100%; } }
      `}</style>
    </div>
  );
};
