import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { FRAGRANCES, formatINR, type Fragrance } from '../data/catalog';
import { useAppStore } from '../store/useAppStore';
import { FooterContactSection } from './FooterContactSection';

type FamilyBucket =
  | 'All'
  | 'Floral'
  | 'Wood & Oud'
  | 'Amber & Spice'
  | 'Fresh & Green';

type PriceFilter = 'all' | 'under-550' | '550-575' | 'above-575';
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'concentration-desc';

const FAMILY_FILTERS: FamilyBucket[] = [
  'All',
  'Floral',
  'Wood & Oud',
  'Amber & Spice',
  'Fresh & Green',
];

function matchesFamilyBucket(frag: Fragrance, bucket: FamilyBucket): boolean {
  if (bucket === 'All') return true;
  const fam = frag.family.toLowerCase();
  if (bucket === 'Floral') return fam.includes('floral');
  if (bucket === 'Wood & Oud') return fam.includes('wood') || fam.includes('oud');
  if (bucket === 'Amber & Spice')
    return fam.includes('amber') || fam.includes('spice') || fam.includes('leather');
  if (bucket === 'Fresh & Green')
    return (
      fam.includes('green') ||
      fam.includes('citrus') ||
      fam.includes('botanical')
    );
  return true;
}

function parseConcentration(conc: string): number {
  const match = conc.match(/(\d+)%/);
  return match ? Number(match[1]) : 0;
}

interface ProductsCatalogPageProps {
  onScrollResetTop: () => void;
}

export function ProductsCatalogPage({
  onScrollResetTop,
}: ProductsCatalogPageProps) {
  const openProductDetail = useAppStore((s) => s.openProductDetail);
  const addToBag = useAppStore((s) => s.addToBag);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFamily, setSelectedFamily] = useState<FamilyBucket>('All');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [brokenIds, setBrokenIds] = useState<Record<string, boolean>>({});

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matches = FRAGRANCES.filter((frag) => {
      if (!matchesFamilyBucket(frag, selectedFamily)) return false;

      const basePrice = frag.sizes[0].price;
      if (priceFilter === 'under-550' && basePrice >= 550) return false;
      if (priceFilter === '550-575' && (basePrice < 550 || basePrice > 575))
        return false;
      if (priceFilter === 'above-575' && basePrice <= 575) return false;

      if (q) {
        const haystack = [
          frag.name,
          frag.roman,
          frag.subtitle,
          frag.family,
          frag.origin,
          ...frag.topNotes,
          ...frag.heartNotes,
          ...frag.baseNotes,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...matches];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.sizes[0].price - b.sizes[0].price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.sizes[0].price - a.sizes[0].price);
    } else if (sortBy === 'concentration-desc') {
      sorted.sort(
        (a, b) =>
          parseConcentration(b.concentration) -
          parseConcentration(a.concentration)
      );
    } else {
      sorted.sort((a, b) => a.index - b.index);
    }
    return sorted;
  }, [searchQuery, selectedFamily, priceFilter, sortBy]);

  const activeFilterCount =
    (searchQuery.trim() !== '' ? 1 : 0) +
    (selectedFamily !== 'All' ? 1 : 0) +
    (priceFilter !== 'all' ? 1 : 0) +
    (sortBy !== 'featured' ? 1 : 0);

  const hasActiveFilters = activeFilterCount > 0;

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedFamily('All');
    setPriceFilter('all');
    setSortBy('featured');
  };

  const handleOpenDetail = (id: string) => {
    openProductDetail(id);
    window.setTimeout(() => onScrollResetTop(), 20);
  };

  const handleQuickAdd = (e: React.MouseEvent, frag: Fragrance) => {
    e.stopPropagation();
    const defaultSize = frag.sizes[1]; // 50 ml signature size
    addToBag(frag.id, defaultSize.ml, defaultSize.price, 1);
    setJustAddedId(frag.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === frag.id ? null : curr));
    }, 1600);
  };

  return (
    <div className="min-h-screen bg-[#F4EFE6] text-[#181412]">
      {/* Page Header */}
      <section className="pt-24 pb-8 sm:pt-28 sm:pb-10 md:pt-32 md:pb-12 px-4 sm:px-6 md:px-12 max-w-[1440px] mx-auto border-b border-[#181412]/12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-xs tracking-[0.16em] uppercase text-[#5C524B] mb-3 sm:mb-4">
              <span>DU JARDIN Boutique</span>
              <span aria-hidden="true">·</span>
              <span>Lachit Nagar, Guwahati</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {formatINR(500)} – {formatINR(1000)}
              </span>
            </div>
            <h1 className="font-editorial text-[clamp(2.4rem,6vw,5.2rem)] leading-[0.94] font-light tracking-tight text-[#181412]">
              All <span className="italic text-[#5A1620]">Extraits</span> de
              Parfum
            </h1>
          </div>

          <p className="text-xs sm:text-sm md:text-base text-[#5C524B] max-w-md leading-relaxed">
            Explore all ten small-batch botanical fragrances crafted for the Indian climate. Available in 30 ml, 50 ml, and 100 ml heavy crystal flacons.
          </p>
        </div>
      </section>

      {/* Responsive Search, Filter & Sort Toolbar */}
      <section
        aria-label="Filter and search fragrances"
        className="border-b border-[#181412]/12 bg-[#EBE3D5]/45"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 py-4 sm:py-5 md:py-6 space-y-3.5 sm:space-y-4">
          {/* Row 1: Search Input + Equal-Width Labeled Price & Sort Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 items-stretch">
            {/* Search Input */}
            <div className="relative lg:col-span-5 flex items-center">
              <Search
                className="w-4 h-4 text-[#5C524B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search scent or note (rose, oud, clove, fig)..."
                aria-label="Search fragrances"
                className="w-full h-11 sm:h-12 pl-10 pr-9 text-sm bg-[#F4EFE6] text-[#181412] placeholder:text-[#5C524B]/70 border border-[#181412]/18 focus:border-[#5A1620] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#5C524B] hover:text-[#181412] p-1.5 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Price & Sort: Crisp 50/50 2-column split on mobile & tablet, aligned right on desktop */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:col-span-7 lg:flex lg:items-stretch lg:justify-end">
              {/* Price Filter Select */}
              <div className="relative bg-[#F4EFE6] border border-[#181412]/18 focus-within:border-[#5A1620] transition-colors lg:w-60">
                <label
                  htmlFor="dj-price-filter"
                  className="flex items-center gap-1 px-3 pt-1.5 text-[10px] font-medium tracking-[0.14em] uppercase text-[#5C524B] pointer-events-none"
                >
                  <SlidersHorizontal className="w-2.5 h-2.5" aria-hidden="true" />
                  <span>Price</span>
                </label>
                <select
                  id="dj-price-filter"
                  value={priceFilter}
                  onChange={(e) => setPriceFilter(e.target.value as PriceFilter)}
                  className="w-full appearance-none bg-transparent pl-3 pr-8 pb-1.5 pt-0.5 text-xs sm:text-[13px] font-medium text-[#181412] focus:outline-none cursor-pointer truncate tabular-nums"
                >
                  <option value="all">All (₹500 – ₹1,000)</option>
                  <option value="under-550">30 ml under ₹550</option>
                  <option value="550-575">30 ml ₹550 – ₹575</option>
                  <option value="above-575">30 ml ₹580+</option>
                </select>
                <ChevronDown
                  className="w-3.5 h-3.5 text-[#5C524B] absolute right-2.5 bottom-2 pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              {/* Sort Select */}
              <div className="relative bg-[#F4EFE6] border border-[#181412]/18 focus-within:border-[#5A1620] transition-colors lg:w-60">
                <label
                  htmlFor="dj-sort-select"
                  className="block px-3 pt-1.5 text-[10px] font-medium tracking-[0.14em] uppercase text-[#5C524B] pointer-events-none"
                >
                  Sort By
                </label>
                <select
                  id="dj-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="w-full appearance-none bg-transparent pl-3 pr-8 pb-1.5 pt-0.5 text-xs sm:text-[13px] font-medium text-[#181412] focus:outline-none cursor-pointer truncate"
                >
                  <option value="featured">Archive Order (I – X)</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="concentration-desc">Highest Extrait %</option>
                </select>
                <ChevronDown
                  className="w-3.5 h-3.5 text-[#5C524B] absolute right-2.5 bottom-2 pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          {/* Row 2: Single-Row Swipeable Olfactory Family Rail on Mobile + Summary Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-1">
            <div
              role="group"
              aria-label="Filter by olfactory family"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap"
            >
              {FAMILY_FILTERS.map((bucket) => {
                const active = selectedFamily === bucket;
                return (
                  <button
                    key={bucket}
                    type="button"
                    onClick={() => setSelectedFamily(bucket)}
                    aria-pressed={active}
                    className={`px-3.5 py-2 text-xs font-medium tracking-[0.04em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#5A1620] text-[#F4EFE6] border border-[#5A1620]'
                        : 'bg-[#F4EFE6] text-[#5C524B] border border-[#181412]/14 hover:border-[#5A1620] hover:text-[#181412]'
                    }`}
                  >
                    {bucket}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between md:justify-end gap-4 pt-2.5 md:pt-0 border-t border-[#181412]/10 md:border-t-0 text-xs text-[#5C524B] tabular-nums">
              <span>
                Showing <strong className="font-medium text-[#181412]">{filteredProducts.length}</strong> of {FRAGRANCES.length} fragrances
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 text-[#5A1620] font-medium underline underline-offset-4 hover:text-[#C42B2B] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <X className="w-3 h-3" aria-hidden="true" />
                  <span>Reset ({activeFilterCount})</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Product Catalog Grid: 2 Columns on Mobile & Tablet, 3 Columns on Desktop */}
      <section className="px-4 sm:px-6 md:px-12 py-8 sm:py-12 md:py-16 max-w-[1440px] mx-auto">
        {filteredProducts.length === 0 ? (
          <div className="py-16 sm:py-20 text-center border border-[#181412]/12 bg-[#EBE3D5]/40 px-6">
            <p className="font-editorial text-2xl sm:text-3xl md:text-4xl italic text-[#5A1620]">
              No fragrances match your current selection.
            </p>
            <p className="mt-2 text-xs sm:text-sm text-[#5C524B]">
              Try searching a different botanical note such as bergamot, rose, oud, fig, or sandalwood.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-6 px-6 py-3 text-xs font-medium tracking-[0.14em] uppercase bg-[#181412] text-[#F4EFE6] hover:bg-[#5A1620] transition-colors cursor-pointer"
            >
              Show All 10 Fragrances
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-3.5 gap-y-6 sm:gap-x-6 sm:gap-y-10 lg:gap-x-8 lg:gap-y-12">
            {filteredProducts.map((frag) => {
              const minPrice = frag.sizes[0].price;
              const maxPrice = frag.sizes[frag.sizes.length - 1].price;
              const defaultSize = frag.sizes[1];
              const isAdded = justAddedId === frag.id;

              return (
                <article
                  key={frag.id}
                  onClick={() => handleOpenDetail(frag.id)}
                  className="group flex flex-col border border-[#181412]/10 bg-[#F4EFE6] hover:border-[#5A1620]/40 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  {/* Uniform 3:4 Studio Packshot Stage */}
                  <div className="relative aspect-[3/4] w-full bg-white overflow-hidden border-b border-[#181412]/8 p-2.5 sm:p-4">
                    {brokenIds[frag.id] ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-4 sm:p-6 text-center bg-[#EBE3D5]">
                        <span className="font-editorial text-2xl sm:text-4xl italic text-[#5A1620]">
                          N° {frag.roman}
                        </span>
                        <span className="mt-1 sm:mt-2 font-editorial text-lg sm:text-2xl text-[#181412]">
                          {frag.name}
                        </span>
                      </div>
                    ) : (
                      <img
                        src={frag.visual.image}
                        alt={`DU JARDIN N° ${frag.roman} ${frag.name} ornate perfume bottle`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setBrokenIds((prev) => ({ ...prev, [frag.id]: true }))
                        }
                        className="w-full h-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    )}
                  </div>

                  {/* Card Details — Clean 2-Col Mobile & Full Desktop Hierarchy */}
                  <div className="p-3 sm:p-5 lg:p-6 flex-1 flex flex-col justify-between gap-3 sm:gap-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[10px] sm:text-xs text-[#5C524B] mb-1.5 sm:mb-2">
                        <span className="font-medium text-[#5A1620]">
                          N° {frag.roman}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{frag.family}</span>
                        <span className="hidden sm:inline" aria-hidden="true">
                          ·
                        </span>
                        <span className="hidden sm:inline">
                          {frag.concentration.split('·')[1]?.trim() || 'Extrait'}
                        </span>
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 sm:gap-3">
                        <h2 className="font-editorial text-lg sm:text-2xl lg:text-3xl leading-[1.1] font-normal text-[#181412] group-hover:text-[#5A1620] transition-colors">
                          {frag.name}
                        </h2>
                        <span className="text-xs sm:text-sm font-semibold text-[#181412] tabular-nums whitespace-nowrap shrink-0">
                          {formatINR(minPrice)} – {formatINR(maxPrice)}
                        </span>
                      </div>

                      <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-[#5C524B] leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-none">
                        {frag.subtitle}
                      </p>

                      {/* Key Notes Line */}
                      <p className="mt-2.5 sm:mt-3 pt-2.5 sm:pt-3 border-t border-[#181412]/10 text-[11px] sm:text-xs text-[#5C524B] leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-none">
                        <span className="text-[#181412] font-medium">Notes:</span>{' '}
                        {frag.topNotes[0]}, {frag.heartNotes[0]}, {frag.baseNotes[0]}
                      </p>

                      <div className="mt-1.5 sm:mt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 text-[10px] sm:text-xs text-[#5C524B] tabular-nums">
                        <span>30 · 50 · 100 ml</span>
                        <span className="hidden sm:inline">
                          Longevity {frag.longevity}
                        </span>
                      </div>
                    </div>

                    {/* Bottom Interactive Actions */}
                    <div className="pt-3 sm:pt-4 border-t border-[#181412]/10 flex items-center gap-2 sm:gap-3">
                      <button
                        type="button"
                        onClick={(e) => handleQuickAdd(e, frag)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 sm:py-2.5 text-[10px] sm:text-xs font-medium tracking-[0.1em] sm:tracking-[0.12em] uppercase bg-[#181412] text-[#F4EFE6] hover:bg-[#C42B2B] transition-colors cursor-pointer whitespace-nowrap tabular-nums"
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag
                              className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span className="sm:hidden">
                              Add · {formatINR(defaultSize.price)}
                            </span>
                            <span className="hidden sm:inline">
                              Add 50 ml · {formatINR(defaultSize.price)}
                            </span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenDetail(frag.id);
                        }}
                        aria-label={`View full details for ${frag.name}`}
                        className="hidden sm:inline-flex items-center gap-1 px-3.5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#181412] border border-[#181412]/22 hover:border-[#5A1620] hover:text-[#5A1620] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <FooterContactSection />
    </div>
  );
}
