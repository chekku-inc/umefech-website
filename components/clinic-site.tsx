import { BookingIntro, BookingLink, ContactDetails, WhatsAppLink } from './clinic-contact';
import { ClinicLesson } from './clinic-lesson';
import { ClinicMotion } from './clinic-motion';
import { asset, DEFAULT_BOOKING_URL, gallery, MAP_URL, visit } from '@/lib/clinic-content';
import { posts } from '@/lib/clinic-posts';
import { questions } from '@/lib/demo-clinic';

const statement = 'Entender qué sigue también es parte del cuidado de tu embarazo.'.split(' ');
const depth = (k: number) => ({ '--k': k }) as React.CSSProperties;

/* The original isotype from public/brand/logo.svg, inline so it can take the color of its surroundings. */
function Isotype({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 460 1020" aria-hidden="true"><g transform="translate(-118 -340)">
    <path d="M389 352 C393 420 335 462 274 515 C206 574 174 671 168 780 C161 909 183 1015 250 1095 C319 1174 394 1216 407 1350 C379 1264 328 1212 274 1164 C180 1086 137 983 132 859 C123 708 159 587 239 503 C292 447 369 402 389 352 Z" />
    <path d="M418 779 C408 802 395 821 382 825 C370 829 361 821 352 821 C340 819 337 808 329 809 C320 813 316 807 311 795 C304 781 288 781 270 772 C238 755 223 722 225 676 C224 621 251 579 293 553 C337 526 400 539 435 568 C470 596 472 646 476 683 C480 715 506 733 529 778 C565 841 578 921 564 1000 C553 1075 516 1135 473 1144 C431 1152 392 1111 369 1059 C402 1101 438 1131 466 1120 C510 1112 538 1057 546 987 C556 911 545 842 517 787 C497 745 471 720 466 690 C459 650 458 610 426 584 C392 557 337 548 300 568 C260 590 242 630 242 676 C240 718 253 748 277 764 C295 775 307 776 317 789 C324 802 324 805 331 801 C340 798 343 812 354 814 C365 814 373 823 383 818 C396 813 408 791 418 779 Z" />
  </g></svg>;
}

function Brand() {
  return <a className="brand" href="#inicio" aria-label="UMEFCH, inicio"><Isotype className="iso" />
    <span><strong>UMEFCH</strong><small>Unidad de Medicina Materno Fetal</small></span></a>;
}

export function ClinicSite() {
  const contact = {
    bookingUrl: process.env.UMEFCH_BOOKING_URL || DEFAULT_BOOKING_URL,
    whatsapp: process.env.NEXT_PUBLIC_UMEFCH_WHATSAPP,
  };
  return <>
    <a className="skip" href="#video">Saltar al contenido</a>
    <header className="over" data-at=".75"><div className="wrap">
      <Brand />
      <nav aria-label="Secciones">
        <a href="#video">La unidad</a><a href="#visita">Tu visita</a><a href="#como">Cómo funciona</a>
        <a href="#equipo">Especialista</a><a href="#blog">Blog</a><a href="#ubicacion">Ubicación</a>
      </nav>
      <BookingLink defaults={contact} className="btn">Reservar en línea</BookingLink>
    </div></header>

    <main>
      <section className="hero" id="inicio">
        <div className="in"><video id="bg" src={asset('hero-loop.mp4')} poster={asset('hero-poster.jpg')} muted loop autoPlay playsInline aria-hidden="true" /></div>
        <div className="copy"><div className="wrap">
          <h1><span className="sr">Cada embarazo, una historia que cuidar.</span>
            <span aria-hidden="true">Cada embarazo,<br />una historia que<br /><span className="morph" id="word">cuidar.</span></span></h1>
          <div className="row">
            <p>Medicina materno fetal en Choluteca. Un espacio para conversar sobre tu embarazo, revisar tus estudios y entender los siguientes pasos.</p>
            <div className="go">
              <BookingLink defaults={contact} className="btn inv">Reservar en línea</BookingLink>
              <WhatsAppLink defaults={contact} className="ctl">WhatsApp</WhatsAppLink>
              <button className="ctl" id="hold">Pausar</button>
            </div>
          </div>
        </div></div>
      </section>

      <div className="after">
        <section className="film" id="video"><div className="stage">
          <h2><span>La unidad,</span> <span>por dentro</span></h2>
          <div className="fr">
            <video id="film" src={asset('umefch-video.mp4')} poster={asset('equipo-humano.jpg')} playsInline preload="metadata" aria-label="Video de la unidad" />
            <button className="play" id="film-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.2v15.6L20 12z" /></svg><span>Ver el video</span></button>
          </div>
        </div></section>

        <section className="say"><div className="wrap">
          <div className="hold"><p className="big">{statement.map((word, i) => <span key={i}>{word}{i < statement.length - 1 ? ' ' : ''}</span>)}</p>
            <a href="#equipo">Conoce al Dr. Pablo Martínez</a></div>
          <div className="side">
            <figure><div data-depth style={depth(-.1)}><img src={asset('mama.webp')} alt="Una paciente embarazada junto al Dr. Pablo Martínez" /></div></figure>
            <figure><div data-depth style={depth(.16)}><img src={asset('bebe.webp')} alt="El Dr. Pablo Martínez con un bebé en brazos" /></div></figure>
          </div>
        </div></section>

        <section className="visit" id="visita"><div className="stage"><div className="wrap">
          <div>
            <h2><span className="sr">Antes, durante y después de tu visita</span><span className="morph" id="step" aria-hidden="true">Antes</span></h2>
            <div className="txt">{visit.map(([title, body], i) => <div key={title} className={i ? undefined : 'on'}><h3>{title}</h3><p>{body}</p></div>)}</div>
          </div>
          <div className="deck">
            <img src={asset('sala-espera.webp')} alt="Recepción de la unidad con el isotipo iluminado" />
            <img src={asset('consulta.jpg')} alt="Consulta en el despacho del Dr. Pablo Martínez" />
            <img src={asset('recepcion.webp')} alt="Mostrador interior de la unidad" />
          </div>
        </div></div></section>

        <ClinicLesson />

        <section className="scan" id="ultrasonido">
          <div className="pinbox"><div className="stage"><div className="wrap">
            <div>
              <p className="big mode"><span className="sr">Imágenes en 2D y 3D</span><span className="morph" id="mode" aria-hidden="true">En 2D</span></p>
              <h2>Nuestro equipo de ultrasonido</h2><h3>GE Voluson™ Expert 22</h3>
              <p className="t">Permite obtener imágenes en 2D y, cuando el estudio lo requiere, en 3D o 4D.</p>
            </div>
            <div className="us">
              <img src={asset('us-2d-b.webp')} alt="Ultrasonido 2D de un feto de perfil" />
              <img src={asset('us-3d-cuerpo.webp')} alt="Ultrasonido 3D de un feto de cuerpo completo" />
              <img src={asset('us-3d-rostro.webp')} alt="Ultrasonido 3D del rostro de un bebé" />
            </div>
          </div></div></div>
          <div className="rooms">
            <div className="win"><img src={asset('sala-ultrasonido.webp')} alt="Sala de ultrasonido de la unidad" /></div>
            <div className="win"><img src={asset('equipo.webp')} alt="Consola de ultrasonido junto a la camilla" /></div>
          </div>
        </section>

        <section className="team" id="equipo">
          <div className="win wide"><img src={asset('equipo-humano.jpg')} alt="El equipo de la unidad frente al isotipo iluminado" /></div>
          <div className="wrap doc">
            <figure><div data-depth style={depth(-.06)}><img src={asset('doctor.webp')} alt="Dr. Pablo Martínez en la sala de ultrasonido" /></div></figure>
            <div><h2>Dr. Pablo Martínez</h2><p className="role">Especialista en medicina fetal</p>
              <p>Conoce cómo preparar tus preguntas y reunir los estudios previos para conversar sobre tu embarazo durante la consulta.</p></div>
          </div>
        </section>

        <section className="gal sec" id="galeria">
          <div className="wrap hd"><h2>Conoce nuestra clínica</h2>
            <div><button className="ctl" id="g-prev">Anterior</button><button className="ctl" id="g-next">Siguiente</button></div></div>
          <ul className="rail" tabIndex={0} aria-label="Galería de fotos">
            {gallery.map(([file, alt]) => <li key={file}><button className="shot" aria-label={`Ampliar: ${alt}`}><img src={asset(file)} alt={alt} loading="lazy" /></button><p>{alt}</p></li>)}
          </ul>
        </section>

        <section className="blog sec" id="blog"><div className="wrap">
          <div className="hd"><h2>Para leer con calma</h2><p>Información general, contada en palabras sencillas.</p></div>
          <div className="posts">
            {posts.map((post, i) => <article key={post.title}>
              <button data-post={i} aria-haspopup="dialog"><span className="ph"><img src={asset(post.image)} alt={post.alt} loading="lazy" /></span><h3>{post.title}</h3></button>
              <p>{post.lead}</p>
            </article>)}
          </div>
        </div></section>
        {posts.map((post, i) => <dialog key={post.title} className="read" id={`post${i}`} aria-labelledby={`pt${i}`}><div className="sheet">
          <button className="ctl" data-close>Cerrar</button>
          <h2 id={`pt${i}`}>{post.title}</h2><p className="lead">{post.lead}</p>
          <img src={asset(post.image)} alt={post.alt} loading="lazy" />
          <div className="body">{post.body.map((block, n) => 'h' in block ? <h3 key={n}>{block.h}</h3>
            : 'list' in block ? <ul key={n}>{block.list.map(item => <li key={item}>{item}</li>)}</ul> : <p key={n}>{block.p}</p>)}</div>
          <p className="warn">Este artículo es informativo y no sustituye una consulta médica.</p>
          <BookingLink defaults={contact} className="btn">Reservar en línea</BookingLink>
        </div></dialog>)}

        <section className="faq sec" id="preguntas"><div className="wrap">
          <h2>Preguntas frecuentes</h2>
          <div>{questions.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div></section>

        <section className="end book" id="reservar">
          <div className="mark"><div data-depth style={{ ...depth(-.14), height: '100%' }}><Isotype /></div></div>
          <div className="wrap"><h2>Reserva tu cita en línea</h2><BookingIntro defaults={contact} />
            <div className="go"><BookingLink defaults={contact} className="btn inv">Reservar en línea</BookingLink>
              <WhatsAppLink defaults={contact} className="ctl">Escribir por WhatsApp</WhatsAppLink></div></div>
        </section>

        <section className="map" id="ubicacion">
          <div className="plan" role="img" aria-label="Mapa de Choluteca con el hospital SEMESUR señalado, al sur del bulevar Mauricio Oliva y frente a Unimall"><div className="sheet">
            <img src={asset('mapa.webp')} alt="" loading="lazy" />
            <span className="st" style={{ left: '71%', top: '29.5%', rotate: '-18deg' }}>Bulevar Mauricio Oliva</span>
            <span className="st" style={{ left: '30.6%', top: '68%', rotate: '90deg' }}>Bulevar José Cecilio del Valle</span>
            <span className="pl" style={{ left: '43.6%', top: '25%' }}>Unimall</span>
            <span className="pl" style={{ left: '59.5%', top: '20%' }}>Paiz</span>
            <span className="pl" style={{ left: '82%', top: '47.5%' }}>Barrio El Brasil</span>
            <span className="pin"><b>UMEFCH</b>Hospital SEMESUR</span>
          </div></div>
          <div className="wrap"><div className="card"><h2>Cómo llegar</h2>
            <p>Hospital SEMESUR, barrio El Brasil, Choluteca, Honduras. Sobre el bulevar Mauricio Oliva, frente a Unimall.</p>
            <ContactDetails defaults={contact} />
            <a className="btn" href={MAP_URL} target="_blank" rel="noopener">Abrir en Google Maps</a></div></div>
          <a className="osm" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">Datos del mapa © colaboradores de OpenStreetMap</a>
        </section>

        <footer className="dark"><div className="wrap">
          <div className="cols">
            <div className="id"><Brand /><p>Medicina materno fetal en Choluteca, con el Dr. Pablo Martínez.</p></div>
            <div><h3>La unidad</h3><ul><li><a href="#video">Video</a></li><li><a href="#equipo">Especialista</a></li><li><a href="#galeria">Galería</a></li><li><a href="#visita">Tu visita</a></li></ul></div>
            <div><h3>Aprende</h3><ul><li><a href="#como">Cómo funciona el ultrasonido</a></li><li><a href="#blog">Blog</a></li><li><a href="#preguntas">Preguntas frecuentes</a></li></ul></div>
            <div><h3>Contacto</h3><ul><li><BookingLink defaults={contact}>Reservar en línea</BookingLink></li>
              <li><WhatsAppLink defaults={contact}>WhatsApp</WhatsAppLink></li>
              <li><a href={MAP_URL} target="_blank" rel="noopener">Hospital SEMESUR, Choluteca</a></li></ul></div>
          </div>
          <div className="legal"><p>La información de este sitio es educativa y no sustituye una consulta médica. En una emergencia, acude al hospital más cercano.</p><p>© 2026 UMEFCH</p></div>
        </div></footer>

        <div className="dock" hidden>
          <BookingLink defaults={contact} className="btn">Reservar en línea</BookingLink>
          <WhatsAppLink defaults={contact} className="btn alt">WhatsApp</WhatsAppLink>
        </div>
        <dialog className="lb" aria-label="Foto ampliada">
          <div className="bar"><button className="ctl" id="lb-prev">Anterior</button><button className="ctl" id="lb-next">Siguiente</button><button className="ctl" id="lb-close">Cerrar</button></div>
          <img src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" alt="" /><p />
        </dialog>
      </div>
    </main>
    <ClinicMotion />
  </>;
}
