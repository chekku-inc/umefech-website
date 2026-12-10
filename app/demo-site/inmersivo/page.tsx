import { pageSharing } from '@/lib/site-metadata';
import { DemoSite } from '@/components/demo-site';
export const metadata = { title: 'Azul profundo', ...pageSharing('UMEFCH · Vista azul profundo', 'Explora el demo de medicina materno fetal de UMEFCH en Choluteca.', '/demo-site/inmersivo/') };
export default function ImmersiveDemo() { return <DemoSite variant="inmersivo" />; }
