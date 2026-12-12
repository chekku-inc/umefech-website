import type { Metadata } from 'next';
import { clinicMetadata } from '@/lib/site-metadata';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/newsreader';
import '@fontsource-variable/newsreader/wght-italic.css';
import './globals.css';
export const metadata: Metadata = clinicMetadata;
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="es-HN"><body>{children}</body></html>}
