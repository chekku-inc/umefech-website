'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

const pitch = 16;
const reach = 105;

export function LogoField() {
  const panel = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const base = process.env.NEXT_PUBLIC_PAGES_BASE_PATH || '';

  useEffect(() => {
    const root = panel.current;
    const overlay = canvas.current;
    if (!root || !overlay) return;
    const motion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const ctx = overlay.getContext('2d');
    if (!ctx) return;

    let frame = 0, width = 0, height = 0, x = 0, y = 0;
    function clear() {
      cancelAnimationFrame(frame);
      frame = 0;
      ctx!.clearRect(0, 0, width, height);
    }
    const resize = new ResizeObserver(() => {
      clear();
      width = root!.clientWidth;
      height = root!.clientHeight;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      overlay!.width = Math.round(width * dpr);
      overlay!.height = Math.round(height * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    });
    function draw() {
      frame = 0;
      ctx!.clearRect(0, 0, width, height);
      for (let row = Math.max(0, Math.floor((y - reach) / pitch)); row <= Math.ceil((y + reach) / pitch); row++) {
        for (let col = Math.max(0, Math.floor((x - reach) / pitch)); col <= Math.ceil((x + reach) / pitch); col++) {
          const distance = Math.hypot(col * pitch + 8 - x, row * pitch + 8 - y);
          if (distance >= reach) continue;
          const threshold = ((row * 31 + col * 19) % 11) / 11;
          const intensity = Math.floor((1 - distance / reach) * 5) / 5;
          if (intensity < threshold) continue;
          ctx!.fillStyle = `rgba(7, 85, 160, ${intensity * .20})`;
          ctx!.fillRect(col * pitch + 5, row * pitch + 5, 6, 6);
        }
      }
    }
    function move(event: PointerEvent) {
      if (!motion.matches || event.pointerType !== 'mouse') return;
      const rect = root!.getBoundingClientRect();
      x = event.clientX - rect.left;
      y = event.clientY - rect.top;
      if (!frame) frame = requestAnimationFrame(draw);
    }
    resize.observe(root);
    root.addEventListener('pointermove', move, { passive: true });
    root.addEventListener('pointerleave', clear);
    motion.addEventListener('change', clear);
    return () => {
      clear();
      resize.disconnect();
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerleave', clear);
      motion.removeEventListener('change', clear);
    };
  }, []);

  return <div className="logo-field" ref={panel}>
    <canvas aria-hidden="true" ref={canvas}/>
    <Image src={`${base}/brand/logo.svg`} alt="Isotipo de UMEF" width={128} height={264} />
  </div>;
}
