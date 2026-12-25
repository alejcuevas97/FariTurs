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
- Vehículo: Gacela Dongfeng
- Capacidad: 10 pasajeros
- WhatsApp: `+5354910187`

### Dominio público

Cuando se conozca el dominio definitivo, puede configurarse durante el build:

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
- `sitemap.xml` con el dominio configurado.
- Canonical URLs y metadatos Open Graph en la aplicación.

Sin esta variable, el build continúa funcionando, pero no genera `sitemap.xml` ni fija un dominio público inventado.

## Idiomas

El español es el idioma predeterminado. Las traducciones se encuentran en:

- `src/i18n/es.ts`
- `src/i18n/en.ts`

El idioma seleccionado se conserva en `localStorage` y actualiza los metadatos, el contenido y los mensajes de WhatsApp.

## Solicitudes de viaje

El planificador no procesa pagos ni confirma reservas. Valida los datos y permite revisar la solicitud antes de abrir WhatsApp.

La integración utiliza el enlace oficial:

- `https://wa.me/5354910187`
- Teléfono: `tel:+5354910187`

El mensaje se construye automáticamente en español o inglés según el idioma activo.

## Fotografía

Las fotografías de destinos proceden de Wikimedia Commons. La información de autoría y licencia se conserva en `src/data/photos.ts`.

El sitio no presenta fotografías de otro vehículo como si fueran de la Gacela Dongfeng. Cuando se dispongan de fotografías reales y verificadas del vehículo, pueden añadirse mediante los datos de `src/data/photos.ts`.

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

Incluye metadatos bilingües, Open Graph, datos estructurados, encabezados semánticos, navegación por teclado, controles táctiles, imágenes con texto alternativo y opción de reducir movimiento.
