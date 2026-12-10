const patientInfo = 'https://www.isuog.org/clinical-resources/patient-information-series/patient-information-pregnancy-conditions/patient-information-general-ultrasound-background/ultrasound-in-pregnancy.html';

export const articles = [
  {
    slug:'preparar-una-consulta',
    title:'Qué llevar a una consulta de medicina fetal',
    summary:'Una lista breve para que la primera conversación empiece por lo que más te interesa saber.',
    photo:'consult',
    sections:[
      { title:'Reúne lo que ya tienes', body:'Lleva tu referencia, si cuentas con una, y los informes que ya te entregaron. No hace falta reorganizar todo tu expediente: basta con que puedas identificar qué estudio se hizo y cuándo.' },
      { title:'Anota dos o tres preguntas', body:'Puede ser útil preguntar qué busca la evaluación, qué cosas no puede aclarar el estudio y cuándo podrás conversar sobre el informe con el profesional que lleva tu embarazo.' },
      { title:'Confirma las indicaciones con el centro', body:'Antes de la cita, confirma si hay preparación especial para el estudio específico que te indicaron. No uses las instrucciones de otro examen como sustituto.' },
    ],
    sources:[{label:'ISUOG · Información para pacientes sobre ultrasonido en el embarazo', url:patientInfo}],
  },
  {
    slug:'ultrasonido-de-anatomia-fetal',
    title:'Qué se revisa en un ultrasonido de anatomía fetal',
    summary:'Para qué sirve el estudio, por qué se buscan varias vistas y qué preguntas conviene hacer.',
    photo:'ultrasound',
    sections:[
      { title:'No es una sola imagen', body:'Durante el ultrasonido de anatomía se observan distintas estructuras del bebé. Según el examen, también puede revisarse la placenta, el líquido amniótico y medidas del crecimiento.' },
      { title:'Algunas vistas pueden quedar pendientes', body:'El estudio tiene límites y no detecta todas las condiciones. Si hay una vista que no se pudo completar, pregunta qué quedó pendiente y si tu equipo recomienda repetir esa parte.' },
      { title:'El informe es parte del seguimiento', body:'Lleva el informe al profesional que controla tu embarazo para que lo interprete junto con tus antecedentes y el resto de tus estudios.' },
    ],
    sources:[{label:'ISUOG · Información para pacientes sobre ultrasonido en el embarazo', url:patientInfo},{label:'ISUOG · Guía de ultrasonido del segundo trimestre', url:'https://www.isuog.org/static/4e2ed89e-fa8a-42c2-9c0929cd89cb58ff/ISUOG-Practice-Guidelines-routine-mid-trimester-fetal-ultrasound.pdf'}],
  },
  {
    slug:'entender-un-informe-de-crecimiento',
    title:'Cómo conversar sobre un informe de crecimiento fetal',
    summary:'Qué información acompañar al informe y por qué una cifra no cuenta toda la historia.',
    photo:'evaluation',
    sections:[
      { title:'El contexto importa', body:'Un informe puede incluir el motivo del estudio, la edad gestacional, las medidas tomadas y una estimación del peso. Tu equipo tratante interpreta esos datos en el contexto de tu embarazo.' },
      { title:'No compares dos números aislados', body:'Si tienes un estudio previo, lleva ambos informes. Pregunta si son comparables y si tu profesional necesita ver la evolución antes de recomendar un siguiente paso.' },
      { title:'Concluye con un plan claro', body:'Antes de terminar, acuerda con tu profesional cuándo revisar el resultado y qué información deberá llevarse a la próxima consulta.' },
    ],
    sources:[{label:'ISUOG · Guía de biometría y crecimiento fetal por ultrasonido', url:'https://www.isuog.org/static/d0d105b5-65b1-47f1-b4aa8b5e99afa1a6/ISUOG-Practice-Guidelines-ultrasound-fetal-biometry-growth.pdf'}],
  },
] as const;
