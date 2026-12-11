export const photos = {
  consult: { file: 'consulta.jpg', alt: 'Una paciente y una profesional conversan durante una consulta de referencia', source: 'https://www.pexels.com/photo/people-woman-sitting-technology-7088833/' },
  ultrasound: { file: 'ultrasonido.jpg', alt: 'Detalle de un ultrasonido obstétrico en una foto de referencia', source: 'https://www.pexels.com/photo/people-woman-technology-health-7089333/' },
} as const;

export const questions = [
  ['¿Qué puedo llevar a la primera visita?', 'Si ya tienes informes o ultrasonidos anteriores, llévalos junto con la referencia, si aplica, y las preguntas que quieras conversar con el equipo.'],
  ['¿Cómo me preparo para la evaluación?', 'Sigue las indicaciones que recibiste al programar la cita. Si tienes dudas, confirma con el equipo que te atenderá.'],
  ['¿Qué debo preguntar sobre los resultados?', 'Puedes preguntar cómo recibirás el informe y con qué profesional te conviene revisarlo. Este sitio no recibe ni almacena documentos clínicos.'],
] as const;
