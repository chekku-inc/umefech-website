import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { template: '%s | UMEFCH', default: 'Vista previa | UMEFCH' },
  description: 'Vista previa institucional de la Unidad de Medicina Materno Fetal de Choluteca.',
  robots: { index: false, follow: false },
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
