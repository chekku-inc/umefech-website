import { pageSharing } from '@/lib/site-metadata';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Brand } from '@/components/brand';
import { DemoPhoto } from '@/components/demo-photo';
import { articles } from '@/lib/demo-articles';

export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map(({slug})=>({slug}));
}
export async function generateMetadata({params}:{params: Promise<{slug:string}>}) {
  const {slug} = await params;
  const article = articles.find(entry=>entry.slug===slug);
  if (!article) return {};
  return {title:article.title,description:article.summary,...pageSharing(`${article.title} · UMEFCH`,article.summary,`/demo-site/blog/${slug}/`,'article')};
}
export default async function Article({params}:{params: Promise<{slug:string}>}) {
  const {slug} = await params;
  const entry=articles.find(item=>item.slug===slug);
  if(!entry) notFound();
  return <div className="clinic clinic-blog">
    <header className="wrap clinic-nav"><Link href="/demo-site/" aria-label="Inicio de UMEFCH"><Brand /></Link><Link href="/demo-site/blog/">← Todos los artículos</Link></header>
    <main className="wrap clinic-section clinic-article">
      <article>
        <h1>{entry.title}</h1><p className="clinic-blog-intro">{entry.summary}</p>
        <p className="clinic-article-notice">Información general. Texto de demostración pendiente de revisión por UMEFCH; no sustituye una consulta.</p>
        <DemoPhoto name={entry.photo} priority sizes="(max-width: 770px) 100vw, 800px" />
        {entry.sections.map(({title,body})=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}
        <footer><h2>Fuentes</h2><ul>{entry.sources.map(({label,url})=><li key={url}><a href={url} target="_blank" rel="noreferrer">{label} ↗</a></li>)}</ul></footer>
      </article>
    </main>
  </div>;
}
