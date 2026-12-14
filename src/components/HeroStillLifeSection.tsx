import { useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import {
  BRAND_COPY,
  FRAGRANCES,
  HERO_STILL_LIFE_IMAGE,
  formatINR,
} from '../data/catalog';
import { useAppStore } from '../store/useAppStore';
import { liveCarouselBottlePoses } from '../three/domAnchors';

interface HeroStillLifeSectionProps {
  onScrollToCollection: () => void;
}

export function HeroStillLifeSection({
  onScrollToCollection,
}: HeroStillLifeSectionProps) {
  const openProduct = useAppStore((s) => s.openProduct);
  const [imgBroken, setImgBroken] = useState(false);

  const handleInspectFlagship = () => {
    const flagship = FRAGRANCES[0];
    const fallbackPose = liveCarouselBottlePoses[flagship.id] || {
      position: [window.innerWidth * 0.7, window.innerHeight * 0.48, 0] as [
        number,
        number,
        number,
      ],
      rotation: [0, 0, 0] as [number, number, number],
      scale: 0.95,
    };
    openProduct(flagship.id, fallbackPose);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-24 pb-16 md:pt-28 md:pb-24 px-6 md:px-12 max-w-[1440px] mx-auto flex flex-col justify-center"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
        {/* Left editorial column */}
        <div className="lg:col-span-6 flex flex-col justify-between py-4 lg:py-8 relative z-20">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#5C524B] mb-8">
              <span>{BRAND_COPY.hero.eyebrow}</span>
              <span aria-hidden="true">·</span>
              <span>{BRAND_COPY.city}</span>
            </div>

            <h1 className="font-editorial text-[clamp(3.3rem,6.6vw,6.4rem)] leading-[0.9] font-light tracking-tight text-[#181412]">
              {BRAND_COPY.hero.headlineLine1}{' '}
              <span className="italic text-[#5A1620]">
                {BRAND_COPY.hero.headlineItalic}
              </span>
              ,
              <br />
              {BRAND_COPY.hero.headlineLine2}
            </h1>

            <p className="mt-8 text-base md:text-lg leading-relaxed text-[#5C524B] max-w-lg">
              {BRAND_COPY.hero.lede}
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-[#181412]/12 flex flex-wrap items-center justify-between gap-6">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onScrollToCollection}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase bg-[#5A1620] text-[#F4EFE6] hover:bg-[#C42B2B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{BRAND_COPY.hero.primaryAction}</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleInspectFlagship}
                className="inline-flex items-center gap-1.5 px-5 py-3 text-xs font-medium tracking-[0.14em] uppercase text-[#181412] border border-[#181412]/25 hover:border-[#5A1620] hover:text-[#5A1620] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Inspect N° I</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-3 text-xs text-[#5C524B] tabular-nums">
              <span>10 Extraits</span>
              <span aria-hidden="true">/</span>
              <span>
                {formatINR(500)} – {formatINR(1000)}
              </span>
            </div>
          </div>
        </div>

        {/* Right Photorealistic Sunlit Still Life Frame */}
        <div className="lg:col-span-6 flex flex-col justify-between relative z-10">
          <div className="group relative w-full min-h-[460px] md:min-h-[580px] lg:h-full rounded-sm border border-[#181412]/12 bg-[#EAE0D0] overflow-hidden">
            {imgBroken ? (
              <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center bg-gradient-to-br from-[#EFE8DB] to-[#D8C9B2]">
                <span className="font-editorial text-4xl italic text-[#5A1620]">
                  DU JARDIN
                </span>
                <span className="mt-2 text-xs tracking-[0.18em] uppercase text-[#5C524B]">
                  {BRAND_COPY.hero.stillLifeCaption}
                </span>
              </div>
            ) : (
              <img
                src={HERO_STILL_LIFE_IMAGE}
                alt="DU JARDIN N° I crystal perfume bottle on a porous travertine plinth with dried fig, crimson rose, cloves, and sunlit olive leaf shadows"
                referrerPolicy="no-referrer"
                onError={() => setImgBroken(true)}
                className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.025]"
              />
            )}

            {/* Measured bottom contrast scrim for crisp caption legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#181412]/65 via-[#181412]/25 to-transparent"
            />

            <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-4 text-xs text-[#F4EFE6]">
              <span>{BRAND_COPY.hero.stillLifeCaption}</span>
              <span className="font-editorial italic text-base text-[#DFC285] shrink-0 tabular-nums">
                From {formatINR(FRAGRANCES[0].sizes[0].price)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
