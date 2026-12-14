import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ATELIER_PLATES, BRAND_COPY } from '../data/catalog';
import { useAppStore } from '../store/useAppStore';

function wrapRelative(index: number, offset: number, count: number): number {
  return ((((index - offset) % count) + count + count / 2) % count) - count / 2;
}

function normalizeIndex(val: number, count: number): number {
  return ((Math.round(val) % count) + count) % count;
}

export function DraggablePhotoArc() {
  const setCursor = useAppStore((s) => s.setCursor);
  const count = ATELIER_PLATES.length;

  const [offset, setOffset] = useState(0.5);
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const physicsRef = useRef({
    current: 0.5,
    target: 0.5,
    velocity: 0,
    dragging: false,
    hovered: false,
    pauseUntil: 0,
    lastX: 0,
    lastTime: 0,
  });

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastFrame = performance.now();
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const step = (now: number) => {
      const dt = Math.min((now - lastFrame) / 1000, 0.05);
      lastFrame = now;
      const p = physicsRef.current;

      if (!p.dragging) {
        // Apply momentum decay from manual drag
        if (Math.abs(p.velocity) > 0.0004) {
          p.target += p.velocity;
          p.velocity *= 0.92;
        } else if (!prefersReducedMotion && !p.hovered && now > p.pauseUntil) {
          // Gentle continuous gallery auto-scroll across all 10 plates
          p.target += dt * 0.28;
        }
      }

      const prev = p.current;
      p.current += (p.target - p.current) * 0.12;

      if (Math.abs(p.current - prev) > 0.0002) {
        setOffset(p.current);
        setActiveIndex(normalizeIndex(p.current, count));
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [count]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    physicsRef.current.dragging = true;
    physicsRef.current.lastX = e.clientX;
    physicsRef.current.lastTime = performance.now();
    physicsRef.current.velocity = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!physicsRef.current.dragging) return;
    const now = performance.now();
    const dx = e.clientX - physicsRef.current.lastX;
    const dt = Math.max(8, now - physicsRef.current.lastTime);

    const dragScale = viewportWidth < 640 ? 175 : 245;
    const deltaIndex = -dx / dragScale;
    physicsRef.current.target += deltaIndex;
    physicsRef.current.velocity = (deltaIndex / dt) * 16;

    physicsRef.current.lastX = e.clientX;
    physicsRef.current.lastTime = now;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!physicsRef.current.dragging) return;
    physicsRef.current.dragging = false;
    physicsRef.current.pauseUntil = performance.now() + 2400;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const stepBy = (delta: number) => {
    const p = physicsRef.current;
    p.velocity = 0;
    p.target = Math.round(p.target) + delta;
    p.pauseUntil = performance.now() + 2800;
    setActiveIndex(normalizeIndex(p.target, count));
  };

  const jumpToPlate = (plateIndex: number) => {
    const p = physicsRef.current;
    const shortest = wrapRelative(plateIndex, p.current, count);
    p.velocity = 0;
    p.target = p.current + shortest;
    p.pauseUntil = performance.now() + 2800;
    setActiveIndex(plateIndex);
  };

  const isMobile = viewportWidth < 640;
  const isTablet = viewportWidth >= 640 && viewportWidth < 1024;
  const stepX = isMobile ? 168 : isTablet ? 216 : 254;
  const dropFactor = isMobile ? 13 : isTablet ? 22 : 28;
  const rotateFactor = isMobile ? 3.8 : 5.8;

  const activePlate = ATELIER_PLATES[activeIndex] || ATELIER_PLATES[0];
  const totalLabel = String(count).padStart(2, '0');

  return (
    <section
      id="atelier"
      className="relative py-20 md:py-28 px-4 sm:px-6 md:px-12 border-t border-[#181412]/10 bg-[#EBE3D5]/45 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 md:mb-12">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#5C524B] mb-3">
              {BRAND_COPY.atelierArc.eyebrow}
            </p>
            <h2 className="font-editorial text-[clamp(2.3rem,5vw,4.5rem)] leading-[0.94] font-light text-[#181412]">
              {BRAND_COPY.atelierArc.headingPrefix}{' '}
              <span className="italic text-[#5A1620]">
                {BRAND_COPY.atelierArc.headingItalic}
              </span>
            </h2>
          </div>

          <p className="text-sm text-[#5C524B] max-w-md leading-relaxed">
            {BRAND_COPY.atelierArc.subcopy}
          </p>
        </div>

        {/* Continuous Auto-Scrolling & Draggable 10-Photo Arc (2 side-by-side on mobile) */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerEnter={() => {
            physicsRef.current.hovered = true;
            setCursor('drag', 'Drag');
          }}
          onPointerLeave={() => {
            physicsRef.current.hovered = false;
            setCursor('default', '');
          }}
          className="relative h-[280px] sm:h-[350px] md:h-[420px] w-full flex items-center justify-center cursor-grab active:cursor-grabbing select-none touch-pan-y"
        >
          {ATELIER_PLATES.map((plate, i) => {
            const rel = wrapRelative(i, offset, count);
            const absRel = Math.abs(rel);

            // Skip off-screen cards for silky 60fps performance
            if (absRel > 4.2) return null;

            const translateX = rel * stepX;
            const arcDropY = rel * rel * dropFactor;
            const rotateDeg = rel * rotateFactor;
            const scale = isMobile
              ? Math.max(0.84, 1 - absRel * 0.05)
              : Math.max(0.78, 1 - absRel * 0.07);
            const opacity = isMobile
              ? Math.max(0.25, 1 - Math.max(0, absRel - 0.75) * 0.42)
              : Math.max(0.2, 1 - Math.max(0, absRel - 0.9) * 0.34);
            const zIndex = Math.round(30 - absRel * 5);

            return (
              <figure
                key={plate.id}
                onClick={() => jumpToPlate(i)}
                style={{
                  transform: `translate3d(${translateX}px, ${arcDropY}px, 0) rotate(${rotateDeg}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                }}
                className="absolute w-[154px] sm:w-[196px] md:w-[228px] lg:w-[244px] aspect-[3/4] overflow-hidden border border-[#181412]/12 bg-[#E5DAC8] shadow-lg will-change-transform"
              >
                {brokenImages[plate.id] ? (
                  <div
                    className="w-full h-full flex flex-col justify-end p-4 text-[#F4EFE6]"
                    style={{ background: plate.fallbackTone }}
                  >
                    <span className="font-editorial text-2xl italic">
                      {plate.roman}
                    </span>
                    <span className="mt-1 font-editorial text-lg">
                      {plate.title}
                    </span>
                  </div>
                ) : (
                  <img
                    src={plate.image}
                    alt={`${plate.title} — ${plate.caption}`}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    onError={() =>
                      setBrokenImages((prev) => ({ ...prev, [plate.id]: true }))
                    }
                    className="w-full h-full object-cover select-none pointer-events-none"
                  />
                )}
              </figure>
            );
          })}
        </div>

        {/* Clean Unboxed Active Plate Caption & Step Controls */}
        <div className="mt-6 sm:mt-8 pt-6 border-t border-[#181412]/12 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#5C524B] mb-1.5 tabular-nums">
              <span className="text-[#5A1620] font-semibold">
                Plate {activePlate.roman} / {totalLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activePlate.location}</span>
            </div>
            <h3 className="font-editorial text-2xl md:text-3xl text-[#181412]">
              {activePlate.title}
            </h3>
            <p className="mt-1 text-sm text-[#5C524B]">{activePlate.caption}</p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => stepBy(-1)}
              aria-label="Previous atelier plate"
              className="w-10 h-10 flex items-center justify-center border border-[#181412]/25 hover:border-[#5A1620] hover:text-[#5A1620] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => stepBy(1)}
              aria-label="Next atelier plate"
              className="w-10 h-10 flex items-center justify-center border border-[#181412]/25 hover:border-[#5A1620] hover:text-[#5A1620] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
