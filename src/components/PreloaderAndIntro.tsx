import { useEffect, useRef, useState } from 'react';
import { ATELIER_PLATES, BRAND_COPY, HERO_STILL_LIFE_IMAGE } from '../data/catalog';
import { useAppStore } from '../store/useAppStore';

interface AmbientMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  phase: number;
  warm: boolean;
}

interface HoldRipple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
}

/**
 * Live 60fps ambient botanical light-caustics, golden aroma motes, and interactive hold ripples
 * rendered smoothly behind the ornate floating DU JARDIN bottle during the intro.
 */
function IntroAtmosphereCanvas({
  holdPoint,
}: {
  holdPoint: { x: number; y: number } | null;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const holdPointRef = useRef<{ x: number; y: number } | null>(holdPoint);
  holdPointRef.current = holdPoint;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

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

    const moteCount = width < 640 ? 34 : 58;
    const motes: AmbientMote[] = Array.from({ length: moteCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 14,
      vy: -8 - Math.random() * 18,
      r: 1.4 + Math.random() * 3.4,
      alpha: 0.22 + Math.random() * 0.48,
      phase: i * 0.7 + Math.random() * Math.PI * 2,
      warm: i % 3 !== 0,
    }));

    const ripples: HoldRipple[] = [];
    let rippleCooldown = 0;
    let lastTime = performance.now();
    const startTime = lastTime;
    let rafId = 0;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;
      const state = useAppStore.getState();
      const spraying = state.introSpraying;
      const progress = state.introSprayProgress;
      const hp = holdPointRef.current;

      ctx.clearRect(0, 0, width, height);

      // 1. Slowly drifting golden sunbeam caustics across the cream plaster backdrop
      const swayA = Math.sin(elapsed * 0.35) * width * 0.08;
      const swayB = Math.cos(elapsed * 0.27) * height * 0.06;

      const orb1 = ctx.createRadialGradient(
        width * 0.28 + swayA,
        height * 0.3 + swayB,
        10,
        width * 0.28 + swayA,
        height * 0.3 + swayB,
        Math.max(width, height) * 0.44
      );
      orb1.addColorStop(0, 'rgba(218, 178, 102, 0.24)');
      orb1.addColorStop(0.55, 'rgba(223, 194, 133, 0.08)');
      orb1.addColorStop(1, 'rgba(244, 239, 230, 0)');
      ctx.fillStyle = orb1;
      ctx.fillRect(0, 0, width, height);

      const orb2 = ctx.createRadialGradient(
        width * 0.74 - swayA * 0.85,
        height * 0.68 - swayB,
        10,
        width * 0.74 - swayA * 0.85,
        height * 0.68 - swayB,
        Math.max(width, height) * 0.42
      );
      orb2.addColorStop(0, 'rgba(138, 36, 52, 0.12)');
      orb2.addColorStop(0.5, 'rgba(194, 155, 82, 0.09)');
      orb2.addColorStop(1, 'rgba(244, 239, 230, 0)');
      ctx.fillStyle = orb2;
      ctx.fillRect(0, 0, width, height);

      // 2. Gentle rotating botanical filigree halo rings behind the floating bottle
      const cx = width * 0.5;
      const cy = height * 0.5;
      const baseRadius = Math.min(width, height) * (width < 640 ? 0.31 : 0.27);
      const pulse = 1 + Math.sin(elapsed * 1.4) * 0.025 + progress * 0.28;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(elapsed * 0.07);
      ctx.strokeStyle = `rgba(194, 155, 82, ${0.26 + progress * 0.25})`;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 9]);
      ctx.beginPath();
      ctx.arc(0, 0, baseRadius * pulse, 0, Math.PI * 2);
      ctx.stroke();

      ctx.rotate(-elapsed * 0.13);
      ctx.strokeStyle = `rgba(90, 22, 32, ${0.14 + progress * 0.18})`;
      ctx.setLineDash([12, 16]);
      ctx.beginPath();
      ctx.arc(0, 0, baseRadius * 1.18 * pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 3. Expanding aromatic ripples originating directly where the user holds anywhere on screen
      if (spraying && hp) {
        rippleCooldown -= dt;
        if (rippleCooldown <= 0) {
          rippleCooldown = 0.28;
          ripples.push({
            x: hp.x,
            y: hp.y,
            r: 20,
            maxR: Math.max(width, height) * 0.48,
            alpha: 0.48,
          });
        }
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += dt * 260;
        rp.alpha *= Math.pow(0.28, dt);
        if (rp.r >= rp.maxR || rp.alpha <= 0.01) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.strokeStyle = `rgba(194, 155, 82, ${rp.alpha})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 4. Floating golden perfume aroma motes drifting upward (swirl gently when holding)
      if (!prefersReducedMotion) {
        for (const m of motes) {
          const boost = spraying ? 2.6 + progress * 2.2 : 1;
          m.x += (m.vx + Math.sin(elapsed * 0.9 + m.phase) * 10) * dt * boost;
          m.y += m.vy * dt * boost;

          // Subtle pull toward center aromatic plume when holding
          if (spraying) {
            const dx = cx - m.x;
            const dy = cy - m.y;
            m.x += dx * dt * 0.25;
            m.y += dy * dt * 0.18;
          }

          if (m.y < -12) {
            m.y = height + 12;
            m.x = Math.random() * width;
          }
          if (m.x < -12) m.x = width + 12;
          if (m.x > width + 12) m.x = -12;

          const shimmer = 0.55 + 0.45 * Math.sin(elapsed * 2.2 + m.phase);
          const a = m.alpha * shimmer * (spraying ? 1.25 : 1);
          const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 3.4);
          if (m.warm) {
            g.addColorStop(0, `rgba(214, 168, 86, ${Math.min(0.9, a)})`);
            g.addColorStop(0.5, `rgba(223, 194, 133, ${a * 0.42})`);
            g.addColorStop(1, 'rgba(223, 194, 133, 0)');
          } else {
            g.addColorStop(0, `rgba(138, 34, 48, ${Math.min(0.75, a * 0.72)})`);
            g.addColorStop(0.5, `rgba(138, 34, 48, ${a * 0.25})`);
            g.addColorStop(1, 'rgba(138, 34, 48, 0)');
          }
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 w-full h-full"
    />
  );
}

export function PreloaderAndIntro() {
  const phase = useAppStore((s) => s.phase);
  const shadersReady = useAppStore((s) => s.shadersReady);
  const introSprayProgress = useAppStore((s) => s.introSprayProgress);
  const introSpraying = useAppStore((s) => s.introSpraying);
  const setPhase = useAppStore((s) => s.setPhase);
  const skipIntro = useAppStore((s) => s.skipIntro);
  const setIntroSpraying = useAppStore((s) => s.setIntroSpraying);

  const [holdPoint, setHoldPoint] = useState<{ x: number; y: number } | null>(
    null
  );

  // Move from preloader to intro once studio bottle textures are matted & ready
  useEffect(() => {
    if (phase !== 'preloader' || !shadersReady) return;
    const t = window.setTimeout(() => {
      setPhase('intro');
    }, 480);
    return () => window.clearTimeout(t);
  }, [phase, shadersReady, setPhase]);

  // Global press-and-hold ANYWHERE on screen + Spacebar support during intro
  useEffect(() => {
    if (phase !== 'intro') {
      setHoldPoint(null);
      return;
    }

    const isSkipTarget = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(target.closest('[data-skip-intro="true"]'));
    };

    const onPointerDown = (e: PointerEvent) => {
      if (isSkipTarget(e.target)) return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      setHoldPoint({ x: e.clientX, y: e.clientY });
      setIntroSpraying(true);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!useAppStore.getState().introSpraying) return;
      setHoldPoint({ x: e.clientX, y: e.clientY });
    };

    const stopSpraying = () => {
      setIntroSpraying(false);
      setHoldPoint(null);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && !e.repeat) {
        e.preventDefault();
        setHoldPoint({ x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 });
        setIntroSpraying(true);
      } else if (e.code === 'Escape') {
        skipIntro();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        stopSpraying();
      }
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', stopSpraying);
    window.addEventListener('pointercancel', stopSpraying);
    window.addEventListener('blur', stopSpraying);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);

    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', stopSpraying);
      window.removeEventListener('pointercancel', stopSpraying);
      window.removeEventListener('blur', stopSpraying);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [phase, setIntroSpraying, skipIntro]);

  if (phase !== 'preloader' && phase !== 'intro') {
    return null;
  }

  const mistBloomScale = 0.2 + introSprayProgress * 2.25;
  const mistBloomOpacity = Math.min(1, introSprayProgress * 1.15);
  const ringCircumference = 2 * Math.PI * 26;
  const ringOffset = ringCircumference * (1 - introSprayProgress);
  const bgScenicImage = ATELIER_PLATES[3]?.image || HERO_STILL_LIFE_IMAGE;

  return (
    <>
      {/* Preloader veil covering initial bottle matting */}
      {phase === 'preloader' && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F4EFE6] text-[#181412] transition-opacity duration-500">
          <p className="text-xs tracking-[0.26em] uppercase text-[#5C524B] mb-4">
            {BRAND_COPY.city} · {BRAND_COPY.founded}
          </p>
          <h1 className="font-editorial text-4xl md:text-6xl font-light tracking-tight">
            {BRAND_COPY.name}
          </h1>
          <div className="mt-8 w-44 h-px bg-[#181412]/15 overflow-hidden">
            <div
              className="h-full bg-[#5A1620] transition-all duration-500 ease-out"
              style={{ width: shadersReady ? '100%' : '52%' }}
            />
          </div>
          <p className="mt-3 text-xs text-[#5C524B]">
            Preparing optical glass &amp; sunlit studio
          </p>
        </div>
      )}

      {/* Interactive Hold-to-Spray Intro — Press & Hold ANYWHERE on Screen */}
      {phase === 'intro' && (
        <div
          onContextMenu={(e) => e.preventDefault()}
          style={{ WebkitTouchCallout: 'none' }}
          className="fixed inset-0 z-20 flex flex-col justify-between bg-[#F4EFE6] select-none touch-none overflow-hidden cursor-pointer"
        >
          {/* Animated Slowly Drifting Botanical Background Layer */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
          >
            <img
              src={bgScenicImage}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-[0.22] animate-intro-bg"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 48%, rgba(244,239,230,0.68) 0%, rgba(244,239,230,0.84) 55%, rgba(235,227,213,0.95) 100%)',
              }}
            />
          </div>

          {/* Live 60fps Sunbeam Caustics, Rotating Filigree Rings, Floating Golden Motes & Hold Ripples */}
          <IntroAtmosphereCanvas holdPoint={holdPoint} />

          {/* Floating Hold Progress Ring Following Finger / Cursor Anywhere on Screen */}
          {introSpraying && holdPoint && (
            <div
              aria-hidden="true"
              className="pointer-events-none fixed z-40 -translate-x-1/2 -translate-y-1/2"
              style={{ left: holdPoint.x, top: holdPoint.y }}
            >
              <div className="relative w-20 h-20 flex items-center justify-center">
                <svg
                  className="w-20 h-20 -rotate-90 drop-shadow-sm"
                  viewBox="0 0 60 60"
                >
                  <circle
                    cx="30"
                    cy="30"
                    r="26"
                    fill="rgba(244, 239, 230, 0.35)"
                    stroke="rgba(194, 155, 82, 0.35)"
                    strokeWidth="1.25"
                  />
                  <circle
                    cx="30"
                    cy="30"
                    r="26"
                    fill="none"
                    stroke="#C42B2B"
                    strokeWidth="2"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute text-[10px] font-semibold tracking-[0.16em] uppercase text-[#5A1620] tabular-nums">
                  {Math.round(introSprayProgress * 100)}%
                </span>
              </div>
            </div>
          )}

          {/* Warm atmospheric mist bloom expanding as user sprays */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-35 flex items-center justify-center"
          >
            <div
              className="w-[78vmax] h-[78vmax] rounded-full transition-opacity duration-150"
              style={{
                background:
                  'radial-gradient(circle, rgba(244,239,230,0.98) 0%, rgba(244,239,230,0.88) 42%, rgba(235,227,213,0) 74%)',
                transform: `scale(${mistBloomScale})`,
                opacity: mistBloomOpacity,
              }}
            />
          </div>

          {/* Top bar with quick Skip Intro button above bottle stage */}
          <div className="relative z-40 flex items-center justify-between px-5 sm:px-6 md:px-12 pt-6 sm:pt-7">
            <span className="text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#5C524B]">
              {BRAND_COPY.intro.eyebrow}
            </span>
            <button
              type="button"
              data-skip-intro="true"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                skipIntro();
              }}
              className="px-4 py-2 text-xs font-medium tracking-wider uppercase text-[#181412] border border-[#181412]/25 hover:border-[#5A1620] hover:text-[#5A1620] bg-[#F4EFE6]/90 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {BRAND_COPY.intro.skipLabel}
            </button>
          </div>

          {/* Giant editorial scenery headline (sits cleanly behind the z-30 floating bottle) */}
          <div className="relative z-15 flex-1 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
            <h1 className="font-editorial text-[clamp(3.1rem,10.5vw,9.5rem)] leading-[0.88] font-light tracking-tight text-[#181412] max-w-6xl">
              {BRAND_COPY.intro.headlinePrefix}{' '}
              <span className="italic text-[#5A1620]">
                {BRAND_COPY.intro.headlineItalic}
              </span>
            </h1>
          </div>

          {/* Bottom Animated Hold-to-Spray Indicator */}
          <div className="relative z-40 flex flex-col items-center pb-9 sm:pb-10 px-6 pointer-events-none">
            <div className="relative w-16 h-16 flex items-center justify-center mb-3">
              {/* Soft breathing golden aura ring */}
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-[#C29B52]/55 animate-intro-halo"
              />
              <svg
                className="w-16 h-16 -rotate-90"
                viewBox="0 0 60 60"
                aria-hidden="true"
              >
                <circle
                  cx="30"
                  cy="30"
                  r="26"
                  fill="rgba(244, 239, 230, 0.55)"
                  stroke="rgba(24, 20, 18, 0.16)"
                  strokeWidth="1.25"
                />
                <circle
                  cx="30"
                  cy="30"
                  r="26"
                  fill="none"
                  stroke="#C42B2B"
                  strokeWidth="1.9"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute text-[10px] font-semibold tracking-[0.18em] uppercase text-[#181412]">
                {introSpraying ? 'Spray' : 'Hold'}
              </span>
            </div>
            <p className="text-[11px] sm:text-xs tracking-[0.16em] uppercase text-[#5C524B] text-center">
              Press &amp; hold anywhere on screen to mist and enter
            </p>
          </div>
        </div>
      )}
    </>
  );
}
