import type { Metadata } from 'next';

export const siteOrigin = new URL('https://f1lander.github.io');
const publishedPath = '/umef-choluteca';

export function pageSharing(title: string, description: string, route: string, type: 'website' | 'article' = 'website'): Metadata {
  const url = new URL(`${publishedPath}${route}`, siteOrigin).href;
  const articleImage = type === 'article' ? [{url: new URL(`${publishedPath}/demo-site/blog/opengraph-image.png`, siteOrigin).href, width: 1200, height: 630, alt: 'Artículos de medicina fetal de UMEFCH.'}] : undefined;
  return {
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: 'UMEFCH', locale: 'es_HN', type, ...(articleImage ? {images: articleImage} : {}) },
    twitter: { card: 'summary_large_image', title, description, ...(articleImage ? {images: articleImage} : {}) },
  };
}
