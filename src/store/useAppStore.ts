import { create } from 'zustand';
import { FRAGRANCES } from '../data/catalog';

export type AppPhase =
  | 'preloader'
  | 'intro'
  | 'home'
  | 'product'
  | 'products'
  | 'pdp'
  | 'about'
  | 'contact';
export type CursorMode = 'default' | 'view' | 'drag' | 'hold';
export type CheckoutStep = 'bag' | 'details' | 'confirmed';

export interface BottlePoseSnapshot {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
}

export interface CartItem {
  fragranceId: string;
  sizeMl: 30 | 50 | 100;
  unitPrice: number;
  quantity: number;
}

export interface OrderReceipt {
  orderRef: string;
  customerName: string;
  email: string;
  city: string;
  total: number;
  itemCount: number;
  createdAt: string;
}

interface AppState {
  phase: AppPhase;
  shadersReady: boolean;
  introSprayProgress: number;
  introSpraying: boolean;

  // Carousel & Bottle Flight
  carouselIndex: number;
  carouselTarget: number;
  hoveredBottleId: string | null;
  selectedBottleId: string | null;
  flightDirection: 'idle' | 'to-product' | 'to-home';
  flightProgress: number;
  capturedStartPose: BottlePoseSnapshot | null;

  // Scroll & Motion telemetry (shared with WebGL loop)
  homeScrollProgress: number;
  heroSectionVisibility: number;
  carouselSectionVisibility: number;
  productScrollProgress: number;
  scrollVelocity: number;

  // Cursor pill
  cursorMode: CursorMode;
  cursorLabel: string;

  // Dummy Commerce / Atelier Bag
  bagOpen: boolean;
  cart: CartItem[];
  checkoutStep: CheckoutStep;
  lastOrder: OrderReceipt | null;
  complimentarySampleId: string;

  // Actions
  setShadersReady: (ready: boolean) => void;
  setPhase: (phase: AppPhase) => void;
  skipIntro: () => void;
  setIntroSpraying: (spraying: boolean) => void;
  setIntroSprayProgress: (val: number) => void;

  setCarouselTarget: (target: number) => void;
  nudgeCarousel: (delta: number) => void;
  setHoveredBottleId: (id: string | null) => void;
  openProduct: (bottleId: string, poseSnapshot: BottlePoseSnapshot) => void;
  openProductsCatalog: () => void;
  openInfoPage: (page: 'about' | 'contact') => void;
  openProductDetail: (fragranceId: string) => void;
  returnToCollection: () => void;
  setFlightProgress: (progress: number) => void;
  finishFlight: () => void;

  setScrollMetrics: (metrics: Partial<{
    homeScrollProgress: number;
    heroSectionVisibility: number;
    carouselSectionVisibility: number;
    productScrollProgress: number;
    scrollVelocity: number;
  }>) => void;

  setCursor: (mode: CursorMode, label?: string) => void;

  // Bag actions
  setBagOpen: (open: boolean) => void;
  addToBag: (
    fragranceId: string,
    sizeMl: 30 | 50 | 100,
    unitPrice: number,
    quantity?: number
  ) => void;
  updateBagQty: (fragranceId: string, sizeMl: 30 | 50 | 100, delta: number) => void;
  removeFromBag: (fragranceId: string, sizeMl: 30 | 50 | 100) => void;
  setComplimentarySample: (fragranceId: string) => void;
  setCheckoutStep: (step: CheckoutStep) => void;
  completeMockCheckout: (customerName: string, email: string, city: string) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  phase: 'preloader',
  shadersReady: false,
  introSprayProgress: 0,
  introSpraying: false,

  carouselIndex: 0,
  carouselTarget: 0,
  hoveredBottleId: null,
  selectedBottleId: null,
  flightDirection: 'idle',
  flightProgress: 0,
  capturedStartPose: null,

  homeScrollProgress: 0,
  heroSectionVisibility: 1,
  carouselSectionVisibility: 0,
  productScrollProgress: 0,
  scrollVelocity: 0,

  cursorMode: 'default',
  cursorLabel: '',

  bagOpen: false,
  cart: [
    {
      fragranceId: FRAGRANCES[0].id,
      sizeMl: 50,
      unitPrice: FRAGRANCES[0].sizes[1].price,
      quantity: 1,
    },
  ],
  checkoutStep: 'bag',
  lastOrder: null,
  complimentarySampleId: FRAGRANCES[1].id,

  setShadersReady: (ready) => set({ shadersReady: ready }),
  setPhase: (phase) => set({ phase }),
  skipIntro: () =>
    set({
      phase: 'home',
      introSpraying: false,
      introSprayProgress: 1,
      cursorMode: 'default',
      cursorLabel: '',
    }),
  setIntroSpraying: (spraying) => set({ introSpraying: spraying }),
  setIntroSprayProgress: (val) => set({ introSprayProgress: val }),

  setCarouselTarget: (target) => {
    const count = FRAGRANCES.length;
    const normalized = ((Math.round(target) % count) + count) % count;
    set({ carouselTarget: target, carouselIndex: normalized });
  },

  nudgeCarousel: (delta) => {
    const next = get().carouselTarget + delta;
    const count = FRAGRANCES.length;
    const normalized = ((Math.round(next) % count) + count) % count;
    set({ carouselTarget: next, carouselIndex: normalized });
  },

  setHoveredBottleId: (id) =>
    set((state) => ({
      hoveredBottleId: id,
      cursorMode: id && state.phase === 'home' ? 'view' : state.cursorMode === 'view' ? 'default' : state.cursorMode,
      cursorLabel: id && state.phase === 'home' ? '[View]' : state.cursorMode === 'view' ? '' : state.cursorLabel,
    })),

  openProduct: (bottleId, poseSnapshot) => {
    const found = FRAGRANCES.find((f) => f.id === bottleId);
    set({
      selectedBottleId: bottleId,
      carouselIndex: found ? found.index : get().carouselIndex,
      capturedStartPose: poseSnapshot,
      flightDirection: 'to-product',
      flightProgress: 0,
      productScrollProgress: 0,
      phase: 'product',
      hoveredBottleId: null,
      cursorMode: 'default',
      cursorLabel: '',
    });
  },

  openProductsCatalog: () => {
    set({
      phase: 'products',
      flightDirection: 'idle',
      flightProgress: 0,
      hoveredBottleId: null,
      cursorMode: 'default',
      cursorLabel: '',
    });
  },

  openInfoPage: (page) => {
    set({
      phase: page,
      flightDirection: 'idle',
      flightProgress: 0,
      selectedBottleId: null,
      capturedStartPose: null,
      hoveredBottleId: null,
      cursorMode: 'default',
      cursorLabel: '',
    });
  },

  openProductDetail: (fragranceId) => {
    const found = FRAGRANCES.find((f) => f.id === fragranceId);
    set({
      selectedBottleId: fragranceId,
      carouselIndex: found ? found.index : get().carouselIndex,
      phase: 'pdp',
      flightDirection: 'idle',
      flightProgress: 0,
      hoveredBottleId: null,
      cursorMode: 'default',
      cursorLabel: '',
    });
  },

  returnToCollection: () => {
    set({
      flightDirection: 'to-home',
      flightProgress: 1,
      phase: 'home',
      productScrollProgress: 0,
      hoveredBottleId: null,
      cursorMode: 'default',
      cursorLabel: '',
    });
  },

  setFlightProgress: (progress) => set({ flightProgress: progress }),

  finishFlight: () => {
    const dir = get().flightDirection;
    if (dir === 'to-home') {
      set({
        flightDirection: 'idle',
        flightProgress: 0,
        selectedBottleId: null,
        capturedStartPose: null,
      });
    } else if (dir === 'to-product') {
      set({
        flightDirection: 'idle',
        flightProgress: 1,
      });
    }
  },

  setScrollMetrics: (metrics) => set((state) => ({ ...state, ...metrics })),

  setCursor: (mode, label = '') => set({ cursorMode: mode, cursorLabel: label }),

  setBagOpen: (open) =>
    set((state) => ({
      bagOpen: open,
      checkoutStep: open ? (state.checkoutStep === 'confirmed' && state.cart.length > 0 ? 'bag' : state.checkoutStep) : state.checkoutStep,
    })),

  addToBag: (fragranceId, sizeMl, unitPrice, quantity = 1) =>
    set((state) => {
      const qtyToAdd = Math.max(1, quantity);
      const existing = state.cart.find(
        (item) => item.fragranceId === fragranceId && item.sizeMl === sizeMl
      );
      const nextCart = existing
        ? state.cart.map((item) =>
            item.fragranceId === fragranceId && item.sizeMl === sizeMl
              ? { ...item, quantity: item.quantity + qtyToAdd }
              : item
          )
        : [...state.cart, { fragranceId, sizeMl, unitPrice, quantity: qtyToAdd }];
      return {
        cart: nextCart,
        bagOpen: true,
        checkoutStep: 'bag',
      };
    }),

  updateBagQty: (fragranceId, sizeMl, delta) =>
    set((state) => ({
      cart: state.cart
        .map((item) =>
          item.fragranceId === fragranceId && item.sizeMl === sizeMl
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0),
    })),

  removeFromBag: (fragranceId, sizeMl) =>
    set((state) => ({
      cart: state.cart.filter(
        (item) => !(item.fragranceId === fragranceId && item.sizeMl === sizeMl)
      ),
    })),

  setComplimentarySample: (fragranceId) => set({ complimentarySampleId: fragranceId }),

  setCheckoutStep: (step) => set({ checkoutStep: step }),

  completeMockCheckout: (customerName, email, city) => {
    const cart = get().cart;
    const total = cart.reduce((acc, i) => acc + i.unitPrice * i.quantity, 0);
    const itemCount = cart.reduce((acc, i) => acc + i.quantity, 0);
    const refNumber = `DJ-${Math.floor(100000 + Math.random() * 900000)}`;
    set({
      cart: [],
      checkoutStep: 'confirmed',
      lastOrder: {
        orderRef: refNumber,
        customerName: customerName.trim() || 'Priya Baruah',
        email: email.trim() || 'guest@dujardin.in',
        city: city.trim() || 'Guwahati, Assam',
        total,
        itemCount,
        createdAt: new Date().toLocaleDateString('en-IN', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
      },
    });
  },
}));
