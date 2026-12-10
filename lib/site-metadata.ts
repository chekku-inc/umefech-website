import type { Metadata } from 'next';

const siteUrl = new URL(process.env.UMEFCH_SITE_URL || 'https://f1lander.github.io/umef-choluteca/');
export const siteOrigin = new URL(siteUrl.origin);
const publishedPath = siteUrl.pathname.replace(/\/+$/,'');

export function pageSharing(title: string, description: string, route: string, type: 'website' | 'article' = 'website'): Metadata {
  const url = new URL(`${publishedPath}${route}`, siteOrigin).href;
  const articleImage = type === 'article' ? [{url: new URL(`${publishedPath}/demo-site/blog/opengraph-image.png`, siteOrigin).href, width: 1200, height: 630, alt: 'Artículos de medicina fetal de UMEFCH.'}] : undefined;
  return {
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: 'UMEFCH', locale: 'es_HN', type, ...(articleImage ? {images: articleImage} : {}) },
    twitter: { card: 'summary_large_image', title, description, ...(articleImage ? {images: articleImage} : {}) },
  };
}
