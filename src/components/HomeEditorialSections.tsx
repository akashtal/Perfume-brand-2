import { ArrowUpRight, Clock, Droplets, Gift, Truck } from 'lucide-react';
import perfumerImage from '../assets/images/atelier_glassblowing_1797193843880.jpg';
import roseHarvestImage from '../assets/images/atelier_harvest_grasse_1797193844300.jpg';
import { BRAND_COPY, FRAGRANCES } from '../data/catalog';

interface HomeSectionNavProps {
  onOpenProducts: () => void;
  onOpenAbout: () => void;
  onOpenContact: () => void;
}

const minPrice = Math.min(...FRAGRANCES.flatMap((f) => f.sizes.map((s) => s.price)));
const maxPrice = Math.max(...FRAGRANCES.flatMap((f) => f.sizes.map((s) => s.price)));

const HIGHLIGHTS = [
  {
    icon: Droplets,
    title: 'Extrait strength',
    text: '25–34% perfume oil — the richest concentration, so a little lasts a long time.',
  },
  {
    icon: Clock,
    title: '8 to 16 hours',
    text: 'Made to stay on skin from morning meetings to late dinners.',
  },
  {
    icon: Truck,
    title: 'Free pan-India shipping',
    text: 'On orders above ₹900, with same-day courier across Guwahati.',
  },
  {
    icon: Gift,
    title: 'A free sample',
    text: 'Choose a complimentary sample of another perfume with every order.',
  },
];

/** A quick row of reasons to buy, shown right after the bottle carousel. */
export function HomeHighlightsStrip() {
  return (
    <section
      aria-label="Why customers choose DU JARDIN"
      className="relative z-[35] bg-[#181412] text-[#F4EFE6] border-t border-[#C29B52]/30"
    >
      <ul className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {HIGHLIGHTS.map(({ icon: Icon, title, text }, i) => (
          <li
            key={title}
            className={`flex gap-4 px-6 md:px-10 py-8 md:py-10 border-[#F4EFE6]/10 ${
              i > 0 ? 'border-t sm:border-t-0' : ''
            } ${i % 2 === 1 ? 'sm:border-l' : ''} ${i >= 2 ? 'sm:border-t lg:border-t-0' : ''} ${
              i > 0 ? 'lg:border-l' : ''
            }`}
          >
            <Icon className="w-5 h-5 text-[#C29B52] mt-1 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-editorial text-2xl leading-tight">{title}</p>
              <p className="mt-1.5 text-sm text-[#F4EFE6]/65 leading-relaxed">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** A short "About us" introduction that links through to the full About page. */
export function HomeAboutSection({ onOpenAbout, onOpenProducts }: HomeSectionNavProps) {
  const stats = [
    { value: String(FRAGRANCES.length), label: 'Signature perfumes' },
    { value: '2019', label: 'Atelier founded' },
    { value: '3', label: 'Bottle sizes' },
  ];

  return (
    <section
      id="about-us"
      className="relative z-[35] bg-[#F4EFE6] py-20 md:py-28 px-6 md:px-12 border-t border-[#181412]/10"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5 relative">
          <img
            src={perfumerImage}
            alt="A DU JARDIN perfumer inspecting a freshly blended flask of perfume in the atelier"
            loading="lazy"
            className="w-full aspect-[4/5] object-cover"
          />
          <p className="absolute left-4 bottom-4 px-3 py-1.5 bg-[#F4EFE6]/92 text-[11px] tracking-[0.16em] uppercase text-[#5A1620]">
            Blended by hand · Guwahati
          </p>
        </div>

        <div className="lg:col-span-7">
          <p className="text-xs tracking-[0.2em] uppercase text-[#5C524B] mb-4">About us</p>
          <h2 className="font-editorial text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.95] font-light text-[#181412]">
            A small perfume house from <span className="italic text-[#5A1620]">Assam</span>
          </h2>
          <div className="mt-7 space-y-4 text-base text-[#5C524B] leading-relaxed max-w-2xl">
            <p>
              DU JARDIN is an independent perfumery in Lachit Nagar, Guwahati. Since 2019 we have
              been blending long-lasting perfumes from ingredients found across India — Assam tea
              and agarwood, Kannauj rose, Malabar pepper and Himalayan cardamom.
            </p>
            <p>
              Every bottle is mixed in small batches, left to rest for weeks so the notes settle,
              then filtered and filled by hand. The result is a fragrance that feels personal,
              lasts all day, and is priced fairly from {`₹${minPrice}`} to {`₹${maxPrice.toLocaleString('en-IN')}`}.
            </p>
          </div>

          <dl className="mt-10 grid grid-cols-3 border-y border-[#181412]/12">
            {stats.map((s, i) => (
              <div key={s.label} className={`py-6 pr-4 ${i > 0 ? 'pl-4 sm:pl-6 border-l border-[#181412]/12' : ''}`}>
                <dd className="font-editorial text-4xl md:text-5xl font-light text-[#5A1620] leading-none">
                  {s.value}
                </dd>
                <dt className="mt-2 text-[11px] tracking-[0.14em] uppercase text-[#5C524B] leading-snug">
                  {s.label}
                </dt>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenAbout}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-medium tracking-[0.15em] uppercase bg-[#181412] text-[#F4EFE6] hover:bg-[#5A1620] transition-colors cursor-pointer"
            >
              Read our story <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenProducts}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-medium tracking-[0.15em] uppercase border border-[#181412]/25 text-[#181412] hover:border-[#5A1620] hover:text-[#5A1620] transition-colors cursor-pointer"
            >
              Shop all perfumes
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Full-width photographic banner placed before the footer. */
export function HomeImageBanner({ onOpenProducts, onOpenContact }: HomeSectionNavProps) {
  return (
    <section
      aria-labelledby="home-banner-title"
      className="relative z-[35] overflow-hidden min-h-[560px] md:min-h-[640px] flex items-center"
    >
      <img
        src={roseHarvestImage}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-[center_60%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#181412]/90 via-[#181412]/65 to-[#181412]/15"
      />

      <div className="relative w-full max-w-[1440px] mx-auto px-6 md:px-12 py-20 text-[#F4EFE6]">
        <p className="text-xs tracking-[0.22em] uppercase text-[#DFC285] mb-5">
          Fresh from the harvest · Small batches
        </p>
        <h2
          id="home-banner-title"
          className="font-editorial text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.94] font-light max-w-3xl"
        >
          Petals picked at dawn, <span className="italic text-[#DFC285]">bottled by hand.</span>
        </h2>
        <p className="mt-6 max-w-xl text-base text-[#F4EFE6]/80 leading-relaxed">
          Our rose is harvested before sunrise in Kannauj while the dew is still on the flower, then
          blended at our Guwahati atelier. Discover the full collection, or visit the boutique to
          try every perfume on skin.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onOpenProducts}
            className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-medium tracking-[0.15em] uppercase bg-[#C29B52] text-[#181412] hover:bg-[#DFC285] transition-colors cursor-pointer"
          >
            Shop the collection <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-medium tracking-[0.15em] uppercase border border-[#F4EFE6]/45 text-[#F4EFE6] hover:border-[#DFC285] hover:text-[#DFC285] transition-colors cursor-pointer"
          >
            Visit the boutique
          </button>
        </div>
        <p className="mt-10 text-xs tracking-[0.14em] uppercase text-[#F4EFE6]/55">
          {BRAND_COPY.addressLine2} · {BRAND_COPY.city}
        </p>
      </div>
    </section>
  );
}
