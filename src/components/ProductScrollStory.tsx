import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Check, ShoppingBag } from 'lucide-react';
import {
  FRAGRANCES,
  formatINR,
  type BottleSizeOption,
} from '../data/catalog';
import { useAppStore } from '../store/useAppStore';
import { registerDomAnchor } from '../three/domAnchors';

gsap.registerPlugin(ScrollTrigger);

interface ProductScrollStoryProps {
  onScrollResetTop: () => void;
}

export function ProductScrollStory({
  onScrollResetTop,
}: ProductScrollStoryProps) {
  const selectedBottleId = useAppStore((s) => s.selectedBottleId);
  const returnToCollection = useAppStore((s) => s.returnToCollection);
  const openProduct = useAppStore((s) => s.openProduct);
  const addToBag = useAppStore((s) => s.addToBag);
  const setScrollMetrics = useAppStore((s) => s.setScrollMetrics);

  const fragrance = useMemo(
    () => FRAGRANCES.find((f) => f.id === selectedBottleId) || FRAGRANCES[0],
    [selectedBottleId]
  );

  const [selectedSize, setSelectedSize] = useState<BottleSizeOption>(
    fragrance.sizes[1]
  );
  const [justAdded, setJustAdded] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const heroAnchorRef = useRef<HTMLDivElement | null>(null);
  const titleLeftRef = useRef<HTMLSpanElement | null>(null);
  const titleRightRef = useRef<HTMLSpanElement | null>(null);
  const titleNumeralRef = useRef<HTMLSpanElement | null>(null);
  const marqueeInnerRef = useRef<HTMLDivElement | null>(null);

  // Keep selected size synchronized when switching fragrances
  useEffect(() => {
    setSelectedSize(fragrance.sizes[1]);
    setJustAdded(false);
    onScrollResetTop();
  }, [fragrance.id, fragrance.sizes, onScrollResetTop]);

  // Register product-hero DOM anchor for exact zero-jump bottle landing
  useEffect(() => {
    registerDomAnchor('product-hero', heroAnchorRef.current);
    return () => registerDomAnchor('product-hero', null);
  }, [fragrance.id]);

  // GSAP + ScrollTrigger choreography:
  // 1) Overall scroll progress -> WebGL 360-degree turn + 3D word tunnel flight
  // 2) Giant title bursts apart on scroll
  // 3) Story words flip up in 3D perspective
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // Master scroll progress fed into persistent WebGL bottle & 3D word tunnel
      ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          setScrollMetrics({ productScrollProgress: self.progress });
        },
      });

      // Giant title burst apart on scroll
      if (titleLeftRef.current && titleRightRef.current && titleNumeralRef.current) {
        gsap.to(titleLeftRef.current, {
          xPercent: -34,
          yPercent: -24,
          rotate: -5,
          opacity: 0.14,
          ease: 'none',
          scrollTrigger: {
            trigger: '.product-hero-stage',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
        gsap.to(titleRightRef.current, {
          xPercent: 34,
          yPercent: 22,
          rotate: 5,
          opacity: 0.14,
          ease: 'none',
          scrollTrigger: {
            trigger: '.product-hero-stage',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
        gsap.to(titleNumeralRef.current, {
          yPercent: -48,
          scale: 1.18,
          opacity: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '.product-hero-stage',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }

      // Story words flip up sequentially
      const wordSpans = root.querySelectorAll<HTMLElement>('.story-flip-word');
      if (wordSpans.length > 0) {
        gsap.fromTo(
          wordSpans,
          {
            rotateX: 78,
            y: 36,
            opacity: 0,
            transformOrigin: '50% 100%',
          },
          {
            rotateX: 0,
            y: 0,
            opacity: 1,
            stagger: 0.035,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.story-flip-stage',
              start: 'top 76%',
              end: 'bottom 58%',
              scrub: 0.6,
            },
          }
        );
      }
    }, root);

    // Refresh ScrollTrigger after mount layout settles
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [fragrance.id, setScrollMetrics]);

  // Velocity-leaning marquee loop driven by live Lenis scrollVelocity
  useEffect(() => {
    let rafId = 0;
    let currentSkew = 0;

    const tick = () => {
      const vel = useAppStore.getState().scrollVelocity;
      const targetSkew = Math.max(-18, Math.min(18, vel * 0.42));
      currentSkew += (targetSkew - currentSkew) * 0.14;
      if (marqueeInnerRef.current) {
        marqueeInnerRef.current.style.transform = `skewX(${currentSkew.toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleAdd = () => {
    addToBag(fragrance.id, selectedSize.ml, selectedSize.price);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  const nextFragrance = FRAGRANCES[(fragrance.index + 1) % FRAGRANCES.length];
  const prevFragrance =
    FRAGRANCES[(fragrance.index - 1 + FRAGRANCES.length) % FRAGRANCES.length];

  const handleSwitchFragrance = (targetId: string) => {
    openProduct(targetId, {
      position: [window.innerWidth * 0.5, window.innerHeight * 0.46, 0],
      rotation: [0, 0, 0],
      scale: 1.08,
    });
  };

  // Split title cleanly into prefix + italic accent word for burst-apart choreography
  const nameParts = fragrance.name.split(' ');
  const prefixTitle =
    nameParts.length > 1 ? nameParts.slice(0, -1).join(' ') : fragrance.name;
  const accentTitle =
    nameParts.length > 1 ? nameParts[nameParts.length - 1] : fragrance.italicWord;

  return (
    <article ref={rootRef} className="relative bg-[#F4EFE6] text-[#181412]">
      {/* ===================================================================
          STAGE 1: PRODUCT HERO + GIANT BURSTING TITLE (Text z-10, Bottle z-30, Controls z-40)
      =================================================================== */}
      <section className="product-hero-stage relative min-h-[115vh] pt-24 pb-16 px-6 md:px-12 max-w-[1440px] mx-auto flex flex-col justify-between overflow-hidden">
        {/* Top utility row (z-40 above canvas so always clickable) */}
        <div className="relative z-40 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={returnToCollection}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#5C524B] hover:text-[#5A1620] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Collection</span>
          </button>

          <div className="flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#5C524B]">
            <span>{fragrance.concentration}</span>
            <span aria-hidden="true">·</span>
            <span>{fragrance.origin}</span>
          </div>
        </div>

        {/* Giant monumental serif title that bursts apart on scroll — rendered strictly BEHIND the z-30 3D glass bottle */}
        <div className="relative z-10 my-auto py-12 flex flex-col items-center justify-center text-center pointer-events-none select-none">
          <span
            ref={titleNumeralRef}
            className="font-editorial italic text-3xl md:text-5xl text-[#5A1620] mb-3 will-change-transform"
          >
            N° {fragrance.roman}
          </span>
          <h1 className="font-editorial text-[clamp(3.8rem,12vw,11.5rem)] leading-[0.86] font-light tracking-tight text-[#181412] flex flex-wrap items-baseline justify-center gap-x-6">
            <span ref={titleLeftRef} className="inline-block will-change-transform">
              {prefixTitle}
            </span>
            <span
              ref={titleRightRef}
              className="inline-block italic text-[#5A1620] will-change-transform"
            >
              {accentTitle}
            </span>
          </h1>

          {/* Dedicated DOM anchor centered over the bursting title so the bottle lands cleanly above text */}
          <div
            ref={heroAnchorRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-80"
          />
        </div>

        {/* Contiguous Purchase Module at bottom (z-40 so controls are immediately clickable) */}
        <div className="relative z-40 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-8 border-t border-[#181412]/12">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.18em] uppercase text-[#5C524B] mb-2">
              {fragrance.family} · Longevity {fragrance.longevity}
            </p>
            <p className="font-editorial text-2xl md:text-3xl leading-snug text-[#181412]">
              {fragrance.subtitle}
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-center justify-between lg:justify-end gap-5">
            {/* Size selector (30 / 50 / 100 ml) */}
            <div className="flex items-center gap-1.5 p-1 bg-[#EBE3D5] border border-[#181412]/10">
              {fragrance.sizes.map((opt) => {
                const active = opt.ml === selectedSize.ml;
                return (
                  <button
                    key={opt.ml}
                    type="button"
                    onClick={() => setSelectedSize(opt)}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                      active
                        ? 'bg-[#181412] text-[#F4EFE6]'
                        : 'text-[#5C524B] hover:text-[#181412]'
                    }`}
                  >
                    {opt.ml} ml · {formatINR(opt.price)}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs font-medium tracking-[0.15em] uppercase bg-[#C42B2B] text-[#F4EFE6] hover:bg-[#5A1620] transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
            >
              {justAdded ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Added to Bag</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  <span>Add to Bag — {formatINR(selectedSize.price)}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* ===================================================================
          STAGE 2: FLIP-UP STORY WORDS (z-10 behind the 360°-turning 3D bottle)
      =================================================================== */}
      <section className="story-flip-stage relative z-10 min-h-[105vh] py-24 md:py-36 px-6 md:px-12 max-w-[1200px] mx-auto flex flex-col justify-center">
        <p className="text-xs tracking-[0.22em] uppercase text-[#5C524B] mb-8">
          01. Olfactory Narrative · {fragrance.year}
        </p>

        <h2 className="font-editorial text-[clamp(2.4rem,5.4vw,4.8rem)] leading-[1.06] font-light text-[#5A1620] italic mb-12 perspective-1000">
          {fragrance.storyHeading.split(' ').map((word, idx) => (
            <span
              key={`h-${idx}`}
              className="story-flip-word inline-block mr-[0.26em] will-change-transform"
            >
              {word}
            </span>
          ))}
        </h2>

        <div className="space-y-8 perspective-1000 max-w-4xl">
          {fragrance.storyLines.map((line, lineIdx) => (
            <p
              key={lineIdx}
              className="font-editorial text-[clamp(1.8rem,3.6vw,3.1rem)] leading-[1.2] font-light text-[#181412]"
            >
              {line.split(' ').map((word, wIdx) => (
                <span
                  key={`${lineIdx}-${wIdx}`}
                  className="story-flip-word inline-block mr-[0.24em] will-change-transform"
                >
                  {word}
                </span>
              ))}
            </p>
          ))}
        </div>

        <p className="mt-14 pt-6 border-t border-[#181412]/12 text-sm text-[#5C524B] max-w-lg">
          {fragrance.perfumerNote}
        </p>
      </section>

      {/* ===================================================================
          STAGE 3: VELOCITY-LEANING MARQUEE + OLFACTORY PYRAMID (z-10 behind bottle)
      =================================================================== */}
      <section className="relative z-10 py-16 md:py-24 border-y border-[#181412]/12 bg-[#EBE3D5]/55 overflow-hidden">
        {/* Marquee that leans dynamically with Lenis scroll velocity */}
        <div
          ref={marqueeInnerRef}
          className="will-change-transform py-4 select-none"
        >
          <div className="animate-marquee-track font-editorial text-[clamp(3rem,7.2vw,6.8rem)] leading-none font-light text-[#181412] tracking-tight">
            <span className="pr-10">{fragrance.marqueePhrase}</span>
            <span className="pr-10 italic text-[#5A1620]">
              {fragrance.marqueePhrase}
            </span>
            <span className="pr-10">{fragrance.marqueePhrase}</span>
            <span className="pr-10 italic text-[#5A1620]">
              {fragrance.marqueePhrase}
            </span>
          </div>
        </div>

        {/* Olfactory Architecture 3-column breakdown */}
        <div className="max-w-[1280px] mx-auto px-6 md:px-12 mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          <div className="pt-5 border-t border-[#181412]/18">
            <p className="text-xs tracking-[0.2em] uppercase text-[#5A1620] mb-4">
              01. Opening · Top Notes
            </p>
            <ul className="space-y-2.5 font-editorial text-2xl text-[#181412]">
              {fragrance.topNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-[#181412]/18">
            <p className="text-xs tracking-[0.2em] uppercase text-[#5A1620] mb-4">
              02. Core · Heart Notes
            </p>
            <ul className="space-y-2.5 font-editorial text-2xl italic text-[#181412]">
              {fragrance.heartNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-[#181412]/18">
            <p className="text-xs tracking-[0.2em] uppercase text-[#5A1620] mb-4">
              03. Drydown · Base Notes
            </p>
            <ul className="space-y-2.5 font-editorial text-2xl text-[#181412]">
              {fragrance.baseNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===================================================================
          STAGE 4: 3D WORD TUNNEL FLIGHT STAGE (Bottle at z-30 glides through 3D WebGL word rings)
      =================================================================== */}
      <section className="relative z-10 min-h-[155vh] flex flex-col justify-between px-6 md:px-12 py-24 max-w-[1440px] mx-auto">
        <div className="text-center max-w-xl mx-auto">
          <p className="text-xs tracking-[0.22em] uppercase text-[#5C524B] mb-3">
            02. Sillage Immersion
          </p>
          <h3 className="font-editorial text-3xl md:text-5xl font-light text-[#181412]">
            Through the <span className="italic text-[#5A1620]">accords</span>
          </h3>
          <p className="mt-3 text-sm text-[#5C524B]">
            Continue scrolling as N° {fragrance.roman} glides through its raw botanical architecture.
          </p>
        </div>

        {/* Final Closing Reservation Bar & Next/Prev Flacon Switcher (z-40 above canvas) */}
        <div className="relative z-40 mt-auto pt-10 border-t border-[#181412]/15 bg-[#F4EFE6]/92 p-6 md:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#5C524B]">
              N° {fragrance.roman} · {fragrance.concentration}
            </p>
            <h4 className="font-editorial text-3xl md:text-4xl text-[#181412] mt-1">
              {fragrance.name}
            </h4>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleAdd}
              className="px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase bg-[#C42B2B] text-[#F4EFE6] hover:bg-[#5A1620] transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
            >
              Reserve {selectedSize.ml} ml — {formatINR(selectedSize.price)}
            </button>

            <button
              type="button"
              onClick={() => handleSwitchFragrance(prevFragrance.id)}
              className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-medium tracking-[0.14em] uppercase border border-[#181412]/25 hover:border-[#5A1620] hover:text-[#5A1620] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>N° {prevFragrance.roman}</span>
            </button>

            <button
              type="button"
              onClick={() => handleSwitchFragrance(nextFragrance.id)}
              className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-medium tracking-[0.14em] uppercase border border-[#181412]/25 hover:border-[#5A1620] hover:text-[#5A1620] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>N° {nextFragrance.roman}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={returnToCollection}
              className="px-4 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#5C524B] hover:text-[#181412] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              All 10 Flacons
            </button>
          </div>
        </div>
      </section>
    </article>
  );
}
