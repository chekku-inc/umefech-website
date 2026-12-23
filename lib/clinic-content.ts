import type { ReactNode } from 'react';

/** Public booking page of the unit. The M8 setting and UMEFCH_BOOKING_URL take precedence. */
export const DEFAULT_BOOKING_URL = 'https://panel.umefech.com/online-booking';
export const MAP_URL = 'https://www.google.com/maps/search/?api=1&query=13.3106058%2C-87.1771567';

export const asset = (file: string) => `${process.env.NEXT_PUBLIC_PAGES_BASE_PATH || ''}/clinic/${file}`;

export const visit = [
  ['Reúne los informes que ya tienes.', 'Trae tus ultrasonidos anteriores, resultados y referencia si cuentas con una. Puedes anotar tus preguntas antes de llegar.'],
  ['Conversa sobre el motivo de tu visita.', 'El equipo revisa contigo los antecedentes y explica qué información puede aportar la evaluación que te indicaron.'],
  ['Aclara cómo recibirás el informe.', 'Pregunta cuándo estará disponible, cómo compartirlo con tu médico tratante y si corresponde un control posterior.'],
] as const;

export const gallery = [
  ['recepcion.webp', 'Mostrador interior'],
  ['sala-ultrasonido.webp', 'Sala de ultrasonido'],
  ['bebe2.webp', 'El Dr. Martínez con un bebé'],
  ['letrero.jpg', 'Recepción'],
  ['consultorio.webp', 'Entrada a la sala de estudio'],
  ['oficina.webp', 'Despacho de consulta'],
  ['cama.webp', 'Área de evaluación'],
  ['quirofano.webp', 'El Dr. Martínez en quirófano'],
  ['equipo.webp', 'Equipo de ultrasonido'],
  ['entrada.webp', 'Sala de espera'],
  ['escritorio.webp', 'Estación de trabajo'],
  ['recepcion-cedro.webp', 'Recepción y sala de espera'],
] as const;

type Slider = readonly [part: 'open' | 'slide' | 'turn' | 'build', label: string, from: string, to: string, min: number, max: number];
/** Steps of the ultrasound lesson. `word` is the large title drawn behind the model. The scroll moves the sliders. */
export const lessonSteps: readonly { tab: string; word: string; body: string; sliders: readonly Slider[] }[] = [
  { tab: 'El transductor', word: 'El transductor', body: 'Es la pieza que el médico apoya sobre tu vientre. Por dentro tiene una fila de cristales que vibran al recibir electricidad, y esa vibración produce un sonido tan agudo que no se puede oír.', sliders: [['open', 'Abre el transductor', 'Cerrado', 'Abierto', 0, 1]] },
  { tab: 'El eco', word: 'El eco', body: 'El sonido entra en el cuerpo y rebota cada vez que cambia el tejido. Los mismos cristales escuchan los ecos que regresan. Aquí lo ves en cámara muy lenta: en la realidad tarda menos de una milésima de segundo.', sliders: [] },
  { tab: 'La imagen 2D', word: 'El corte', body: 'Cada eco se dibuja como un punto. Cuanto más fuerte regresa, más claro se ve: el hueso aparece blanco y el líquido, negro. Al mover el transductor cambia el corte que ves en pantalla.', sliders: [['slide', 'Mueve el transductor', 'Un lado', 'Otro lado', -26, 26], ['turn', 'Gíralo', 'A lo largo', 'A lo ancho', 0, 1]] },
  { tab: 'El volumen 3D', word: 'El volumen', body: 'El equipo barre el haz y guarda muchos cortes seguidos. Al apilarlos reconstruye la superficie, y por eso puedes ver su rostro. Si el volumen se repite en tiempo real, se llama 4D.', sliders: [['build', 'Reúne los cortes', 'Ninguno', 'Todos', 0, 1]] },
];

/** Labels of the open transducer: text, side, x and z on the model, and how far the layer travels. */
export const lessonTags = [
  ['Cubierta', 'r', 24, 96, 0],
  ['Tarjeta electrónica', 'l', -14, 70, 0],
  ['Bloque que absorbe la vibración', 'r', 24, 22, 0],
  ['Cristales que vibran', 'l', -26, 12, -13],
  ['Capa de acople', 'r', 27, 10, -25],
  ['Lente acústica', 'l', -28, 8, -38],
] as const;

export type Post = { title: string; lead: string; image: string; alt: string; body: Block[] };
export type Block = { h: string } | { p: ReactNode } | { list: string[] };
