import { bookingLink } from '@/lib/clinic-booking';
import Link from 'next/link';
import { Brand } from './brand';
import { DemoPhoto } from './demo-photo';
import { DemoGallery, DemoServices, DemoWhatsApp } from './demo-interactions';
import { FetalStory } from './fetal-story';
import { ArticleGrid } from './demo-blog';
import { ClinicScroll } from './clinic-scroll';
import { mapEmbed, mapLink, photos, questions } from '@/lib/demo-clinic';

const visit = [
  ['Antes', 'Reúne los informes que ya tienes.', 'Trae tus ultrasonidos anteriores, resultados y referencia si cuentas con una. Puedes anotar tus preguntas antes de llegar.'],
  ['En consulta', 'Conversa sobre el motivo de tu visita.', 'El equipo revisa contigo los antecedentes y explica qué información puede aportar la evaluación que te indicaron.'],
  ['Al salir', 'Aclara cómo recibirás el informe.', 'Pregunta cuándo estará disponible, cómo compartirlo con tu médico tratante y si corresponde un control posterior.'],
] as const;

export function DemoSite({ variant }: { variant: 'editorial' | 'inmersivo' }) {
  const editorial = variant === 'editorial';
  return <div className={`clinic clinic-${variant}`}>
    <a className="skip" href="#um-content">Saltar al contenido</a>
    <header className="clinic-header">
      <div className="clinic-nav wrap">
        <a href="#um-content" aria-label="Inicio UMEFCH"><Brand /></a>
        <nav aria-label="Navegación del sitio">
          <a href="#servicios">Servicios</a><a href="#recorrido">Recorrido</a><a href="#visita">Tu visita</a>
          <a href="#ubicacion">Ubicación</a><Link href="/demo-site/blog/">Artículos</Link>
        </nav>
        <a className="button clinic-nav-appointment" href={bookingLink ?? "#citas"}>Agendar en línea</a>
      </div>
    </header>
    <main id="um-content">
      <section id="inicio" className="clinic-hero">
        <div className="wrap clinic-hero-grid">
          <div className="clinic-hero-copy">
            {editorial ? <h1>Cada embarazo,<br/><em>una historia<br/> que cuidar.</em></h1> : <h1>Medicina<br/> materno fetal</h1>}
            <p>{editorial ? 'Medicina materno fetal en Choluteca. Un espacio para conversar sobre tu embarazo, revisar tus estudios y entender los siguientes pasos.' : 'UMEFCH · Unidad de Medicina Materno Fetal de Choluteca.'}</p>
            <a className="clinic-hero-doctor" href="#equipo"><strong>Dr. Pablo Martínez</strong><span>Especialista en medicina fetal</span></a>
            <a className="button" href={bookingLink ?? "#citas"}>Agendar en línea <span aria-hidden="true">↗</span></a>
          </div>
          <DemoPhoto name={editorial ? 'consult' : 'talk'} className="clinic-hero-photo clinic-parallax" priority
            sizes={editorial ? '(max-width: 720px) 100vw, 55vw' : '100vw'} />
        </div>
      </section>
      <div className="clinic-notice"><div className="wrap"><strong>Demostración:</strong> Fotos, servicios y ubicación de referencia. La agenda se gestiona en PsyDoctor.</div></div>

      <ClinicScroll />

      <section className="wrap clinic-section clinic-intro" id="unidad" data-scroll-reveal>
        <div><h2>Consulta y seguimiento en Choluteca</h2></div>
        <div><p>La Unidad de Medicina Materno Fetal de Choluteca (UMEFCH) reúne en este sitio la información que una paciente necesita antes de visitar la unidad: qué tipos de evaluación puede consultar, qué preparar y cómo dar seguimiento a sus resultados.</p>
        <a href="#visita" className="clinic-link">Qué llevar a tu visita <span aria-hidden="true">↘</span></a></div>
      </section>

      <section className="clinic-services" id="servicios">
        <div className="wrap clinic-section">
          <header className="clinic-section-head" data-scroll-reveal><h2>Servicios</h2><p>Ejemplos de cómo se presentarán las consultas y los estudios. El catálogo definitivo lo confirmará la unidad.</p></header>
          <DemoServices />
        </div>
      </section>

      <FetalStory />

      <section className="wrap clinic-section clinic-visit" id="visita">
        <div className="clinic-visit-sticky"><h2>Antes, durante y después de tu visita</h2>
          <DemoPhoto name="ultrasound" className="clinic-parallax clinic-visit-photo" /></div>
        <div className="clinic-visit-steps">
          {visit.map(([step, title, body]) => <article key={step}><p className="clinic-step-name">{step}</p><h3>{title}</h3><p>{body}</p></article>)}
        </div>
      </section>

      <section id="instalaciones" className="clinic-facilities">
        <div className="wrap clinic-section clinic-facilities-grid">
          <div data-scroll-reveal><h2>Conoce el consultorio</h2><p>Una vista del recorrido que podrá hacer la paciente antes de llegar. Estas fotos no pertenecen a UMEFCH y se reemplazarán por las de la unidad.</p></div>
          <DemoGallery />
        </div>
      </section>

      <section className="clinic-doctor" id="equipo">
        <div className="wrap clinic-section clinic-doctor-grid">
          <div className="clinic-doctor-graphic" aria-hidden="true"><span>P<span>M</span></span></div>
          <div data-scroll-reveal><h2>Dr. Pablo Martínez</h2><p className="clinic-doctor-role">Especialista en medicina fetal</p><p>El perfil del Dr. Pablo Martínez encabeza la propuesta de UMEFCH. El sitio presenta la evaluación materno-fetal y prepara a la paciente para conversar sobre el estudio y su informe.</p>
          <a className="clinic-link" href="#recorrido">Ver el recorrido de una consulta <span aria-hidden="true">↘</span></a></div>
        </div>
      </section>

      <section className="clinic-testimonials" id="testimonios">
        <div className="wrap clinic-section clinic-testimonial-grid">
          <div data-scroll-reveal><h2>Experiencias de pacientes</h2><p>Testimonios ficticios para mostrar el diseño. No corresponden a pacientes ni describen resultados de UMEFCH.</p></div>
          <div>
            <figure><blockquote>«Me sirvió llegar con mis estudios anteriores y una lista corta de preguntas.»</blockquote><figcaption>Primera visita · ejemplo ficticio</figcaption></figure>
            <figure><blockquote>«Al salir sabía qué informe llevar a mi siguiente consulta.»</blockquote><figcaption>Después de la evaluación · ejemplo ficticio</figcaption></figure>
          </div>
        </div>
      </section>

      <section className="wrap clinic-section clinic-home-blog" id="articulos">
        <header className="clinic-section-head" data-scroll-reveal><h2>Artículos</h2><Link href="/demo-site/blog/" className="clinic-link">Ver todos ↗</Link></header>
        <ArticleGrid />
      </section>

      <section className="clinic-faq" id="preguntas">
        <div className="wrap clinic-section clinic-faq-grid">
          <h2>Preguntas frecuentes</h2>
          <div>{questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <section className="wrap clinic-section clinic-location" id="ubicacion">
        <div><h2>Ubicación</h2><p><strong>Centro de Choluteca, Honduras</strong></p>
          <p>El mapa usa Parque Valle como punto de referencia del demo. <strong>No es la dirección del consultorio.</strong></p>
          <a href={mapLink} target="_blank" rel="noreferrer" className="clinic-link">Ver referencia en Google Maps <span aria-hidden="true">↗</span></a>
        </div>
        <iframe src={mapEmbed} title="Google Maps: Parque Valle, ubicación de referencia del demo" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
      </section>

      <section id="citas" className="clinic-booking">
        <div className="wrap clinic-section clinic-booking-link">
          <div><h2>Agenda en línea</h2>
            <p>{bookingLink ? 'Consulta la disponibilidad y reserva en la agenda de UMEFCH en PsyDoctor.' : 'Las citas se gestionan en PsyDoctor. Falta enlazar la agenda oficial de UMEFCH.'}</p></div>
          {bookingLink && <a className="button" href={bookingLink}>Abrir agenda en PsyDoctor <span aria-hidden="true">↗</span></a>}
        </div>
      </section>
    </main>
    <footer className="clinic-footer wrap">
      <a href="#inicio" aria-label="Volver al inicio"><Brand /></a>
      <nav aria-label="Secciones de UMEFCH"><a href="#equipo">Equipo médico</a><a href="#preguntas">Preguntas frecuentes</a><a href="#ubicacion">Ubicación</a></nav>
      <details className="clinic-credits"><summary>Créditos de las fotos de referencia</summary><ul>
        <li>MART PRODUCTION, Pexels: <a href={photos.consult.source}>Consulta</a>, <a href={photos.talk.source}>Conversación</a>, <a href={photos.ultrasound.source}>Ultrasonido</a>, <a href={photos.evaluation.source}>Evaluación</a>.</li>
        <li>Viktorya Sergeeva, Pexels: <a href={photos.room.source}>Sala de exploración</a>.</li>
      </ul></details>
    </footer>
    <DemoWhatsApp className="clinic-whatsapp-float" />
    <aside className="clinic-preview" aria-label="Controles del demo">
      <div className="wrap clinic-preview-inner">
        <Link href="/">← Propuesta</Link>
        <nav aria-label="Comparar diseños">
          <Link href="/demo-site/" aria-current={editorial ? 'page' : undefined}>Editorial</Link>
          <Link href="/demo-site/inmersivo/" aria-current={!editorial ? 'page' : undefined}>Azul profundo</Link>
        </nav>
      </div>
    </aside>
  </div>;
}
