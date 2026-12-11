import { bookingLink } from '@/lib/clinic-booking';
import { Brand } from './brand';
import { DemoPhoto } from './demo-photo';
import { FetalStory } from './fetal-story';
import { ClinicScroll } from './clinic-scroll';
import { photos, questions } from '@/lib/demo-clinic';

const visit = [
  ['Antes', 'Reúne los informes que ya tienes.', 'Trae tus ultrasonidos anteriores, resultados y referencia si cuentas con una. Puedes anotar tus preguntas antes de llegar.'],
  ['En consulta', 'Conversa sobre el motivo de tu visita.', 'El equipo revisa contigo los antecedentes y explica qué información puede aportar la evaluación que te indicaron.'],
  ['Al salir', 'Aclara cómo recibirás el informe.', 'Pregunta cuándo estará disponible, cómo compartirlo con tu médico tratante y si corresponde un control posterior.'],
] as const;

export function ClinicSite() {
  const whatsapp = process.env.NEXT_PUBLIC_UMEFCH_WHATSAPP || '';
  const whatsappLink = /^504\d{8}$/.test(whatsapp) ? `https://wa.me/${whatsapp}` : null;
  const contactLink = bookingLink ?? whatsappLink;
  const contactLabel = bookingLink ? 'Agendar en línea' : 'Consultar por WhatsApp';
  return <div className="clinic clinic-editorial">
    <a className="skip" href="#um-content">Saltar al contenido</a>
    <header className="clinic-header">
      <div className="clinic-nav wrap">
        <a href="#um-content" aria-label="Inicio UMEFCH"><Brand /></a>
        <nav aria-label="Navegación del sitio">
          <a href="#unidad">La unidad</a><a href="#recorrido">Recorrido</a><a href="#visita">Tu visita</a>
          <a href="#equipo">Especialista</a>
        </nav>
        {contactLink && <a className="button clinic-nav-appointment" href={contactLink}>{contactLabel}</a>}
      </div>
    </header>
    <main id="um-content">
      <section id="inicio" className="clinic-hero">
        <div className="wrap clinic-hero-grid">
          <div className="clinic-hero-copy">
            <h1>Cada embarazo,<br/><em>una historia<br/> que cuidar.</em></h1>
            <p>Medicina materno fetal en Choluteca. Un espacio para conversar sobre tu embarazo, revisar tus estudios y entender los siguientes pasos.</p>
            <a className="clinic-hero-doctor" href="#equipo"><strong>Dr. Pablo Martínez</strong><span>Especialista en medicina fetal</span></a>
            <a className="button" href={contactLink ?? "#visita"}>{contactLink ? contactLabel : "Prepara tu visita"} <span aria-hidden="true">{contactLink ? "↗" : "↓"}</span></a>
          </div>
          <DemoPhoto name="consult" className="clinic-hero-photo clinic-parallax" priority
            sizes="(max-width: 720px) 100vw, 55vw" />
        </div>
      </section>
      <ClinicScroll />

      <section className="wrap clinic-section clinic-intro" id="unidad" data-scroll-reveal>
        <div><h2>Consulta y seguimiento en Choluteca</h2></div>
        <div><p>La Unidad de Medicina Materno Fetal de Choluteca (UMEFCH) reúne en este sitio la información que una paciente necesita antes de visitar la unidad: qué tipos de evaluación puede consultar, qué preparar y cómo dar seguimiento a sus resultados.</p>
        <a href="#visita" className="clinic-link">Qué llevar a tu visita <span aria-hidden="true">↘</span></a></div>
      </section>

      <FetalStory />

      <section className="wrap clinic-section clinic-visit" id="visita">
        <div className="clinic-visit-sticky"><h2>Antes, durante y después de tu visita</h2>
          <DemoPhoto name="ultrasound" className="clinic-parallax clinic-visit-photo" /></div>
        <div className="clinic-visit-steps">
          {visit.map(([step, title, body]) => <article key={step}><p className="clinic-step-name">{step}</p><h3>{title}</h3><p>{body}</p></article>)}
        </div>
      </section>

      <section className="clinic-doctor" id="equipo">
        <div className="wrap clinic-section clinic-doctor-grid">
          <div className="clinic-doctor-graphic" aria-hidden="true"><span>P<span>M</span></span></div>
          <div data-scroll-reveal><h2>Dr. Pablo Martínez</h2><p className="clinic-doctor-role">Especialista en medicina fetal</p><p>Conoce cómo preparar tus preguntas y reunir los estudios previos para conversar sobre tu embarazo durante la consulta.</p>
          <a className="clinic-link" href="#recorrido">Ver el recorrido de una consulta <span aria-hidden="true">↘</span></a></div>
        </div>
      </section>

      <section className="clinic-faq" id="preguntas">
        <div className="wrap clinic-section clinic-faq-grid">
          <h2>Preguntas frecuentes</h2>
          <div>{questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <section className="clinic-booking" id="ubicacion">
        <div className="wrap clinic-section clinic-booking-link">
          <div><h2>Choluteca, Honduras</h2><p>Unidad de Medicina Materno Fetal</p></div>
          {contactLink && <a className="button" href={contactLink}>{contactLabel} <span aria-hidden="true">↗</span></a>}
        </div>
      </section>
    </main>
    <footer className="clinic-footer wrap">
      <a href="#inicio" aria-label="Volver al inicio"><Brand /></a>
      <nav aria-label="Secciones de UMEFCH"><a href="#equipo">Equipo médico</a><a href="#preguntas">Preguntas frecuentes</a><a href="#ubicacion">Ubicación</a></nav>
      <details className="clinic-credits"><summary>Créditos de las fotos de referencia</summary><ul>
        <li>MART PRODUCTION, Pexels: <a href={photos.consult.source}>Consulta</a> y <a href={photos.ultrasound.source}>Ultrasonido</a>. Las imágenes son ilustrativas y no muestran el consultorio ni su equipo.</li>
      </ul></details>
    </footer>
  </div>;
}
