import React from 'react';
import { Instagram, MapPin } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export const Footer: React.FC = () => {
  return (
    <footer
      style={{
        borderTop: '1px solid rgba(212, 175, 55, 0.2)',
        background: '#051a13',
        paddingBlock: '36px',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '18px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <img
            src="/zha-crest-logo.png?v=7"
            alt="Zha Aesthetic Salon Crest"
            style={{
              width: '54px',
              height: '54px',
              objectFit: 'contain',
              flexShrink: 0,
              filter: 'drop-shadow(0 4px 12px rgba(209, 175, 121, 0.2))',
            }}
          />
          <div>
            <div
              className="font-serif"
              style={{
                fontSize: '1.35rem',
                fontWeight: 600,
                color: 'var(--ivory)',
              }}
            >
              {SALON_INFO.name}
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '6px',
                fontSize: '0.82rem',
                color: 'var(--ivory-subtle)',
                marginTop: '4px',
              }}
            >
              <MapPin
                size={14}
                color="var(--gold-light)"
                style={{ flexShrink: 0, marginTop: '3px' }}
              />
              <span>{SALON_INFO.address}</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <a
            href={SALON_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.84rem',
              color: 'var(--gold-light)',
              fontWeight: 600,
            }}
          >
            <Instagram size={15} style={{ flexShrink: 0 }} />
            <span>{SALON_INFO.instagramHandle}</span>
          </a>
          <span style={{ fontSize: '0.8rem', color: 'var(--ivory-subtle)' }}>
            {SALON_INFO.hours}
          </span>
        </div>
      </div>
    </footer>
  );
};
