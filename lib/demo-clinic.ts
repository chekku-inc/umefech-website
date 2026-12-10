export const mapQuery = 'Parque Valle, Choluteca, Honduras';
export const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=16&output=embed`;
export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
export const photos = {
  consult: { file: 'consulta.jpg', alt: 'Una paciente y una profesional conversan durante una consulta de referencia', source: 'https://www.pexels.com/photo/people-woman-sitting-technology-7088833/' },
  talk: { file: 'conversacion.jpg', alt: 'Una consulta prenatal ilustrativa en una sala de evaluación', source: 'https://www.pexels.com/photo/photo-of-pregnant-woman-having-a-consultation-7089329/' },
  ultrasound: { file: 'ultrasonido.jpg', alt: 'Detalle de un ultrasonido obstétrico en una foto de referencia', source: 'https://www.pexels.com/photo/people-woman-technology-health-7089333/' },
  evaluation: { file: 'evaluacion.jpg', alt: 'Un equipo de ultrasonido durante una evaluación ilustrativa', source: 'https://www.pexels.com/photo/people-woman-sitting-technology-7088826/' },
  room: { file: 'sala.jpg', alt: 'Una sala de exploración genérica con camilla y luz natural', source: 'https://www.pexels.com/photo/a-hospital-bed-near-the-window-14267571/' },
} as const;

export const services = [
  { key: 'valoracion', title: 'Valoración materno-fetal', photo: 'consult', description: 'Una consulta centrada en la historia del embarazo, los estudios previos y el motivo de referencia.', detail: 'Aquí la unidad podrá explicar qué información necesita para revisar cada caso y cómo prepara la consulta.' },
  { key: 'ultrasonido', title: 'Ultrasonido obstétrico', photo: 'ultrasound', description: 'Un espacio para explicar los estudios por imágenes y qué esperar el día de la evaluación.', detail: 'La unidad definirá qué estudios ofrece y cómo entrega el informe. La indicación depende del equipo tratante.' },
  { key: 'seguimiento', title: 'Seguimiento prenatal', photo: 'evaluation', description: 'Un punto de encuentro para revisar resultados y conversar sobre el siguiente control.', detail: 'El sitio podrá mostrar cómo compartir el informe con el profesional que lleva el control del embarazo.' },
] as const;

export const questions = [
  ['¿Qué puedo llevar a la primera visita?', 'Si ya tienes informes o ultrasonidos anteriores, llévalos junto con la referencia, si aplica, y las preguntas que quieras conversar con el equipo.'],
  ['¿Necesito una orden médica?', 'Depende del tipo de consulta o estudio. Esta pregunta se responderá con el protocolo de la unidad antes de habilitar las citas.'],
  ['¿Puedo llegar con un acompañante?', 'La unidad confirmará su política de acompañantes con el canal de citas definitivo.'],
  ['¿Cómo recibiré los resultados?', 'La clínica confirmará cómo entrega los informes. Este demo no recibe ni almacena documentos clínicos.'],
  ['¿Dónde se agenda una cita?', 'Las citas se gestionan en la agenda en línea de PsyDoctor. Este sitio no selecciona horarios ni recoge datos de pacientes.'],
] as const;
