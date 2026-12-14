import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AboutPage } from './components/AboutPage';
import { AtelierBagDrawer } from './components/AtelierBagDrawer';
import { ContactPage } from './components/ContactPage';
import { CursorPill } from './components/CursorPill';
import { DraggablePhotoArc } from './components/DraggablePhotoArc';
import { FooterContactSection } from './components/FooterContactSection';
import { HeroCarouselSection } from './components/HeroCarouselSection';
import { HeroStillLifeSection } from './components/HeroStillLifeSection';
import {
  HomeAboutSection,
  HomeHighlightsStrip,
  HomeImageBanner,
} from './components/HomeEditorialSections';
import { PreloaderAndIntro } from './components/PreloaderAndIntro';
import { ProductDetailPage } from './components/ProductDetailPage';
import { ProductsCatalogPage } from './components/ProductsCatalogPage';
import { ProductScrollStory } from './components/ProductScrollStory';
import { TopBar } from './components/TopBar';
import { useAppStore } from './store/useAppStore';
import { PersistentBottleStage } from './three/PersistentBottleStage';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const phase = useAppStore((s) => s.phase);
  const bagOpen = useAppStore((s) => s.bagOpen);
  const setScrollMetrics = useAppStore((s) => s.setScrollMetrics);
  const openProductsCatalog = useAppStore((s) => s.openProductsCatalog);
  const openInfoPage = useAppStore((s) => s.openInfoPage);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll & synchronize with GSAP ScrollTrigger + Zustand velocity
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const lenis = new Lenis({
      duration: prefersReducedMotion ? 0.2 : 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReducedMotion,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e: { velocity: number; progress: number }) => {
      ScrollTrigger.update();
      setScrollMetrics({
        scrollVelocity: e.velocity,
        homeScrollProgress: e.progress,
      });
    });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [setScrollMetrics]);

  // Pause Lenis scroll when preloader, intro, or bag drawer is active
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (phase === 'preloader' || phase === 'intro' || bagOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [phase, bagOpen]);

  // Refresh ScrollTrigger & reset scroll cleanly when entering Product view
  const handleScrollResetTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0 });
    }
    window.setTimeout(() => ScrollTrigger.refresh(), 80);
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const goToPage = useCallback(
    (page: 'products' | 'about' | 'contact') => {
      if (page === 'products') openProductsCatalog();
      else openInfoPage(page);
      window.setTimeout(() => handleScrollResetTop(), 20);
    },
    [openProductsCatalog, openInfoPage, handleScrollResetTop]
  );

  const homeNav = {
    onOpenProducts: () => goToPage('products'),
    onOpenAbout: () => goToPage('about'),
    onOpenContact: () => goToPage('contact'),
  };

  return (
    <div className="relative min-h-screen bg-[#F4EFE6] text-[#181412] plaster-grain">
      {/* SINGLE PERSISTENT PHOTOREALISTIC BOTTLE STAGE THAT NEVER UNMOUNTS (z-30, renders bottles above all editorial text) */}
      <PersistentBottleStage />

      {/* Preloader & Interactive Hold-to-Spray Mist Intro */}
      <PreloaderAndIntro />

      {/* Persistent 3-Zone Top Bar */}
      <TopBar
        onNavigateSection={handleNavigateSection}
        onScrollResetTop={handleScrollResetTop}
      />

      {/* Floating Custom Cursor Pill ("[View]" / "Drag") */}
      <CursorPill />

      {/* Slide-Out Dummy Atelier Shopping Bag Drawer */}
      <AtelierBagDrawer />

      {/* Main Content Flow */}
      <main
        className={
          phase === 'preloader' || phase === 'intro'
            ? 'opacity-0 pointer-events-none h-screen overflow-hidden'
            : 'opacity-100 transition-opacity duration-500'
        }
      >
        {phase === 'product' ? (
          <ProductScrollStory onScrollResetTop={handleScrollResetTop} />
        ) : phase === 'products' ? (
          <ProductsCatalogPage onScrollResetTop={handleScrollResetTop} />
        ) : phase === 'pdp' ? (
          <ProductDetailPage onScrollResetTop={handleScrollResetTop} />
        ) : phase === 'about' ? (
          <AboutPage
            onScrollResetTop={handleScrollResetTop}
            onOpenProducts={homeNav.onOpenProducts}
          />
        ) : phase === 'contact' ? (
          <ContactPage onScrollToForm={() => handleNavigateSection('contact')} />
        ) : (
          <>
            <HeroStillLifeSection
              onScrollToCollection={() => handleNavigateSection('collection')}
            />
            <HeroCarouselSection />
            <HomeHighlightsStrip />
            <HomeAboutSection {...homeNav} />
            <DraggablePhotoArc />
            <HomeImageBanner {...homeNav} />
            <FooterContactSection />
          </>
        )}
      </main>
    </div>
  );
}
