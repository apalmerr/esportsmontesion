# Club Deportivo Esports Montesion

Web oficial del club: **Astro + Tailwind CSS**, tres idiomas (castellano, catalán e inglés) y despliegue en **Netlify**.

- Sitio: estático, rápido y pensado para SEO y móvil.
- Carta del bar: `/carta` (URL de los QR de las mesas).
- Edición de la carta: JSON (`src/data/carta.json`) o panel visual en `/admin`.

## Desarrollo local

```bash
npm install
npm run dev
```

Abre `http://localhost:4321`.

Para probar el panel CMS en local:

```bash
npm run cms
```

y entra en `http://localhost:4321/admin` con el `local_backend` activado.

## Estructura

```
src/
  content.config.ts  # Colecciones del blog
  i18n/              # ES / CA / EN
  data/carta.json    # Carta del bar (edición fácil)
  data/media.json    # Carrusel y galerías (placeholders)
  content/blog/      # Noticias por idioma
  pages/             # Rutas ES en raíz; CA/EN en /ca y /en
  views/             # Plantillas compartidas
public/admin/        # Decap CMS (antes Netlify CMS)
netlify/edge-functions/i18n.ts  # Detección de idioma
```

Rutas principales:

| Página | ES | CA | EN |
|---|---|---|---|
| Inicio | `/` | `/ca` | `/en` |
| Servicios | `/servicios` | `/ca/servicios` | `/en/servicios` |
| Bar | `/servicios/bar` | `/ca/servicios/bar` | `/en/servicios/bar` |
| Eventos privados | `/servicios/eventos-privados` | `/ca/servicios/eventos-privados` | `/en/servicios/eventos-privados` |
| Pádel | `/servicios/padel` | `/ca/servicios/padel` | `/en/servicios/padel` |
| Fútbol sala | `/servicios/futbol-sala` | `/ca/servicios/futbol-sala` | `/en/servicios/futbol-sala` |
| Vóley | `/servicios/volley` | `/ca/servicios/volley` | `/en/servicios/volley` |
| Blog | `/blog` | `/ca/blog` | `/en/blog` |
| Contacto | `/contacto` | `/ca/contacto` | `/en/contacto` |
| Carta (QR) | `/carta` | `/carta` | `/carta` |

`/carta` es una sola URL (la de los QR). El idioma se detecta y se puede cambiar en la propia página.

## Cómo cambiar la carta sin saber código

**Opción A — Panel `/admin` (recomendada)**

1. En Netlify: activa **Identity** e **Git Gateway** (Identity → Services → Git Gateway).
2. Invita al propietario del club como usuario.
3. Entra en `https://TU-DOMINIO/admin/` (o `/admin/index.html`), edita precios o productos y publica.
4. Netlify vuelve a construir el sitio solo.

**Opción B — Archivo JSON**

Edita `src/data/carta.json`:

- `available: false` oculta el producto (sigue en la carta, atenuado).
- Cambia `price` para el precio.
- Añade un objeto en `items` para un producto nuevo (nombre en `es`, `ca` y `en`).

## Fotos y logo

Hasta que lleguen los materiales reales:

- Logo: `public/images/logo.svg` (escudo C.D.E. Montesión)
- Carrusel y galerías: `src/data/media.json` (rutas vacías = placeholder)
- Teléfono y WhatsApp: `src/data/club.json` (`phone` y `whatsapp`). Mientras estén vacíos, esos botones llevan a Contacto.
- Reserva de pista: Playtomic ya está enlazado.
- Paleta: navy, verde pista y arena (colores neutros deportivos)

Cuando tengas el logo, súbelo a `public/images/` y sustituye `logo-placeholder.svg`. La paleta de Tailwind está en `src/styles/global.css` (`@theme`).

## Despliegue en Netlify

`netlify.toml` ya define el build:

- Comando: `npm run build`
- Publicar: `dist`
- Node 22

Conecta el repositorio de GitHub a Netlify. El adaptador SSR no hace falta: el sitio es 100% estático.

Actualiza `site` en `astro.config.mjs` y el sitemap de `public/robots.txt` cuando el dominio definitivo esté listo.
