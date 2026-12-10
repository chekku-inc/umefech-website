import type { Metadata } from 'next';

const siteUrl = new URL(process.env.UMEFCH_SITE_URL || 'https://f1lander.github.io/umef-choluteca/');
export const siteOrigin = new URL(siteUrl.origin);
const publishedPath = siteUrl.pathname.replace(/\/+$/,'');
const shareTitle = 'UMEFCH | Unidad de Medicina Materno Fetal';
const shareDescription = 'Unidad de Medicina Materno Fetal de Choluteca, Honduras. Conoce la propuesta de UMEFCH, su enfoque de atención y el sitio de la unidad.';
const sharedImage = [{
  url: new URL(`${publishedPath}/opengraph-image.png?v=umefch-1`, siteOrigin).href,
  width: 1200, height: 630,
  alt: 'UMEFCH: Unidad de Medicina Materno Fetal de Choluteca, Honduras.',
}];

export function pageSharing(title: string, description: string, route: string, type: 'website' | 'article' = 'website'): Metadata {
  const url = new URL(`${publishedPath}${route}`, siteOrigin).href;
  const social = type === 'article' ? {title,description} : {title:shareTitle,description:shareDescription};
  return {
    alternates: { canonical: url },
    openGraph: { ...social, url, siteName: 'UMEFCH', locale: 'es_HN', type, images: sharedImage },
    twitter: { card: 'summary_large_image', ...social, images: sharedImage },
  };
}
