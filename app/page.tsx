import Link from 'next/link';
import { Brand } from '@/components/brand';
import { BrandSheet } from '@/components/brand-sheet';
import { PrintButton } from '@/components/print-button';
import { LogoField } from '@/components/logo-field';
import { proposal as p, deposit, initialPayment, money } from '@/lib/proposal';

export default function Proposal() {
  return <>
    <a className="skip" href="#contenido">Saltar al contenido</a>
    <header className="paper-header wrap">
      <strong>{p.provider}</strong>
      <nav aria-label="Propuesta"><a href="#inversion">Inversión</a><a href="#marca">Marca</a><PrintButton /></nav>
    </header>
    <main id="contenido" className="paper wrap">
      <section className="paper-hero">
        <div>
          <h1>Propuesta para<br/>UMEFCH</h1>
          <p>Identidad visual, sitio web y digitalización de expedientes para la Unidad de Medicina Materno Fetal de Choluteca.</p>
          <Link className="button" href="/demo-site/">Ver el sitio demo <span aria-hidden="true">↗</span></Link>
        </div>
        <LogoField />
      </section>
      <section className="paper-section" id="alcance">
        <h2>Alcance</h2>
        <div className="paper-columns">
          <article><h3>Identidad visual</h3><p>Vectorización del isotipo, logotipos horizontal, vertical e invertido, paleta y tipografías, favicon y tarjetas para compartir.</p></article>
          <article><h3>Sitio web</h3><p>Presentación de la unidad, sus servicios y equipo. Ubicación, contacto y acceso a citas cuando se confirme el canal.</p></article>
          <article><h3>Sidedoktor</h3><p>Configuración de la cuenta, capacitación y migración de expedientes de Word, con revisión de los datos trasladados.</p></article>
        </div>
      </section>
      <section className="paper-section paper-previews">
        <h2>Vistas del sitio</h2>
        <nav aria-label="Versiones del demo"><Link href="/demo-site/">Editorial <span aria-hidden="true">↗</span></Link><Link href="/demo-site/inmersivo/">Azul profundo <span aria-hidden="true">↗</span></Link></nav>
      </section>
      <section className="paper-section" id="inversion">
        <h2>Inversión</h2>
        <table>
          <caption>Importes en dólares estadounidenses</caption>
          <thead><tr><th scope="col">Concepto</th><th scope="col">Importe</th></tr></thead>
          <tbody>
            <tr><th scope="row">Sitio web e identidad visual<small>Incluye hosting y dominio por {p.hostingYears} años.</small></th><td>{money(p.website)}</td></tr>
            <tr><th scope="row">Renovación de hosting y dominio<small>A partir del tercer año.</small></th><td>{money(p.annualRenewal)} / año</td></tr>
            <tr><th scope="row">Implementación de Sidedoktor<small>Configuración, capacitación y migración. Pago único.</small></th><td>{money(p.onboarding)}</td></tr>
            <tr><th scope="row">Suscripción a Sidedoktor</th><td>{money(p.subscription)} / mes</td></tr>
          </tbody>
        </table>
        <p><strong>Impuestos y facturación.</strong> Los montos no incluyen ISV. Se añadirá el 15 % de ISV a los conceptos gravados, cuando corresponda. Para emitir la factura a nombre de la clínica, proporciona su razón social y RTN.</p>
        <p>Dominio propuesto: <strong>{p.domain}</strong>, sujeto a disponibilidad.</p>
      </section>
      <section className="paper-section paper-start">
        <div><h2>Para empezar: {money(initialPayment)}</h2><p>Importe antes de impuestos. {money(deposit)} de anticipo del sitio (50 %) y {money(p.onboarding)} de implementación de Sidedoktor. El saldo del sitio es de {money(p.website - deposit)} y la mensualidad se paga por separado.</p><p>Una vez aprobado el alcance, coordinamos el material del sitio y un canal seguro para recibir los expedientes de Word.</p></div>
        <Brand />
      </section>
      <BrandSheet />
    </main>
    <footer className="wrap paper-footer"><span>{p.provider}</span><span>Propuesta para {p.brand}</span></footer>
  </>;
}
