import type { Metadata } from 'next';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/newsreader';
import '@fontsource-variable/newsreader/wght-italic.css';
import './globals.css';
export const metadata: Metadata = {
 title: 'Propuesta comercial | UMEF Choluteca · Code Roasters S.A.',
 description: 'Propuesta de identidad, sitio web y digitalización de expedientes para UMEF Choluteca.',
 robots: { index: false, follow: false },
};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="es-HN"><body>{children}</body></html>}
