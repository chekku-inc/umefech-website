# UMAFES Choluteca — Brand sheet & design system

> v2.0 · Dirección editorial aprobada para desarrollo · 9 de diciembre de 2026
> Fuente visual: logo entregado por el cliente y brand sheet conceptual. Referencias editoriales: [CEMER](https://cemerhn.com/) y [CEHMEFE](https://cehmefe.com/).

## 1. Identidad

| Campo | Definición |
|---|---|
| Marca corta | UMAFES |
| Marca regional | UMAFES |
| Nombre completo | Unidad de Medicina Materno Fetal Choluteca |
| Dominio preferido | `umefcholuteca.com` (propuesto, disponibilidad pendiente) |
| Alternativas | `umefhn.com`, `ummefe.com` (pendientes de aprobación) |
| Descriptor | Unidad de Medicina Materno Fetal |
| Ubicación | Choluteca, Honduras |
| Idioma inicial | Español (`es-HN`) |
| Promesa editorial | Cada embarazo, una historia que cuidar. |
| Personalidad | Humana, precisa, serena, especializada |

UMAFES es el identificador visual principal; el lockup conserva Choluteca como denominación geográfica. No incorporar el dominio dentro del isotipo. No modificar el nombre legal sin aprobación. La comunicación debe priorizar claridad médica, empatía y confianza, sin prometer resultados clínicos.

## 2. Logo

![Isotipo original vectorizado](public/brand/logo.svg)

- Isotipo: silueta materno-fetal suministrada. Mantener sus curvas, proporciones y orientación. No redibujarlo mediante CSS ni IA.
- Archivo maestro: `assets/logo.svg` (vectorización previa de una captura; validar contra arte original antes de producción impresa).
- Referencia raster: `assets/logo.png`.
- Lockup horizontal: símbolo a la izquierda, UMAFES en DM Sans 700, debajo «Unidad de Medicina Materno Fetal» y una línea discreta «Choluteca».
- Lockup vertical: símbolo centrado arriba, nombre debajo. Para papelería y señalización.
- Isotipo solo: favicon, avatar, sello. En tamaños pequeños conservar espacio suficiente; probar legibilidad real a 16 y 32 px.
- Versiones: azul original sobre blanco/marfil; blanco sobre azul profundo; monocromático negro para impresión cuando sea necesario.
- Área libre mínima: 25% del ancho del símbolo alrededor del lockup. Altura sugerida del lockup web: 48–64 px desktop, 40–48 px móvil.
- Prohibido: deformar, recortar, aplicar sombras, contornos, degradados o cambiar el azul arbitrariamente.
- No usar la imagen del brand sheet como logo. Es una referencia conceptual, no arte final ni fuente de datos de contacto.

## 3. Paleta

| Token | HEX | Uso |
|---|---|---|
| brand-primary | `#12304E` | Fondos, CTA, enlaces |
| brand-logo | `#0755A0` | Color original del isotipo |
| brand-hover | `#0B2239` | Hover de CTA |
| ink | `#1E2F4D` | Titulares y texto principal |
| muted | `#526477` | Texto secundario |
| canvas | `#F9F6F0` | Fondo editorial cálido |
| surface | `#FFFFFF` | Superficies y formularios |
| mist | `#E3ECF4` | Secciones clínicas, fondos suaves |
| aqua | `#86C7BE` | Acento puntual, nunca texto pequeño sobre blanco |
| border | `#D5DFE8` | Separadores y campos |
| error | `#B42318` | Validación de campos |
| success | `#176B53` | Confirmaciones |

Predominio blanco/marfil, azul como elemento funcional y aqua en pequeñas dosis. Sin gradientes de fondo genéricos ni glassmorphism. Garantizar contraste WCAG 2.2 AA; no depender únicamente del color para comunicar estados.

## 4. Tipografía

**Newsreader** (400–500, romana e itálica): titulares editoriales, citas y frases destacadas. **DM Sans** (400–700): wordmark, navegación, textos, formularios y etiquetas. La serif aporta calidez sin sacrificar precisión; la sans mantiene el carácter clínico. No usar serif en controles ni en párrafos largos. Fuentes: [Newsreader](https://fonts.google.com/specimen/Newsreader) y [DM Sans](https://fonts.google.com/specimen/DM+Sans). Autoalojar WOFF2 latino con tildes, licencia y `font-display: swap`; fallback Georgia y system-ui respectivamente.

| Estilo | Familia | Desktop | Mobile | Peso | Interlineado |
|---|---|---|---|---|---|
| Display / H1 | Newsreader | 76 px | 44 px | 400 | 1.02 |
| H2 | Newsreader | 52 px | 36 px | 400 | 1.10 |
| H3 | DM Sans | 25 px | 22 px | 500 | 1.25 |
| H4 | DM Sans | 20 px | 18 px | 600 | 1.35 |
| Lead | DM Sans | 20 px | 18 px | 400 | 1.55 |
| Body | DM Sans | 16 px | 16 px | 400 | 1.65 |
| Small | DM Sans | 14 px | 14 px | 400 | 1.5 |
| Eyebrow | DM Sans | 12 px | 12 px | 600 | 1.4 |

Display: tracking -0.035em; H2: -0.025em; eyebrow: 0.08em, mayúsculas solo para metadatos breves. Usar itálica azul en una frase del hero, no en cada título. No forzar saltos de línea en móvil; limitar párrafos a 60–72 caracteres. Wordmark en DM Sans 700 con tracking -0.04em; no recrear el isotipo.

## 5. Layout y ritmo

- Contenedor máximo: 1280 px; ancho editorial de texto: 720 px.
- Grid desktop: 12 columnas, gap 24–32 px; tablet: 8; móvil: 4, gap 16 px.
- Márgenes laterales: 24 px móvil, 40 px tablet, 64 px desktop.
- Escala de spacing: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px.
- Separación entre secciones: 96–128 px desktop, 56–72 px móvil.
- Radio: 4 px campos/botones, 0–6 px contenedores, fotografías con esquinas suaves de 16–28 px (`--radius-image`). Los ultrasonidos sobre negro y el mapa van sin borde.
- Sombras: ninguna por defecto; sombra ligera únicamente para overlays o elementos flotantes.
- Separadores de 1 px; composición editorial asimétrica con alineaciones consistentes.

## 6. Dirección artística y contenido

Tomar de CEMER la organización narrativa por etapas, contenido médico concreto, imágenes de instalaciones/equipo y acceso directo a citas. CEHMEFE es referencia del sector y del enfoque deseado por el autor del sitio; no se pudo inspeccionar su diseño renderizado. No copiar sus contenidos, servicios ni fotografías.

- Priorizar fotografías reales de UMAFES: especialista, consultorio, equipos, ultrasonidos autorizados, fachada. Una foto por sección, y tres en la galería: dos de la clínica y una con un bebé. Fotografías cálidas, luz natural, encuadres cuidados, edición coherente.
- No inventar rostros de médicos, testimonios, credenciales, instalaciones, cifras ni historias de éxito. No mostrar datos identificables en ultrasonidos o expedientes.
- Si faltan imágenes: composición tipográfica y superficies neutras; no sustituir con fotografías que parezcan del centro.
- El isotipo puede aparecer ampliado como recurso gráfico puntual, sin repetir ondas decorativas en cada sección.
- Evitar: tarjetas repetitivas, exceso de pills y badges, iconos decorativos, claims grandilocuentes, blobs, gradientes, animaciones exageradas y secciones de relleno.
- Redacción cercana, trato de tú consistente (validar preferencia de la clínica), lenguaje sencillo y clínicamente revisado. No usar «los mejores», «resultados garantizados», «tecnología de última generación» sin evidencia.

### Referencias de dirección artística

- [CEMER](https://cemerhn.com/): referencia principal de estructura narrativa, imágenes clínicas contextualizadas, explicación por etapas y reserva directa. Se revisó su contenido, no su captura renderizada.
- [CEHMEFE](https://cehmefe.com/): referencia del autor y del sector; no fue posible inspeccionar su diseño renderizado.
- [Rola — Maternity Clinic](https://dribbble.com/shots/27911875-Rola-Maternity-Clinic-Landing-Page-Design): inspiración propuesta para fotografía y cercanía.
- [SMPLY — Editorial Clinic](https://dribbble.com/shots/27056997-Luxury-Aesthetic-Clinic-Website-Design-Minimal-Editorial-UI): inspiración propuesta para espacio negativo y jerarquía editorial.
- [Saha Medical](https://dribbble.com/search/saha-medical): búsqueda de referencias de presentación institucional.
- [Maternity Clinic — David Pache](https://dribbble.com/shots/10483872-Maternity-clinic): inspiración propuesta para lenguaje orgánico.

Los enlaces de Dribbble proceden de la propuesta anterior y no se han verificado individualmente. Son puntos de partida, no diseños aprobados para copiar. No reutilizar imágenes ajenas ni asumir licencias. La dirección de UMAFES se define por este documento.

### Composición editorial concreta

- Desktop (1440 px): margen 64 px, contenedor de 1280 px centrado, hero de 5 columnas para texto y 7 para fotografía; gap 32–48 px. Fotografía rectangular vertical o 4:5, sin máscara orgánica ni overlay pesado. H1 de máximo 4 líneas naturales, un solo botón azul y enlace secundario discreto si aporta valor.
- Mobile (390 px): identidad horizontal compacta, menú accesible, texto antes de la fotografía, CTA de ancho natural o completo cuando haga falta. Sin altura fija de hero ni texto superpuesto en fotografías.
- Franja azul opcional debajo del hero: hasta tres áreas de atención **confirmadas**, separadas por líneas finas; no convertir en estadísticas ni tarjetas.
- Servicios: filas numeradas 01, 02, 03 con imagen y descripción; alternar posición de imagen en desktop, lectura lineal en móvil. Si no hay imágenes reales, usar una lista editorial de servicios sin simular fotografías.
- Equipo: retrato auténtico junto a texto, credenciales y enlace a contacto. Contacto: bloque sobrio con dirección y mapa real, sin widgets decorativos.
- Alternar blanco, marfil y azul profundo; no repetir una misma composición en todas las secciones. Evitar tarjetas flotantes sobre fotos, sombras fuertes, etiquetas tipo píldora, iconos dentro de cuadrados y claims genéricos.

## 7. Componentes UI

| Componente | Especificación |
|---|---|
| Header | Logo horizontal, navegación clara, CTA único. 80 px desktop / 64 px móvil aproximados. Menú móvil accesible. |
| CTA primario | Azul primary, texto blanco, 48 px mínimo, padding horizontal 20–24 px, radio 4 px. «Reservar cita». |
| CTA secundario | Texto/enlace o borde azul discreto. «Conocer servicios». |
| Link | Azul, subrayado en contenido y foco visible. |
| Campo | Label persistente, borde neutro, 48 px, errores debajo. Placeholder no sustituye label. |
| Service item | Número o título, explicación corta, imagen clínica cuando exista; usar filas/editorial antes que grid de cards. |
| Accordion | Preguntas reales, separación por líneas, botón semántico y aria-expanded. |
| Doctor profile | Foto real, nombre, especialidad y credenciales verificadas; sin badges innecesarios. |
| Contact panel | Ubicación, horario y canales confirmados; enlaces funcionales. |
| Footer | Identidad, navegación, contacto, privacidad; sin contenido duplicado innecesario. |

Estados: default, hover, focus-visible (outline 2 px con offset 3 px), active, disabled, loading y error. Área táctil recomendada de al menos 44×44 px. Iconografía lineal consistente, 20–24 px, stroke 1.5–2; iconos acompañan acciones, no decoran todos los títulos.

## 8. Motion

Dirección aprobada el 23 de diciembre de 2026 para la portada: video de fondo en el hero (sin sonido, con botón de pausa), profundidad al desplazarse, secciones fijas que avanzan con el scroll y títulos que se transforman letra a letra. El desplazamiento siempre lo controla la persona: no se intercepta ni se fuerza.

- El video de la unidad nunca empieza solo. Tiene un botón de reproducción visible y suena desde que la persona lo pulsa.
- La lección de ultrasonido avanza con el scroll. Los controles y el arrastre son opcionales.
- Controles y enlaces: transiciones de 150–250 ms, ease-out.
- Con `prefers-reduced-motion` se quitan el video en movimiento, la profundidad y las transformaciones; el contenido queda completo.

## 9. Arquitectura del sitio

MVP: página principal editorial, con rutas ampliables si hay contenido suficiente.

- `/` — Inicio
- `/servicios` — listado de servicios confirmados
- `/servicios/[slug]` — detalle educativo y CTA, solo con información validada
- `/equipo` — especialista(s) y credenciales reales
- `/contacto` — ubicación, horario, contacto y citas
- `/privacidad` — aviso revisado conforme a operación real

Navegación principal: Inicio · Servicios · Equipo médico · Contacto. CTA: Agendar cita. Evitar blog sin contenido aprobado; se puede añadir luego.

### Home: secuencia de secciones

1. **Header:** identidad UMAFES Choluteca y navegación.
2. **Hero editorial:** texto a la izquierda, fotografía auténtica a la derecha; una acción principal y enlace secundario opcional. Sin estadísticas inventadas.
   - Eyebrow: «Medicina materno fetal · Choluteca».
   - H1: «Cada embarazo, una historia que cuidar.»
   - Lead: «Atención médica centrada en la salud de la madre y el bebé, con un enfoque especializado y cercano.» (propuesta a validar).
   - CTA: «Reservar cita»; secundario «Conocer servicios».
3. **Qué es medicina materno fetal:** explicación breve, revisada por especialista, de su propósito y cuándo consultar.
4. **Servicios:** composición editorial numerada. Candidatos a validar: diagnóstico prenatal, ultrasonido obstétrico especializado, evaluación del bienestar fetal, seguimiento de embarazo de alto riesgo. No publicar como oferta confirmada sin autorización.
5. **Equipo médico:** perfil real con formación, especialidad y fotografía.
6. **Su consulta:** explicar preparación y proceso solo después de confirmar con la clínica.
7. **Preguntas frecuentes:** citas, preparación, referencias, acompañantes; respuestas confirmadas.
8. **Contacto:** dirección, horarios, teléfono, WhatsApp y mapa reales; CTA de cita.
9. **Footer:** marca y enlaces esenciales.

### Citas

Integrar el portal de citas existente si la clínica lo tiene y autoriza; no asumir un subdominio de Sidedoktor. Alternativa: WhatsApp confirmado. Mientras falten datos, mantener CTA en entorno de desarrollo con estado explícito, no publicar enlaces ficticios. Evitar capturar información médica en formularios públicos; si hay formulario, solicitar únicamente datos mínimos, con consentimiento y tratamiento seguro.

## 10. SEO y datos estructurados

- Title propuesto: `UMAFES Choluteca | Unidad de Medicina Materno Fetal`.
- Description propuesta: `Unidad de Medicina Materno Fetal en Choluteca, Honduras. Conozca nuestra atención especializada y cómo agendar una consulta.`
- Canonical y OG URL: dominio definitivo después de confirmación.
- OG image: 1200×630, isotipo original y marca, fondo claro, sin teléfonos no confirmados.
- Favicon: SVG original adaptado a un lienzo cuadrado sin deformación.
- JSON-LD: `MedicalClinic` únicamente con datos verificados. No inventar ratings, médicos, coordenadas, horario ni servicios.
- Sitemap, robots, URLs limpias, títulos únicos y alt descriptivo; staging con noindex.

## 11. Implementación y calidad

Stack sugerido, no obligatorio: Next.js + TypeScript + CSS variables/Tailwind. Si se integra a repositorio existente, respetar sus convenciones. Componentes semánticos y reutilizables; Server Components cuando no se requiera interacción. Tokens en `tokens.css`.

- Mantener identidad y contenidos en configuración central, no hardcodear dominio y contactos en múltiples componentes.
- Optimizar imágenes responsive (AVIF/WebP cuando corresponda), reservar dimensiones y priorizar solo imagen hero.
- Objetivos Core Web Vitals: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 en percentil 75 cuando haya datos reales.
- Comprobar navegación con teclado, contraste, reduced motion, zoom 200%, estados de formularios y enlaces.
- QA visual: 360, 390, 768, 1024, 1440 px; sin overflow ni contenido cortado. Verificar dispositivos reales cuando sea posible.
- Analítica opcional con privacidad: clicks de CTA y canales de contacto; nunca registrar información médica, campos sensibles ni parámetros que identifiquen pacientes. No activar grabación de sesiones sin revisión de privacidad y consentimiento aplicable.

## 12. Pendientes antes de publicar

- [ ] Aprobación de UMAFES Choluteca y disponibilidad/registro del dominio.
- [ ] Confirmar arte maestro del logo y versiones finales.
- [ ] Nombre(s), fotografías, credenciales y autorización del equipo.
- [ ] Catálogo real de servicios y revisión médica de textos.
- [ ] Dirección, mapa, horario, teléfono, WhatsApp y correo oficiales.
- [ ] Canal de citas y flujo de confirmación.
- [ ] Fotografías propias autorizadas y aviso de privacidad.
- [ ] Revisar accesibilidad, rendimiento, SEO y comportamiento responsive.

## 13. Referencia visual

La referencia conceptual se mantiene fuera del sitio publicado.

La imagen pertenece a V1 y se conserva como referencia de logo y paleta, no de tipografía ni composición. La V2 sustituye Manrope/Inter por Newsreader/DM Sans y elimina las ondas decorativas. La imagen es orientativa: la marca regional, valores de tokens y reglas de este documento prevalecen. Los teléfonos y correos visibles en la imagen conceptual son ejemplos no verificados; no utilizarlos. El diseño debe conservar la calidad editorial de los sitios de referencia sin clonarlos.

## 14. Orden de ejecución y revisión visual V2

1. Configurar marca, tokens, fuentes y assets; validar logo contra el original y generar favicon.
2. Construir header y hero responsive; revisar a 390 y 1440 px antes de extender el resto.
3. Implementar secciones editoriales, navegación, contacto y footer. Mantener las secciones con datos pendientes fuera de producción.
4. Conectar reservas con Sidedoktor únicamente cuando la URL real esté confirmada y probar el flujo; preparar metadatos y OG.
5. Ejecutar lint, typecheck, build y pruebas; capturar screenshots a 360, 390, 768, 1024 y 1440 px. Revisar ritmo, contraste, proporciones del logo, saltos de línea, ausencia de overflow y consistencia de controles. Comparar con las referencias como criterio de calidad, no como objetivo pixel-perfect.
6. Antes de publicar, confirmar dominio, datos clínicos, imágenes, privacidad y contenido con el cliente.

**Definition of done visual:** el sitio tiene una identidad propia reconocible por logo y azul original, titulares editoriales con Newsreader, UI discreta con DM Sans, una acción principal clara, fotografía contextual y ausencia de patrones SaaS genéricos. El sitio no debe depender de animaciones para comunicar ni incluir contenido inventado.
