import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CalendarCheck, ChevronLeft, ChevronRight, Clock, Star } from 'lucide-react';
import { QuickFinderGoal, ServiceItem } from '../data/salonData';

interface ServiceCoverflowCarouselProps {
  services: ServiceItem[];
  activeGoal: QuickFinderGoal | null;
  onBookService: (serviceName: string) => void;
}

const ACTIVE_W = 265;
const ACTIVE_H = 300;
const REST_W = 115;
const REST_H = 230;
const GAP = 14;
const ARROW_SIZE = 38;

/**
 * Shortest wrapped signed offset from `pos` to `index` in [-n/2, n/2].
 */
function relOf(index: number, pos: number, n: number): number {
  if (n <= 1) return 0;
  let r = (((index - pos) % n) + n) % n;
  if (r > n / 2) r -= n;
  return r;
}

/**
 * Smooth blend factor in [0, 1]: 1 when centered (|rel| === 0), 0 when |rel| >= 1.
 */
function blendForRel(rel: number): number {
  const d = Math.min(1, Math.abs(rel));
  return 1 - d * d * (3 - 2 * d);
}

/**
 * Horizontal center offset for a given wrapped relative position `rel`.
 */
function xForRel(rel: number): number {
  if (Math.abs(rel) < 0.0001) return 0;
  const sign = rel < 0 ? -1 : 1;
  const abs = Math.abs(rel);
  const firstStep = ACTIVE_W / 2 + GAP + REST_W / 2;
  if (abs <= 1) {
    return sign * abs * firstStep;
  }
  return sign * (firstStep + (abs - 1) * (REST_W + GAP));
}

export const ServiceCoverflowCarousel: React.FC<ServiceCoverflowCarouselProps> = ({
  services,
  activeGoal,
  onBookService,
}) => {
  const n = services.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const targetPosRef = useRef(0);
  const currentPosRef = useRef(0);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const rafRef = useRef<number>(0);

  const applyTransforms = useCallback(
    (pos: number) => {
      for (let i = 0; i < n; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        const rel = relOf(i, pos, n);
        const absRel = Math.abs(rel);
        const blend = blendForRel(rel);

        const w = REST_W + (ACTIVE_W - REST_W) * blend;
        const h = REST_H + (ACTIVE_H - REST_H) * blend;
        const x = xForRel(rel);
        const rotateY = Math.max(-28, Math.min(28, -rel * 16));
        const opacity = absRel > 2.2 ? 0 : 0.58 + 0.42 * blend;
        const zIndex = Math.round(50 - absRel * 10);

        el.style.width = `${w}px`;
        el.style.height = `${h}px`;
        el.style.opacity = `${opacity}`;
        el.style.zIndex = `${zIndex}`;
        el.style.pointerEvents = absRel > 2.2 ? 'none' : 'auto';
        el.style.transform = `translate3d(${x}px, 0, 0) translate(-50%, -50%) perspective(900px) rotateY(${rotateY}deg)`;
      }
    },
    [n]
  );

  // Reset to index 0 whenever the service list changes (e.g. tab switch)
  useEffect(() => {
    setActiveIndex(0);
    targetPosRef.current = 0;
    currentPosRef.current = 0;
    applyTransforms(0);
  }, [services, applyTransforms]);

  // Smooth rAF interpolation loop
  useEffect(() => {
    let running = true;
    const tick = () => {
      if (!running) return;
      const diff = targetPosRef.current - currentPosRef.current;
      if (Math.abs(diff) > 0.001) {
        currentPosRef.current += diff * 0.16;
      } else {
        currentPosRef.current = targetPosRef.current;
      }
      applyTransforms(currentPosRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
    };
  }, [applyTransforms]);

  const stepBy = useCallback(
    (delta: number) => {
      if (n <= 1) return;
      targetPosRef.current += delta;
      const normalized = ((Math.round(targetPosRef.current) % n) + n) % n;
      setActiveIndex(normalized);
    },
    [n]
  );

  const goToIndex = useCallback(
    (index: number) => {
      if (n <= 1) return;
      const rel = relOf(index, targetPosRef.current, n);
      targetPosRef.current += rel;
      setActiveIndex(index);
    },
    [n]
  );

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || n <= 1) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 32 && Math.abs(dx) > Math.abs(dy)) {
      stepBy(dx < 0 ? 1 : -1);
    }
  };

  return (
    <div
      className="coverflow-mobile-only"
      style={{ position: 'relative', zIndex: 1, isolation: 'isolate' }}
    >
      <div
        className="coverflow-stage"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{
          position: 'relative',
          width: '100%',
          height: `${ACTIVE_H + 16}px`,
          overflow: 'hidden',
          touchAction: 'pan-y',
        }}
      >
        {services.map((service, idx) => {
          const isActive = idx === activeIndex;
          const isRecommended =
            activeGoal !== null && activeGoal.recommendedIds.includes(service.id);

          return (
            <article
              key={service.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onClick={() => {
                if (!isActive) goToIndex(idx);
              }}
              className="luxury-card"
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: `${ACTIVE_W}px`,
                height: `${ACTIVE_H}px`,
                padding: isActive ? '16px' : '12px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                overflow: 'hidden',
                cursor: isActive ? 'default' : 'pointer',
                borderColor: isRecommended || isActive
                  ? 'rgba(232, 204, 117, 0.72)'
                  : 'rgba(212, 175, 55, 0.24)',
                boxShadow: isActive
                  ? '0 18px 40px rgba(0, 0, 0, 0.5), 0 0 24px rgba(212, 175, 55, 0.16)'
                  : '0 10px 24px rgba(0, 0, 0, 0.35)',
                willChange: 'transform, width, height, opacity',
              }}
            >
              <div style={{ minWidth: 0, overflow: 'hidden' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '6px',
                    flexWrap: 'wrap',
                    marginBottom: '8px',
                  }}
                >
                  <span
                    style={{
                      padding: '3px 8px',
                      borderRadius: '999px',
                      background: 'rgba(212, 175, 55, 0.16)',
                      border: '1px solid rgba(212, 175, 55, 0.38)',
                      color: 'var(--gold-light)',
                      fontSize: '0.66rem',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {service.badge}
                  </span>

                  {isActive && service.duration && (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '3px',
                        fontSize: '0.68rem',
                        color: 'var(--ivory-subtle)',
                        fontWeight: 600,
                      }}
                    >
                      <Clock size={10} color="var(--gold-light)" />
                      <span>{service.duration}</span>
                    </span>
                  )}
                </div>

                {isActive && service.isPopular && (
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '2px 8px',
                      marginBottom: '6px',
                      borderRadius: '999px',
                      background: 'rgba(232, 204, 117, 0.18)',
                      border: '1px solid rgba(232, 204, 117, 0.5)',
                      color: 'var(--gold-light)',
                      fontSize: '0.64rem',
                      fontWeight: 700,
                    }}
                  >
                    <Star size={9} fill="currentColor" />
                    <span>Client Favorite</span>
                  </div>
                )}

                <h3
                  className="font-serif"
                  style={{
                    margin: '0 0 6px',
                    fontSize: isActive ? '1.35rem' : '1.02rem',
                    fontWeight: 600,
                    color: 'var(--ivory)',
                    lineHeight: 1.15,
                    display: '-webkit-box',
                    WebkitLineClamp: isActive ? 2 : 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {service.name}
                </h3>

                {isActive && (
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.82rem',
                      color: 'var(--ivory-muted)',
                      lineHeight: 1.45,
                      display: '-webkit-box',
                      WebkitLineClamp: 5,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {service.description}
                  </p>
                )}
              </div>

              {isActive && (
                <button
                  type="button"
                  className="btn-gold"
                  onClick={(e) => {
                    e.stopPropagation();
                    onBookService(service.name);
                  }}
                  style={{
                    width: '100%',
                    padding: '9px 14px',
                    fontSize: '0.82rem',
                  }}
                >
                  <CalendarCheck size={14} />
                  <span>Book This Service</span>
                </button>
              )}
            </article>
          );
        })}

        {/* Bottom Controls: < > Arrows next to 1 / N Dot Indicators */}
      </div>

      {n > 1 && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            marginTop: '10px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              aria-label="Previous service"
              onClick={() => stepBy(-1)}
              style={{
                width: `${ARROW_SIZE}px`,
                height: `${ARROW_SIZE}px`,
                borderRadius: '50%',
                background: '#07241B',
                border: '1px solid #E8CC75',
                color: '#E8CC75',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
                flexShrink: 0,
                boxShadow: '0 6px 14px rgba(0, 0, 0, 0.4)',
              }}
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              aria-label="Next service"
              onClick={() => stepBy(1)}
              style={{
                width: `${ARROW_SIZE}px`,
                height: `${ARROW_SIZE}px`,
                borderRadius: '50%',
                background: '#07241B',
                border: '1px solid #E8CC75',
                color: '#E8CC75',
                display: 'grid',
                placeItems: 'center',
                cursor: 'pointer',
                flexShrink: 0,
                boxShadow: '0 6px 14px rgba(0, 0, 0, 0.4)',
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {services.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={service.id}
                  type="button"
                  aria-label={`View treatment ${idx + 1}: ${service.name}`}
                  onClick={() => goToIndex(idx)}
                  style={{
                    width: isActive ? '18px' : '7px',
                    height: '7px',
                    padding: 0,
                    border: 'none',
                    borderRadius: '999px',
                    background: isActive
                      ? 'var(--gold-light)'
                      : 'rgba(246, 243, 236, 0.28)',
                    cursor: 'pointer',
                    transition: 'width 0.2s ease, background-color 0.2s ease',
                  }}
                />
              );
            })}
            <span
              style={{
                marginLeft: '4px',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'var(--gold-light)',
                whiteSpace: 'nowrap',
              }}
            >
              {activeIndex + 1} / {n}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
