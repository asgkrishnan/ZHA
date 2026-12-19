import React, { useRef, useState } from 'react';
import { Expand, Sparkles } from 'lucide-react';
import { INTERIOR_ZONES } from '../data/salonData';

interface InteriorZonesProps {
  onOpenLightbox: (index: number) => void;
}

export const InteriorZones: React.FC<InteriorZonesProps> = ({
  onOpenLightbox,
}) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el || el.clientWidth === 0) return;
    const firstCard = el.querySelector<HTMLElement>('.zone-card');
    const step = firstCard ? firstCard.offsetWidth + 14 : el.clientWidth * 0.8;
    const nextIdx = Math.min(
      INTERIOR_ZONES.length - 1,
      Math.max(0, Math.round(el.scrollLeft / Math.max(1, step)))
    );
    setActiveIndex(nextIdx);
  };

  const scrollToZone = (idx: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>('.zone-card');
    const target = cards[idx];
    if (target) {
      el.scrollTo({ left: target.offsetLeft, behavior: 'smooth' });
      setActiveIndex(idx);
    }
  };

  return (
    <section
      id="zones"
      className="section-pad"
      style={{
        background:
          'linear-gradient(180deg, rgba(13, 59, 46, 0.25) 0%, rgba(7, 36, 27, 0.95) 100%)',
        borderTop: '1px solid rgba(212, 175, 55, 0.14)',
      }}
    >
      <div className="container">
        <div style={{ marginBottom: '42px' }}>
          <span className="eyebrow">
            <Sparkles size={13} />
            Inside Our Mohanur Studio
          </span>
          <h2 className="section-heading">Four Dedicated Luxury Zones</h2>
          <p className="section-sub">
            Every corner of Zha Aesthetic Salon is designed around comfort, privacy,
            and clinical precision — tap any photo to inspect it fullscreen.
          </p>
        </div>

        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="zones-grid"
        >
          {INTERIOR_ZONES.map((zone, idx) => (
            <article
              key={zone.id}
              onMouseMove={handleMouseMove}
              className="luxury-card gold-spotlight-card gsap-reveal zone-card"
              style={{
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
              }}
            >
              <button
                type="button"
                aria-label={`Inspect ${zone.title} photo`}
                onClick={() => onOpenLightbox(idx)}
                className="arch-frame"
                style={{
                  padding: '4px',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left',
                  width: '100%',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                <div className="arch-frame-inner" style={{ aspectRatio: '4 / 3' }}>
                  <img src={zone.image} alt={zone.title} loading="lazy" />
                  <span
                    style={{
                      position: 'absolute',
                      top: '14px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      padding: '4px 12px',
                      borderRadius: '999px',
                      background: 'rgba(7, 36, 27, 0.86)',
                      border: '1px solid rgba(232, 204, 117, 0.45)',
                      color: 'var(--gold-light)',
                      fontSize: '0.68rem',
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {zone.badge}
                  </span>
                  <span
                    style={{
                      position: 'absolute',
                      right: '12px',
                      bottom: '12px',
                      width: '32px',
                      height: '32px',
                      borderRadius: '999px',
                      background: 'rgba(7, 36, 27, 0.85)',
                      border: '1px solid rgba(232, 204, 117, 0.45)',
                      color: 'var(--gold-light)',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <Expand size={14} />
                  </span>
                </div>
              </button>

              <div
                style={{
                  paddingInline: '4px',
                  paddingBottom: '4px',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                <div
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    color: 'var(--gold-light)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    marginBottom: '4px',
                  }}
                >
                  {zone.subtitle}
                </div>
                <h3
                  className="font-serif"
                  style={{
                    margin: '0 0 8px',
                    fontSize: '1.5rem',
                    fontWeight: 600,
                    color: 'var(--ivory)',
                    lineHeight: 1.18,
                  }}
                >
                  {zone.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.9rem',
                    color: 'var(--ivory-muted)',
                    lineHeight: 1.6,
                  }}
                >
                  {zone.description}
                </p>
              </div>
            </article>
          ))}
        </div>
        {/* Mobile Swipe Controls: 1/4 Dots + Hint */}
        <div className="zones-mobile-controls">
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
            {INTERIOR_ZONES.map((zone, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={zone.id}
                  type="button"
                  aria-label={`View zone ${idx + 1}: ${zone.title}`}
                  onClick={() => scrollToZone(idx)}
                  style={{
                    width: isActive ? '22px' : '7px',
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
                marginLeft: '6px',
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'var(--gold-light)',
              }}
            >
              {activeIndex + 1} / {INTERIOR_ZONES.length}
            </span>
          </div>

          <span
            style={{
              fontSize: '0.76rem',
              fontWeight: 600,
              color: 'var(--ivory-subtle)',
              letterSpacing: '0.04em',
            }}
          >
            Swipe zones →
          </span>
        </div>
      </div>

      <style>{`
        .zones-grid {
          display: flex;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          gap: 14px;
          padding-bottom: 6px;
          scrollbar-width: none;
          -webkit-overflow-scrolling: touch;
        }
        .zones-grid::-webkit-scrollbar {
          display: none;
        }
        .zone-card {
          flex: 0 0 80%;
          scroll-snap-align: start;
        }
        .zones-mobile-controls {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-top: 14px;
        }
        @media (min-width: 720px) {
          .zones-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 28px;
            overflow-x: visible;
            scroll-snap-type: none;
            padding-bottom: 0;
          }
          .zone-card {
            flex: initial;
            scroll-snap-align: initial;
          }
          .zones-mobile-controls {
            display: none;
          }
        }
      `}</style>
    </section>
  );
};
