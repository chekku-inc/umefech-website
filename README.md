# UMEFCH

- `/`: propuesta comercial de Code Roasters.
- `/demo-site/`: diseño editorial claro, basado en el demo original.
- `/demo-site/inmersivo/`: alternativa a partir del azul del logotipo.

El sitio institucional es una vista previa; no contiene datos de pacientes, información clínica no verificada ni enlaces para reservar. Los diseños no se deben confundir con el sitio de la clínica en producción.

## Desarrollo
Node.js 22: `npm ci`, `npm run dev`, `npm run typecheck` y `npm run build`.
Para la instalación de GitHub Pages, elegir GitHub Actions como fuente. El workflow exporta el contenido estático a `out/` e incorpora el prefijo de Pages de forma automática. Su URL es pública, aunque los borradores declaran noindex.

Las vistas usan fotos de stock debidamente rotuladas y Parque Valle como referencia en Google Maps, no como ubicación de la clínica. Los servicios, el equipo y la galería son contenido de demostración. La reserva utiliza un enlace externo a PsyDoctor; no existe selector de horarios en este sitio.

Los artículos son material de demostración, con fuentes y revisión clínica pendiente. El recorrido y los testimonios son ficticios. WhatsApp solo abre la vista previa mientras no se configure `NEXT_PUBLIC_UMEFCH_WHATSAPP` con un número oficial confirmado en formato internacional (504 + ocho dígitos). Para activar el botón, configurar la variable de repositorio `UMEFCH_BOOKING_URL` con la dirección oficial de Agenda en línea de UMEFCH (HTTPS, sin parámetros de invitación). En ausencia de esa URL, el demo no envía al visitante a otra clínica.

## Activos de marca
La propuesta incluye un brand sheet en `/#marca`. Los vectores con tipografía convertida a curvas se guardan en `public/brand`. Se regeneran con `python3 scripts/generate-lockups.py` (fontTools). `npm run generate:brand` renderiza los PNG de 1200 × 630 con `ImageResponse` de Next.js. La tarjeta única se genera en `public/opengraph-image.png` y el App Router la enlaza junto con el texto alternativo; los iconos se exportan mediante las convenciones de metadatos de Next.js. Todo funciona sin runtime en GitHub Pages. Las tipografías estáticas de generación se derivan de las fuentes abiertas del sitio; sus licencias OFL están en `scripts/brand-fonts`.

Cuando se habilite un dominio personalizado, el workflow usa la URL y el prefijo reportados por `actions/configure-pages`, para que los enlaces, el favicon y Open Graph salgan en el host correcto. Para pruebas locales se pueden fijar `UMEFCH_SITE_URL`, `PAGES_BASE_PATH` y `NEXT_PUBLIC_PAGES_BASE_PATH`.
