import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react';
import {
  ATELIER_PLATES,
  FRAGRANCES,
  HERO_STILL_LIFE_IMAGE,
  formatINR,
  type BottleSizeOption,
  type Fragrance,
} from '../data/catalog';
import { useAppStore } from '../store/useAppStore';
import { FooterContactSection } from './FooterContactSection';

interface ProductDetailPageProps {
  onScrollResetTop: () => void;
}

export function ProductDetailPage({
  onScrollResetTop,
}: ProductDetailPageProps) {
  const selectedBottleId = useAppStore((s) => s.selectedBottleId);
  const openProductsCatalog = useAppStore((s) => s.openProductsCatalog);
  const openProductDetail = useAppStore((s) => s.openProductDetail);
  const openProduct = useAppStore((s) => s.openProduct);
  const addToBag = useAppStore((s) => s.addToBag);

  const fragrance = useMemo(
    () => FRAGRANCES.find((f) => f.id === selectedBottleId) || FRAGRANCES[0],
    [selectedBottleId]
  );

  const [selectedSize, setSelectedSize] = useState<BottleSizeOption>(
    fragrance.sizes[1]
  );
  const [quantity, setQuantity] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const [quickAddedId, setQuickAddedId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedSize(fragrance.sizes[1]);
    setQuantity(1);
    setActiveImageIdx(0);
    setJustAdded(false);
    onScrollResetTop();
  }, [fragrance.id, fragrance.sizes, onScrollResetTop]);

  // Curate 3 editorial gallery frames for the PDP left column
  const galleryImages = useMemo(() => {
    const craftPlateA = ATELIER_PLATES[fragrance.index % ATELIER_PLATES.length];
    const craftPlateB =
      ATELIER_PLATES[(fragrance.index + 2) % ATELIER_PLATES.length];
    return [
      {
        src: fragrance.visual.image,
        label: `N° ${fragrance.roman} Studio Flacon`,
        applyFilter: true,
      },
      {
        src:
          fragrance.index === 0 ? HERO_STILL_LIFE_IMAGE : craftPlateA.image,
        label:
          fragrance.index === 0
            ? 'Sunlit Travertine Study'
            : `${craftPlateA.title} · ${craftPlateA.location}`,
        applyFilter: false,
      },
      {
        src: craftPlateB.image,
        label: `${craftPlateB.title} · ${craftPlateB.location}`,
        applyFilter: false,
      },
    ];
  }, [fragrance]);

  // Suggest 4 curated complementary products (excluding current product)
  const suggestedProducts = useMemo(() => {
    const others = FRAGRANCES.filter((f) => f.id !== fragrance.id);
    const currentWords = fragrance.family.toLowerCase().split(/\s+/);

    return [...others]
      .sort((a, b) => {
        const aScore = currentWords.reduce(
          (acc, w) => acc + (a.family.toLowerCase().includes(w) ? 2 : 0),
          0
        );
        const bScore = currentWords.reduce(
          (acc, w) => acc + (b.family.toLowerCase().includes(w) ? 2 : 0),
          0
        );
        if (bScore !== aScore) return bScore - aScore;
        return Math.abs(a.index - fragrance.index) - Math.abs(b.index - fragrance.index);
      })
      .slice(0, 4);
  }, [fragrance]);

  const handleAddToCart = () => {
    addToBag(fragrance.id, selectedSize.ml, selectedSize.price, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  const handleQuickAddSuggestion = (e: React.MouseEvent, item: Fragrance) => {
    e.stopPropagation();
    const defSize = item.sizes[1];
    addToBag(item.id, defSize.ml, defSize.price, 1);
    setQuickAddedId(item.id);
    window.setTimeout(() => {
      setQuickAddedId((curr) => (curr === item.id ? null : curr));
    }, 1500);
  };

  const handleOpenScrollStory = () => {
    openProduct(fragrance.id, {
      position: [window.innerWidth * 0.5, window.innerHeight * 0.46, 0],
      rotation: [0, 0, 0],
      scale: 1.05,
    });
  };

  const activePhoto = galleryImages[activeImageIdx] || galleryImages[0];
  const lineTotal = selectedSize.price * quantity;

  return (
    <div className="min-h-screen bg-[#F4EFE6] text-[#181412]">
      {/* Breadcrumb Bar */}
      <div className="pt-24 pb-5 px-6 md:px-12 max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-4 border-b border-[#181412]/10">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2.5 text-xs tracking-[0.14em] uppercase text-[#5C524B]"
        >
          <button
            type="button"
            onClick={() => {
              openProductsCatalog();
              window.setTimeout(() => onScrollResetTop(), 20);
            }}
            className="inline-flex items-center gap-1.5 hover:text-[#5A1620] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Products</span>
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#181412]">
            N° {fragrance.roman} · {fragrance.name}
          </span>
        </nav>

        <button
          type="button"
          onClick={handleOpenScrollStory}
          className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#5A1620] hover:text-[#C42B2B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Interactive Story View</span>
        </button>
      </div>

      {/* Main 2-Column E-Commerce PDP: Sticky Gallery Left + Contiguous Purchase Module Right */}
      <section className="px-6 md:px-12 py-10 md:py-14 max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Studio Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
            <div
              className={`aspect-[3/4] w-full border border-[#181412]/10 overflow-hidden ${
                activePhoto.applyFilter ? 'bg-white p-4 sm:p-6' : 'bg-[#EFE8DB]'
              }`}
            >
              <img
                src={activePhoto.src}
                alt={`DU JARDIN ${fragrance.name} — ${activePhoto.label}`}
                referrerPolicy="no-referrer"
                className={
                  activePhoto.applyFilter
                    ? 'w-full h-full object-contain object-center'
                    : 'w-full h-full object-cover object-center'
                }
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              {galleryImages.map((img, idx) => {
                const selected = idx === activeImageIdx;
                return (
                  <button
                    key={img.label}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View ${img.label}`}
                    className={`aspect-[4/3] overflow-hidden border transition-colors cursor-pointer ${
                      img.applyFilter ? 'bg-white p-1.5' : 'bg-[#EFE8DB]'
                    } ${
                      selected
                        ? 'border-[#5A1620] ring-1 ring-[#5A1620]'
                        : 'border-[#181412]/12 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.label}
                      referrerPolicy="no-referrer"
                      className={
                        img.applyFilter
                          ? 'w-full h-full object-contain'
                          : 'w-full h-full object-cover'
                      }
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Contiguous Purchase Module */}
          <div className="lg:col-span-6 space-y-8">
            <div className="pb-6 border-b border-[#181412]/12">
              <div className="flex flex-wrap items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#5C524B] mb-3">
                <span className="text-[#5A1620] font-semibold">
                  N° {fragrance.roman}
                </span>
                <span aria-hidden="true">·</span>
                <span>{fragrance.family}</span>
                <span aria-hidden="true">·</span>
                <span>{fragrance.concentration}</span>
              </div>

              <h1 className="font-editorial text-[clamp(2.6rem,4.6vw,4.2rem)] leading-[0.95] font-light text-[#181412]">
                {fragrance.name}
              </h1>

              <p className="mt-3 text-base text-[#5C524B] leading-relaxed">
                {fragrance.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-baseline gap-4">
                <span className="text-3xl font-medium text-[#181412] tabular-nums">
                  {formatINR(selectedSize.price)}
                </span>
                <span className="text-xs text-[#5C524B]">
                  Inclusive of all taxes · SKU {selectedSize.sku}
                </span>
              </div>

              <p className="mt-2 text-xs font-medium text-[#5A1620]">
                In Stock · Ready to dispatch from Lachit Nagar, Guwahati
              </p>
            </div>

            {/* Volume Selector + Quantity + Add to Cart */}
            <div className="space-y-6 pb-8 border-b border-[#181412]/12">
              <div>
                <p className="text-xs tracking-[0.15em] uppercase text-[#5C524B] mb-3">
                  Select Flacon Volume
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {fragrance.sizes.map((opt) => {
                    const active = opt.ml === selectedSize.ml;
                    return (
                      <button
                        key={opt.ml}
                        type="button"
                        onClick={() => setSelectedSize(opt)}
                        className={`py-3.5 px-3 text-center border transition-colors cursor-pointer tabular-nums ${
                          active
                            ? 'bg-[#181412] text-[#F4EFE6] border-[#181412]'
                            : 'bg-[#F4EFE6] text-[#181412] border-[#181412]/20 hover:border-[#5A1620]'
                        }`}
                      >
                        <span className="block text-sm font-medium">
                          {opt.ml} ml
                        </span>
                        <span
                          className={`block text-xs mt-0.5 ${
                            active ? 'text-[#DFC285]' : 'text-[#5C524B]'
                          }`}
                        >
                          {formatINR(opt.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity & Primary Add to Cart CTA */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <div className="inline-flex items-center justify-between border border-[#181412]/22 bg-[#F4EFE6] px-2 h-12 sm:w-36 shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-8 h-8 flex items-center justify-center text-[#181412] hover:text-[#5A1620] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <span className="text-sm font-medium tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="w-8 h-8 flex items-center justify-center text-[#181412] hover:text-[#5A1620] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="flex-1 h-12 px-7 inline-flex items-center justify-center gap-2.5 text-xs font-medium tracking-[0.16em] uppercase bg-[#C42B2B] text-[#F4EFE6] hover:bg-[#5A1620] transition-colors cursor-pointer whitespace-nowrap tabular-nums"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Added to Cart</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                      <span>Add to Cart — {formatINR(lineTotal)}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Delivery & Craft Assurance */}
              <div className="flex items-start gap-3 p-4 bg-[#EBE3D5]/70 border border-[#181412]/10 text-xs text-[#5C524B] leading-relaxed">
                <Truck
                  className="w-4 h-4 text-[#5A1620] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <p>
                  Complimentary pan-India shipping on orders above ₹900 (₹75 flat courier below ₹900). Same-day hand delivery available across Guwahati, plus 1 free 2 ml atelier sample vial in every parcel.
                </p>
              </div>
            </div>

            {/* Specifications Table */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-8 border-b border-[#181412]/12 text-xs">
              <div>
                <span className="block uppercase tracking-[0.14em] text-[#5C524B] mb-1">
                  Origin
                </span>
                <span className="text-sm font-medium text-[#181412]">
                  {fragrance.origin}
                </span>
              </div>
              <div>
                <span className="block uppercase tracking-[0.14em] text-[#5C524B] mb-1">
                  Longevity
                </span>
                <span className="text-sm font-medium text-[#181412] tabular-nums">
                  {fragrance.longevity}
                </span>
              </div>
              <div>
                <span className="block uppercase tracking-[0.14em] text-[#5C524B] mb-1">
                  Batch Year
                </span>
                <span className="text-sm font-medium text-[#181412] tabular-nums">
                  {fragrance.year}
                </span>
              </div>
              <div>
                <span className="block uppercase tracking-[0.14em] text-[#5C524B] mb-1">
                  Craft
                </span>
                <span className="text-sm font-medium text-[#181412]">
                  Small Batch
                </span>
              </div>
            </div>

            {/* Olfactory Story & Pyramid */}
            <div className="space-y-6">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#5A1620] mb-2">
                  The Composition
                </p>
                <h2 className="font-editorial text-2xl md:text-3xl italic text-[#181412] mb-3">
                  {fragrance.storyHeading}
                </h2>
                <div className="space-y-2.5 text-sm text-[#5C524B] leading-relaxed">
                  {fragrance.storyLines.map((line, idx) => (
                    <p key={idx}>{line}</p>
                  ))}
                </div>
                <p className="mt-3 text-xs text-[#5C524B] italic">
                  Perfumer’s Bench Note: {fragrance.perfumerNote}
                </p>
              </div>

              {/* 3-Column Olfactory Notes */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-5 border-t border-[#181412]/12">
                <div>
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#5A1620] mb-2">
                    01. Top Notes
                  </p>
                  <ul className="space-y-1 text-sm text-[#181412]">
                    {fragrance.topNotes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#5A1620] mb-2">
                    02. Heart Notes
                  </p>
                  <ul className="space-y-1 text-sm text-[#181412]">
                    {fragrance.heartNotes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#5A1620] mb-2">
                    03. Base Notes
                  </p>
                  <ul className="space-y-1 text-sm text-[#181412]">
                    {fragrance.baseNotes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Suggestions Section ("Suggested From the Archive") */}
      <section className="mt-10 py-14 md:py-24 px-4 sm:px-6 md:px-12 border-t border-[#181412]/12 bg-[#EBE3D5]/45">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#5C524B] mb-2">
                Curated Pairings
              </p>
              <h2 className="font-editorial text-3xl md:text-5xl font-light text-[#181412]">
                You may also <span className="italic text-[#5A1620]">like</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                openProductsCatalog();
                window.setTimeout(() => onScrollResetTop(), 20);
              }}
              className="text-xs font-medium tracking-[0.14em] uppercase text-[#5A1620] border-b border-[#5A1620]/40 hover:border-[#5A1620] pb-0.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              View All 10 Extraits
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3.5 gap-y-6 sm:gap-6">
            {suggestedProducts.map((item) => {
              const defSize = item.sizes[1];
              const isQuickAdded = quickAddedId === item.id;
              return (
                <article
                  key={item.id}
                  onClick={() => {
                    openProductDetail(item.id);
                    window.setTimeout(() => onScrollResetTop(), 20);
                  }}
                  className="group flex flex-col border border-[#181412]/10 bg-[#F4EFE6] hover:border-[#5A1620]/45 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <div className="aspect-[3/4] w-full bg-white overflow-hidden border-b border-[#181412]/8 p-2.5 sm:p-4">
                    <img
                      src={item.visual.image}
                      alt={`DU JARDIN N° ${item.roman} ${item.name}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain object-center transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between gap-3 sm:gap-4">
                    <div>
                      <p className="text-[10px] sm:text-[11px] tracking-[0.12em] uppercase text-[#5C524B] mb-1 truncate">
                        N° {item.roman} · {item.family}
                      </p>
                      <h3 className="font-editorial text-lg sm:text-2xl leading-tight text-[#181412] group-hover:text-[#5A1620] transition-colors">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-[11px] sm:text-xs text-[#5C524B] line-clamp-2">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="pt-2.5 sm:pt-3 border-t border-[#181412]/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <span className="text-xs sm:text-sm font-medium text-[#181412] tabular-nums">
                        From {formatINR(item.sizes[0].price)}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => handleQuickAddSuggestion(e, item)}
                        className="w-full sm:w-auto px-2.5 sm:px-3 py-1.5 text-[10px] sm:text-[11px] font-medium tracking-[0.1em] sm:tracking-[0.12em] uppercase bg-[#181412] text-[#F4EFE6] hover:bg-[#C42B2B] transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums"
                      >
                        {isQuickAdded
                          ? 'Added'
                          : `Add · ${formatINR(defSize.price)}`}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <FooterContactSection />
    </div>
  );
}
