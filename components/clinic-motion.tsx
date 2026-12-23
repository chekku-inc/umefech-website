'use client';

import { useEffect } from 'react';
import { startMotion } from '@/lib/clinic-motion';
import { asset } from '@/lib/clinic-content';

/** Starts scroll depth, the film, the gallery and the 3D lesson once the static page is on screen. */
export function ClinicMotion() {
  useEffect(() => {
    const stop = new AbortController();
    const motion = startMotion(stop.signal);
    import('@/lib/ultrasound-lesson')
      .then(({ startLesson }) => { if (!stop.signal.aborted) startLesson(motion, asset('ultrasonido.bin'), stop.signal); })
      .catch(() => document.querySelector('.lab')?.classList.add('nogl'));
    return () => stop.abort();
  }, []);
  return null;
}
