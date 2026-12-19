import React, { useEffect } from 'react';
import { CalendarCheck, ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxSlide {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  description: string;
  serviceToBook: string;
}

interface ImageLightboxProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
  onBookZone: (serviceName: string) => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
  onBookZone,
}) => {
  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;
  const slide = isOpen ? slides[activeIndex!] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % slides.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, slides.length, onClose, onChangeIndex]);

  if (!isOpen || !slide || activeIndex === null) return null;

  const handlePrev = () =>
    onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
  const handleNext = () => onChangeIndex((activeIndex + 1) % slides.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={slide.title}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 120,
        background: 'rgba(3, 15, 11, 0.92)',
        backdropFilter: 'blur(10px)',
        display: 'grid',
        placeItems: 'center',
        padding: '16px',
        overflowY: 'auto',
      }}
    >
      <div
        className="luxury-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '880px',
          padding: '18px',
          border: '1px solid rgba(232, 204, 117, 0.42)',
          boxShadow: 'var(--shadow-luxury)',
          position: 'relative',
          display: 'grid',
          gap: '16px',
        }}
      >
        <button
          type="button"
          aria-label="Close photo lightbox"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            zIndex: 5,
            width: '38px',
            height: '38px',
            borderRadius: '999px',
            border: '1px solid rgba(232, 204, 117, 0.45)',
            background: 'rgba(7, 36, 27, 0.9)',
            color: 'var(--ivory)',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        {/* Image Stage */}
        <div
          style={{
            position: 'relative',
            borderRadius: '12px',
            overflow: 'hidden',
            background: '#051b14',
            aspectRatio: '16 / 10',
          }}
        >
          <img
            src={slide.image}
            alt={slide.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />

          <button
            type="button"
            aria-label="Previous salon photo"
            onClick={handlePrev}
            style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '40px',
              height: '40px',
              borderRadius: '999px',
              border: '1px solid rgba(232, 204, 117, 0.5)',
              background: 'rgba(7, 36, 27, 0.85)',
              color: 'var(--gold-light)',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
            }}
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            aria-label="Next salon photo"
            onClick={handleNext}
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '40px',
              height: '40px',
              borderRadius: '999px',
              border: '1px solid rgba(232, 204, 117, 0.5)',
              background: 'rgba(7, 36, 27, 0.85)',
              color: 'var(--gold-light)',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
            }}
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Info & Book CTA */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            paddingInline: '4px',
          }}
        >
          <div style={{ maxWidth: '580px' }}>
            <div
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--gold-light)',
              }}
            >
              {slide.subtitle} · {activeIndex + 1} / {slides.length}
            </div>
            <h3
              className="font-serif"
              style={{
                margin: '4px 0 6px',
                fontSize: '1.7rem',
                fontWeight: 600,
                color: 'var(--ivory)',
                lineHeight: 1.15,
              }}
            >
              {slide.title}
            </h3>
            <p
              style={{
                margin: 0,
                fontSize: '0.9rem',
                color: 'var(--ivory-muted)',
                lineHeight: 1.55,
              }}
            >
              {slide.description}
            </p>
          </div>

          <button
            type="button"
            className="btn-gold"
            onClick={() => {
              onClose();
              onBookZone(slide.serviceToBook);
            }}
            style={{ whiteSpace: 'nowrap' }}
          >
            <CalendarCheck size={16} />
            <span>Book This Zone</span>
          </button>
        </div>
      </div>
    </div>
  );
};
