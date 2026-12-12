# UMEFCH · Sitio de la unidad

La portada institucional está en `/`. Los enlaces anteriores de demostración llevan al inicio. No se publica la propuesta comercial.

`npm ci`, `npm run typecheck` y `npm run build` generan el sitio estático en `out/`. GitHub Pages sigue la configuración en `.github/workflows/pages.yml`.

La agenda y WhatsApp solo aparecen con datos oficiales: los ajustes del sitio en M8 o, si están vacíos, `UMEFCH_BOOKING_URL` y `NEXT_PUBLIC_UMEFCH_WHATSAPP` al compilar. El sitio no recoge datos de pacientes. No publicar mapas, testimonios, artículos médicos ni detalles de servicios sin confirmación de la unidad. Las fotos ilustrativas se identifican como tales.

## M8 Sites

El sitio se empaqueta como sitio de repositorio de M8. `m8.site.json` declara el sitio `umefech` y los datos que la unidad edita en M8 sin publicar otra versión: enlace de reservas, WhatsApp, teléfono, correo, dirección y horario. Un dato vacío no se muestra. Los teléfonos deben ser de Honduras (8 dígitos, con o sin 504) y el enlace de reservas debe ser `https` y terminar en `/online-booking`.

`.github/workflows/m8.yml` compila y valida el ZIP en cada pull request. Cada push a `main` además lo publica y lo activa en M8. Requiere el ambiente `production` de GitHub con:

| Nombre | Tipo | Valor |
| --- | --- | --- |
| `M8_SITE_TOKEN` | Secreto | Token de publicación del sitio con `upload` y `activate` |
| `M8_SITE_URL` | Variable | Opcional. Dirección pública del sitio en M8; si está, el CI revisa el sitio después de activar |
| `M8_URL` | Variable | Opcional. Por defecto `https://app.m8systems.biz` |

El sitio en M8 usa `https://umefech.com` (valor de `M8_SITE_URL`). GitHub Pages sigue publicando `umefch.sidedoktor.com`.

## Imágenes del equipo y la clínica

La imagen de referencia del Voluson Expert 22 es del [fabricante GE HealthCare](https://gehealthcare-ultrasound.com/en/voluson-family/voluson-expert-22/). No es una fotografía del consultorio.

La galería en `components/clinic-gallery.tsx` tiene cuatro espacios. Para publicar fotos reales, agregar únicamente archivos autorizados en `public/clinic/` y configurar cada elemento con `photo: { src: '/clinic/archivo.webp', alt: '…' }`. Antes de subir ultrasonidos, quitar los metadatos y revisar que no haya datos de pacientes visibles dentro de la imagen. Los espacios sin foto se muestran como pendientes, no como imágenes del centro.
