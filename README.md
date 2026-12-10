# UMEFCH

- `/`: propuesta comercial de Code Roasters.
- `/demo-site/`: diseño editorial claro, basado en el demo original.
- `/demo-site/inmersivo/`: alternativa a partir del azul del logotipo.

El sitio institucional es una vista previa; no contiene datos de pacientes, información clínica no verificada ni enlaces para reservar. Los diseños no se deben confundir con el sitio de la clínica en producción.

## Desarrollo
Node.js 22: `npm ci`, `npm run dev`, `npm run typecheck` y `npm run build`.
Para la instalación de GitHub Pages, elegir GitHub Actions como fuente. El workflow exporta el contenido estático a `out/` e incorpora el prefijo de Pages de forma automática. Su URL es pública, aunque los borradores declaran noindex.

Las vistas usan fotos de stock debidamente rotuladas y Parque Valle como referencia en Google Maps, no como ubicación de la clínica. Los servicios, el equipo y la galería son contenido de demostración. El simulador de cita no recoge datos ni llama a un servidor.

Los artículos son material de demostración, con fuentes y revisión clínica pendiente. El recorrido y los testimonios son ficticios. WhatsApp solo abre la vista previa mientras no se configure `NEXT_PUBLIC_UMEFCH_WHATSAPP` con un número oficial confirmado en formato internacional (504 + ocho dígitos). Para citas reales aún falta confirmar el enlace del portal oficial.
