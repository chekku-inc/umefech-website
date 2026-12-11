import type { Metadata } from 'next';
import { pageSharing, siteOrigin } from '@/lib/site-metadata';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/newsreader';
import '@fontsource-variable/newsreader/wght-italic.css';
import './globals.css';
export const metadata: Metadata = {
 metadataBase: siteOrigin,
 ...pageSharing('UMEFCH | Unidad de Medicina Materno Fetal', 'Medicina materno fetal en Choluteca, Honduras. Conoce la unidad, su enfoque de atención y cómo preparar tu visita.', '/'),
 title: 'UMEFCH | Unidad de Medicina Materno Fetal',
 description: 'Medicina materno fetal en Choluteca, Honduras. Conoce la unidad, su enfoque de atención y cómo preparar tu visita.',
 robots: { index: false, follow: false },
};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="es-HN"><body>{children}</body></html>}
