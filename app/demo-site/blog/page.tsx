import { pageSharing } from '@/lib/site-metadata';
import Link from 'next/link';
import { Brand } from '@/components/brand';
import { ArticleGrid } from '@/components/demo-blog';

export const metadata = { title: 'Artículos de medicina fetal', ...pageSharing('Artículos de medicina fetal · UMEFCH', 'Lecturas de referencia para preparar una visita y conversar con tu equipo de atención.', '/demo-site/blog/') };

export default function Blog() {
  return <div className="clinic clinic-blog">
    <header className="wrap clinic-nav"><Link href="/demo-site/" aria-label="Inicio de UMEFCH"><Brand /></Link><Link className="clinic-link" href="/demo-site/">Volver al demo</Link></header>
    <main className="wrap clinic-section">
      <h1>Artículos</h1><p className="clinic-blog-intro">Información general para preparar la visita y conversar con tu equipo de atención. Contenido de demostración pendiente de revisión por UMEFCH.</p>
      <ArticleGrid />
    </main>
  </div>;
}
