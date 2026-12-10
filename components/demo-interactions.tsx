'use client';

import { useRef, useState } from 'react';
import { DemoPhoto, type PhotoKey } from './demo-photo';
import { services } from '@/lib/demo-clinic';

const rooms: ReadonlyArray<{ photo: PhotoKey; title: string }> = [
  { photo: 'room', title: 'Sala de exploración' },
  { photo: 'talk', title: 'Espacio de consulta' },
  { photo: 'evaluation', title: 'Área de ultrasonido' },
];

export function DemoServices() {
  const [active, setActive] = useState(0);
  const service = services[active];
  return <div className="clinic-service-grid">
    <div className="clinic-service-menu" aria-label="Explorar servicios de ejemplo">
      {services.map((item, index) => <button type="button" key={item.key} onClick={() => setActive(index)}
        aria-pressed={index === active} aria-controls="clinic-service-detail">
        {item.title}<span aria-hidden="true">{index === active ? '↘' : '↗'}</span>
      </button>)}
    </div>
    <div id="clinic-service-detail" className="clinic-service-detail" aria-live="polite">
      <DemoPhoto name={service.photo} />
      <h3>{service.title}</h3><p>{service.description}</p><p>{service.detail}</p>
    </div>
  </div>;
}

export function DemoGallery() {
  const [active, setActive] = useState(0);
  const room = rooms[active];
  return <div className="clinic-gallery">
    <DemoPhoto name={room.photo} className="clinic-room-photo" sizes="(max-width: 720px) 100vw, 64vw"/>
    <div className="clinic-gallery-bar">
      <h3 aria-live="polite">{room.title}</h3>
      <div aria-label="Controles de la galería">
        <button type="button" aria-label="Foto anterior" onClick={() => setActive((active + rooms.length - 1) % rooms.length)}>←</button>
        <span aria-hidden="true">{active + 1} / {rooms.length}</span>
        <button type="button" aria-label="Siguiente foto" onClick={() => setActive((active + 1) % rooms.length)}>→</button>
      </div>
    </div>
  </div>;
}

export function DemoBooking() {
  const [time, setTime] = useState('');
  const [complete, setComplete] = useState(false);
  return <div className="clinic-booking-body">
    {complete ? <div role="status"><h3>Así se vería la confirmación</h3><p>Seleccionaste las <strong>{time}</strong> en el demo. No reservaste una cita y no se enviaron datos.</p><button className="button outline" type="button" onClick={() => {setTime('');setComplete(false);}}>Probar otra vez</button></div>
      : <form onSubmit={event => { event.preventDefault(); if (time) setComplete(true); }}>
        <label htmlFor="demo-time">Horario de ejemplo</label>
        <select id="demo-time" value={time} onChange={event => setTime(event.target.value)} required>
          <option value="">Selecciona un horario</option>
          <option>9:00 a. m.</option><option>10:30 a. m.</option><option>2:00 p. m.</option>
        </select>
        <button className="button" disabled={!time}>Simular confirmación</button>
      </form>}
  </div>;
}

const sampleMessage = 'Hola, quisiera información para agendar una consulta de medicina materno fetal en UMEFCH.';
const clinicNumber = process.env.NEXT_PUBLIC_UMEFCH_WHATSAPP || '';
const validClinicNumber = /^504\d{8}$/.test(clinicNumber);

export function DemoWhatsApp({ className = '' }: { className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  const label = 'WhatsApp';
  const icon = <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.4 11.7a8.4 8.4 0 0 1-12.3 7.5L4 20l.8-3.9a8.4 8.4 0 1 1 15.6-4.4Z"/><path d="M9 8.3c-1 .8-.6 2.3.8 3.8 1.7 1.9 3.5 2.5 4.5 1.6l.5-.7-2.1-1.1-.6.8c-1-.5-1.7-1.2-2.2-2.1l.7-.7-.9-2-.7.4Z"/></svg>;
  if (validClinicNumber) return <a className={`clinic-whatsapp ${className}`} href={`https://wa.me/${clinicNumber}?text=${encodeURIComponent(sampleMessage)}`} target="_blank" rel="noreferrer">{icon}{label}</a>;
  return <>
    <button type="button" className={`clinic-whatsapp ${className}`} onClick={() => {setCopied(false);dialog.current?.showModal();}}>{icon}{label}</button>
    <dialog ref={dialog} className="clinic-wa-dialog" aria-label="WhatsApp UMEFCH">
      <h2>WhatsApp de UMEFCH</h2>
      <p>Vista previa. El número oficial todavía no está configurado, así que este botón no envía mensajes.</p>
      <label htmlFor="clinic-wa-message">Mensaje de ejemplo</label><textarea id="clinic-wa-message" value={sampleMessage} readOnly rows={3}/>
      <div>
        <button className="button" type="button" onClick={async () => {
          try { await navigator.clipboard.writeText(sampleMessage);setCopied(true); }
          catch { document.querySelector<HTMLTextAreaElement>('#clinic-wa-message')?.select(); }
        }}>Copiar mensaje</button>
        <form method="dialog"><button className="button outline">Cerrar</button></form>
      </div>
      {copied && <small role="status">Mensaje copiado. No se envió nada.</small>}
    </dialog>
  </>;
}
