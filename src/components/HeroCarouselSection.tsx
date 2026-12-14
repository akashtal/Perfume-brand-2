import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BRAND_COPY, FRAGRANCES, formatINR } from '../data/catalog';
import { useAppStore } from '../store/useAppStore';
import {
  liveCarouselBottlePoses,
  registerDomAnchor,
} from '../three/domAnchors';

export function HeroCarouselSection() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    startTarget: 0,
    moved: false,
  });

  const phase = useAppStore((s) => s.phase);
  const carouselIndex = useAppStore((s) => s.carouselIndex);
  const carouselTarget = useAppStore((s) => s.carouselTarget);
  const hoveredBottleId = useAppStore((s) => s.hoveredBottleId);
  const setCarouselTarget = useAppStore((s) => s.setCarouselTarget);
  const nudgeCarousel = useAppStore((s) => s.nudgeCarousel);
  const openProduct = useAppStore((s) => s.openProduct);

  const activeFragrance = FRAGRANCES[carouselIndex] || FRAGRANCES[0];

  // Register DOM anchor so the persistent 10-bottle diagonal arc follows this section every frame
  useEffect(() => {
    registerDomAnchor('carousel-stage', stageRef.current);
    return () => registerDomAnchor('carousel-stage', null);
  }, []);

  // Keyboard arrow navigation when on Home view
  useEffect(() => {
    if (phase !== 'home') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (useAppStore.getState().bagOpen) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        nudgeCarousel(1);
      } else if (e.key === 'ArrowLeft') {
        nudgeCarousel(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, nudgeCarousel]);

  // Horizontal wheel / trackpad swipe rotation over the carousel stage
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const absX = Math.abs(e.deltaX);
    const absY = Math.abs(e.deltaY);
    if (absX > 4 || e.shiftKey) {
      e.preventDefault();
      const delta = (absX > absY ? e.deltaX : e.deltaY) * 0.0042;
      setCarouselTarget(carouselTarget + delta);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      startTarget: useAppStore.getState().carouselTarget,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    if (Math.hypot(dx, dy) > 6) {
      dragStateRef.current.moved = true;
    }
    const projected = dx - dy * 0.28;
    setCarouselTarget(dragStateRef.current.startTarget - projected * 0.0055);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const wasDrag = dragStateRef.current.moved;
    dragStateRef.current.active = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    if (wasDrag) {
      const snapped = Math.round(useAppStore.getState().carouselTarget);
      setCarouselTarget(snapped);
      return;
    }

    const targetId = hoveredBottleId || activeFragrance.id;
    const pose = liveCarouselBottlePoses[targetId];
    if (pose) {
      openProduct(targetId, pose);
    } else {
      openProduct(targetId, {
        position: [window.innerWidth * 0.5, window.innerHeight * 0.5, 0],
        rotation: [0, 0, -0.11],
        scale: 0.95,
      });
    }
  };

  const handleOpenActive = () => {
    const pose = liveCarouselBottlePoses[activeFragrance.id] || {
      position: [window.innerWidth * 0.5, window.innerHeight * 0.5, 0] as [
        number,
        number,
        number,
      ],
      rotation: [0, 0, -0.11] as [number, number, number],
      scale: 0.95,
    };
    openProduct(activeFragrance.id, pose);
  };

  const handleJumpToIndex = (targetIdx: number) => {
    const count = FRAGRANCES.length;
    const current = useAppStore.getState().carouselTarget;
    const currentMod = ((current % count) + count) % count;
    let diff = targetIdx - currentMod;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    setCarouselTarget(current + diff);
  };

  const starPoints = Array.from({ length: 24 }, (_, idx) => {
    const angle = (idx / 24) * Math.PI * 2 - Math.PI / 2;
    const radius = idx % 2 === 0 ? 156 : 124;
    const x = 200 + Math.cos(angle) * radius;
    const y = 200 + Math.sin(angle) * radius;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  return (
    <section
      id="collection"
      className="relative py-20 md:py-28 px-6 md:px-12 border-t border-[#181412]/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6 relative z-20">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#5C524B] mb-3">
              {BRAND_COPY.carousel.eyebrow}
            </p>
            <h2 className="font-editorial text-[clamp(2.6rem,5.5vw,5rem)] leading-[0.92] font-light text-[#181412]">
              {BRAND_COPY.carousel.headingPrefix}{' '}
              <span className="italic text-[#5A1620]">
                {BRAND_COPY.carousel.headingItalic}
              </span>
            </h2>
          </div>

          <p className="text-xs tracking-[0.12em] uppercase text-[#5C524B] max-w-xs md:text-right">
            {BRAND_COPY.carousel.hint}
          </p>
        </div>

        <div
          ref={stageRef}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          className="relative w-full h-[500px] md:h-[580px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none touch-pan-y"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-between px-4 md:px-10 opacity-[0.07] font-editorial text-[clamp(5.5rem,14vw,13rem)] leading-none text-[#181412] select-none overflow-hidden"
          >
            <span>N° {activeFragrance.roman}</span>
            <span className="italic">{activeFragrance.italicWord}</span>
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 1200 560"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
            preserveAspectRatio="none"
          >
            <path
              d="M 40 470 Q 600 220 1160 88"
              fill="none"
              stroke="#C29B52"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          </svg>

          <div
            aria-hidden="true"
            className="pointer-events-none relative w-[330px] h-[330px] md:w-[430px] md:h-[430px] flex items-center justify-center"
          >
            <svg viewBox="0 0 400 400" className="w-full h-full overflow-visible">
              <defs>
                <path
                  id="dujardin-seal-circle"
                  d="M 200, 200 m -174, 0 a 174,174 0 1,1 348,0 a 174,174 0 1,1 -348,0"
                />
              </defs>

              <polygon
                points={starPoints}
                fill="#EBE3D5"
                stroke="#C29B52"
                strokeWidth="1.2"
              />
              <circle
                cx="200"
                cy="200"
                r="102"
                fill="none"
                stroke="rgba(90, 22, 32, 0.25)"
                strokeWidth="1"
              />
              <circle
                cx="200"
                cy="200"
                r="88"
                fill="#5A1620"
                fillOpacity="0.06"
              />

              <g
                className="animate-seal-spin origin-center"
                style={{ transformOrigin: '200px 200px' }}
              >
                <text
                  fill="#5A1620"
                  fontSize="11.5"
                  fontWeight="500"
                  letterSpacing="4.0"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  <textPath href="#dujardin-seal-circle" startOffset="0%">
                    {BRAND_COPY.sealText}
                  </textPath>
                </text>
              </g>
            </svg>
          </div>
        </div>

        <div className="relative z-40 mt-6 pt-8 border-t border-[#181412]/12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#5C524B] mb-2">
              <span className="text-[#5A1620] font-semibold">
                N° {activeFragrance.roman}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeFragrance.family}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                From {formatINR(activeFragrance.sizes[0].price)}
              </span>
            </div>
            <h3 className="font-editorial text-3xl md:text-4xl font-light text-[#181412]">
              {activeFragrance.name}
            </h3>
            <p className="mt-1.5 text-sm text-[#5C524B]">
              {activeFragrance.subtitle}
            </p>
          </div>

          {/* Numbered I - X direct selector buttons */}
          <div className="lg:col-span-4 flex flex-wrap items-center justify-start lg:justify-center gap-1.5">
            {FRAGRANCES.map((frag) => {
              const isCurrent = frag.index === carouselIndex;
              return (
                <button
                  key={frag.id}
                  type="button"
                  onClick={() => handleJumpToIndex(frag.index)}
                  aria-label={`Focus ${frag.name}`}
                  className={`w-8 h-8 text-xs font-editorial transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#5A1620] text-[#F4EFE6] font-medium'
                      : 'text-[#5C524B] hover:text-[#181412] hover:bg-[#EBE3D5]'
                  }`}
                >
                  {frag.roman}
                </button>
              );
            })}
          </div>

          {/* Prev / Next + Open Story CTA */}
          <div className="lg:col-span-3 flex items-center justify-start lg:justify-end gap-3">
            <button
              type="button"
              onClick={() => nudgeCarousel(-1)}
              aria-label="Previous fragrance"
              className="w-10 h-10 flex items-center justify-center border border-[#181412]/25 hover:border-[#5A1620] hover:text-[#5A1620] transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => nudgeCarousel(1)}
              aria-label="Next fragrance"
              className="w-10 h-10 flex items-center justify-center border border-[#181412]/25 hover:border-[#5A1620] hover:text-[#5A1620] transition-colors cursor-pointer shrink-0"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleOpenActive}
              className="px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase bg-[#181412] text-[#F4EFE6] hover:bg-[#C42B2B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Open Story
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
