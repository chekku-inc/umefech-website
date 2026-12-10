import Link from 'next/link';
import { articles } from '@/lib/demo-articles';
import { DemoPhoto } from './demo-photo';

export function ArticleGrid() {
  return <div className="clinic-article-grid">
    {articles.map(({slug,title,summary,photo}) => <article key={slug}>
      <Link href={`/demo-site/blog/${slug}/`} className="clinic-article-link">
        <DemoPhoto name={photo} sizes="(max-width: 770px) 100vw, 33vw" />
        <h3>{title} <span aria-hidden="true">↗</span></h3>
        <p>{summary}</p>
      </Link>
    </article>)}
  </div>;
}
