import React from 'react';
import {
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { SALON_INFO, WHATSAPP_NUMBER } from '../data/salonData';

export const ReviewsLocation: React.FC = () => {
  return (
    <section id="about" className="section-pad">
      <div className="container">
        <div style={{ marginBottom: '36px' }}>
          <span className="eyebrow">
            <MapPin size={13} />
            About Zha Salon · Mohanur
          </span>
          <h2 className="section-heading">Trusted by Mohanur &amp; Namakkal</h2>
          <p className="section-sub">
            Women-owned, welcoming to families, men, women, and children — located
            conveniently opposite the Taluka Office in Nehru Nagar.
          </p>
        </div>

        <div className="visit-grid">
          {/* Rating & Social Card */}
          <div
            className="luxury-card gsap-reveal"
            style={{
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '22px',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  marginBottom: '16px',
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '5px 12px',
                    borderRadius: '999px',
                    background: 'rgba(212, 175, 55, 0.14)',
                    border: '1px solid rgba(212, 175, 55, 0.35)',
                    color: 'var(--gold-light)',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                  }}
                >
                  <ShieldCheck size={14} />
                  Women-Owned Studio
                </span>
                <span
                  style={{
                    fontSize: '0.76rem',
                    color: 'var(--ivory-subtle)',
                    fontWeight: 600,
                  }}
                >
                  Google Verified
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px' }}>
                <span
                  className="font-serif"
                  style={{
                    fontSize: '3.6rem',
                    fontWeight: 700,
                    lineHeight: 1,
                    color: 'var(--gold-light)',
                  }}
                >
                  {SALON_INFO.rating}★
                </span>
                <div>
                  <div style={{ display: 'flex', gap: '3px', color: 'var(--gold-light)' }}>
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <div style={{ fontSize: '0.88rem', color: 'var(--ivory-muted)', marginTop: '4px' }}>
                    Based on {SALON_INFO.reviewCount} Google Reviews
                  </div>
                </div>
              </div>

              <p
                style={{
                  margin: '18px 0 0',
                  fontSize: '0.93rem',
                  color: 'var(--ivory-muted)',
                  lineHeight: 1.65,
                }}
              >
                Praised across Mohanur and Namakkal for spotless hygiene, calm
                privacy partitions, attentive stylists, and visible skin &amp; hair
                results led by {SALON_INFO.owner}.
              </p>
            </div>

            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              style={{ justifyContent: 'space-between', borderRadius: '14px' }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Instagram size={18} color="var(--gold-light)" />
                <span>
                  <strong style={{ display: 'block', fontSize: '0.88rem' }}>
                    {SALON_INFO.instagramHandle}
                  </strong>
                  <span style={{ fontSize: '0.75rem', color: 'var(--ivory-subtle)' }}>
                    {SALON_INFO.owner} · Transformations &amp; Reels
                  </span>
                </span>
              </span>
              <ExternalLink size={16} color="var(--gold-light)" />
            </a>
          </div>

          {/* Address & 1-Tap Actions Card */}
          <div
            className="luxury-card gsap-reveal"
            style={{
              padding: '28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '22px',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <div
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'var(--gold-light)',
                    marginBottom: '6px',
                  }}
                >
                  Salon Address
                </div>
                <h3
                  className="font-serif"
                  style={{
                    margin: '0 0 8px',
                    fontSize: '1.6rem',
                    fontWeight: 600,
                    color: 'var(--ivory)',
                  }}
                >
                  {SALON_INFO.name}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: '0.96rem',
                    color: 'var(--ivory-muted)',
                    lineHeight: 1.65,
                  }}
                >
                  {SALON_INFO.address}
                </p>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '12px 14px',
                  borderRadius: '12px',
                  background: 'rgba(7, 36, 27, 0.7)',
                  border: '1px solid rgba(246, 243, 236, 0.1)',
                }}
              >
                <Clock size={17} color="var(--gold-light)" />
                <div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--ivory-subtle)' }}>
                    Opening Hours
                  </div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--ivory)' }}>
                    {SALON_INFO.hours}
                  </div>
                </div>
              </div>
            </div>

            <div className="visit-actions">
              <a
                href={SALON_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
                style={{ flex: '1 1 160px', whiteSpace: 'nowrap', padding: '13px 22px' }}
              >
                <Navigation size={16} style={{ flexShrink: 0 }} />
                <span>Get Directions</span>
              </a>
              <a
                href={SALON_INFO.phoneHref}
                className="btn-outline"
                style={{ flex: '1 1 190px', whiteSpace: 'nowrap', padding: '13px 20px' }}
              >
                <Phone size={16} color="var(--gold-light)" style={{ flexShrink: 0 }} />
                <span>Call {SALON_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Uiverse om_5409 3D Glass Card (ZHA Emerald & Gold) */}
          <div className="zha-3d-wrap gsap-reveal">
            <div className="zha-3d-parent">
              <div className="zha-3d-card">
                <div className="zha-3d-logo" aria-hidden="true">
                  <span className="zha-3d-circle zha-3d-circle1" />
                  <span className="zha-3d-circle zha-3d-circle2" />
                  <span className="zha-3d-circle zha-3d-circle3" />
                  <span className="zha-3d-circle zha-3d-circle4" />
                  <span className="zha-3d-circle zha-3d-circle5">ZHA</span>
                </div>

                <div className="zha-3d-glass" />

                <div className="zha-3d-content">
                  <span className="zha-3d-eyebrow">Direct Concierge</span>
                  <a
                    href={SALON_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="zha-3d-title font-serif"
                  >
                    {SALON_INFO.instagramHandle}
                  </a>
                  <span className="zha-3d-text">Mohanur • 10 AM – 8 PM</span>
                  <span className="zha-3d-phone">{SALON_INFO.phoneDisplay}</span>
                </div>

                <div className="zha-3d-bottom">
                  <div className="zha-3d-social">
                    <a
                      href={SALON_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Zha Aesthetic Salon Instagram"
                      className="zha-3d-social-btn"
                    >
                      <Instagram size={16} />
                    </a>
                    <a
                      href={SALON_INFO.phoneHref}
                      aria-label={`Call ${SALON_INFO.phoneDisplay}`}
                      className="zha-3d-social-btn"
                    >
                      <Phone size={16} />
                    </a>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Chat on WhatsApp"
                      className="zha-3d-social-btn"
                    >
                      <MessageCircle size={16} />
                    </a>
                  </div>

                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="zha-3d-view-more"
                  >
                    <span>Book Now</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .visit-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
          align-items: stretch;
        }
        .visit-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
        .zha-3d-wrap {
          display: grid;
          place-items: center;
        }
        .zha-3d-parent {
          width: 250px;
          height: 280px;
          perspective: 1000px;
        }
        .zha-3d-card {
          height: 100%;
          border-radius: 36px;
          background: linear-gradient(135deg, #0d3b2e 0%, #07241b 55%, #164f3e 100%);
          border: 1px solid rgba(212, 175, 55, 0.4);
          transition: transform 0.5s ease-in-out, box-shadow 0.5s ease-in-out;
          transform-style: preserve-3d;
          box-shadow:
            rgba(0, 0, 0, 0.45) 0 28px 40px -20px,
            rgba(212, 175, 55, 0.16) 0 12px 24px -10px;
          position: relative;
        }
        .zha-3d-glass {
          transform-style: preserve-3d;
          position: absolute;
          inset: 8px;
          border-radius: 30px;
          border-top-right-radius: 100%;
          background: linear-gradient(
            0deg,
            rgba(7, 36, 27, 0.45) 0%,
            rgba(232, 204, 117, 0.14) 100%
          );
          transform: translate3d(0, 0, 22px);
          border-left: 1px solid rgba(232, 204, 117, 0.45);
          border-bottom: 1px solid rgba(232, 204, 117, 0.35);
          backdrop-filter: blur(5px);
          -webkit-backdrop-filter: blur(5px);
          transition: all 0.5s ease-in-out;
          pointer-events: none;
        }
        .zha-3d-content {
          padding: 112px 20px 0 20px;
          transform: translate3d(0, 0, 26px);
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .zha-3d-eyebrow {
          font-size: 0.62rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--gold-light);
        }
        .zha-3d-title {
          display: block;
          color: var(--ivory);
          font-weight: 700;
          font-size: 1.08rem;
          line-height: 1.15;
          transition: color 0.2s ease;
        }
        .zha-3d-title:hover {
          color: var(--gold-light);
        }
        .zha-3d-text {
          display: block;
          color: var(--ivory-muted);
          font-size: 0.84rem;
          font-weight: 500;
          margin-top: 4px;
        }
        .zha-3d-phone {
          display: block;
          color: var(--gold-light);
          font-size: 0.82rem;
          font-weight: 600;
        }
        .zha-3d-bottom {
          padding: 8px 14px;
          transform-style: preserve-3d;
          position: absolute;
          bottom: 14px;
          left: 12px;
          right: 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          transform: translate3d(0, 0, 26px);
          z-index: 3;
        }
        .zha-3d-social {
          display: flex;
          gap: 8px;
          transform-style: preserve-3d;
        }
        .zha-3d-social-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1px solid rgba(232, 204, 117, 0.55);
          background: rgba(246, 243, 236, 0.95);
          color: #07241b;
          display: grid;
          place-items: center;
          box-shadow: rgba(0, 0, 0, 0.35) 0 6px 10px -3px;
          transition: transform 0.25s ease, background-color 0.25s ease, color 0.25s ease;
        }
        .zha-3d-social-btn:hover,
        .zha-3d-social-btn:active {
          background: var(--gold-light);
          color: #051a13;
          transform: translate3d(0, -2px, 12px);
        }
        .zha-3d-view-more {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          color: var(--gold-light);
          font-weight: 700;
          font-size: 0.74rem;
          letter-spacing: 0.03em;
          white-space: nowrap;
        }
        .zha-3d-logo {
          position: absolute;
          right: 0;
          top: 0;
          transform-style: preserve-3d;
          pointer-events: none;
        }
        .zha-3d-circle {
          display: block;
          position: absolute;
          aspect-ratio: 1;
          border-radius: 50%;
          top: 0;
          right: 0;
          box-shadow: rgba(0, 0, 0, 0.3) -6px 6px 14px 0;
          backdrop-filter: blur(5px);
          -webkit-backdrop-filter: blur(5px);
          background: rgba(212, 175, 55, 0.14);
          border: 1px solid rgba(232, 204, 117, 0.28);
          transition: transform 0.5s ease-in-out;
        }
        .zha-3d-circle1 {
          width: 146px;
          transform: translate3d(0, 0, 18px);
          top: 8px;
          right: 8px;
        }
        .zha-3d-circle2 {
          width: 118px;
          transform: translate3d(0, 0, 34px);
          top: 10px;
          right: 10px;
          transition-delay: 0.15s;
        }
        .zha-3d-circle3 {
          width: 92px;
          transform: translate3d(0, 0, 50px);
          top: 14px;
          right: 14px;
          transition-delay: 0.25s;
        }
        .zha-3d-circle4 {
          width: 68px;
          transform: translate3d(0, 0, 66px);
          top: 18px;
          right: 18px;
          transition-delay: 0.35s;
        }
        .zha-3d-circle5 {
          width: 44px;
          transform: translate3d(0, 0, 82px);
          top: 24px;
          right: 24px;
          display: grid;
          place-items: center;
          font-family: var(--font-serif);
          font-weight: 700;
          font-size: 0.78rem;
          letter-spacing: 0.08em;
          color: var(--gold-light);
          background: rgba(7, 36, 27, 0.85);
          transition-delay: 0.45s;
        }
        .zha-3d-parent:hover .zha-3d-card,
        .zha-3d-parent:active .zha-3d-card {
          transform: rotate3d(1, 1, 0, 22deg);
          box-shadow:
            rgba(0, 0, 0, 0.55) 20px 36px 40px -22px,
            rgba(212, 175, 55, 0.24) 0 18px 28px 0;
        }
        .zha-3d-parent:hover .zha-3d-circle2,
        .zha-3d-parent:active .zha-3d-circle2 {
          transform: translate3d(0, 0, 48px);
        }
        .zha-3d-parent:hover .zha-3d-circle3,
        .zha-3d-parent:active .zha-3d-circle3 {
          transform: translate3d(0, 0, 68px);
        }
        .zha-3d-parent:hover .zha-3d-circle4,
        .zha-3d-parent:active .zha-3d-circle4 {
          transform: translate3d(0, 0, 88px);
        }
        .zha-3d-parent:hover .zha-3d-circle5,
        .zha-3d-parent:active .zha-3d-circle5 {
          transform: translate3d(0, 0, 108px);
        }

        @media (min-width: 768px) {
          .zha-3d-parent {
            width: 290px;
            height: 300px;
          }
          .zha-3d-content {
            padding: 120px 26px 0 24px;
          }
          .zha-3d-title {
            font-size: 1.18rem;
          }
          .zha-3d-bottom {
            padding: 10px 18px;
            left: 16px;
            right: 16px;
            bottom: 16px;
          }
          .zha-3d-social {
            gap: 10px;
          }
          .zha-3d-social-btn {
            width: 34px;
            height: 34px;
          }
          .zha-3d-circle1 {
            width: 168px;
          }
          .zha-3d-circle2 {
            width: 136px;
          }
          .zha-3d-circle3 {
            width: 106px;
          }
          .zha-3d-circle4 {
            width: 78px;
          }
          .zha-3d-circle5 {
            width: 50px;
            font-size: 0.86rem;
          }
        }
        @media (min-width: 820px) {
          .visit-grid {
            grid-template-columns: 1fr 1fr;
            gap: 28px;
          }
          .zha-3d-wrap {
            grid-column: 1 / -1;
          }
        }
        @media (min-width: 1120px) {
          .visit-grid {
            grid-template-columns: 1fr 1fr 300px;
          }
          .zha-3d-wrap {
            grid-column: auto;
          }
        }
      `}</style>
    </section>
  );
};
