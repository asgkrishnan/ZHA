import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INTERIOR_ZONES } from './data/salonData';
import { SplashPreloader } from './components/SplashPreloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InteriorZones } from './components/InteriorZones';
import { VirtualSalonTour } from './components/VirtualSalonTour';
import { ServicesMenu } from './components/ServicesMenu';
import { BridalAestheticSpotlight } from './components/BridalAestheticSpotlight';
import { ReviewsLocation } from './components/ReviewsLocation';
import { BookingModal } from './components/BookingModal';
import { ImageLightbox, LightboxSlide } from './components/ImageLightbox';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [splashDone, setSplashDone] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleSplashComplete = useCallback(() => {
    setSplashDone(true);
  }, []);

  const handleOpenBooking = useCallback((preselectedService?: string) => {
    setSelectedService(preselectedService);
    setBookingOpen(true);
  }, []);

  const lightboxSlides: LightboxSlide[] = useMemo(
    () =>
      INTERIOR_ZONES.map((zone) => ({
        id: zone.id,
        image: zone.image,
        title: zone.title,
        subtitle: zone.subtitle,
        description: zone.description,
        serviceToBook: zone.serviceToBook,
      })),
    []
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('.hero-parallax-img', {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.gsap-reveal').forEach((el) => {
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.98) {
          return;
        }
        gsap.set(el, { y: 18, opacity: 0 });
        ScrollTrigger.create({
          trigger: el,
          start: 'top 98%',
          once: true,
          onEnter: () => {
            gsap.to(el, {
              y: 0,
              opacity: 1,
              duration: 0.35,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              overwrite: true,
            });
          },
          onEnterBack: () => {
            gsap.set(el, { y: 0, opacity: 1, clearProps: 'transform,opacity' });
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="app-shell">
      {!splashDone && <SplashPreloader onComplete={handleSplashComplete} />}
      <Navbar onOpenBooking={handleOpenBooking} />
      <main>
        <HeroSection onOpenBooking={handleOpenBooking} />
        <InteriorZones onOpenLightbox={setLightboxIndex} />
        <VirtualSalonTour onBookService={handleOpenBooking} />
        <ServicesMenu onBookService={handleOpenBooking} />
        <BridalAestheticSpotlight
          onBookService={handleOpenBooking}
          onOpenLightbox={setLightboxIndex}
        />
        <ReviewsLocation />
      </main>
      <Footer />
      <MobileStickyBar onOpenBooking={handleOpenBooking} />
      <ImageLightbox
        slides={lightboxSlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        onBookZone={handleOpenBooking}
      />
      <BookingModal
        isOpen={bookingOpen}
        initialService={selectedService}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}

export default App;
