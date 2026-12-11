'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export function ClinicRedirect() {
  useEffect(() => {
    window.location.replace(`${process.env.NEXT_PUBLIC_PAGES_BASE_PATH || ''}/`);
  }, []);
  return <main className="wrap"><h1>UMEFCH</h1><p><Link href="/">Ir al sitio de la unidad</Link></p></main>;
}
