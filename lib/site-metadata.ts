import type { Metadata } from 'next';

const siteUrl = new URL(process.env.UMEFCH_SITE_URL || 'https://umefech.com/');
const basePath = siteUrl.pathname.replace(/\/+$/, '');
const url = new URL(`${basePath}/`, siteUrl.origin);
const title = 'UMEFCH | Medicina materno fetal en Choluteca';
const description = 'Conoce la Unidad de Medicina Materno Fetal de Choluteca, al Dr. Pablo Martínez y cómo preparar tu visita.';
const image = {
  url: new URL(`${basePath}/opengraph-image.png?v=umefech-2`, siteUrl.origin),
  type: 'image/png',
  width: 1200,
  height: 630,
  alt: 'UMEFCH. Medicina materno fetal con el Dr. Pablo Martínez en Choluteca, Honduras.',
};

export const clinicMetadata: Metadata = {
  metadataBase: new URL(siteUrl.origin),
  title,
  description,
  alternates: { canonical: url },
  openGraph: { url, title, description, siteName: 'UMEFCH', locale: 'es_HN', type: 'website', images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
  robots: { index: false, follow: false },
};
