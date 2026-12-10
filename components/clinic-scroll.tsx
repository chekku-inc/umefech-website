'use client';

import { useEffect, useRef } from 'react';

const statement = 'Entender qué sigue también es parte del cuidado de tu embarazo.';
const statementWords = statement.split(' ');

export function ClinicScroll() {
  const statementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = statementRef.current;
    const clinic = element?.closest('.clinic');
    if (!element || !clinic) return;

    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const words = Array.from(element.querySelectorAll<HTMLElement>('[data-fill-word]'));
    const animations = new Set<Animation>();
    const reveals = Array.from(clinic.querySelectorAll<HTMLElement>('[data-scroll-reveal]'));
    let observer: IntersectionObserver | undefined;
    let frame = 0;

    function fill() {
      frame = 0;
      if (!element || media.matches) return;
      const top = element.getBoundingClientRect().top;
      const start = innerHeight * .70;
      const distance = innerHeight * 1.04;
      const progress = Math.min(1, Math.max(0, (start - top) / distance));
      words.forEach((word, index) => {
        const percent = Math.min(1, Math.max(0, progress * words.length - index)) * 100;
        word.style.setProperty('--fill', `${percent.toFixed(1)}%`);
      });
    }
    function schedule() {
      if (!media.matches && !frame) frame = requestAnimationFrame(fill);
    }
    function sync() {
      cancelAnimationFrame(frame);
      frame = 0;
      observer?.disconnect();
      animations.forEach(animation => animation.cancel());
      animations.clear();
      if (!element) return;
      if (media.matches) {
        element.removeAttribute('data-fill-active');
        words.forEach(word => word.style.removeProperty('--fill'));
        return;
      }
      fill();
      element.setAttribute('data-fill-active', 'true');
      if ('IntersectionObserver' in window && typeof HTMLElement.prototype.animate === 'function') {
        observer = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (!entry.isIntersecting || media.matches) continue;
            const node = entry.target as HTMLElement;
            observer?.unobserve(node);
            if (node.dataset.revealed === 'true') continue;
            node.dataset.revealed = 'true';
            const animation = node.animate([
              { opacity: .28, transform: 'translateY(24px)' },
              { opacity: 1, transform: 'translateY(0)' },
            ], { duration: 680, easing: 'cubic-bezier(.22,1,.36,1)' });
            animations.add(animation);
            animation.onfinish = () => { animations.delete(animation); };
          }
        }, { threshold: .18 });
        reveals.forEach(node => { if (node.dataset.revealed !== 'true') observer?.observe(node); });
      }
    }
    sync();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    media.addEventListener('change', sync);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      animations.forEach(animation => animation.cancel());
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      media.removeEventListener('change', sync);
    };
  }, []);

  return <section id="enfoque" className="clinic-statement" ref={statementRef}>
    <div className="clinic-statement-stage"><div className="wrap">
      <p>
        <span className="clinic-sr-only">{statement}</span>
        <span aria-hidden="true">{statementWords.map((word, i) =>
          <span key={i}><span className="clinic-fill-word" data-fill-word>{word}</span>{i < statementWords.length - 1 ? ' ' : ''}</span>
        )}</span>
      </p>
      <a className="clinic-statement-by" href="#equipo">Conoce al Dr. Pablo Martínez <span aria-hidden="true">↘</span></a>
    </div></div>
  </section>;
}
