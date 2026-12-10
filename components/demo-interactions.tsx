'use client';

import { useState } from 'react';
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
