'use client';

import { useEffect, useRef, useState } from 'react';

const stages = [
  { id:'caso-referencia', nav:'Referencia', title:'La pregunta con la que llega Ana', text:'En este caso ficticio, su obstetra solicita una evaluación de anatomía fetal. Ana trae la referencia y sus estudios anteriores para que el equipo entienda el motivo de la visita.' },
  { id:'caso-estudio', nav:'Ultrasonido', title:'La evaluación en pantalla', text:'Durante el estudio, el equipo obtiene distintas vistas y registra lo que puede observar. En la vida real, el profesional explica el alcance del examen y, si falta una vista, qué pasos conviene seguir.' },
  { id:'caso-informe', nav:'Informe', title:'Un informe para su equipo tratante', text:'Ana lleva el informe a su obstetra, quien lo revisa junto con el resto de su expediente. La historia termina ahí: la ilustración no muestra resultados ni plantea un diagnóstico.' },
] as const;

export function FetalStory() {
  const story = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const container = story.current;
    if (!container) return;
    const parts = Array.from(container.querySelectorAll<HTMLElement>('[data-story-step]'));
    const visual = container.querySelector<HTMLElement>('[data-story-visual]');
    let raf = 0;

    function update() {
      raf = 0;
      const target = Math.max(visual?.getBoundingClientRect().bottom ?? 0, innerHeight * .59);
      const probe = innerWidth <= 770 ? Math.min(target + 38, innerHeight * .82) : innerHeight * .58;
      const positions = parts.map(part => part.getBoundingClientRect());
      let step = 0;
      positions.forEach((r, index) => { if (r.top <= probe) step = index; });
      setActive(previous => previous === step ? previous : step);
      const first = positions[0].top;
      const last = positions[positions.length - 1].top;
      const progress = Math.min(1, Math.max(0, (probe - first) / Math.max(1, last - first)));
      container!.style.setProperty('--story-progress', String(progress));
      container!.style.setProperty('--story-shift', `${(progress - .5) * 62}px`);
    }
    function requestUpdate() { if (!raf) raf = requestAnimationFrame(update); }
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    requestUpdate();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', requestUpdate); window.removeEventListener('resize', requestUpdate); };
  }, []);

  return <section id="recorrido" className="clinic-story">
    <div className="wrap clinic-section clinic-story-head">
      <h2>De la referencia al informe</h2>
      <p>Un caso ilustrativo de medicina fetal. Desliza para ver cómo cambia la escena o salta a una etapa.</p>
    </div>
    <div className="wrap clinic-story-grid" ref={story}>
      <div className="clinic-story-visual" data-story-visual data-stage={active}>
        <div className="clinic-story-scene">
          <svg viewBox="0 0 530 325" className="clinic-story-svg" role="img" aria-label="Ilustración de tres etapas: referencia, ultrasonido e informe. No es un estudio médico real.">
            <g className="story-orbit" aria-hidden="true" fill="none" stroke="#84c9ca" opacity=".26">
              <ellipse cx="270" cy="168" rx="200" ry="116"/><ellipse cx="270" cy="168" rx="185" ry="131"/><ellipse cx="270" cy="168" rx="213" ry="94"/>
              <path d="M35 168h470M270 23v277" strokeDasharray="3 7"/>
            </g>
            <g className="story-shot story-ref">
              <rect x="155" y="61" width="171" height="207" rx="10" fill="#eef5f0"/>
              <path d="M188 107h78m-78 32h102m-102 28h84m-84 28h92" fill="none" stroke="#446582" strokeWidth="5" strokeLinecap="round"/>
              <path d="M335 156h58v49h-58z" fill="#a5ded5"/><path d="M345 180h38m-19-12v25" stroke="#12304e" strokeWidth="3"/>
            </g>
            <g className="story-shot story-scan">
              <rect x="102" y="61" width="330" height="191" rx="11" fill="#e9f1ec"/>
              <rect x="119" y="76" width="296" height="159" rx="4" fill="#173550"/>
              <path className="story-sweep" d="M267 91 165 190Q267 257 369 190Z" fill="#3b728b" opacity=".56"/>
              <path d="M171 193q96 62 192 0m-158-29q62 40 124 0m-101-23q39 25 78 0" stroke="#a5ded5" opacity=".66" strokeWidth="1.25" fill="none" strokeDasharray="4 5"/>
              <g className="story-silhouette" fill="none" stroke="#d4f1e6" strokeWidth="2.35" strokeLinecap="round" strokeLinejoin="round">
                <path d="M279 163c7-11 6-25-5-32-11-8-27-3-32 7-2 4 0 7-4 10l-4 4 5 3 1 5 5 2c4 8 9 10 17 9l7 1c4 2 7 5 10 8"/>
                <path d="M281 153c14-5 27-1 34 6 10 8 12 20 6 28-8 12-26 15-42 11-14-3-21-9-24-16m47-8c6 1 10 6 9 11-1 6-8 9-14 6l-10-6"/>
              </g>
              <path d="M220 131h9m-4-4v8m102 61h9m-4-4v8" stroke="#a5ded5" opacity=".65" strokeWidth="1.2"/>
              <path d="M243 252h50v25h40v11H203v-11h40z" fill="#e9f1ec"/>
            </g>
            <g className="story-shot story-report">
              <rect x="144" y="82" width="215" height="172" rx="10" fill="#6f9ead"/>
              <rect x="184" y="50" width="177" height="220" rx="10" fill="#eef5f0"/>
              <path d="M215 91h109m-109 31h87m-87 78h108m-108 26h82" fill="none" stroke="#446582" strokeWidth="5" strokeLinecap="round"/>
              <rect x="215" y="145" width="45" height="31" rx="3" fill="#4b778c"/>
              <path d="M222 167l12-14 19 14" stroke="#b7e5da" fill="none" strokeWidth="2"/>
              <path d="M274 149h50m-50 18h40" stroke="#446582" strokeWidth="4" strokeLinecap="round"/>
            </g>
          </svg>
          <span className="clinic-story-caption">Ilustración · caso ficticio</span>
        </div>
        <nav className="clinic-story-nav" aria-label="Etapas del caso">
          {stages.map(({id,nav}, index) => <a href={`#${id}`} key={id} aria-current={index === active ? 'step' : undefined}
            onClick={() => setActive(index)}>{nav}</a>)}
        </nav>
        <div className="clinic-story-progress" aria-hidden="true"><span/></div>
      </div>
      <ol className="clinic-story-steps">
        {stages.map(({id, title, text}, index) => <li key={id} id={id} data-story-step={index}
          data-active={index === active}><h3>{title}</h3><p>{text}</p></li>)}
      </ol>
    </div>
  </section>;
}
