import type { BottlePoseSnapshot } from '../store/useAppStore';

export type DomAnchorKey =
  | 'hero-still-life'
  | 'carousel-stage'
  | 'product-hero';

/**
 * High-frequency mutable bridge between DOM placeholder elements and the persistent WebGL stage.
 * Avoids React re-renders during 60fps scroll & bottle tracking.
 */
export const domAnchorRegistry: Record<DomAnchorKey, HTMLElement | null> = {
  'hero-still-life': null,
  'carousel-stage': null,
  'product-hero': null,
};

export function registerDomAnchor(key: DomAnchorKey, el: HTMLElement | null): void {
  domAnchorRegistry[key] = el;
}

/**
 * Stores live world transforms of all 10 carousel bottles each frame so clicking a bottle
 * captures its exact pose with zero jump into the product page.
 */
export const liveCarouselBottlePoses: Record<string, BottlePoseSnapshot> = {};

/**
 * Shared pointer state updated from window pointer events without triggering React renders.
 */
export const sharedPointer = {
  ndcX: 0,
  ndcY: 0,
  clientX: 0,
  clientY: 0,
  isDown: false,
};
