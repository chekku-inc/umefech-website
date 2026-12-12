import Image from 'next/image';

const manufacturer = 'https://gehealthcare-ultrasound.com/en/voluson-family/voluson-expert-22/';
const base = process.env.NEXT_PUBLIC_PAGES_BASE_PATH || '';
type GallerySlot = {
  title: string;
  kind: 'clinic' | 'ultrasound';
  photo?: { src: string; alt: string };
};
const slots: GallerySlot[] = [
  { title: 'Recepción', kind: 'clinic' },
  { title: 'Consultorio', kind: 'clinic' },
  { title: 'Ultrasonido 2D', kind: 'ultrasound' },
  { title: 'Ultrasonido 3D', kind: 'ultrasound' },
];

function PlaceholderMark({ kind }: { kind: GallerySlot['kind'] }) {
  return <svg width="52" height="52" viewBox="0 0 52 52" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true">
    {kind === 'clinic'
      ? <path d="M10 42V13h32v29M10 42h32M22 42V28h8v14m-13-23h3m6 0h3m6 0h3" strokeLinecap="round" strokeLinejoin="round" />
      : <path d="M17 13a20 20 0 0 1 18 0l7 23a33 33 0 0 1-32 0l7-23Zm4 19c-2-4 4-4 4-8 0-2 2-3 4-2 2 1 3 3 2 5" strokeLinecap="round" strokeLinejoin="round" />}
  </svg>;
}

export function ClinicEquipmentAndGallery() {
  return <>
    <section id="tecnologia" className="clinic-equipment" aria-labelledby="clinic-equipment-title">
      <div className="wrap clinic-section clinic-equipment-grid">
        <div className="clinic-equipment-copy">
          <h2 id="clinic-equipment-title">Nuestro equipo de ultrasonido</h2>
          <h3>GE Voluson™ Expert 22</h3>
          <p>Un equipo de ultrasonido para evaluaciones materno-fetales. Permite obtener imágenes en 2D y, cuando el estudio lo requiere, en 3D o 4D.</p>
          <a className="clinic-link" href={manufacturer}>Ver ficha del fabricante <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
        </div>
        <figure className="clinic-equipment-figure">
          <Image src={`${base}/clinic/voluson-expert-22.webp`} width={1080} height={810}
            alt="Monitor y consola del ultrasonido GE Voluson Expert 22"
            sizes="(max-width: 770px) 100vw, 50vw" />
          <figcaption>Imagen de referencia del fabricante: GE HealthCare.</figcaption>
        </figure>
      </div>
    </section>
    <section id="galeria" className="wrap clinic-section clinic-gallery" aria-labelledby="clinic-gallery-title">
      <div className="clinic-gallery-heading">
        <h2 id="clinic-gallery-title">Conoce nuestra clínica</h2>
        {slots.some(slot => !slot.photo) && <p>Pronto compartiremos fotos de nuestros espacios y una selección de ultrasonidos.</p>}
      </div>
      <div className="clinic-gallery-grid">
        {slots.map(({ title, kind, photo }) => <figure className={`clinic-gallery-card clinic-gallery-${kind}`} key={title}>
          <div className="clinic-gallery-media">
            {photo ? <Image src={`${base}${photo.src}`} alt={photo.alt} fill sizes="(max-width: 770px) 50vw, 25vw" /> : <PlaceholderMark kind={kind} />}
          </div>
          <figcaption><strong>{title}</strong>{!photo && <span>Foto próximamente</span>}</figcaption>
        </figure>)}
      </div>
    </section>
  </>;
}
