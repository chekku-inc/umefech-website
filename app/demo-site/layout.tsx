import type { Metadata } from 'next';
import './demo.css';

export const metadata: Metadata = {
  title: { template: '%s | UMEF Choluteca', default: 'Vista previa | UMEF Choluteca' },
  description: 'Vista previa institucional de la Unidad de Medicina Materno Fetal de Choluteca.',
  robots: { index: false, follow: false },
};

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
