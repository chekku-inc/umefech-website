'use client';

import { useMemo, useSyncExternalStore, type ReactNode } from 'react';
import { hondurasNumber, validBookingLink } from '@/lib/clinic-booking';

/*
 * Contact details the clinic fills in from M8, declared as settings in m8.site.json. M8 writes the
 * saved values into every page as <script id="m8-theme">. Other hosts have no such script, so the
 * values configured at build time are used. Anything left empty is not shown.
 */
type ContactSettings = Partial<Record<
  'booking-url' | 'whatsapp' | 'phone' | 'contact-email' | 'address' | 'hours', string>>;
export type ContactDefaults = { bookingUrl?: string; whatsapp?: string };

const subscribe = () => () => {};
const savedSettings = () => document.getElementById('m8-theme')?.textContent ?? '';

function useContact({ bookingUrl, whatsapp }: ContactDefaults) {
  const json = useSyncExternalStore(subscribe, savedSettings, () => '');
  return useMemo(() => {
    let saved: ContactSettings = {};
    try { saved = JSON.parse(json || '{}') ?? {}; } catch { /* Keep the build-time values. */ }
    const booking = validBookingLink(saved['booking-url']) ?? validBookingLink(bookingUrl);
    const chat = hondurasNumber(saved.whatsapp) ?? hondurasNumber(whatsapp);
    const message = encodeURIComponent('Hola, quisiera información sobre una cita en UMAFES.');
    return { saved, booking, chat: chat && `https://wa.me/${chat}?text=${message}` };
  }, [json, bookingUrl, whatsapp]);
}

type LinkProps = { defaults: ContactDefaults; className?: string; children: ReactNode };

function External({ href, className, children }: { href?: string | null; className?: string; children: ReactNode }) {
  if (!href) return null;
  return <a className={className} href={href} target="_blank" rel="noopener">{children}</a>;
}

export function BookingLink({ defaults, ...link }: LinkProps) {
  return <External href={useContact(defaults).booking} {...link} />;
}

/** Renders nothing, wrapper included, until the unit has configured a WhatsApp number. */
export function WhatsAppLink({ defaults, ...link }: LinkProps) {
  return <External href={useContact(defaults).chat} {...link} />;
}

export function BookingIntro({ defaults }: { defaults: ContactDefaults }) {
  const { chat } = useContact(defaults);
  return <p>Abre la agenda de la unidad y elige el horario que te convenga.{chat && ' Si prefieres conversar primero, escríbenos por WhatsApp.'}</p>;
}

export function ContactDetails({ defaults }: { defaults: ContactDefaults }) {
  const { saved } = useContact(defaults);
  const phone = hondurasNumber(saved.phone);
  const email = saved['contact-email'];
  if (!saved.address && !saved.hours && !phone && !email) return null;
  return <dl className="details">
    {saved.address && <div><dt>Dirección</dt><dd>{saved.address}</dd></div>}
    {saved.hours && <div><dt>Horario</dt><dd>{saved.hours}</dd></div>}
    {phone && <div><dt>Teléfono</dt><dd><a href={`tel:+${phone}`}>{`+504 ${phone.slice(3, 7)}-${phone.slice(7)}`}</a></dd></div>}
    {email && <div><dt>Correo</dt><dd><a href={`mailto:${email}`}>{email}</a></dd></div>}
  </dl>;
}
