import { pageSharing } from '@/lib/site-metadata';
import { DemoSite } from '@/components/demo-site';
export const metadata = { title: 'Diseño editorial', ...pageSharing('UMEFCH · Vista editorial', 'Conoce la propuesta de sitio de UMEFCH: atención materno fetal en Choluteca.', '/demo-site/') };
export default function EditorialDemo() { return <DemoSite variant="editorial" />; }
