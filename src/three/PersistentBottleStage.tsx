import { useEffect, useRef } from 'react';
import { FRAGRANCES, type Fragrance } from '../data/catalog';
import { useAppStore } from '../store/useAppStore';
import {
  domAnchorRegistry,
  liveCarouselBottlePoses,
  sharedPointer,
} from './domAnchors';

interface MistDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  age: number;
  maxAge: number;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(x: number, edge0: number, edge1: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Edge-flood-fill alpha matte extraction for clean studio packshot photographs.
 * Removes ONLY the exterior connected cream studio sweep around the bottle while keeping
 * the warm cream cotton-rag label and internal glass highlights 100% opaque and crisp!
 */
function buildTransparentBottleCanvas(
  img: HTMLImageElement,
  targetW: number,
  targetH: number
): HTMLCanvasElement {
  const off = document.createElement('canvas');
  off.width = targetW;
  off.height = targetH;
  const ctx = off.getContext('2d', { willReadFrequently: true });
  if (!ctx) return off;

  ctx.drawImage(img, 0, 0, targetW, targetH);
  const imgData = ctx.getImageData(0, 0, targetW, targetH);
  const data = imgData.data;

  // Sample average studio background color from the 4 corners
  const sampleIdx = (x: number, y: number) => (y * targetW + x) * 4;
  const corners = [
    sampleIdx(2, 2),
    sampleIdx(targetW - 3, 2),
    sampleIdx(2, targetH - 3),
    sampleIdx(targetW - 3, targetH - 3),
  ];
  let bgR = 0;
  let bgG = 0;
  let bgB = 0;
  for (const idx of corners) {
    bgR += data[idx];
    bgG += data[idx + 1];
    bgB += data[idx + 2];
  }
  bgR /= corners.length;
  bgG /= corners.length;
  bgB /= corners.length;

  const total = targetW * targetH;
  const visited = new Uint8Array(total);
  const isBg = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const colorDist = (pIdx: number) => {
    const o = pIdx * 4;
    const dr = data[o] - bgR;
    const dg = data[o + 1] - bgG;
    const db = data[o + 2] - bgB;
    return Math.sqrt(dr * dr + dg * dg + db * db);
  };

  const hardThreshold = 18;
  const softThreshold = 34;

  const tryEnqueue = (x: number, y: number) => {
    const idx = y * targetW + x;
    if (visited[idx]) return;
    visited[idx] = 1;
    if (colorDist(idx) < hardThreshold) {
      isBg[idx] = 1;
      queue[tail++] = idx;
    }
  };

  // Seed flood fill from all 4 outer borders
  for (let x = 0; x < targetW; x++) {
    tryEnqueue(x, 0);
    tryEnqueue(x, targetH - 1);
  }
  for (let y = 1; y < targetH - 1; y++) {
    tryEnqueue(0, y);
    tryEnqueue(targetW - 1, y);
  }

  // BFS exterior background only (enclosed cream label inside the bottle is never reached!)
  while (head < tail) {
    const idx = queue[head++];
    const x = idx % targetW;
    const y = (idx - x) / targetW;
    if (x > 0) tryEnqueue(x - 1, y);
    if (x < targetW - 1) tryEnqueue(x + 1, y);
    if (y > 0) tryEnqueue(x, y - 1);
    if (y < targetH - 1) tryEnqueue(x, y + 1);
  }

  // Apply crisp alpha transparency + smooth feathering along the immediate bottle silhouette edge
  for (let i = 0; i < total; i++) {
    if (isBg[i]) {
      data[i * 4 + 3] = 0;
    } else {
      const x = i % targetW;
      const y = (i - x) / targetW;
      const touchesBg =
        (x > 0 && isBg[i - 1]) ||
        (x < targetW - 1 && isBg[i + 1]) ||
        (y > 0 && isBg[i - targetW]) ||
        (y < targetH - 1 && isBg[i + targetW]);
      if (touchesBg) {
        const d = colorDist(i);
        if (d < softThreshold) {
          const factor = clamp((d - hardThreshold * 0.7) / (softThreshold - hardThreshold * 0.7), 0, 1);
          data[i * 4 + 3] = Math.round(255 * factor);
        }
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return off;
}

/**
 * Draws a photorealistic edge-matted DU JARDIN bottle photograph with realistic contact shadow,
 * subtle 3D perspective turn squeeze, optical studio glint sweep, and atomizer spray recoil.
 */
function drawPhotorealisticBottle(
  ctx: CanvasRenderingContext2D,
  bitmap: HTMLCanvasElement,
  fragrance: Fragrance,
  x: number,
  y: number,
  scale: number,
  tiltRad: number,
  spinAngle: number,
  pressY: number,
  opacity: number,
  showGlint: boolean
) {
  if (opacity <= 0.01) return;

  // Base visual size matching editorial luxury proportions
  const drawW = 258 * fragrance.visual.scaleFactor;
  const drawH = 344 * fragrance.visual.scaleFactor;

  // Subtle 3D perspective horizontal foreshortening during the product scroll turn
  // Keeps bottle looking solid and dimensional without ever flattening to a thin line
  const turnCos = Math.cos(spinAngle);
  const perspectiveScaleX = 0.84 + Math.abs(turnCos) * 0.16;
  const gentleSkewY = Math.sin(spinAngle) * 0.045;

  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.translate(x, y + pressY);
  ctx.rotate(tiltRad);
  ctx.scale(scale * perspectiveScaleX, scale);
  ctx.transform(1, gentleSkewY, 0, 1, 0, 0);

  // Soft natural grounding contact shadow beneath the heavy crystal base
  ctx.save();
  const shadowGrad = ctx.createRadialGradient(
    0,
    drawH * 0.45,
    8,
    0,
    drawH * 0.45,
    drawW * 0.36
  );
  shadowGrad.addColorStop(0, 'rgba(24, 18, 14, 0.24)');
  shadowGrad.addColorStop(0.55, 'rgba(24, 18, 14, 0.09)');
  shadowGrad.addColorStop(1, 'rgba(24, 18, 14, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(0, drawH * 0.45, drawW * 0.36, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Apply subtle per-fragrance optical tinting if configured
  if (fragrance.visual.cssFilter !== 'none') {
    ctx.filter = fragrance.visual.cssFilter;
  }

  ctx.drawImage(bitmap, -drawW * 0.5, -drawH * 0.5, drawW, drawH);
  ctx.filter = 'none';

  // Subtle traveling studio light glint across the glass during the 360° scroll turn
  if (showGlint) {
    const glintX = Math.sin(spinAngle) * drawW * 0.3;
    const glintGrad = ctx.createLinearGradient(
      glintX - 28,
      -drawH * 0.35,
      glintX + 28,
      drawH * 0.35
    );
    glintGrad.addColorStop(0, 'rgba(255, 252, 244, 0)');
    glintGrad.addColorStop(0.5, 'rgba(255, 250, 238, 0.22)');
    glintGrad.addColorStop(1, 'rgba(255, 252, 244, 0)');
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = glintGrad;
    ctx.fillRect(-drawW * 0.32, -drawH * 0.32, drawW * 0.64, drawH * 0.72);
    ctx.globalCompositeOperation = 'source-over';
  }

  ctx.restore();
}

export function PersistentBottleStage() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobileInit = window.innerWidth < 768;
    const matteW = isMobileInit ? 360 : 540;
    const matteH = isMobileInit ? 480 : 720;

    // Preload & edge-matte all 10 unique ornate studio bottle renders once
    const uniqueUrls = Array.from(new Set(FRAGRANCES.map((f) => f.visual.image)));
    const mattedCache = new Map<string, HTMLCanvasElement>();
    let loadedCount = 0;
    let disposed = false;

    const markOneDone = () => {
      loadedCount++;
      if (loadedCount >= uniqueUrls.length && !disposed) {
        useAppStore.getState().setShadersReady(true);
      }
    };

    // Safety timeout so preloader never hangs even if an image takes long
    const safetyTimer = window.setTimeout(() => {
      if (!disposed) {
        useAppStore.getState().setShadersReady(true);
      }
    }, 1800);

    uniqueUrls.forEach((url) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.referrerPolicy = 'no-referrer';
      img.onload = () => {
        if (disposed) return;
        const matted = buildTransparentBottleCanvas(img, matteW, matteH);
        mattedCache.set(url, matted);
        markOneDone();
      };
      img.onerror = () => {
        markOneDone();
      };
      img.src = url;
    });

    let width = window.innerWidth;
    let height = window.innerHeight;
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e: PointerEvent) => {
      sharedPointer.clientX = e.clientX;
      sharedPointer.clientY = e.clientY;
      sharedPointer.ndcX = (e.clientX / Math.max(1, width)) * 2 - 1;
      sharedPointer.ndcY = -(e.clientY / Math.max(1, height)) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let smoothCarousel = 0;
    let smoothFlight = 0;
    let smoothIntroX = width * 0.5;
    let smoothIntroY = height * 0.5;
    let smoothIntroSpray = 0;
    const mistDots: MistDot[] = [];
    let lastTime = performance.now();
    const startTime = lastTime;
    let rafId = 0;

    const tick = (now: number) => {
      if (disposed) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;
      const state = useAppStore.getState();
      const isMobile = width < 768;

      ctx.clearRect(0, 0, width, height);

      if (
        state.phase === 'products' ||
        state.phase === 'pdp' ||
        state.phase === 'about' ||
        state.phase === 'contact'
      ) {
        if (state.hoveredBottleId) {
          state.setHoveredBottleId(null);
        }
        rafId = requestAnimationFrame(tick);
        return;
      }

      const inIntro = state.phase === 'preloader' || state.phase === 'intro';

      if (inIntro) {
        let nextCharge = state.introSprayProgress;
        if (state.phase === 'intro') {
          if (state.introSpraying) {
            nextCharge = Math.min(1, nextCharge + dt * 0.72);
          } else {
            nextCharge = Math.max(0, nextCharge - dt * 0.85);
          }
          if (Math.abs(nextCharge - state.introSprayProgress) > 0.002) {
            state.setIntroSprayProgress(nextCharge);
          }
          if (nextCharge >= 0.995) {
            state.skipIntro();
          }
        }
        smoothIntroSpray += (nextCharge - smoothIntroSpray) * Math.min(1, dt * 9);

        const targetX = width * 0.5 + sharedPointer.ndcX * (isMobile ? 55 : 135);
        const targetY = height * 0.5 - sharedPointer.ndcY * (isMobile ? 35 : 75);
        smoothIntroX += (targetX - smoothIntroX) * Math.min(1, dt * 6);
        smoothIntroY += (targetY - smoothIntroY) * Math.min(1, dt * 6);

        const introScale = (isMobile ? 0.95 : 1.24) * (1 + smoothIntroSpray * 0.14);

        if (state.introSpraying && state.phase === 'intro') {
          for (let i = 0; i < 4; i++) {
            if (mistDots.length > 120) mistDots.shift();
            mistDots.push({
              x: smoothIntroX + (Math.random() - 0.5) * 18,
              y: smoothIntroY - 96 * introScale,
              vx: (Math.random() - 0.5) * 290,
              vy: -100 - Math.random() * 210,
              r: 22 + Math.random() * 38,
              age: 0,
              maxAge: 1.15 + Math.random() * 0.6,
            });
          }
        }

        // Draw blooming fragrance mist plume
        for (let i = mistDots.length - 1; i >= 0; i--) {
          const m = mistDots[i];
          m.age += dt;
          if (m.age >= m.maxAge) {
            mistDots.splice(i, 1);
            continue;
          }
          m.x += m.vx * dt;
          m.y += m.vy * dt;
          m.vx *= 0.96;
          m.vy *= 0.96;
          m.r += dt * 88;
          const a = (1 - m.age / m.maxAge) * (0.48 + smoothIntroSpray * 0.42);
          const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r);
          g.addColorStop(0, `rgba(250, 245, 236, ${a})`);
          g.addColorStop(0.5, `rgba(232, 214, 186, ${a * 0.45})`);
          g.addColorStop(1, 'rgba(244, 239, 230, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fill();
        }

        const flagship = FRAGRANCES[0];
        const bitmap = mattedCache.get(flagship.visual.image);
        if (bitmap) {
          drawPhotorealisticBottle(
            ctx,
            bitmap,
            flagship,
            smoothIntroX,
            smoothIntroY,
            introScale,
            -sharedPointer.ndcX * 0.14,
            sharedPointer.ndcX * 0.36 + Math.sin(elapsed * 0.9) * 0.08,
            state.introSpraying ? 5 : 0,
            1,
            true
          );
        }
      } else {
        // Update seamless zero-jump bottle flight progress
        if (state.flightDirection === 'to-product') {
          smoothFlight = Math.min(1, smoothFlight + dt / 0.85);
          state.setFlightProgress(smoothFlight);
          if (smoothFlight >= 1) state.finishFlight();
        } else if (state.flightDirection === 'to-home') {
          smoothFlight = Math.max(0, smoothFlight - dt / 0.72);
          state.setFlightProgress(smoothFlight);
          if (smoothFlight <= 0) state.finishFlight();
        } else {
          smoothFlight = state.phase === 'product' ? 1 : 0;
        }
        const easedFlight = easeInOutCubic(smoothFlight);

        // 1. 3D PERSPECTIVE WORD TUNNEL ON PRODUCT PAGE (Draws BEFORE active bottle so bottle ALWAYS renders above all text!)
        if (
          state.phase === 'product' &&
          state.selectedBottleId &&
          state.productScrollProgress > 0.56
        ) {
          const frag =
            FRAGRANCES.find((f) => f.id === state.selectedBottleId) || FRAGRANCES[0];
          const tNorm = clamp((state.productScrollProgress - 0.58) / 0.42, 0, 1);
          const words = frag.tunnelWords;

          ctx.save();
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          for (let i = 0; i < words.length; i++) {
            const baseDepth = 1.6 + i * 0.65;
            const depth = baseDepth - tNorm * 5.2;
            if (depth <= 0.18 || depth > 4.6) continue;
            const persp = 1.35 / depth;
            const angle = (i / words.length) * Math.PI * 2 + tNorm * 0.9;
            const radX = (isMobile ? 145 : 265) * persp;
            const radY = (isMobile ? 96 : 162) * persp;
            const wx = width * 0.5 + Math.cos(angle) * radX;
            const wy = height * 0.5 + Math.sin(angle) * radY;

            const fadeIn = smoothstep(4.6 - depth, 0.2, 1.4);
            const fadeOut = smoothstep(depth, 0.18, 0.68);
            const alpha = fadeIn * fadeOut * 0.86;

            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.translate(wx, wy);
            ctx.fillStyle = i % 2 === 1 ? '#5A1620' : '#181412';
            const fontSize = Math.round(clamp(46 * persp, 16, 98));
            ctx.font = `${i % 2 === 1 ? 'italic 400' : '300'} ${fontSize}px "Cormorant Garamond", Georgia, serif`;
            ctx.fillText(words[i], 0, 0);
            ctx.restore();
          }
          ctx.restore();
        }

        // 2. 10-BOTTLE DIAGONAL ARC CAROUSEL + SEAMLESS ZERO-JUMP BOTTLE FLIGHT
        const carouselEl = domAnchorRegistry['carousel-stage'];
        let carouselRect: DOMRect | null = null;
        let carouselVisible = false;
        if (carouselEl && state.phase === 'home') {
          carouselRect = carouselEl.getBoundingClientRect();
          carouselVisible =
            carouselRect.bottom > -140 && carouselRect.top < height + 140;
        }

        smoothCarousel += (state.carouselTarget - smoothCarousel) * Math.min(1, dt * 7);

        const showFleet =
          carouselVisible || state.phase === 'product' || smoothFlight > 0.001;

        if (showFleet) {
          const cx = carouselRect
            ? carouselRect.left + carouselRect.width * 0.5
            : width * 0.5;
          const cy = carouselRect
            ? carouselRect.top + carouselRect.height * 0.5
            : height * 0.5;
          const count = FRAGRANCES.length;

          const prodAnchor = domAnchorRegistry['product-hero'];
          let prodX = width * 0.5;
          let prodY = height * 0.46;
          if (prodAnchor) {
            const pr = prodAnchor.getBoundingClientRect();
            if (pr.width > 10 && pr.height > 10) {
              prodX = pr.left + pr.width * 0.5;
              prodY = pr.top + pr.height * 0.5;
            }
          }

          let nextHoveredId: string | null = null;
          const renderList: Array<{
            frag: Fragrance;
            bitmap: HTMLCanvasElement;
            x: number;
            y: number;
            zOrder: number;
            scale: number;
            tilt: number;
            spin: number;
            opacity: number;
            glint: boolean;
          }> = [];

          for (let i = 0; i < count; i++) {
            const frag = FRAGRANCES[i];
            const bitmap = mattedCache.get(frag.visual.image);
            if (!bitmap) continue;

            const isSelected = state.selectedBottleId === frag.id;

            let rel = i - smoothCarousel;
            rel = ((rel % count) + count + count * 0.5) % count - count * 0.5;

            // Diagonal arc running bottom-left (-X, +Y) to top-right (+X, -Y)
            const stepX = isMobile ? 142 : 205;
            const stepY = isMobile ? -36 : -52;
            const arcX = cx + rel * stepX;
            const arcY = cy + rel * stepY + rel * rel * (isMobile ? 9 : 13);
            const focus = Math.max(0, 1 - Math.abs(rel) * 0.52);
            const isHovered =
              state.hoveredBottleId === frag.id && state.phase === 'home';

            const carX = arcX;
            const carY =
              arcY - (isHovered ? 16 : 0) + Math.sin(elapsed * 1.25 + i * 0.8) * 4;
            const carScale =
              (isMobile ? 0.62 : 0.86) *
              (0.72 + focus * 0.38 + (isHovered ? 0.08 : 0));
            const carTilt = -0.11 - rel * 0.036;
            const carSpin = -rel * 0.28 + (isHovered ? 0.14 : 0);

            if (state.phase === 'home' && smoothFlight === 0) {
              liveCarouselBottlePoses[frag.id] = {
                position: [carX, carY, 0],
                rotation: [0, carSpin, carTilt],
                scale: carScale,
              };

              // Hit box for custom "[View]" cursor pill
              if (
                carouselVisible &&
                !state.bagOpen &&
                Math.abs(rel) < 3.6 &&
                Math.abs(sharedPointer.clientX - carX) < 72 * carScale &&
                Math.abs(sharedPointer.clientY - carY) < 118 * carScale
              ) {
                nextHoveredId = frag.id;
              }
            }

            if (isSelected && (state.phase === 'product' || smoothFlight > 0)) {
              const snap = state.capturedStartPose;
              const startX = snap ? snap.position[0] : carX;
              const startY = snap ? snap.position[1] : carY;
              const startTilt = snap ? snap.rotation[2] : carTilt;
              const startSpin = snap ? snap.rotation[1] : carSpin;
              const startScale = snap ? snap.scale : carScale;

              const pScroll = state.productScrollProgress;
              const glideT = smoothstep(pScroll, 0.02, 0.28);
              const spinT = clamp((pScroll - 0.22) / 0.48, 0, 1);
              const tunnelT = smoothstep(pScroll, 0.66, 0.96);

              const targetX = lerp(prodX, width * 0.5, glideT);
              const targetY =
                lerp(prodY, height * 0.5, glideT) + Math.sin(elapsed * 1.35) * 5;
              const targetTilt =
                lerp(-0.05, 0, glideT) +
                Math.sin(spinT * Math.PI * 2) * 0.07 -
                sharedPointer.ndcX * 0.05;
              const targetSpin =
                -0.08 + spinT * Math.PI * 2 + sharedPointer.ndcX * 0.24;
              const targetScale =
                (isMobile ? 0.92 : 1.24) * (1 - tunnelT * 0.08);
              const arcLift = Math.sin(easedFlight * Math.PI) * -52;

              renderList.push({
                frag,
                bitmap,
                x: lerp(startX, targetX, easedFlight),
                y: lerp(startY, targetY, easedFlight) + arcLift,
                zOrder: 100,
                scale: lerp(startScale, targetScale, easedFlight),
                tilt: lerp(startTilt, targetTilt, easedFlight),
                spin: lerp(startSpin, targetSpin, easedFlight),
                opacity: 1,
                glint: true,
              });
            } else if (Math.abs(rel) < 4.5 && easedFlight < 0.96) {
              const fallY = easedFlight * (460 + (i % 3) * 90);
              const fallTilt = easedFlight * (i % 2 === 0 ? 0.52 : -0.52);
              renderList.push({
                frag,
                bitmap,
                x: carX,
                y: carY + fallY,
                zOrder: 10 - Math.abs(rel),
                scale: carScale * (1 - easedFlight * 0.3),
                tilt: carTilt + fallTilt,
                spin: carSpin,
                opacity:
                  (1 - easedFlight) * clamp(1.18 - Math.abs(rel) * 0.22, 0.16, 1),
                glint: isHovered,
              });
            }
          }

          if (state.phase === 'home' && nextHoveredId !== state.hoveredBottleId) {
            state.setHoveredBottleId(nextHoveredId);
          }

          // Depth sort: focused / flying bottle always renders on top
          renderList.sort((a, b) => a.zOrder - b.zOrder);
          for (const item of renderList) {
            drawPhotorealisticBottle(
              ctx,
              item.bitmap,
              item.frag,
              item.x,
              item.y,
              item.scale,
              item.tilt,
              item.spin,
              0,
              item.opacity,
              item.glint
            );
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      window.clearTimeout(safetyTimer);
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-30 pointer-events-none select-none w-full h-full"
    />
  );
}
