import { useEffect, useRef } from 'react';
import { useAppStore } from '../store/useAppStore';

export function CursorPill() {
  const pillRef = useRef<HTMLDivElement | null>(null);
  const cursorMode = useAppStore((s) => s.cursorMode);
  const cursorLabel = useAppStore((s) => s.cursorLabel);
  const bagOpen = useAppStore((s) => s.bagOpen);

  useEffect(() => {
    const el = pillRef.current;
    if (!el) return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.5;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const loop = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      el.style.transform = `translate3d(${currentX + 14}px, ${currentY - 14}px, 0)`;
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const visible = !bagOpen && cursorMode !== 'default' && Boolean(cursorLabel);

  return (
    <div
      ref={pillRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-50 pointer-events-none hidden md:flex items-center justify-center px-3.5 py-1.5 rounded-full bg-[#181412] text-[#F4EFE6] border border-[#C29B52]/55 text-[11px] font-medium tracking-[0.14em] uppercase shadow-lg transition-opacity duration-150 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {cursorLabel}
    </div>
  );
}
