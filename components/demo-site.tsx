import Link from 'next/link';
import { Brand } from './brand';
import { LogoField } from './logo-field';

export function DemoSite({ variant }: { variant: 'editorial' | 'inmersivo' }) {
  const editorial = variant === 'editorial';
  return <div className={`clinic clinic-${variant}`}>
    <a className="skip" href="#um-content">Saltar al contenido</a>
    <header className="clinic-nav wrap">
      <a href="#um-content" aria-label="Inicio UMEF Choluteca"><Brand /></a>
      <nav aria-label="Navegación del sitio"><a href="#unidad">La unidad</a><a href="#visita">Tu visita</a><a href="#contacto">Contacto</a></nav>
    </header>
    <main id="um-content">
      <section className="clinic-hero">
        <div className="wrap clinic-hero-grid">
          <div>
            {editorial ? <h1>Cada embarazo,<br/><em>una historia que cuidar.</em></h1> : <h1>Medicina<br/> materno fetal</h1>}
            <p>{editorial ? 'Unidad de Medicina Materno Fetal · Choluteca, Honduras.' : 'UMEF Choluteca, Honduras.'}</p>
            <a className="button" href="#visita">Prepara tu visita <span aria-hidden="true">↓</span></a>
          </div>
          <LogoField />
        </div>
      </section>
      <div className="wrap clinic-content">
        <section id="unidad"><h2>La unidad</h2><p>UMEF es la Unidad de Medicina Materno Fetal de Choluteca.</p></section>
        <section id="visita"><h2>Tu visita</h2><p>Si ya tienes estudios previos, llévalos a tu consulta junto con las preguntas que quieras conversar con el equipo.</p></section>
        <section id="contacto"><h2>Contacto</h2><p>Choluteca, Honduras.</p><p>Los horarios, la dirección y el canal de citas se agregarán cuando la unidad los confirme.</p></section>
      </div>
    </main>
    <footer className="clinic-preview">
      <div className="wrap clinic-preview-inner">
        <Link href="/">← Propuesta</Link>
        <nav aria-label="Comparar diseños">
          <Link href="/demo-site/" aria-current={editorial ? 'page' : undefined}>Editorial</Link>
          <Link href="/demo-site/inmersivo/" aria-current={!editorial ? 'page' : undefined}>Azul profundo</Link>
        </nav>
      </div>
    </footer>
  </div>;
}
