import React, { useEffect, useState } from 'react';
import { CalendarCheck, Instagram, MessageCircle, Phone, X } from 'lucide-react';
import {
  SALON_INFO,
  SERVICES,
  TIME_SLOTS,
  WHATSAPP_NUMBER,
} from '../data/salonData';

interface BookingModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialService,
  onClose,
}) => {
  const todayIso = new Date().toISOString().split('T')[0];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService || SERVICES[0].name);
  const [date, setDate] = useState(todayIso);
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const buildWhatsAppUrl = () => {
    const lines = [
      `Hello *${SALON_INFO.name}*,`,
      `I would like to book an appointment:`,
      ``,
      `• *Name:* ${name.trim()}`,
      `• *Phone:* ${phone.trim()}`,
      `• *Service:* ${service}`,
      `• *Preferred Date:* ${date}`,
      `• *Time Slot:* ${timeSlot}`,
    ];
    if (notes.trim()) {
      lines.push(`• *Notes:* ${notes.trim()}`);
    }
    lines.push(``, `Please confirm availability. Thank you!`);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !date) {
      setError('Please enter your name, phone number, and preferred date.');
      return;
    }
    setError('');
    const waUrl = buildWhatsAppUrl();
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '11px 14px',
    borderRadius: '10px',
    border: '1.5px solid rgba(232, 204, 117, 0.45)',
    background: '#061C15',
    color: '#F6F3EC',
    fontSize: '0.92rem',
    outline: 'none',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '0.78rem',
    fontWeight: 600,
    color: 'var(--gold-light)',
    marginBottom: '6px',
    letterSpacing: '0.04em',
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: 'rgba(3, 18, 13, 0.82)',
        backdropFilter: 'blur(8px)',
        display: 'grid',
        placeItems: 'center',
        padding: '16px',
        overflowY: 'auto',
      }}
      onClick={onClose}
    >
      <div
        className="tactile-booking-card"
        style={{
          width: '100%',
          maxWidth: '500px',
          padding: '24px',
          position: 'relative',
          background: '#0A2C21',
          border: '2px solid #D4AF37',
          boxShadow: '5px 5px 0px #8C6D1F',
          borderRadius: '18px',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close booking modal"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '18px',
            right: '18px',
            width: '36px',
            height: '36px',
            borderRadius: '999px',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            background: 'rgba(7, 36, 27, 0.8)',
            color: 'var(--ivory)',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        <span className="eyebrow">
          <CalendarCheck size={13} />
          WhatsApp Instant Booking
        </span>
        <h2
          id="booking-modal-title"
          className="font-serif"
          style={{
            margin: '8px 0 6px',
            fontSize: '2rem',
            fontWeight: 600,
            color: 'var(--ivory)',
            lineHeight: 1.1,
          }}
        >
          Reserve Your Appointment
        </h2>
        <p style={{ margin: '0 0 20px', fontSize: '0.86rem', color: 'var(--ivory-muted)' }}>
          Complete your details below to send a pre-filled booking request directly
          to our salon desk via WhatsApp.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '14px' }}>
          <div>
            <label htmlFor="booking-name" style={labelStyle}>
              Full Name *
            </label>
            <input
              id="booking-name"
              type="text"
              required
              placeholder="e.g., Priya Karthik"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="tactile-input"
              style={inputStyle}
            />
          </div>

          <div>
            <label htmlFor="booking-phone" style={labelStyle}>
              Phone / WhatsApp Number *
            </label>
            <input
              id="booking-phone"
              type="tel"
              required
              placeholder="e.g., 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="tactile-input"
              style={inputStyle}
            />
          </div>

          <div>
            <label htmlFor="booking-service" style={labelStyle}>
              Select Service *
            </label>
            <select
              id="booking-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="tactile-input"
              style={inputStyle}
            >
              {SERVICES.map((item) => (
                <option key={item.id} value={item.name} style={{ background: '#061C15' }}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label htmlFor="booking-date" style={labelStyle}>
                Preferred Date *
              </label>
              <input
                id="booking-date"
                type="date"
                required
                min={todayIso}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="tactile-input"
                style={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="booking-time" style={labelStyle}>
                Time Slot (10 AM – 8 PM) *
              </label>
              <select
                id="booking-time"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="tactile-input"
                style={inputStyle}
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot} style={{ background: '#061C15' }}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="booking-notes" style={labelStyle}>
              Optional Notes
            </label>
            <textarea
              id="booking-notes"
              rows={2}
              placeholder="Bridal date, hair length, kids' age, or stylist preference..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="tactile-input"
              style={{ ...inputStyle, resize: 'vertical' }}
            />
          </div>

          {error && (
            <p style={{ margin: 0, fontSize: '0.82rem', color: '#f9a8a8' }}>{error}</p>
          )}

          {/* Tactile Quick-Action Icons + Confirm on WhatsApp */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginTop: '6px',
            }}
          >
            <a
              href={SALON_INFO.phoneHref}
              aria-label={`Call Salon ${SALON_INFO.phoneDisplay}`}
              title={`Call Salon (${SALON_INFO.phoneDisplay})`}
              className="tactile-circle-btn"
            >
              <Phone size={16} />
            </a>
            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${SALON_INFO.instagramHandle}`}
              title={`Instagram ${SALON_INFO.instagramHandle}`}
              className="tactile-circle-btn"
            >
              <Instagram size={16} />
            </a>

            <button type="submit" className="tactile-submit-btn">
              <MessageCircle size={17} />
              <span>Confirm on WhatsApp &rarr;</span>
            </button>
          </div>
        </form>
      </div>

      <style>{`
        .tactile-input {
          transition: border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .tactile-input:focus {
          border-color: #E8CC75 !important;
          box-shadow: 0 0 0 2px rgba(232, 204, 117, 0.2);
        }
        .tactile-circle-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1.5px solid #D4AF37;
          background: #061C15;
          color: #E8CC75;
          display: grid;
          place-items: center;
          flex-shrink: 0;
          box-shadow: 3px 3px 0px #8C6D1F;
          transition: transform 0.12s ease, box-shadow 0.12s ease;
        }
        .tactile-circle-btn:active {
          transform: translate(2px, 2px);
          box-shadow: 1px 1px 0px #8C6D1F;
        }
        .tactile-submit-btn {
          flex: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 12px 18px;
          border-radius: 12px;
          border: 1.5px solid #E8CC75;
          background: linear-gradient(135deg, #E8CC75, #D4AF37);
          color: #061C15;
          font-weight: 700;
          font-size: 0.92rem;
          cursor: pointer;
          box-shadow: 3px 3px 0px #8C6D1F;
          transition: transform 0.12s ease, box-shadow 0.12s ease;
        }
        .tactile-submit-btn:active {
          transform: translate(2px, 2px);
          box-shadow: 1px 1px 0px #8C6D1F;
        }
      `}</style>
    </div>
  );
};
