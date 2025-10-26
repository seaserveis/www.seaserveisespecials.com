# SEA - Serveis Especials en Altura (Bilingüe: CA / ES)
Proyecto Next.js + Tailwind CSS preparado para desplegar en Vercel.
Catalán como idioma por defecto (`/`) y castellano en `/es`.

## Qué incluye
- Páginas en catalán (raíz `/`) y español (`/es`): Inicio, Servicios, Galería, Nosotros, Contacto.
- Selector de idioma en cabecera con bandera de Catalunya.
- Imágenes de stock (placeholders en `public/stock-*.jpg`) — reemplaza con tus fotos reales.
- Formulario de contacto real con Nodemailer en `pages/api/contact` (envío SMTP).

## Variables de entorno (Vercel)
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `CONTACT_TO`

## Despliegue
1. Subir a GitHub o subir el `.zip` en la UI de Vercel.
2. Configurar variables de entorno en Vercel.
3. Deploy.

## Uso local
1. Copia `.env.local.example` → `.env.local` y rellena variables.
2. `npm install`
3. `npm run dev`



## Mejora: Formspree opcional
Si prefieres no configurar SMTP, puedes usar **Formspree**:
1. Crea un formulario en Formspree y copia el endpoint (p. ej. `https://formspree.io/f/yourid`).
2. En Vercel, añade `USE_FORMSPREE=1` y `FORMSPREE_ENDPOINT=https://formspree.io/f/yourid`.
3. El endpoint `/api/contact` enviará a Formspree en vez de SMTP.

## SEO y microcopy
He añadido títulos y meta descriptions (Open Graph) para cada página en catalán y castellano. Revisa y ajusta los textos cortos si quieres palabras clave específicas.

