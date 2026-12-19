import React from 'react';
import { CalendarCheck, Phone } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

interface MobileStickyBarProps {
  onOpenBooking: (preselectedService?: string) => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ onOpenBooking }) => {
  return (
    <div
      className="mobile-sticky-bar"
      style={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 60,
        background: 'rgba(7, 36, 27, 0.94)',
        backdropFilter: 'blur(14px)',
        borderTop: '1px solid rgba(212, 175, 55, 0.3)',
        padding: '10px 14px',
        display: 'grid',
        gridTemplateColumns: '1fr 1.45fr',
        gap: '10px',
      }}
    >
      <a
        href={SALON_INFO.phoneHref}
        className="btn-outline"
        style={{ padding: '11px 12px', fontSize: '0.84rem' }}
      >
        <Phone size={15} color="var(--gold-light)" />
        <span>Call Salon</span>
      </a>
      <button
        type="button"
        className="btn-gold"
        onClick={() => onOpenBooking()}
        style={{ padding: '11px 14px', fontSize: '0.85rem' }}
      >
        <CalendarCheck size={16} />
        <span>Book Appointment</span>
      </button>

      <style>{`
        @media (min-width: 768px) {
          .mobile-sticky-bar {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};
