import Image from 'next/image';
import { photos } from '@/lib/demo-clinic';

export type PhotoKey = keyof typeof photos;

export function DemoPhoto({ name, className = '', priority = false, sizes = '(max-width: 720px) 100vw, 50vw' }:
  { name: PhotoKey; className?: string; priority?: boolean; sizes?: string }) {
  const base = process.env.NEXT_PUBLIC_PAGES_BASE_PATH || '';
  const photo = photos[name];
  return <figure className={`clinic-photo ${className}`}>
    <div className="clinic-photo-plane">
      <Image src={`${base}/demo/${photo.file}`} alt={photo.alt} fill sizes={sizes} preload={priority} />
    </div>
    <figcaption>Foto de referencia · Demo</figcaption>
  </figure>;
}
