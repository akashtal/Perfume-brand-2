import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, ShoppingBag, ShoppingCart, X } from 'lucide-react';
import { BRAND_COPY } from '../data/catalog';
import { useAppStore } from '../store/useAppStore';

interface TopBarProps {
  onNavigateSection: (sectionId: string) => void;
  onScrollResetTop: () => void;
}

export function TopBar({
  onNavigateSection,
  onScrollResetTop,
}: TopBarProps) {
  const phase = useAppStore((s) => s.phase);
  const cart = useAppStore((s) => s.cart);
  const setBagOpen = useAppStore((s) => s.setBagOpen);
  const setPhase = useAppStore((s) => s.setPhase);
  const openProductsCatalog = useAppStore((s) => s.openProductsCatalog);
  const returnToCollection = useAppStore((s) => s.returnToCollection);
  const openInfoPage = useAppStore((s) => s.openInfoPage);

  const [menuOpen, setMenuOpen] = useState(false);

  // Close drawer on Escape key
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  // Close drawer if phase switches back to preloader/intro
  useEffect(() => {
    if (phase === 'preloader' || phase === 'intro') {
      setMenuOpen(false);
    }
  }, [phase]);

  if (phase === 'preloader' || phase === 'intro') {
    return null;
  }

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const onProductsArea = phase === 'products' || phase === 'pdp';
  const onHomeArea = phase === 'home' || phase === 'product';

  const goHome = () => {
    setMenuOpen(false);
    if (phase === 'product') {
      returnToCollection();
      window.setTimeout(() => onNavigateSection('hero'), 120);
    } else if (phase !== 'home') {
      setPhase('home');
      window.setTimeout(() => onScrollResetTop(), 40);
    } else {
      onNavigateSection('hero');
    }
  };

  const handleBrandClick = goHome;

  const handleProductsClick = () => {
    setMenuOpen(false);
    openProductsCatalog();
    window.setTimeout(() => onScrollResetTop(), 20);
  };

  const handleInfoPage = (page: 'about' | 'contact') => {
    setMenuOpen(false);
    openInfoPage(page);
    window.setTimeout(() => onScrollResetTop(), 20);
  };

  const handleOpenBag = () => {
    setMenuOpen(false);
    setBagOpen(true);
  };

  const navItems = [
    {
      index: '01',
      label: 'Home',
      subtitle: 'Featured perfumes & our story',
      active: onHomeArea,
      onClick: goHome,
    },
    {
      index: '02',
      label: 'Products',
      subtitle: 'Shop all 10 perfumes · ₹500 – ₹1,000',
      active: onProductsArea,
      onClick: handleProductsClick,
    },
    {
      index: '03',
      label: 'About',
      subtitle: 'Who we are & how our perfumes are made',
      active: phase === 'about',
      onClick: () => handleInfoPage('about'),
    },
    {
      index: '04',
      label: 'Contact',
      subtitle: 'Boutique address, phone & enquiry form',
      active: phase === 'contact',
      onClick: () => handleInfoPage('contact'),
    },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[45] bg-[#F4EFE6]/96 border-b border-[#181412]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 h-16 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={handleBrandClick}
            className="font-editorial text-2xl font-medium tracking-tight text-[#181412] hover:text-[#5A1620] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {BRAND_COPY.name}
          </button>

          {/* Zone 2: Desktop primary navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 lg:gap-10 text-xs font-medium tracking-[0.14em] uppercase text-[#5C524B]"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.onClick}
                aria-current={item.active ? 'page' : undefined}
                className={`pb-0.5 border-b transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  item.active
                    ? 'text-[#5A1620] border-[#5A1620]'
                    : 'border-transparent hover:text-[#181412] hover:border-[#5A1620]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Cart icon + Menu button */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleOpenBag}
              aria-label={`Open cart (${totalItems} items)`}
              className="relative inline-flex items-center justify-center w-9 h-9 bg-[#181412] text-[#F4EFE6] hover:bg-[#5A1620] transition-colors cursor-pointer shrink-0"
            >
              <ShoppingCart className="w-4 h-4" aria-hidden="true" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 flex items-center justify-center text-[10px] font-semibold bg-[#C42B2B] text-[#F4EFE6] rounded-full tabular-nums leading-none">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="dj-nav-drawer"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className={`inline-flex items-center justify-center gap-1.5 px-3 sm:px-3.5 h-9 text-xs font-medium tracking-[0.12em] uppercase border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                menuOpen
                  ? 'bg-[#5A1620] text-[#F4EFE6] border-[#5A1620]'
                  : 'bg-[#F4EFE6] text-[#181412] border-[#181412]/22 hover:border-[#5A1620] hover:text-[#5A1620]'
              }`}
            >
              {menuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {menuOpen ? 'Close' : 'Menu'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Slide-Out Navigation Drawer */}
      <div
        id="dj-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation menu"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMenuOpen(false)}
          className="absolute inset-0 bg-[#181412]/45 backdrop-blur-[2px]"
        />

        {/* Drawer Panel */}
        <aside
          className={`absolute top-0 right-0 bottom-0 w-full max-w-sm bg-[#F4EFE6] text-[#181412] border-l border-[#181412]/12 shadow-2xl flex flex-col justify-between transition-transform duration-300 ease-out ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="px-6 h-16 flex items-center justify-between border-b border-[#181412]/10 shrink-0">
            <span className="font-editorial text-2xl font-medium tracking-tight text-[#181412]">
              {BRAND_COPY.name}
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#5C524B] hover:text-[#5A1620] border border-[#181412]/15 cursor-pointer"
            >
              <span>Close</span>
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#5C524B] mb-4">
              Navigation
            </p>
            <nav aria-label="Menu navigation" className="divide-y divide-[#181412]/10">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.onClick}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left group cursor-pointer"
                >
                  <div className="flex items-baseline gap-3.5">
                    <span className="text-[11px] font-medium tracking-[0.14em] text-[#5A1620] tabular-nums">
                      {item.index}
                    </span>
                    <div>
                      <span
                        className={`block font-editorial text-2xl sm:text-3xl leading-none transition-colors ${
                          item.active
                            ? 'text-[#5A1620] italic'
                            : 'text-[#181412] group-hover:text-[#5A1620]'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="block mt-1 text-xs text-[#5C524B]">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#5C524B] group-hover:text-[#5A1620] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </nav>

            {/* Quick Shopping Bag Action */}
            <div className="mt-6 pt-5 border-t border-[#181412]/10">
              <button
                type="button"
                onClick={handleOpenBag}
                className="w-full py-3 px-4 inline-flex items-center justify-center gap-2 text-xs font-medium tracking-[0.14em] uppercase bg-[#181412] text-[#F4EFE6] hover:bg-[#5A1620] transition-colors cursor-pointer tabular-nums"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>Open Shopping Bag ({totalItems})</span>
              </button>
            </div>
          </div>

          {/* Boutique Footer Info */}
          <div className="px-6 py-5 bg-[#EBE3D5]/65 border-t border-[#181412]/10 text-xs text-[#5C524B] space-y-1 shrink-0">
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#5A1620] font-medium mb-1.5">
              {BRAND_COPY.city}
            </p>
            <p className="text-[#181412] font-medium">
              {BRAND_COPY.addressLine2}
            </p>
            <p>{BRAND_COPY.addressLine3}</p>
            <p className="pt-1 tabular-nums">
              {BRAND_COPY.phoneLandline} · {BRAND_COPY.email}
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
