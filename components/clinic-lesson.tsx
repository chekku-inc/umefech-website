import { asset, lessonSteps, lessonTags } from '@/lib/clinic-content';

/** Ultrasound lesson. The section is tall and its stage is pinned, so scrolling plays the four steps. */
export function ClinicLesson() {
  return <section className="lab" id="como" data-step="0">
    <div className="stage"><div className="wrap">
      <div className="txt">
        <h2>Así se convierte el sonido en imagen</h2>
        <div className="tabs" role="tablist" aria-label="Pasos del ultrasonido">
          {lessonSteps.map((step, i) => <button key={step.tab} role="tab" id={`lt${i}`} aria-controls={`lp${i}`} data-word={step.word}
            aria-selected={i === 0} tabIndex={i ? -1 : 0}>{step.tab}</button>)}
        </div>
        <div className="panels">
          {lessonSteps.map((step, i) => <div key={step.tab} role="tabpanel" id={`lp${i}`} aria-labelledby={`lt${i}`} className={i ? undefined : 'on'}>
            <p>{step.body}</p>
            {step.sliders.map(([part, label, from, to, min, max]) => <label key={part} className="rng"><span>{label}</span>
              <input type="range" data-part={part} min={min} max={max} step="any" defaultValue={0} /><small><span>{from}</span><span>{to}</span></small></label>)}
          </div>)}
        </div>
      </div>
      <div className="view">
        <p className="big" aria-hidden="true"><span className="morph" id="lab-word">{lessonSteps[0].word}</span></p>
        <canvas role="img" aria-label="Modelo 3D de un transductor de ultrasonido y un bebé. Avanza con el desplazamiento de la página y puedes arrastrarlo para girarlo." />
        {lessonTags.map(([text, side, x, z, travel]) => <span key={text} className={`tag ${side}`} data-x={x} data-z={z} data-travel={travel} aria-hidden="true"><b>{text}</b></span>)}
        <div className="monitor" aria-hidden="true" />
        <p className="mcap">Pantalla del equipo, imagen simulada</p>
        <img className="alt" src={asset('us-2d-b.webp')} alt="Ultrasonido 2D de un feto de perfil" loading="lazy" />
        <p className="note">Modelo ilustrativo, con capas ampliadas. Arrastra para girar.</p>
      </div>
    </div></div>
  </section>;
}
