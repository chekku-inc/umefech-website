import type { Metadata } from 'next';
import { clinicMetadata } from '@/lib/site-metadata';
import '@fontsource-variable/dm-sans/opsz.css';
import '@fontsource-variable/newsreader/opsz.css';
import './globals.css';
import './clinic.css';
import './lesson.css';
export const metadata: Metadata = clinicMetadata;
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="es-HN"><body>{children}</body></html>}
