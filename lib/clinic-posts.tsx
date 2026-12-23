import type { Post } from './clinic-content';

/* General articles. They have not been reviewed by a specialist yet: see README before extending them. */
export const posts: Post[] = [
  {
    title: 'Cómo se forma una imagen de ultrasonido',
    lead: 'El ultrasonido no usa radiación. Usa sonido, y escuchar es la mitad del trabajo.',
    cover: { file: 'blog-imagen-ultrasonido.webp', alt: 'Ilustración en papel de un transductor que envía ondas de sonido a través de varias capas' }, image: 'us-2d-b.webp', alt: 'Ultrasonido 2D de un feto de perfil',
    body: [
      { p: 'Un ultrasonido funciona de forma parecida al eco. El transductor envía pulsos de sonido muy agudos, que las personas no podemos oír, y luego espera a que regresen.' },
      { h: 'Por qué unas zonas se ven blancas y otras negras' },
      { p: 'El sonido rebota cuando pasa de un tejido a otro. El hueso devuelve mucho sonido y se dibuja claro. El líquido casi no devuelve nada y se dibuja oscuro. Entre los dos aparecen muchos tonos de gris.' },
      { h: 'Por qué se usa gel' },
      { p: 'El aire frena el sonido. El gel llena el espacio entre la piel y el transductor para que los pulsos puedan entrar.' },
      { p: <>Puedes ver el recorrido completo en el <a href="#como" data-close>modelo interactivo</a> de esta página.</> },
    ],
  },
  {
    title: 'Qué llevar a tu primera visita',
    lead: 'Una lista corta para llegar con tranquilidad y aprovechar la consulta.',
    cover: { file: 'blog-primera-visita.webp', alt: 'Carpeta, cuaderno, calendario, vaso de agua y bolso de tela sobre una mesa' }, image: 'sala-espera.webp', alt: 'Recepción de la unidad',
    body: [
      { p: 'Preparar la visita no toma mucho tiempo y ayuda a que la conversación vaya a lo importante.' },
      { h: 'Lo que conviene reunir' },
      { list: ['Informes de ultrasonidos anteriores, si ya tienes.', 'Resultados de laboratorio recientes.', 'La referencia de tu médico, si cuentas con una.', 'El nombre de los medicamentos que tomas.'] },
      { h: 'Anota tus preguntas' },
      { p: 'Es normal olvidar algo durante la consulta. Escribe tus dudas en el teléfono y léelas al llegar. También puedes pedirle a alguien de confianza que te acompañe.' },
      { p: 'Antes de salir, pregunta cómo recibirás el informe y con quién te conviene revisarlo.' },
    ],
  },
  {
    title: '2D, 3D y 4D: en qué se diferencian',
    lead: 'No es que una sea mejor que otra. Cada una responde una pregunta distinta.',
    cover: { file: 'blog-2d-3d-4d.webp', alt: 'El mismo caracol en tres versiones: plano, con volumen y con contornos que sugieren movimiento' }, image: 'us-3d-rostro.webp', alt: 'Ultrasonido 3D del rostro de un bebé',
    body: [
      { p: 'Las tres usan el mismo sonido y el mismo transductor. Lo que cambia es cómo el equipo arma la imagen.' },
      { h: '2D: un corte' },
      { p: 'Muestra una rebanada en tonos de gris. Permite ver el interior y tomar medidas, por eso es la base del estudio.' },
      { h: '3D: una superficie' },
      { p: 'Reúne muchos cortes seguidos y reconstruye el volumen. Es la imagen en la que reconoces la carita.' },
      { h: '4D: el volumen en movimiento' },
      { p: 'Es el 3D repetido varias veces por segundo, así que puedes ver un gesto o un bostezo.' },
      { p: 'El médico decide cuál usar según el motivo de tu evaluación. La posición del bebé y la cantidad de líquido también influyen en lo que se alcanza a ver.' },
    ],
  },
];
