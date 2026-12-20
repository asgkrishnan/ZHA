import React from 'react';
import { ArrowDownRight, CalendarCheck, MapPin, Sparkles, Star } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';
import { HexLedAccent } from './HexLedAccent';
import { NightSceneBacklit } from './NightSceneBacklit';

interface HeroSectionProps {
  onOpenBooking: (preselectedService?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBooking }) => {
  return (
    <section
      id="top"
      className="hero-section"
      style={{
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Moonlit Petals Backlit Canvas (Right-side canopy) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          opacity: 0.82,
          pointerEvents: 'none',
        }}
      >
        <NightSceneBacklit />
      </div>

      {/* Left-Side Radial/Linear Emerald Scrim so Hero Copy & CTAs Stay Crisp */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          background:
            'radial-gradient(circle at 22% 45%, rgba(7, 36, 27, 0.82) 0%, rgba(7, 36, 27, 0.54) 48%, rgba(7, 36, 27, 0.12) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Background Hex LED Glow */}
      <HexLedAccent
        className="hero-hex-bg"
        opacity={0.22}
      />

      <div
        className="container hero-grid"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          gap: '40px',
          alignItems: 'center',
        }}
      >
        {/* Left Editorial Copy */}
        <div className="hero-reveal" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Trust Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              alignSelf: 'flex-start',
              padding: '7px 14px',
              borderRadius: '999px',
              background: 'rgba(13, 59, 46, 0.78)',
              border: '1px solid rgba(212, 175, 55, 0.38)',
              fontSize: '0.78rem',
              fontWeight: 600,
              color: 'var(--gold-light)',
            }}
          >
            <Sparkles size={14} />
            <span>{SALON_INFO.badge}</span>
          </div>

          <h1
            className="font-serif"
            style={{
              margin: 0,
              fontSize: 'clamp(2.2rem, 6vw, 4.45rem)',
              fontWeight: 600,
              lineHeight: 1.02,
              letterSpacing: '-0.015em',
              color: 'var(--ivory)',
            }}
          >
            Elevated Hair, Skin &amp;{' '}
            <span style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>
              Aesthetic Rituals
            </span>{' '}
            in Mohanur.
          </h1>

          <p
            style={{
              margin: 0,
              color: 'var(--ivory-muted)',
              fontSize: '1.02rem',
              maxWidth: '560px',
              lineHeight: 1.65,
            }}
          >
            Step into Zha Aesthetic Salon — UNISEX. Framed by arched marble mirrors,
            honeycomb LED ceilings, and clinical aesthetic technology, crafted for
            women, men, brides, and kids in the heart of Mohanur.
          </p>

          {/* Dual CTAs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', paddingTop: '4px' }}>
            <button
              type="button"
              className="btn-gold"
              onClick={() => onOpenBooking()}
            >
              <CalendarCheck size={17} />
              <span>Book Appointment</span>
            </button>
            <a href="#services" className="btn-outline">
              <span>Explore Services</span>
              <ArrowDownRight size={17} />
            </a>
          </div>

          {/* 4.9★ Trust Strip */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '18px',
              paddingTop: '14px',
              borderTop: '1px solid rgba(246, 243, 236, 0.12)',
              marginTop: '6px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ display: 'flex', gap: '2px', color: 'var(--gold-light)' }}>
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} size={15} fill="currentColor" />
                ))}
              </div>
              <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--ivory)' }}>
                {SALON_INFO.rating}★
              </span>
              <span style={{ fontSize: '0.84rem', color: 'var(--ivory-subtle)' }}>
                ({SALON_INFO.reviewCount} Google Reviews)
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.84rem',
                color: 'var(--ivory-muted)',
              }}
            >
              <MapPin size={14} color="var(--gold-light)" />
              <span>Opp. Taluka Office, Nehru Nagar, Mohanur</span>
            </div>
          </div>
        </div>

        {/* Right Arched Marble Frame with ZHA1.webp */}
        <div
          className="hero-reveal"
          style={{
            position: 'relative',
            maxWidth: '470px',
            width: '100%',
            marginInline: 'auto',
          }}
        >
          <div className="arch-frame">
            <div className="arch-frame-inner" style={{ aspectRatio: '4 / 5' }}>
              <img
                src="/images/ZHA1.webp"
                alt="Zha Aesthetic Salon interior with arched marble mirrors, emerald gold chairs, honeycomb LED lights, and Black SUV kids chair"
                className="hero-parallax-img"
                loading="eager"
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(to top, rgba(7, 36, 27, 0.85) 0%, rgba(7, 36, 27, 0.05) 45%, transparent 100%)',
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: '18px',
                  right: '18px',
                  bottom: '18px',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '0.7rem',
                      letterSpacing: '0.16em',
                      textTransform: 'uppercase',
                      color: 'var(--gold-light)',
                      fontWeight: 600,
                    }}
                  >
                    Real Salon Interior · Mohanur
                  </div>
                  <div
                    className="font-serif"
                    style={{
                      fontSize: '1.3rem',
                      fontWeight: 600,
                      color: 'var(--ivory)',
                    }}
                  >
                    Styling Floor &amp; Arched Mirrors
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          padding-top: 18px;
          padding-bottom: 32px;
        }
        @media (max-width: 767px) {
          .hero-section .hero-grid {
            gap: 24px !important;
          }
          .hero-section .hero-reveal {
            gap: 14px !important;
          }
        }
        @media (min-width: 768px) {
          .hero-section {
            padding-top: 40px;
            padding-bottom: 64px;
          }
        }
        .hero-hex-bg {
          position: absolute;
          top: -20px;
          right: -40px;
          width: 340px;
          pointer-events: none;
        }
        @media (min-width: 960px) {
          .hero-grid {
            grid-template-columns: 1.12fr 0.88fr;
            gap: 56px !important;
          }
          .hero-hex-bg {
            width: 480px;
            right: 4%;
            top: -10px;
          }
        }
      `}</style>
    </section>
  );
};
