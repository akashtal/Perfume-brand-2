import { ArrowUpRight } from 'lucide-react';
import stillLifeImage from '../assets/images/dujardin_hero_stilllife_1797195266508.jpg';
import macerationImage from '../assets/images/atelier_maceration_vault_1797193844045.jpg';
import ingredientsImage from '../assets/images/atelier_botanical_cloves_1797193844751.jpg';
import { BRAND_COPY, FRAGRANCES, formatINR } from '../data/catalog';
import { useAppStore } from '../store/useAppStore';
import { FooterContactSection } from './FooterContactSection';

interface AboutPageProps {
  onScrollResetTop: () => void;
  onOpenProducts: () => void;
}

const DIFFERENCES = [
  {
    title: 'Extrait de parfum strength',
    text: 'Every perfume is made at 25–34% concentration — the strongest category of fragrance. Most high-street perfumes are eau de toilette (5–15%).',
  },
  {
    title: 'Ingredients from across India',
    text: 'Rose from Kannauj, pepper from Malabar, black cardamom from Sikkim, white tea and agarwood from Assam — blended with a few classic imports.',
  },
  {
    title: 'Rested for weeks',
    text: 'After blending, each batch is left to mature for weeks — some ingredients for up to a year — so the notes settle together before it is filtered and bottled.',
  },
  {
    title: 'Filled and finished by hand',
    text: 'Bottles are filled, sealed and labelled in small lots at our Lachit Nagar atelier, so every bottle is checked before it reaches you.',
  },
];

const NOTE_LAYERS = [
  {
    layer: 'Top notes',
    when: 'First 15–30 minutes',
    text: 'The bright first impression — citrus, pepper and fresh leaves. They are the first thing you smell and the first to fade.',
  },
  {
    layer: 'Heart notes',
    when: '30 minutes to 4 hours',
    text: 'The character of the perfume — flowers, spices and tea. This is what people around you will notice most.',
  },
  {
    layer: 'Base notes',
    when: '4 hours and beyond',
    text: 'The warm, lasting trail — woods, resins, amber and musk. They stay closest to the skin until the end of the day.',
  },
];

const WEAR_TIPS = [
  'Spray on pulse points — inner wrists, neck and behind the ears — where warmth helps the scent bloom.',
  'Two to three sprays is enough. Extrait is concentrated, so start light and add more if needed.',
  'Do not rub your wrists together; it breaks down the top notes faster.',
  'Apply to moisturised skin, or just after a shower — perfume lasts longer on hydrated skin.',
];

const CARE_TIPS = [
  'Store bottles away from sunlight, heat and humidity — a drawer or cupboard is ideal, not the bathroom.',
  'Keep the cap on between uses to protect the perfume from air.',
  'Kept well, an unopened extrait stays fresh for several years.',
];

const FAQS = [
  {
    q: 'Which perfume should I start with?',
    a: 'If you like fresh scents, try Figuier & Sève or Vétiver de Pluie. For florals, Rose Sanglante or Rajanigandha Crue. For warm and woody, Oud d’Assam or Encens Nocturne. Not sure? Order a 30 ml bottle, or visit the boutique to try them all on skin.',
  },
  {
    q: 'Are your perfumes unisex?',
    a: 'Yes. Every DU JARDIN perfume is designed to be worn by anyone — choose by the notes you enjoy rather than by label.',
  },
  {
    q: 'Which bottle size should I buy?',
    a: '30 ml is ideal for trying a new perfume or for travel. 50 ml is our most popular size for everyday wear. 100 ml offers the best value per millilitre.',
  },
  {
    q: 'Do you ship across India?',
    a: `Yes. ${BRAND_COPY.footer.subnote}`,
  },
  {
    q: 'Can I get a sample?',
    a: 'Every order includes a complimentary sample of another perfume of your choice — select it in your shopping bag before checkout.',
  },
];

function sizePriceRange(ml: 30 | 50 | 100) {
  const prices = FRAGRANCES.map((f) => f.sizes.find((s) => s.ml === ml)?.price ?? 0).filter(Boolean);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return min === max ? formatINR(min) : `${formatINR(min)} – ${formatINR(max)}`;
}

const SIZE_GUIDE: { ml: 30 | 50 | 100; use: string; sprays: string }[] = [
  { ml: 30, use: 'Discovery & travel', sprays: 'About 300 sprays' },
  { ml: 50, use: 'Everyday wear', sprays: 'About 500 sprays' },
  { ml: 100, use: 'Best value & signature scent', sprays: 'About 1,000 sprays' },
];

const sectionHeading = 'font-editorial text-[clamp(2.2rem,4.6vw,4rem)] leading-[0.96] font-light text-[#181412]';
const eyebrow = 'text-xs tracking-[0.2em] uppercase text-[#5C524B] mb-4';

export function AboutPage({ onScrollResetTop, onOpenProducts }: AboutPageProps) {
  const openProductDetail = useAppStore((s) => s.openProductDetail);

  const handleOpenPerfume = (id: string) => {
    openProductDetail(id);
    window.setTimeout(() => onScrollResetTop(), 20);
  };

  return (
    <div className="relative z-[35] bg-[#F4EFE6]">
      {/* Page header */}
      <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7">
            <p className={eyebrow}>About DU JARDIN</p>
            <h1 className="font-editorial text-[clamp(3rem,6.4vw,6rem)] leading-[0.92] font-light tracking-tight text-[#181412]">
              Perfume made slowly, <span className="italic text-[#5A1620]">in Guwahati.</span>
            </h1>
            <p className="mt-8 text-lg text-[#5C524B] leading-relaxed max-w-2xl">
              We are a {BRAND_COPY.houseType.toLowerCase()} creating {FRAGRANCES.length} long-lasting
              perfumes from Indian botanicals. This page explains who we are, how our perfumes are
              made, and everything you need to know to choose the right one.
            </p>
            <dl className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-y-6 border-t border-[#181412]/12 pt-8">
              {[
                ['Founded', '2019'],
                ['Perfumes', String(FRAGRANCES.length)],
                ['Strength', '25–34%'],
                ['Based in', 'Guwahati'],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[11px] tracking-[0.16em] uppercase text-[#5C524B]">{label}</dt>
                  <dd className="mt-1 font-editorial text-3xl text-[#5A1620]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-5">
            <img
              src={stillLifeImage}
              alt="A DU JARDIN perfume bottle on a stone plinth beside fresh roses and cloves"
              className="w-full aspect-[4/5] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Our story */}
      <section className="py-20 md:py-28 px-6 md:px-12 border-t border-[#181412]/10 bg-[#EBE3D5]/50">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <img
              src={macerationImage}
              alt="Shelves of amber glass bottles resting in the DU JARDIN maceration room"
              loading="lazy"
              className="w-full aspect-[4/5] object-cover"
            />
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2">
            <p className={eyebrow}>Our story</p>
            <h2 className={sectionHeading}>
              From a small studio <span className="italic text-[#5A1620]">to ten signatures</span>
            </h2>
            <div className="mt-7 space-y-4 text-base text-[#5C524B] leading-relaxed max-w-2xl">
              <p>
                DU JARDIN — “of the garden” — began in 2019 as a small studio in Lachit Nagar,
                Guwahati, with a simple idea: the plants, teas, woods and flowers of India deserve
                perfumes as refined as any made in Europe.
              </p>
              <p>
                Assam gave us our starting point — monsoon rain, white tea, and agarwood (oud).
                From there we looked across the country: Kannauj, the historic perfume town of
                Uttar Pradesh, for its rose; Kerala’s Malabar coast for pepper; Sikkim for smoky
                black cardamom.
              </p>
              <p>
                Today our collection numbers ten perfumes, each identified by a Roman numeral from
                I to X. They are still blended, rested and bottled in small batches at the same
                atelier, and you can try every one of them at our boutique.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What makes them different */}
      <section className="py-20 md:py-28 px-6 md:px-12 border-t border-[#181412]/10">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className={eyebrow}>What makes our perfumes different</p>
              <h2 className={sectionHeading}>
                Richer, longer, <span className="italic text-[#5A1620]">more personal</span>
              </h2>
              <img
                src={ingredientsImage}
                alt="Cloves, resin and fresh leaves beside a brass weight on a stone plinth"
                loading="lazy"
                className="mt-10 w-full aspect-[4/3] object-cover"
              />
            </div>
            <ol className="lg:col-span-7 divide-y divide-[#181412]/12 border-y border-[#181412]/12">
              {DIFFERENCES.map((d, i) => (
                <li key={d.title} className="py-8 grid grid-cols-[3rem_1fr] gap-4">
                  <span className="font-editorial italic text-2xl text-[#C29B52]">0{i + 1}</span>
                  <div>
                    <h3 className="font-editorial text-3xl text-[#181412]">{d.title}</h3>
                    <p className="mt-2 text-base text-[#5C524B] leading-relaxed max-w-xl">{d.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* How notes work */}
      <section className="py-20 md:py-28 px-6 md:px-12 bg-[#181412] text-[#F4EFE6]">
        <div className="max-w-[1440px] mx-auto">
          <p className="text-xs tracking-[0.2em] uppercase text-[#C29B52] mb-4">Reading a perfume</p>
          <h2 className="font-editorial text-[clamp(2.2rem,4.6vw,4rem)] leading-[0.96] font-light max-w-3xl">
            How a perfume <span className="italic text-[#DFC285]">changes on your skin</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base text-[#F4EFE6]/70 leading-relaxed">
            Every perfume below is described with three layers of notes. They don’t all appear at
            once — a perfume unfolds over the day.
          </p>
          <ol className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-px bg-[#F4EFE6]/12 border border-[#F4EFE6]/12">
            {NOTE_LAYERS.map((n) => (
              <li key={n.layer} className="bg-[#181412] p-8 md:p-10">
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#C29B52]">{n.when}</p>
                <h3 className="mt-3 font-editorial text-3xl">{n.layer}</h3>
                <p className="mt-3 text-sm text-[#F4EFE6]/70 leading-relaxed">{n.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The collection in detail */}
      <section className="py-20 md:py-28 px-6 md:px-12" aria-labelledby="about-collection">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className={eyebrow}>The collection in detail</p>
              <h2 id="about-collection" className={sectionHeading}>
                All {FRAGRANCES.length} perfumes, <span className="italic text-[#5A1620]">explained</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenProducts}
              className="self-start md:self-auto inline-flex items-center gap-2 px-6 py-3.5 text-xs font-medium tracking-[0.15em] uppercase border border-[#181412]/25 text-[#181412] hover:border-[#5A1620] hover:text-[#5A1620] transition-colors cursor-pointer"
            >
              Shop all perfumes <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {FRAGRANCES.map((f) => (
              <article
                key={f.id}
                className="grid grid-cols-[64px_1fr] sm:grid-cols-[132px_1fr] gap-4 sm:gap-7 p-4 sm:p-6 bg-[#FBF8F2] border border-[#181412]/10"
              >
                <img
                  src={f.visual.image}
                  alt={`${f.name} perfume bottle`}
                  loading="lazy"
                  className="w-full aspect-[3/4] object-cover bg-[#EBE3D5]"
                />
                <div className="min-w-0">
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#5C524B]">
                    N° {f.roman} · {f.family}
                  </p>
                  <h3 className="mt-1 font-editorial text-3xl text-[#181412] leading-tight">{f.name}</h3>
                  <p className="mt-1 text-sm text-[#5C524B] leading-relaxed">{f.subtitle}</p>

                  <dl className="mt-4 space-y-1.5 text-sm">
                    {[
                      ['Top', f.topNotes],
                      ['Heart', f.heartNotes],
                      ['Base', f.baseNotes],
                    ].map(([label, notes]) => (
                      <div key={label as string} className="grid grid-cols-[3rem_1fr] gap-2">
                        <dt className="text-[#5A1620] font-medium">{label as string}</dt>
                        <dd className="text-[#181412]/85">{(notes as string[]).join(', ')}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#5C524B]">
                    <span>Lasts {f.longevity.toLowerCase()}</span>
                    <span>{f.concentration.replace('Extrait de Parfum · ', '')} oil</span>
                    <span>Sourced: {f.origin}</span>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 pt-4 border-t border-[#181412]/10">
                    <span className="text-sm text-[#181412] tabular-nums">
                      From {formatINR(f.sizes[0].price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleOpenPerfume(f.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium tracking-[0.12em] uppercase text-[#5A1620] hover:text-[#181412] cursor-pointer"
                    >
                      View perfume <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sizes & prices */}
      <section className="py-20 md:py-28 px-6 md:px-12 border-t border-[#181412]/10 bg-[#EBE3D5]/50">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className={eyebrow}>Sizes &amp; prices</p>
            <h2 className={sectionHeading}>
              Three sizes, <span className="italic text-[#5A1620]">one quality</span>
            </h2>
            <p className="mt-6 text-base text-[#5C524B] leading-relaxed">
              Every perfume comes in the same three bottles. The perfume inside is identical — only
              the quantity changes. Spray counts are approximate.
            </p>
          </div>
          <div className="lg:col-span-8 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left border-t border-[#181412]/15">
              <thead>
                <tr className="text-[11px] tracking-[0.16em] uppercase text-[#5C524B]">
                  <th scope="col" className="py-4 pr-4 font-medium">Size</th>
                  <th scope="col" className="py-4 pr-4 font-medium">Best for</th>
                  <th scope="col" className="py-4 pr-4 font-medium">Approx. sprays</th>
                  <th scope="col" className="py-4 font-medium text-right">Price</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_GUIDE.map((s) => (
                  <tr key={s.ml} className="border-t border-[#181412]/12">
                    <th scope="row" className="py-6 pr-4 font-editorial text-3xl font-normal text-[#5A1620]">
                      {s.ml} ml
                    </th>
                    <td className="py-6 pr-4 text-sm text-[#181412]">{s.use}</td>
                    <td className="py-6 pr-4 text-sm text-[#5C524B]">{s.sprays}</td>
                    <td className="py-6 text-sm text-[#181412] text-right tabular-nums whitespace-nowrap">
                      {sizePriceRange(s.ml)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Wear & care */}
      <section className="py-20 md:py-28 px-6 md:px-12 border-t border-[#181412]/10">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
          <div>
            <p className={eyebrow}>How to wear it</p>
            <h2 className={sectionHeading}>
              Make it <span className="italic text-[#5A1620]">last all day</span>
            </h2>
            <ul className="mt-8 border-t border-[#181412]/12">
              {WEAR_TIPS.map((tip) => (
                <li key={tip} className="py-4 border-b border-[#181412]/12 text-base text-[#5C524B] leading-relaxed flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 w-1.5 h-1.5 rotate-45 bg-[#C29B52] shrink-0" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={eyebrow}>Caring for your bottle</p>
            <h2 className={sectionHeading}>
              Keep it <span className="italic text-[#5A1620]">fresh for years</span>
            </h2>
            <ul className="mt-8 border-t border-[#181412]/12">
              {CARE_TIPS.map((tip) => (
                <li key={tip} className="py-4 border-b border-[#181412]/12 text-base text-[#5C524B] leading-relaxed flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 w-1.5 h-1.5 rotate-45 bg-[#C29B52] shrink-0" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28 px-6 md:px-12 border-t border-[#181412]/10 bg-[#EBE3D5]/50">
        <div className="max-w-[1100px] mx-auto">
          <p className={eyebrow}>Frequently asked questions</p>
          <h2 className={sectionHeading}>
            Good to <span className="italic text-[#5A1620]">know</span>
          </h2>
          <div className="mt-10 border-t border-[#181412]/15">
            {FAQS.map((f) => (
              <details key={f.q} className="group border-b border-[#181412]/15 py-5">
                <summary className="flex items-center justify-between gap-6 cursor-pointer list-none font-editorial text-2xl text-[#181412] [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="text-[#5A1620] text-2xl transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-base text-[#5C524B] leading-relaxed max-w-3xl">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <FooterContactSection />
    </div>
  );
}
