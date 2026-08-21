# Template: sitio de cinco páginas para negocios de servicio local

Sitio de ejemplo (**Sabor Auténtico Catering & Events LLC**, negocio ficticio de
catering en Orlando) que a la vez es el **template base reutilizable** para
proyectos reales del paquete de cinco páginas. Todo el contenido vive en
archivos de datos separados y la identidad visual completa es intercambiable
tocando un solo archivo CSS.

- **Stack:** Astro 7 (estático) · TypeScript estricto · Tailwind CSS 4 · Cloudflare Workers
- **Idiomas:** español en la raíz (`/`), inglés en `/en/` — con **slugs traducidos** y paridad de claves garantizada por el build
- **Páginas:** exactamente cinco (10 rutas) más un 404 bilingüe que no cuenta como página del paquete
- **Lighthouse móvil:** 99 / 100 / 100 / 100 en las cinco páginas (medido sobre el build de producción)

Las diez rutas:

| Español | Inglés |
| --- | --- |
| `/` | `/en/` |
| `/nosotros/` | `/en/about/` |
| `/servicios/` | `/en/services/` |
| `/galeria/` | `/en/gallery/` |
| `/contacto/` | `/en/contact/` |

## Correr localmente

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # astro check (tipos) + build de producción en dist/
pnpm preview    # sirve el build
```

Para probar el formulario con envío real en local, copia `.env.example` a
`.dev.vars` y rellena las variables. Sin credenciales, el endpoint responde
`missing_config` y el formulario muestra un mensaje claro (no falla en
silencio).

> **`pnpm dev` y `npx wrangler dev` leen `.dev.vars`; `astro preview` NO.** En
> preview el endpoint siempre va a responder `missing_config`, aunque las
> variables estén puestas. Para probar el formulario usa `pnpm dev`.

## ✅ Cómo crear un cliente nuevo desde este template

Todo el contenido vive en `src/content/` y la identidad visual en
`src/styles/theme.css`. **No hace falta tocar componentes ni secciones.**

1. **Clona el repo** con el nombre del cliente nuevo y crea un repo limpio:
   ```bash
   git clone <este-repo> acme-catering && cd acme-catering
   rm -rf .git && git init -b main
   ```
2. **Datos del negocio** — edita `src/content/business.ts`:
   nombre, nombre legal, dueño, año de fundación, teléfono (E.164 y formateado),
   correo, WhatsApp, dirección, coordenadas del mapa, zonas de servicio,
   horarios, redes sociales, tipos de cocina y las cifras presumibles.
   > Las cifras son una lista de `{ key, value }` y la etiqueta de cada una vive
   > en `es.ts`/`en.ts` bajo `stats`. Una cifra sin etiqueta en los dos idiomas
   > rompe el build.
3. **Textos** — edita `src/content/es.ts` (fuente de verdad) y
   `src/content/en.ts`. Si agregas o quitas una clave en un idioma y no en el
   otro, `pnpm build` falla con un error de TypeScript que señala la clave
   exacta. Eso es intencional.
4. **Meta por página** — dentro de `es.ts`/`en.ts`, en `pages.*`, hay un
   `metaTitle`, un `metaDescription` y un `ogImageAlt` **escritos a mano para
   cada página y cada idioma**. No se generan con plantilla: escríbelos. Si
   falta la meta de una página, el build falla.
5. **Servicios** — edita `src/content/services.ts`: clave de traducción, ícono,
   rango de invitados y rango de precio. El título, la descripción, qué incluye,
   el menú de muestra y el proceso van en `es.ts`/`en.ts` bajo
   `services.items`. Una clave de servicio sin traducción en ambos idiomas
   rompe el build.
6. **Testimonios** — edita `src/content/testimonials.ts` (nombre, ciudad, quién
   habla, evento y cita en ambos idiomas).
7. **Galería** — edita `src/content/gallery.ts`. Cada foto lleva `category`, y
   las categorías se derivan de `gallery.categories` en `es.ts`/`en.ts`: los
   botones del filtro se arman de ahí, así que no pueden desalinearse. Una
   categoría inventada rompe el build.
8. **Fotos** — reemplaza los placeholders. Todos los actuales son **abstractos,
   generados en la paleta de la marca**; cada entrada del contenido trae en
   `replaceWith` una foto sugerida de Unsplash con las dimensiones correctas.

   | Qué | Archivo | Dimensiones |
   | --- | --- | --- |
   | Hero del inicio | `src/assets/placeholders/hero-event.jpg` | 1600 × 1200 (4:3) |
   | Retrato de la dueña | `src/assets/placeholders/about-marisol.jpg` | 1200 × 1500 (4:5) |
   | Equipo | `src/assets/placeholders/about-team.jpg` | 1400 × 933 (3:2) |
   | Una por servicio | `src/assets/placeholders/service-*.jpg` | 1200 × 800 (3:2) |
   | Galería (18) | `src/assets/gallery/*.jpg` | 1200 × 1500 (4:5) |
   | Open Graph | `public/og.jpg` | 1200 × 630 |
   | Favicon | `public/favicon.svg` | vectorial |
   | Apple touch icon | `public/apple-touch-icon.png` | 180 × 180 |

   Astro optimiza formato (WebP/AVIF) y tamaños automáticamente; usa originales
   de buena resolución (≥1200 px de ancho). **En un negocio visual, esto no es
   opcional: con placeholders el sitio no vende.**

   Si no hay fotos del cliente todavía, `docs/prompts-de-imagenes.md` trae **un
   prompt por imagen** —las 26— alineado a esta paleta, con las notas de
   encuadre de cada una. Sirve igual como brief para el fotógrafo.

   > **Las dos que se recortan en dos direcciones.** La foto del hero ocupa la
   > mitad derecha a sangre (casi cuadrada) en escritorio y una franja 2:1 en
   > móvil, así que el motivo tiene que aguantar los dos recortes: deja aire
   > alrededor y no pongas nada importante en los bordes. Las de la galería se
   > muestran en vertical 4:5; una foto apaisada 4:3 pierde los costados.
   > **Ninguna lleva texto encima**, así que no hay que preocuparse por el
   > contraste sobre la imagen.
9. **Paleta y tipografía** — edita **solo** `src/styles/theme.css`: colores,
   fuentes, escala tipográfica, espaciado y radios. El sitio entero cambia de
   identidad. Verifica el contraste AA (4.5:1 texto normal) — por ejemplo con
   <https://webaim.org/resources/contrastchecker/> — y actualiza los números
   documentados en el encabezado del archivo.
   Si cambias de fuentes, instala los paquetes `@fontsource-variable/*` nuevos y
   actualiza los imports y los `preload` en `src/layouts/BaseLayout.astro`.
   > **El único color que hay que cambiar en dos lugares** es el
   > `<meta name="theme-color">` de `src/layouts/BaseLayout.astro`: el navegador
   > necesita el valor en el HTML para pintar su barra antes de leer el CSS.
   > Debe coincidir con `--color-primary`.
10. **Dominio** — cambia `SITE` en `astro.config.ts` y el `name` en
    `wrangler.jsonc`. De `SITE` salen canonical, hreflang, Open Graph, JSON-LD,
    `sitemap.xml` y `robots.txt`: es un solo lugar.
11. **Verifica**: `pnpm build` debe salir sin errores ni warnings. Revisa los dos
    idiomas, el cambio de idioma desde cada página, el filtro de la galería, el
    formulario y el mapa en `pnpm preview`.
12. **Deploy** — ver la sección de Cloudflare.

### Qué archivo tocar para cada cosa

| Cambiar… | Archivo |
| --- | --- |
| Colores, fuentes, escala, espaciado | `src/styles/theme.css` |
| Teléfono, dirección, horarios, redes, cifras | `src/content/business.ts` |
| Textos ES / EN | `src/content/es.ts` / `src/content/en.ts` |
| Meta de cada página | `pages.*` en `es.ts` / `en.ts` |
| Servicios (datos) | `src/content/services.ts` |
| Servicios (texto, menús, proceso) | `services.items` en `es.ts` / `en.ts` |
| Testimonios | `src/content/testimonials.ts` |
| Galería, categorías y alt text | `src/content/gallery.ts` + `gallery.categories` en es/en |
| Rutas y slugs traducidos | `routes` en `src/i18n.ts` |
| Dominio público | `SITE` en `astro.config.ts` |
| Nombre del Worker | `wrangler.jsonc` |

## Cómo agregar o quitar una página

**Vendemos hasta cinco páginas.** El demo crea expectativa: si muestra más, el
cliente lo va a esperar. Agrega una sexta solo si la vendiste.

Para **agregar** una página (ejemplo: `preguntas` / `faq`):

1. `src/i18n.ts` → agrega la entrada a `routes` con el slug en los dos idiomas,
   y la clave a `navOrder` en la posición donde deba salir en el menú.
2. `es.ts` y `en.ts` → agrega `pages.faq` con `metaTitle`, `metaDescription` y
   `ogImageAlt`, y `nav.faq` con la etiqueta del menú. **Si te olvidas de esto,
   el build falla**: hay una aserción que exige que las claves de `pages`
   coincidan exactamente con las de `routes`.
3. `src/templates/FaqPage.astro` → el cuerpo de la página, que recibe `locale` y
   reparte contenido a las secciones.
4. `src/pages/preguntas.astro` y `src/pages/en/faq.astro` → tres líneas cada uno,
   solo pasan el locale.

El menú, las migas de pan, el canonical, los hreflang y el `sitemap.xml` se
actualizan solos: todos salen de `routes`.

Para **quitar** una página, deshaz esos cuatro pasos. Si borras la entrada de
`routes` pero dejas la meta en `es.ts`/`en.ts`, el build falla y te dice cuál
sobra.

## Variables de entorno

El formulario envía correo vía [Resend](https://resend.com) desde un endpoint
que corre en Cloudflare (`src/pages/api/contact.ts`). Nunca pongas credenciales
en el código — ver `.env.example`:

| Variable | Qué es |
| --- | --- |
| `RESEND_API_KEY` | API key de Resend |
| `CONTACT_TO_EMAIL` | Inbox del negocio donde llegan las solicitudes |
| `CONTACT_FROM_EMAIL` | Remitente verificado en Resend (`onboarding@resend.dev` para pruebas) |

- **Local:** en `.dev.vars` (ignorado por git).
- **Producción:** secretos del Worker — `npx wrangler secret put RESEND_API_KEY`
  (repite por variable) o en el dashboard de Cloudflare → Workers → Settings →
  Variables and Secrets.

Sin `RESEND_API_KEY` o sin `CONTACT_TO_EMAIL`, el endpoint responde `503` con
`missing_config` y el formulario muestra el mensaje de configuración faltante.
Nunca falla en silencio.

## Deploy en Cloudflare

Cloudflare consolidó los sitios estáticos en **Workers con static assets** (el
camino que hoy recomienda para Astro). El adaptador `@astrojs/cloudflare` genera
todo; `wrangler.jsonc` define el nombre y las URLs.

> **El nombre en `wrangler.jsonc` debe ser el mismo del Worker en el dashboard.**
> Si no coincide, `wrangler deploy` crea un Worker nuevo aparte en vez de
> actualizar el existente.

**Opción A — conectado a GitHub (recomendado):** Cloudflare dashboard →
Workers & Pages → Create → Workers → *Import a repository* → elige este repo.

- Build command: `pnpm build`
- Deploy command: `npx wrangler deploy`
- Agrega los tres secretos y haz push a `main`: cada push despliega.

**Opción B — manual desde tu máquina:**

```bash
npx wrangler login
pnpm deploy        # astro check + build + wrangler deploy
```

### Si el deploy falla con «a namespace with this account ID and title already exists»

```
Provisioning SESSION (KV Namespace)...
🌀 Creating new KV Namespace "site-example-full-nav-session"...
✘ [ERROR] A request to the Cloudflare API (…/storage/kv/namespaces) failed.
  a namespace with this account ID and title already exists [code: 10014]
```

`@astrojs/cloudflare` activa las sesiones de Astro por defecto y, para
guardarlas, agrega al `wrangler.json` generado un binding KV `SESSION` **sin
`id`**. Un binding sin `id` dispara el aprovisionamiento automático de wrangler:
en un entorno no interactivo (el build de Cloudflare, CI) crea el namespace
`<nombre-del-worker>-session` sin preguntar. La primera vez funciona, pero el
`id` queda solo en Cloudflare y no en el repo, así que el siguiente deploy
vuelve a intentar crearlo con el mismo nombre y la API responde `10014`. Sin
tocar nada, todos los deploys siguientes fallan igual.

Este repo lo evita con `session: false` en `astro.config.ts`: el sitio no usa
`Astro.session` en ninguna página ni en el endpoint del formulario, así que no
se genera el binding y no hay nada que aprovisionar. Borra el namespace que
quedó huérfano de un intento anterior en el dashboard → **Storage & Databases**
→ **KV** (o con `npx wrangler kv namespace delete site-example-full-nav-session`;
`npx wrangler kv namespace list` los muestra todos).

Si algún día el sitio sí necesita sesiones, no basta con quitar `session: false`:
hay que crear el namespace una vez y fijar su `id` en `wrangler.jsonc` para que
wrangler lo reutilice en vez de crearlo en cada deploy.

```jsonc
"kv_namespaces": [{ "binding": "SESSION", "id": "<id-del-namespace>" }]
```

### Si el deploy sale bien pero no aparece ningún enlace

El dashboard muestra `No URLs enabled` y, en *Domains and routes*, `workers.dev
Disabled`. Cloudflare ya no habilita el subdominio `*.workers.dev` por defecto:
un Worker puede desplegarse correctamente y quedar sin ninguna URL pública.

Este repo lo activa desde el código con `"workers_dev": true` en
`wrangler.jsonc`, que aplica en el siguiente deploy. Para activarlo de una vez
sin redesplegar: Worker → **Settings** → **Domains & Routes** → `workers.dev` →
**Enable**.

Tras el primer deploy, verifica en producción: las 10 rutas, el cambio de idioma
desde cada una de las cinco páginas, el filtro de la galería, el formulario
(debe llegar el correo), el mapa, `robots.txt` y `sitemap.xml`.

## Arquitectura (por qué está hecho así)

- **Contenido ≠ markup.** Las secciones (`src/sections/`) reciben sus datos por
  props y no leen los archivos de contenido; la plantilla de cada página
  (`src/templates/`) es la única que importa de `src/content/`. Por eso las
  secciones se reordenan y se reutilizan entre páginas y entre clientes.
- **Una sola tabla de rutas.** `routes` en `src/i18n.ts` manda sobre el menú, el
  selector de idioma, el canonical, los hreflang, las migas y el sitemap. Con
  slugs traducidos, el selector de idioma es lo que más fácil se rompe: aquí no
  hay un segundo lugar donde pueda quedar desalineado.
- **Paridad ES/EN por tipos.** `en.ts` se declara con el tipo derivado de
  `es.ts` (`DeepMessages`), y `pnpm build` corre `astro check`: clave faltante o
  sobrante = build roto. Los arrays son tuplas: también se exige el mismo número
  de párrafos y de pasos. Además hay tres candados más: cada página tiene que
  tener meta propias en ambos idiomas, cada servicio su texto, y cada categoría
  de galería su nombre.
- **Retícula editorial.** El diseño se apoya en un filete de 1px y un número de
  sección colgado en su propia columna (`SectionHeading`), no en tarjetas
  flotando sobre el fondo. El hero es partido —texto sobre crema a la izquierda,
  foto a sangre a la derecha— así que **ninguna foto lleva texto encima** y el
  contraste no depende de qué imagen suba el cliente.
- **Sin framework de UI.** El menú móvil, el filtro de la galería, el lightbox,
  el mapa diferido y el formulario son Web Components pequeños; el resto es HTML
  estático. Por eso el sitio carga en menos de un segundo.
- **Solo `/api/contact` corre en servidor**; todo lo demás se prerenderiza.
- **El filtro de la galería no navega.** Oculta y muestra en el sitio y
  actualiza la URL con `replaceState`, así que `/galeria/?cat=weddings` se puede
  compartir y el botón "atrás" sale de la galería en lugar de recorrer cinco
  estados de filtro. Sin JavaScript se ven las 18 fotos.
- **El mapa se carga al clic** (facade): cero JavaScript de Google en la carga
  inicial y sin rastrear al visitante.
- **Fuentes locales** (`@fontsource-variable`) con preload — nada de Google Fonts.
- **CSS en línea.** `inlineStylesheets: 'always'`: el sitio tiene una sola hoja
  de ~8 KB y era la única petición que bloqueaba el render.

```
src/
  content/            ← TODO el contenido editable
    business.ts         datos del negocio
    es.ts / en.ts       textos y meta por página (paridad garantizada)
    services.ts         servicios (clave, ícono, invitados, rango de precio)
    testimonials.ts     testimonios
    gallery.ts          galería con categoría y alt en ambos idiomas
    types.ts            interfaces compartidas
  styles/
    theme.css         ← paleta, tipografía y escala (identidad completa)
    global.css          estilos base + el detalle de firma (.menu-row)
  i18n.ts               tabla de rutas y helpers de idioma
  format.ts             invitados y precios → texto de cada idioma
  templates/            el cuerpo de cada una de las 5 páginas
  sections/             Hero, ServicesSummary, TrustStrip, GalleryPreview,
                        Testimonials, FinalCTA, PageHeader, Story,
                        TextWithImage, ValueGrid, ServiceDetail,
                        ServiceJumpNav, GalleryGrid, ContactSection
  components/           header, footer, form, mapa, íconos, migas…
  layouts/              BaseLayout (SEO, hreflang, JSON-LD, fuentes)
  pages/                las 10 rutas, 404, api/contact, sitemap.xml, robots.txt
```

## Relación con el template de una página

Este repo y el template del paquete de una página
(`RenanDiaz/site-example`) son **independientes**: no comparten código, se
mantienen por separado. Pero comparten convenciones a propósito, para que un
arreglo se pueda portar copiando un archivo en lugar de traduciéndolo.

**Idéntico en los dos** (se porta copiando):

| Archivo / cosa | Nota |
| --- | --- |
| `src/pages/api/contact.ts` | Misma ruta y misma forma de payload. Aquí el tipo de evento viaja en `service`, el mismo campo que allá, y solo se agregan `eventDate` y `guests`. |
| `.env.example`, nombres de variables | `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` |
| Nombres de los tokens de `theme.css` | `--color-primary`, `--color-accent`, `--color-surface`, `--color-text`… Una paleta se puede mover de un repo al otro. |
| `LocalizedText`, `DeepMessages`, `Locale`, `Address`, `OpeningHours`, `SocialLink` | En `src/content/types.ts` |
| Nombres y ubicación de los archivos de contenido | `business.ts`, `es.ts`, `en.ts`, `services.ts`, `testimonials.ts`, `gallery.ts`, `types.ts` |
| `useTranslations`, `lt`, `localeHome`, `localeTag`, `locales`, `defaultLocale` | Mismas firmas en `src/i18n.ts` |
| `Icon.astro`, `MapEmbed.astro`, `WhatsAppButton.astro`, `MobileCTABar.astro` | Misma API |
| `SectionHeading.astro` | **Misma API (más `level`), maquetación distinta a propósito.** Se portan los arreglos de lógica, no el marcado — ver "Lo que es distinto a propósito". |
| Scripts de `package.json`, `.gitignore`, `tsconfig.json`, `wrangler.jsonc` | Iguales |

**Solo aquí** (no existe allá porque un one-page no lo necesita):

- `routes` / `path` / `altPath` / `PageKey` / `navOrder` / `fill` en `src/i18n.ts`
- `src/templates/` — el cuerpo de cada página (allá es un solo `components/Landing.astro`)
- `pages.*` (meta por página), `Exact`, `Stat`, `Service.guests`/`priceRange`, `GalleryImage.category`
- `sitemap.xml` y `robots.txt` generados (`src/pages/`), migas de pan, filtro de galería
- `src/format.ts`

**Lo que es distinto a propósito** (no se porta de un lado al otro):

Los dos repos comparten convenciones de código, pero **no deben verse igual**:
son dos sitios de ejemplo públicos y un cliente que mire los dos tiene que ver
dos diseños, no el mismo con otra paleta. La diferencia no puede vivir solo en
`theme.css`, porque esos valores son justamente lo primero que se cambia al
arrancar un cliente. Vive en la composición:

| Pieza | Aquí | En el one-page |
| --- | --- | --- |
| Hero | **Partido**: texto sobre crema en la mitad izquierda, foto a sangre en la derecha, sin velo. Las cifras salen a una franja propia debajo. | Foto a sangre con velo degradado y todo el texto encima. |
| `SectionHeading` | Filete de 1px que cruza el ancho y número de sección **colgado en una columna lateral**. | Número inline dentro del kicker, sin filete. |
| Galería | Recortes verticales **4:5**, pie de foto debajo de la imagen sobre un filete, y en el inicio la columna del medio desplazada hacia abajo. | Rejilla 4:3 con el pie en blanco sobre un degradado encima de la foto. |
| Servicios | Fila tipo carta de restaurante (`.menu-row`). | Rejilla de tarjetas con ícono. |
| Tipografía | Display grotesca + cuerpo serif. | Display serif + cuerpo sans. |

Si arreglas un bug en una de estas piezas, pórtalo **traduciéndolo**, no
copiando el archivo.

**Lo que hay que portar a mano cuando se arregla algo:**

Al copiar un archivo entre repos, revisa esto:

1. **`sitemap.xml`.** Allá se genera con `@astrojs/sitemap`; aquí está escrito a
   mano en `src/pages/sitemap.xml.ts`. No se puede copiar la solución de un lado
   al otro: la integración construye los `alternate` reemplazando el prefijo de
   idioma, y con **slugs traducidos** eso genera rutas inexistentes
   (`/en/nosotros/`). Allá la integración está bien porque las dos rutas son `/`
   y `/en/`.
2. **`yearsInBusiness()`** (aquí en `business.ts`). **No se puede llamar en el
   nivel superior de un módulo.** Al prerenderizar con el adaptador de
   Cloudflare (workerd), el reloj está en epoch mientras se evalúan los módulos,
   así que `getFullYear()` devuelve 1970 y la cifra sale negativa. Aquí se llama
   desde un getter, que se evalúa al renderizar. Allá el cálculo vive dentro de
   los componentes, que es igual de correcto.
3. **`robots.txt`.** Aquí se genera desde `SITE`. Allá está a mano en `public/` y
   **el enlace del sitemap apunta a un dominio que no existe** — vale la pena
   portar el archivo generado.
4. **Props de las secciones.** Allá las secciones reciben solo `{ locale }` y
   leen el contenido global; aquí reciben además sus datos por props. Al copiar
   una sección de allá para acá hay que subir los imports a la plantilla de la
   página (y al revés, bajarlos).
5. **`inlineStylesheets: 'always'`** en `astro.config.ts`. Aquí subió el
   rendimiento del inicio de 93 a 99. Allá no está: vale medirlo antes de
   ponerlo, porque un one-page tiene otro perfil.
6. **Etiqueta de la calificación.** Aquí `a11y.ratingLabel` lleva un
   placeholder `{rating}` y se resuelve con `fill()`, en lugar de un texto fijo
   de "5 de 5 estrellas". Es una mejora pequeña que conviene tener en los dos.
