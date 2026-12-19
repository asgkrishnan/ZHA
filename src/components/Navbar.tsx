import React, { useEffect, useState } from 'react';
import { CalendarCheck, Menu, X } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

interface NavbarProps {
  onOpenBooking: (preselectedService?: string) => void;
}

const NAV_LINKS = [
  { label: 'Zones', href: '#zones' },
  { label: '3D Tour', href: '#tour-3d' },
  { label: 'Services', href: '#services' },
  { label: 'Spotlight', href: '#spotlight' },
  { label: 'Visit', href: '#visit' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeHref, setActiveHref] = useState<string>('');

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(
        Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100))
      );
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, []);

  useEffect(() => {
    const sectionIds = ['zones', 'tour-3d', 'services', 'spotlight', 'visit'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(7, 36, 27, 0.82)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(212, 175, 55, 0.22)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '72px',
          gap: '16px',
        }}
      >
        {/* Brand Monogram */}
        <a
          href="#top"
          className="nav-brand-link"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            minWidth: 0,
          }}
        >
          <img
            src="/zha-crest-logo.png?v=7"
            alt="Zha Aesthetic Salon Crest"
            className="nav-monogram"
            style={{
              width: '44px',
              height: '44px',
              objectFit: 'contain',
              flexShrink: 0,
              filter: 'drop-shadow(0 4px 12px rgba(209, 175, 121, 0.25))',
            }}
          />
          <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1, minWidth: 0 }}>
            <span
              className="font-serif nav-brand-title"
              style={{
                fontSize: '0.96rem',
                fontWeight: 600,
                color: 'var(--ivory)',
                whiteSpace: 'nowrap',
              }}
            >
              {SALON_INFO.shortName}
            </span>
            <span
              className="nav-brand-subtitle"
              style={{
                fontSize: '0.62rem',
                fontWeight: 600,
                letterSpacing: '0.16em',
                color: 'var(--gold-light)',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap',
              }}
            >
              {SALON_INFO.unisexLabel} · Mohanur
            </span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="desktop-nav"
          style={{
            display: 'none',
            alignItems: 'center',
            gap: '28px',
          }}
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                style={{
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? 'var(--gold-light)' : 'var(--ivory-muted)',
                  borderBottom: isActive
                    ? '1.5px solid var(--gold-light)'
                    : '1.5px solid transparent',
                  paddingBlock: '4px',
                  transition: 'color 0.2s ease, border-color 0.2s ease',
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
          <button
            type="button"
            className="btn-gold nav-book-btn"
            onClick={() => onOpenBooking()}
            style={{
              padding: '8px 12px',
              fontSize: '0.76rem',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            <CalendarCheck size={13} />
            <span>Book Now</span>
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="mobile-menu-btn"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              border: '1px solid rgba(212, 175, 55, 0.3)',
              background: 'rgba(13, 59, 46, 0.6)',
              color: 'var(--ivory)',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
            }}
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {/* 2px Champagne Gold Scroll Progress Bar */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '2px',
          background: 'rgba(212, 175, 55, 0.1)',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${scrollProgress}%`,
            background:
              'linear-gradient(90deg, var(--gold-primary) 0%, var(--gold-light) 100%)',
            boxShadow: '0 0 8px rgba(232, 204, 117, 0.65)',
            transition: 'width 0.08s linear',
          }}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="mobile-drawer"
          style={{
            borderTop: '1px solid rgba(212, 175, 55, 0.18)',
            background: 'rgba(7, 36, 27, 0.96)',
            padding: '16px 20px 20px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  padding: '8px 4px',
                  fontSize: '0.96rem',
                  fontWeight: 500,
                  color: 'var(--ivory)',
                  borderBottom: '1px solid rgba(246, 243, 236, 0.08)',
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}

      <style>{`
        .nav-brand-subtitle {
          display: none;
        }
        @media (max-width: 380px) {
          .nav-monogram {
            width: 36px !important;
            height: 36px !important;
          }
          .nav-brand-title {
            font-size: 0.84rem !important;
          }
          .nav-book-btn {
            padding: 7px 10px !important;
            font-size: 0.72rem !important;
          }
        }
        @media (min-width: 640px) {
          .nav-brand-link {
            gap: 12px !important;
          }
          .nav-brand-subtitle {
            display: block;
          }
          .nav-brand-title {
            font-size: 1.2rem !important;
          }
          .nav-monogram {
            width: 40px !important;
            height: 40px !important;
            font-size: 1.15rem !important;
          }
          .nav-book-btn {
            padding: 9px 16px !important;
            font-size: 0.82rem !important;
          }
        }
        @media (min-width: 768px) {
          .desktop-nav {
            display: flex !important;
          }
          .mobile-menu-btn,
          .mobile-drawer {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
};
