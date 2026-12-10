import Link from 'next/link';
import { Brand } from './brand';

const sections = [
  { title: 'Antes de la consulta', body: 'Reúne los estudios previos y anota las preguntas que quieras conversar con el equipo.', detail: 'Una lista breve, fácil de encontrar desde el celular.' },
  { title: 'Durante la evaluación', body: 'Conversa sobre el motivo de la visita, los antecedentes y las dudas que tengas sobre tu embarazo.', detail: 'Un espacio para explicar cómo se vive una consulta en la unidad.' },
  { title: 'Después de la visita', body: 'Revisa con tu equipo tratante los resultados, las dudas pendientes y el siguiente paso.', detail: 'La información de seguimiento se completará con el equipo de UMEF.' },
];

function Art({ variant, secondary = false }: { variant: 'editorial' | 'inmersivo'; secondary?: boolean }) {
  const ink = variant === 'editorial' ? '#0755a0' : '#91d6cd';
  const base = process.env.NEXT_PUBLIC_PAGES_BASE_PATH || '';
  return <figure className={`um-art ${secondary ? 'um-art-secondary' : ''}`} aria-label="Ilustración abstracta inspirada en el isotipo de UMEF">
    <svg viewBox="0 0 600 660" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="none" stroke={ink} opacity=".27">
        {Array.from({ length: 12 }, (_, index) => <ellipse key={index} cx={300 + index * 2} cy={335 - index * 3} rx={102 + index * 17} ry={137 + index * 15} transform={`rotate(${-26 + index * 4} 300 335)`} />)}
      </g>
      <path d="M0 330H600M300 0V660" stroke={ink} opacity=".13" strokeDasharray="3 10"/>
      <circle cx="449" cy="229" r="6" fill={ink}/><circle cx="174" cy="468" r="4" fill={ink}/>
    </svg>
    <div className="um-emblem"><div><img src={`${base}/brand/logo.svg`} alt="" width={92} height={188} /></div></div>
    <figcaption>Isotipo UMEF · composición de marca</figcaption>
  </figure>
}

export function DemoSite({ variant }: { variant: 'editorial' | 'inmersivo' }) {
  const editorial = variant === 'editorial';
  return <div className={`um-demo um-${variant}`}>
    <a className="skip" href="#um-content">Saltar al contenido</a>
    <aside className="um-preview" aria-label="Comparar diseños">
      <div className="um-inner um-preview-inner">
        <Link href="/">← Propuesta</Link>
        <span>Vista previa</span>
        <nav aria-label="Variantes del sitio"><Link href="/demo-site/" aria-current={editorial ? 'page' : undefined}>01 Editorial</Link><Link href="/demo-site/inmersivo/" aria-current={!editorial ? 'page' : undefined}>02 Inmersivo</Link></nav>
      </div>
    </aside>
    <header className="um-header">
      <div className="um-inner um-header-inner">
        <a className="um-brand-link" href="#um-content" aria-label="UMEF Choluteca, inicio"><Brand /></a>
        <nav aria-label="Secciones del sitio"><a href="#unidad">La unidad</a><a href="#visita">Tu visita</a></nav>
        <a className="um-header-cta" href="#contacto">Contacto <span aria-hidden="true">↗</span></a>
      </div>
    </header>
    <main id="um-content">
      <section className="um-hero">
        <div className="um-inner um-hero-grid">
          <div className="um-hero-copy">
            <p className="um-location"><span aria-hidden="true" /> Choluteca, Honduras</p>
            {editorial ? <h1>Cada embarazo,<br/> <em>una historia<br/> que cuidar.</em></h1> : <h1>Un espacio para<br/> <em>tu embarazo.</em></h1>}
            <p>Unidad de Medicina Materno Fetal de Choluteca.</p>
            <a href="#visita" className="um-button">Conoce el recorrido <span aria-hidden="true">↘</span></a>
          </div>
          <Art variant={variant}/>
        </div>
        <div className="um-inner um-hero-footer"><span>UMEF / CHOLUTECA</span><a href="#unidad">Explorar <span aria-hidden="true">↓</span></a></div>
      </section>
      <section className="um-intro" id="unidad">
        <div className="um-inner um-intro-grid">
          {editorial ? <p className="um-section-label">La unidad</p> : <Art variant={variant} secondary/>}
          <div>
            {!editorial && <p className="um-section-label">La unidad</p>}
            <h2>Un lugar para conversar sobre <em>lo que importa.</em></h2>
            <p>Esta vista previa muestra cómo se presentará UMEF en línea: un espacio para conocer la unidad, preparar la visita y encontrar los canales de contacto en Choluteca.</p>
          </div>
        </div>
      </section>
      <section className="um-visit" id="visita">
        <div className="um-inner um-visit-grid">
          <div className="um-visit-title"><p className="um-section-label">Tu visita</p><h2>Del primer contacto<br/> <em>a tu seguimiento.</em></h2></div>
          <ol>{sections.map(({ title, body, detail }, index) => <li key={title}>
            <span aria-hidden="true">0{index + 1}</span>
            <div><h3>{title}</h3><p>{body}</p>{!editorial && <p className="um-detail">{detail}</p>}</div>
          </li>)}</ol>
        </div>
      </section>
      <section className="um-contact" id="contacto">
        <div className="um-inner um-contact-grid">
          <div><p className="um-section-label">Contacto</p><h2>Nos encuentras<br/> <em>en Choluteca.</em></h2></div>
          <div><p>Unidad de Medicina Materno Fetal</p><p>Dirección, horarios y canales de cita pendientes de confirmación por la unidad.</p><a href="#um-content">Volver arriba <span aria-hidden="true">↑</span></a></div>
        </div>
      </section>
    </main>
    <footer className="um-footer um-inner"><Brand /><span>Prototipo institucional · No permite reservar citas</span><Link href="/">Ver propuesta ↗</Link></footer>
  </div>;
}
