# UMAFES · Sitio de la unidad

El sitio usó el nombre UMEFCH hasta el 23 de diciembre de 2026. Los ajustes `UMEFCH_*`, el identificador `umefech` de M8 y el nombre del repositorio conservan el nombre anterior para no romper la publicación.

La portada institucional está en `/`. Los enlaces anteriores de demostración llevan al inicio. No se publica la propuesta comercial.

`npm ci`, `npm run typecheck` y `npm run build` generan el sitio estático en `out/`. GitHub Pages sigue la configuración en `.github/workflows/pages.yml`.

La agenda usa el enlace guardado en M8; si está vacío, `UMEFCH_BOOKING_URL` al compilar y, por último, `https://panel.umafes.com/online-booking` (`lib/clinic-content.ts`). WhatsApp solo aparece con un número oficial, en M8 o en `NEXT_PUBLIC_UMEFCH_WHATSAPP`. El sitio no recoge datos de pacientes. No publicar testimonios, artículos médicos nuevos ni detalles de servicios sin confirmación de la unidad. Las fotos ilustrativas se identifican como tales.

## M8 Sites

El sitio se empaqueta como sitio de repositorio de M8. `m8.site.json` declara el sitio `umefech` y los datos que la unidad edita en M8 sin publicar otra versión: enlace de reservas, WhatsApp, teléfono, correo, dirección y horario. Un dato vacío no se muestra. Los teléfonos deben ser de Honduras (8 dígitos, con o sin 504) y el enlace de reservas debe ser `https` y terminar en `/online-booking`.

`.github/workflows/m8.yml` compila y valida el ZIP en cada pull request. Cada push a `main` además lo publica y lo activa en M8. Requiere el ambiente `production` de GitHub con:

| Nombre | Tipo | Valor |
| --- | --- | --- |
| `M8_SITE_TOKEN` | Secreto | Token de publicación del sitio con `upload` y `activate` |
| `M8_SITE_URL` | Variable | Opcional. Dirección pública del sitio en M8; si está, el CI revisa el sitio después de activar |
| `M8_URL` | Variable | Opcional. Por defecto `https://app.m8systems.biz` |

El dominio canónico del sitio en M8 es `https://umafes.com`. `M8_SITE_URL` es la variable de comprobación del sitio desplegado. GitHub Pages sigue publicando `umefch.sidedoktor.com`.

## Portada

| Parte | Archivo |
| --- | --- |
| Secciones y textos | `components/clinic-site.tsx`, `lib/clinic-content.ts` |
| Artículos (pendientes de revisión médica) | `lib/clinic-posts.tsx` |
| Movimiento, video, galería | `lib/clinic-motion.ts` |
| Lección de ultrasonido en 3D (WebGL2, sin librerías) | `components/clinic-lesson.tsx`, `lib/ultrasound-lesson.ts`, `lib/ultrasound-shaders.ts` |
| Modelo 3D de la lección | `public/clinic/ultrasonido.bin`. El bebé se esculpe en `scripts/ultrasound-model/` (Python y NumPy): `python3 mesh.py .84` y `python3 pack.py <origen.bin> <destino.bin>` |

El mapa (`public/clinic/mapa.webp`) usa datos de OpenStreetMap y debe conservar su atribución.

## Imágenes del equipo y la clínica

Las fotos y los videos de `public/clinic/` son de la unidad. Para agregar otros, usar únicamente archivos autorizados por la unidad y por las personas que aparecen, y cambiarlos en `gallery` en `lib/clinic-content.ts`. Antes de subir ultrasonidos, quitar los metadatos y revisar que no haya datos de pacientes visibles dentro de la imagen.

`voluson-expert-22.webp` es una imagen del [fabricante GE HealthCare](https://gehealthcare-ultrasound.com/en/voluson-family/voluson-expert-22/), no una fotografía del consultorio.
