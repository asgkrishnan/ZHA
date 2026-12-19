import React, { useState } from 'react';
import { CalendarCheck, Clock, Sparkles, Star } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  SERVICES,
  ServiceCategoryKey,
} from '../data/salonData';
import { ServiceCoverflowCarousel } from './ServiceCoverflowCarousel';

const MOBILE_CATEGORY_LABELS: Record<ServiceCategoryKey, string> = {
  hair: 'Hair',
  skin: 'Skin',
  bridal: 'Bridal',
  spa: 'Spa',
  kids: 'Kids',
};

interface ServicesMenuProps {
  onBookService: (serviceName: string) => void;
}

export const ServicesMenu: React.FC<ServicesMenuProps> = ({ onBookService }) => {
  const [activeTab, setActiveTab] = useState<ServiceCategoryKey>('hair');

  const activeCategory = SERVICE_CATEGORIES.find((c) => c.key === activeTab);
  const filteredServices = SERVICES.filter((s) => s.category === activeTab);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="services" className="section-pad">
      <div className="container">
        <div style={{ marginBottom: '26px' }}>
          <span className="eyebrow">
            <Sparkles size={13} />
            Curated Service Menu
          </span>
          <h2 className="section-heading">Bespoke Hair, Skin &amp; Bridal Care</h2>
          <p className="section-sub">
            Select a category below to explore our unisex treatments. Every service
            includes a personalized consultation tailored to your hair, skin, or occasion.
          </p>
        </div>

        {/* 5-Tab Filter */}
        <div
          role="tablist"
          aria-label="Salon service categories"
          className="service-tabs"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = category.key === activeTab;
            return (
              <button
                key={category.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(category.key)}
                className="service-tab-btn"
                style={{
                  borderRadius: '999px',
                  border: isActive
                    ? '1px solid rgba(232, 204, 117, 0.8)'
                    : '1px solid rgba(212, 175, 55, 0.24)',
                  background: isActive
                    ? 'linear-gradient(135deg, var(--gold-light), var(--gold-primary))'
                    : 'rgba(13, 59, 46, 0.52)',
                  color: isActive ? '#061c15' : 'var(--ivory)',
                  fontWeight: isActive ? 700 : 500,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'border-color 0.15s ease, transform 0.15s ease',
                }}
              >
                <span className="tab-label-mobile">
                  {MOBILE_CATEGORY_LABELS[category.key]}
                </span>
                <span className="tab-label-desktop">{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Category Tagline */}
        {activeCategory && (
          <p
            style={{
              margin: '18px 0 24px',
              color: 'var(--gold-light)',
              fontSize: '0.92rem',
              fontWeight: 500,
            }}
          >
            {activeCategory.tagline}
          </p>
        )}

        {/* Mobile Coverflow Carousel (< 768px) */}
        <div role="tabpanel" className="services-mobile-coverflow">
          <ServiceCoverflowCarousel
            key={activeTab}
            services={filteredServices}
            activeGoal={null}
            onBookService={onBookService}
          />
        </div>

        {/* Desktop Multi-Column Service Grid (>= 768px) */}
        <div role="tabpanel" className="services-grid">
          {filteredServices.map((service) => {
            return (
              <article
                key={service.id}
                onMouseMove={handleMouseMove}
                className="luxury-card gold-spotlight-card service-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '14px',
                }}
              >
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                      flexWrap: 'wrap',
                      marginBottom: '12px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          padding: '4px 10px',
                          borderRadius: '999px',
                          background: 'rgba(212, 175, 55, 0.14)',
                          border: '1px solid rgba(212, 175, 55, 0.34)',
                          color: 'var(--gold-light)',
                          fontSize: '0.72rem',
                          fontWeight: 600,
                          letterSpacing: '0.04em',
                        }}
                      >
                        {service.badge}
                      </span>

                      {service.isPopular && (
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '4px 9px',
                            borderRadius: '999px',
                            background:
                              'linear-gradient(135deg, rgba(232, 204, 117, 0.24), rgba(212, 175, 55, 0.14))',
                            border: '1px solid rgba(232, 204, 117, 0.55)',
                            color: 'var(--gold-light)',
                            fontSize: '0.68rem',
                            fontWeight: 700,
                          }}
                        >
                          <Star size={10} fill="currentColor" />
                          <span>Client Favorite</span>
                        </span>
                      )}
                    </div>

                    {service.duration && (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '0.72rem',
                          color: 'var(--ivory-subtle)',
                          fontWeight: 600,
                        }}
                      >
                        <Clock size={11} color="var(--gold-light)" />
                        <span>{service.duration}</span>
                      </span>
                    )}
                  </div>

                  <h3
                    className="font-serif"
                    style={{
                      margin: '0 0 8px',
                      fontSize: '1.45rem',
                      fontWeight: 600,
                      color: 'var(--ivory)',
                      lineHeight: 1.2,
                    }}
                  >
                    {service.name}
                  </h3>
                  <p
                    className="service-desc"
                    style={{
                      margin: 0,
                      fontSize: '0.9rem',
                      color: 'var(--ivory-muted)',
                      lineHeight: 1.55,
                    }}
                  >
                    {service.description}
                  </p>

                  {service.highlight && (
                    <div
                      style={{
                        marginTop: '10px',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        color: 'var(--gold-light)',
                      }}
                    >
                      {service.highlight}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => onBookService(service.name)}
                  style={{
                    width: '100%',
                    padding: '11px 16px',
                    fontSize: '0.86rem',
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  <CalendarCheck size={15} color="var(--gold-light)" />
                  <span>Book This Service</span>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      <style>{`
        .service-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          padding-bottom: 4px;
        }
        .service-tab-btn {
          padding: 8px 14px;
          font-size: 0.82rem;
        }
        .tab-label-desktop {
          display: none;
        }
        .tab-label-mobile {
          display: inline;
        }
        .services-mobile-coverflow {
          display: block;
        }
        .services-grid {
          display: none;
        }
        .service-card {
          padding: 22px;
        }
        @media (min-width: 680px) {
          .service-tabs {
            gap: 10px;
          }
          .service-tab-btn {
            padding: 11px 18px;
            font-size: 0.86rem;
          }
          .tab-label-desktop {
            display: inline;
          }
          .tab-label-mobile {
            display: none;
          }
        }
        @media (min-width: 768px) {
          .services-mobile-coverflow {
            display: none;
          }
          .services-grid {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 18px;
          }
        }
        @media (min-width: 1024px) {
          .services-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 22px;
          }
        }
      `}</style>
    </section>
  );
};
