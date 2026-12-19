import React from 'react';
import { CalendarCheck, Car, Crown, Expand, Sparkles } from 'lucide-react';
import { HexLedAccent } from './HexLedAccent';

interface BridalAestheticSpotlightProps {
  onBookService: (serviceName: string) => void;
  onOpenLightbox: (index: number) => void;
}

export const BridalAestheticSpotlight: React.FC<BridalAestheticSpotlightProps> = ({
  onBookService,
  onOpenLightbox,
}) => {
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };
  return (
    <section
      id="spotlight"
      className="section-pad"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background:
          'linear-gradient(180deg, rgba(7, 36, 27, 0.96) 0%, rgba(13, 59, 46, 0.45) 50%, rgba(7, 36, 27, 0.98) 100%)',
        borderTop: '1px solid rgba(212, 175, 55, 0.16)',
        borderBottom: '1px solid rgba(212, 175, 55, 0.16)',
      }}
    >
      <HexLedAccent className="spotlight-hex" opacity={0.14} />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ marginBottom: '40px' }}>
          <span className="eyebrow">
            <Crown size={14} />
            Signature Experiences
          </span>
          <h2 className="section-heading">
            Bridal Artistry, Clinical Skin &amp; Kids&apos; Luxury
          </h2>
          <p className="section-sub">
            From high-definition South Indian bridal transformations and advanced
            skin machines to Mohanur&apos;s favourite Black SUV Car styling chair for kids.
          </p>
        </div>

        <div className="spotlight-grid">
          {/* Spotlight 1: HD Bridal + Advanced Aesthetic Machines (ZHA4.webp) */}
          <article
            onMouseMove={handleMouseMove}
            className="luxury-card gold-spotlight-card gsap-reveal"
            style={{
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              gap: '22px',
              height: '100%',
            }}
          >
            <button
              type="button"
              aria-label="Inspect Aesthetic Skin Equipment & Lounge photo"
              onClick={() => onOpenLightbox(3)}
              className="arch-frame"
              style={{
                padding: '4px',
                border: 'none',
                cursor: 'pointer',
                width: '100%',
                position: 'relative',
                zIndex: 1,
              }}
            >
              <div className="arch-frame-inner" style={{ aspectRatio: '16 / 10' }}>
                <img
                  src="/images/ZHA4.webp"
                  alt="Zha Aesthetic Salon clinical skin machines and luxury guest lounge"
                  loading="lazy"
                />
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

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
              <span className="eyebrow">
                <Sparkles size={13} />
                HD Bridal &amp; Aesthetic Clinic
              </span>
              <h3
                className="font-serif"
                style={{
                  margin: 0,
                  fontSize: '1.85rem',
                  fontWeight: 600,
                  color: 'var(--ivory)',
                  lineHeight: 1.15,
                }}
              >
                Bridal Glow &amp; Advanced Skin Machines
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.94rem',
                  color: 'var(--ivory-muted)',
                  lineHeight: 1.65,
                }}
              >
                Prepare for your wedding or reception with our HD Bridal Makeup,
                Pre-Bridal Rituals, Hydra-Facial vortex machines, and targeted laser
                aesthetic treatments — paired with a quiet, cushioned guest lounge.
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '10px',
                  paddingTop: '6px',
                  marginTop: 'auto',
                }}
              >
                <button
                  type="button"
                  className="btn-gold"
                  onClick={() => onBookService('HD Bridal Makeup')}
                >
                  <CalendarCheck size={16} />
                  <span>Book Bridal Consultation</span>
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => onBookService('Hydra-Facial & Skin Machines')}
                >
                  <span>Book Skin Assessment</span>
                </button>
              </div>
            </div>
          </article>

          {/* Spotlight 2: Kids' SUV Car Chair Callout (ZHA1.webp) */}
          <article
            onMouseMove={handleMouseMove}
            className="luxury-card gold-spotlight-card gsap-reveal"
            style={{
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              gap: '22px',
              height: '100%',
            }}
          >
            <button
              type="button"
              aria-label="Inspect Black SUV Car Styling Chair photo"
              onClick={() => onOpenLightbox(0)}
              className="arch-frame"
              style={{
                padding: '4px',
                border: 'none',
                cursor: 'pointer',
                width: '100%',
                position: 'relative',
                zIndex: 1,
              }}
            >
              <div className="arch-frame-inner" style={{ aspectRatio: '16 / 10' }}>
                <img
                  src="/images/ZHA1.webp"
                  alt="Black SUV Car Styling Chair for kids on the main styling floor"
                  loading="lazy"
                />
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

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
              <span className="eyebrow">
                <Car size={14} />
                Kids&apos; Special Experience
              </span>
              <h3
                className="font-serif"
                style={{
                  margin: 0,
                  fontSize: '1.85rem',
                  fontWeight: 600,
                  color: 'var(--ivory)',
                  lineHeight: 1.15,
                }}
              >
                The Black SUV Car Styling Chair
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: '0.94rem',
                  color: 'var(--ivory-muted)',
                  lineHeight: 1.65,
                }}
              >
                Little guests love hopping into our miniature Black SUV Car chair
                right on the main emerald styling floor. Patient, gentle haircuts
                make family salon visits effortless and memorable.
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '10px',
                  paddingTop: '6px',
                  marginTop: 'auto',
                }}
              >
                <button
                  type="button"
                  className="btn-gold"
                  onClick={() => onBookService("Fun Kids' Haircut Experience")}
                >
                  <CalendarCheck size={16} />
                  <span>Book Kids&apos; Haircut</span>
                </button>
                <a href="#services" className="btn-outline">
                  <span>Explore Kids&apos; Services</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>

      <style>{`
        .spotlight-hex {
          position: absolute;
          bottom: -30px;
          left: -40px;
          width: 340px;
          pointer-events: none;
        }
        .spotlight-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }
        @media (min-width: 900px) {
          .spotlight-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 28px;
          }
        }
      `}</style>
    </section>
  );
};
