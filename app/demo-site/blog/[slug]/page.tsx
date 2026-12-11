import { ClinicRedirect } from '@/components/clinic-redirect';

export function generateStaticParams() {
  return ['preparar-una-consulta', 'ultrasonido-de-anatomia-fetal', 'entender-un-informe-de-crecimiento'].map(slug => ({ slug }));
}
export default function LegacyPage() { return <ClinicRedirect />; }
