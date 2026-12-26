# FariTurs

Landing page bilingüe para FariTurs, un servicio de transporte privado turístico en Cuba.

## Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- React Hook Form
- Zod

## Requisitos

- Node.js 18 o superior
- npm

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en la dirección que indique Vite, normalmente `http://localhost:5173`.

## Compilación

```bash
npm run build
```

El resultado de producción se genera en `dist/`.

Para probar localmente la compilación:

```bash
npm run preview
```

## Configuración

Los datos comerciales principales están centralizados en `src/config/site.ts`:

- Nombre: FariTurs
- País: Cuba
- Vehículo: minibús Dongfeng Yufeng V9+
- Capacidad: hasta 10 pasajeros
- WhatsApp: `+5354910187`

La referencia visual aportada corresponde a un Dongfeng Yufeng V9+ operado por Transtur y observado por En ruta por Cuba en Holguín. La fotografía se usa únicamente como referencia visual del tipo de vehículo y no afirma que sea la unidad de FariTurs.

La galería interior usa tres vistas del Dongfeng Yufeng V9+ 2024 publicadas en [AutoHome: asientos](https://www.autohome.com.cn/cars/imgs-2839-1017629-3-x/0.html) y [AutoHome: interior](https://www.autohome.com.cn/cars/imgs-2839-1017629-10-x/0.html). El sitio conserva la atribución a sus fuentes.

### Dominio público

El dominio de producción configurado es `https://fariturs.pages.dev`. Para usar un dominio propio, configura `VITE_SITE_URL` en el entorno de build:

```bash
VITE_SITE_URL=https://www.tudominio.com npm run build
```

En PowerShell:

```powershell
$env:VITE_SITE_URL="https://www.tudominio.com"
npm run build
```

Esta variable permite generar automáticamente:

- `robots.txt` con la URL del sitemap.
- `sitemap.xml` con las versiones en español e inglés y sus alternates `hreflang`.
- Canonicals, `hreflang`, Open Graph, Twitter Cards y datos estructurados con el dominio configurado.

El dominio conocido se utiliza como valor predeterminado. Si se cambia, actualiza también `VITE_SITE_URL` antes de desplegar.

Para Google Search Console, copia `.env.example` a `.env` en local o define las variables en el panel del proveedor:

```text
VITE_SITE_URL=https://fariturs.pages.dev
VITE_GOOGLE_SITE_VERIFICATION=pega_aqui_el_codigo_real_de_google
```

El valor de `VITE_GOOGLE_SITE_VERIFICATION` debe ser el contenido de la metaetiqueta que entrega Search Console. No publiques un código inventado.

## Idiomas

El español es el idioma predeterminado y está disponible en `/`. La versión en inglés tiene URL propia en `/en/`. Ambas rutas tienen metadatos, canonical, `hreflang`, contenido y datos estructurados independientes. El selector de idioma navega entre esas URLs:

- `src/i18n/es.ts`
- `src/i18n/en.ts`

El idioma queda definido por la URL y se conserva al compartir o recargar la página. Los mensajes de WhatsApp también respetan el idioma activo.

## Solicitudes de viaje

El planificador no procesa pagos ni confirma reservas. Valida los datos y permite revisar la solicitud antes de abrir WhatsApp.

La integración utiliza el enlace oficial:

- `https://wa.me/5354910187`
- Teléfono: `tel:+5354910187`

El mensaje se construye automáticamente en español o inglés según el idioma activo.

## Fotografía

Las fotografías de destinos proceden de Wikimedia Commons. La imagen principal del carrusel se sirve localmente en variantes responsive para priorizar la carga; su autoría, licencia y fuente se conservan en `src/data/photos.ts`. Las demás imágenes usan miniaturas adaptadas a la pantalla y carga diferida.

El sitio presenta una fotografía de referencia de Transtur únicamente para identificar el tipo de Dongfeng Yufeng V9+. No se presenta como si fuera el vehículo de FariTurs.

## Arquitectura

```text
src/
  components/
    layout/
    navigation/
    sections/
    booking/
    gallery/
    ui/
  config/
  data/
  i18n/
  lib/
  main.tsx
  App.tsx
  styles.css
```

## Despliegue

### Cloudflare Pages

- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`
- Variable opcional: `VITE_SITE_URL`

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`
- Variable opcional: `VITE_SITE_URL`

### Vercel

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Variable opcional: `VITE_SITE_URL`

## SEO y accesibilidad

Incluye metadatos específicos por idioma, canonical, `hreflang`, Open Graph, Twitter Cards, sitemap bilingüe, `robots.txt`, datos estructurados Schema.org y un favicon SVG. La web usa encabezados semánticos, navegación por teclado, textos alternativos, carga diferida para imágenes secundarias y prioridad de carga para la imagen principal.

### Google Search Console

1. Añade `https://fariturs.pages.dev/` como propiedad de prefijo de URL, o verifica el dominio mediante DNS si usas un dominio propio.
2. Si eliges la verificación por metaetiqueta, copia el código proporcionado en `VITE_GOOGLE_SITE_VERIFICATION` dentro del entorno de build y vuelve a desplegar.
3. Envía `https://fariturs.pages.dev/sitemap.xml` en la sección **Sitemaps**.
4. Usa **Inspección de URLs** para revisar `/` y `/en/`, comprobar la canonical seleccionada por Google y solicitar indexación.
5. Revisa periódicamente indexación, Core Web Vitals y problemas de datos estructurados.

Las páginas indexables creadas son la portada en español (`/`) y la portada en inglés (`/en/`). No se generan páginas independientes ni vacías para cada destino. Los destinos publicados se presentan como lugares para solicitar; no representan oficinas, y la disponibilidad se confirma para cada viaje.

El SEO técnico prepara el sitio para el rastreo, pero no garantiza posiciones. La indexación, la autoridad y el rendimiento dependen también de la configuración externa, los enlaces y la experiencia real de los visitantes.
