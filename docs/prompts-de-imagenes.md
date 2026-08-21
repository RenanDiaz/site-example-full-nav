# Prompts para generar las imágenes del sitio

Las 26 imágenes que hoy trae el sitio son **placeholders abstractos** (gradientes
en la paleta de la marca). Este documento trae **un prompt por imagen** para
generarlas y reemplazarlas, alineadas al look & feel definido en
`src/styles/theme.css`.

Los prompts están **en inglés** porque los generadores de imagen responden mejor
en ese idioma; las notas de encuadre y uso están en español.

> **Antes de generar, lea esto.** La página de inicio dice literalmente «Fotos
> reales de bodas, quinceañeras y eventos corporativos en Orlando y alrededores.
> **Sin banco de imágenes**» (`src/content/es.ts`, `home.gallery.intro`), y
> Nosotros presenta a una chef con nombre y apellido. Para el **demo del
> template** las imágenes generadas están bien. Para un **cliente real**, esa
> frase obliga a fotos reales del negocio: use estos prompts solo como brief
> para el fotógrafo, o cambie la copia. En particular `about-marisol.jpg` y
> `about-team.jpg` retratan personas concretas del negocio: una cara generada
> ahí es una promesa falsa.

---

## 1. Base de estilo (va en todos los prompts)

Todos los prompts de abajo ya la incluyen, pero si genera imágenes nuevas
fuera de esta lista, use este bloque como sufijo:

```
Editorial documentary photography for a family-run Latin catering business in
Orlando, Florida. Natural warm light, shot on a full-frame 35mm camera, 50mm
lens at f/2.2, shallow but honest depth of field. Warm color grade built on deep
burgundy, saffron gold, cream and warm sand; no cool blue or teal cast, no neon.
Real working service, candid rather than styled, authentic unretouched texture,
subtle film grain. No text, no lettering, no logos, no watermarks, no visible
brand names.
```

**Negativos** (si su generador los acepta como campo aparte):

```
text, letters, words, logos, watermark, signage, menus with readable type,
oversaturated HDR, cold blue or teal grade, glossy stock-photo look, plastic
skin, neon colors, cluttered frame, distorted hands, extra fingers, duplicated
cutlery, fake-looking food, cartoon, illustration, 3D render
```

**Por qué esta base.** La identidad del sitio es de papelería, no de software:
esquinas casi rectas (`--radius-card: 0.25rem`), crema y arena como fondo,
burdeos y azafrán como marca, y un cuerpo de texto serif. Una foto fría, con
azules o con brillo de stock rompe esa retícula editorial. Además **ninguna foto
lleva texto encima**, así que no hay que reservar zonas de contraste: lo que hay
que cuidar es el **recorte**.

---

## 2. Hero del inicio

**Archivo:** `src/assets/placeholders/hero-event.jpg` · **1600 × 1200 (4:3)**

Es la única foto que se recorta en dos direcciones: en escritorio ocupa la mitad
derecha a sangre (casi cuadrada, `lg:h-full`), en tablet una franja 2:1 y en
móvil 4:3. **Deje aire alrededor y no ponga nada importante en los bordes.** Es
el LCP de la página, así que también es la que más peso tiene en la primera
impresión.

```
A long wedding banquet table photographed at a slight three-quarter angle from
standing height, set for dinner at golden hour: taper candles in low glass
holders, cream linen napkins, plated main courses of mole poblano with chicken
and red rice, terracotta and cream ceramic plates, low warm centerpieces of
marigold and dried wheat. Warm string lights out of focus in the deep
background, burgundy fabric accents. The table runs diagonally through the
middle third of the frame with generous empty space on all four edges so the
image survives a square crop and a 2:1 crop. Editorial documentary photography
for a family-run Latin catering business in Orlando, Florida. Natural warm
light, full-frame 35mm camera, 50mm lens at f/2.2. Warm color grade built on
deep burgundy, saffron gold, cream and warm sand; no cool blue or teal cast.
Candid rather than styled, authentic unretouched texture, subtle film grain. No
text, no logos, no watermarks.
```

---

## 3. Nosotros

### 3.1 Retrato de la chef fundadora

**Archivo:** `src/assets/placeholders/about-marisol.jpg` · **1200 × 1500 (4:5)**
**Se muestra:** vertical 4:5 en `Story.astro`, sin recorte adicional.

```
Vertical portrait of a Latina chef in her late forties, warm brown skin, hair
tied back, wearing a plain white chef jacket with rolled sleeves and a
flour-dusted apron, standing at a stainless steel prep counter in a small
commercial kitchen, stirring a deep pot of dark mole with a wooden spoon. She is
looking down at the pot, absorbed in the work, a faint half-smile; hands and
forearms clearly visible and doing something real. Toasted chiles, sesame and
chocolate in small bowls beside her. Soft window light from the left, warm shade
in the background. Framed from mid-thigh up with headroom, subject slightly off
center. Editorial documentary photography for a family-run Latin catering
business in Orlando, Florida. Full-frame 35mm camera, 50mm lens at f/2.2. Warm
color grade built on deep burgundy, saffron gold, cream and warm sand; no cool
blue or teal cast. Authentic unretouched skin texture, subtle film grain. No
text, no logos, no watermarks.
```

### 3.2 El equipo

**Archivo:** `src/assets/placeholders/about-team.jpg` · **1400 × 933 (3:2)**
**Se muestra:** horizontal 3:2 en `TextWithImage.astro`.

```
A catering service team of six to eight people in the middle of setting up a
banquet room two hours before guests arrive: two servers in black aprons
straightening cream linen and glassware on a long table, a man in his fifties
with a clipboard pointing toward the service line, a young woman folding
napkins in the foreground. Mixed ages, all Latino, ordinary real-looking
people, working clothes rather than uniforms from a catalogue. Stacked chairs
and folded linens at the edge of the room, warm afternoon light through tall
windows. Horizontal composition, room reading left to right, no one posing for
the camera. Editorial documentary photography for a family-run Latin catering
business in Orlando, Florida. Full-frame 35mm camera, 35mm lens at f/2.8. Warm
color grade built on deep burgundy, saffron gold, cream and warm sand; no cool
blue or teal cast. Candid, authentic unretouched texture, subtle film grain. No
text, no logos, no watermarks.
```

---

## 4. Servicios (4)

**Dimensiones:** **1200 × 800 (3:2)** cada una. Se muestran 3:2 en
`ServiceDetail.astro` y en el resumen del inicio, sin recorte agresivo.

### 4.1 Bodas — `src/assets/placeholders/service-weddings.jpg`

```
A wedding reception table set for plated service, shot from a low
three-quarter angle: cream linen, taper candles, gold-rimmed glassware and a
plated course of red snapper a la veracruzana with tomato, olive and caper.
Burgundy napkins folded flat, small marigold arrangement kept low. Blurred
warm bokeh of a lit reception behind. Horizontal composition, the plate in the
near third, the table receding to the right. Editorial documentary photography
for a family-run Latin catering business in Orlando, Florida. Full-frame 35mm
camera, 50mm lens at f/2.2. Warm color grade built on deep burgundy, saffron
gold, cream and warm sand; no cool blue or teal cast. Candid rather than
styled, authentic unretouched texture, subtle film grain. No text, no logos, no
watermarks.
```

### 4.2 Quinceañeras — `src/assets/placeholders/service-quinceaneras.jpg`

```
A busy attended buffet at a quinceañera party in a rented ballroom: chafing
trays of chicken in chipotle cream, poblano rice and frijoles charros, a server
in a black apron refilling a tray with tongs, guests queueing softly out of
focus behind. Warm saffron uplighting on a sand-colored wall, burgundy table
skirting, balloons blurred in the far background. Horizontal composition, the
service line running across the lower two thirds. Editorial documentary
photography for a family-run Latin catering business in Orlando, Florida.
Full-frame 35mm camera, 35mm lens at f/2.8. Warm color grade built on deep
burgundy, saffron gold, cream and warm sand; no cool blue or teal cast. Candid,
authentic unretouched texture, subtle film grain. No text, no logos, no
watermarks.
```

### 4.3 Eventos corporativos — `src/assets/placeholders/service-corporate.jpg`

```
A corporate lunch service set up in a bright hotel meeting room: a clean line
of build-your-own rice and salad bowls with achiote chicken, carnitas and
roasted squash, six dressings in small clear jars, compostable premium
tableware stacked at the end, small unmarked cards resting beside each tray for
allergen labels. A coffee urn and glass water carafes to the right. Neat,
punctual, uncluttered; no people, or one server's hands adjusting a tray.
Horizontal composition, the service line receding to the right, warm daylight
from a window. Editorial documentary photography for a family-run Latin
catering business in Orlando, Florida. Full-frame 35mm camera, 35mm lens at
f/3.2. Warm color grade built on deep burgundy, saffron gold, cream and warm
sand; no cool blue or teal cast. Authentic unretouched texture, subtle film
grain. No text, no lettering, no logos, no watermarks.
```

### 4.4 Catering para llevar — `src/assets/placeholders/service-dropoff.jpg`

```
Disposable aluminium buffet trays of Latin food packed and ready for delivery on
a home kitchen counter: carnitas with tortillas, green enchiladas, rice and
beans, lids half off, chafing racks and fuel canisters beside them, a bundle of
plates, napkins and serving tongs stacked to the side. Domestic, honest,
no-staff simplicity — a small family gathering about to be served. Warm
afternoon light from a window on the left, cream wall, warm wood counter.
Horizontal composition, trays arranged in a shallow diagonal. Editorial
documentary photography for a family-run Latin catering business in Orlando,
Florida. Full-frame 35mm camera, 50mm lens at f/2.8. Warm color grade built on
deep burgundy, saffron gold, cream and warm sand; no cool blue or teal cast.
Authentic unretouched texture, subtle film grain. No text, no lettering, no
logos, no watermarks.
```

---

## 5. Galería (18)

**Dimensiones:** **1200 × 1500 (4:5) verticales.** Ojo: los placeholders
actuales son 1200 × 900 apaisados y la rejilla los muestra en 4:5, así que hoy
pierden los costados. **Genere estas 18 en vertical**, con el motivo centrado y
aire arriba y abajo (el lightbox muestra la foto completa a 1400 px de ancho).

Todos los prompts de esta sección terminan con el mismo cierre. Para no
repetirlo 18 veces, este es el **cierre común** — péguelo al final de cada uno:

```
Vertical 4:5 composition, subject centred with breathing room top and bottom.
Editorial documentary photography for a family-run Latin catering business in
Orlando, Florida. Natural warm light, full-frame 35mm camera, 50mm lens at
f/2.2. Warm color grade built on deep burgundy, saffron gold, cream and warm
sand; no cool blue or teal cast. Candid rather than styled, authentic
unretouched texture, subtle film grain. No text, no logos, no watermarks.
```

### Bodas

**g01 · `g01-boda-winter-park.jpg`** — Mesa larga, Winter Park
```
Looking down a long wedding table from one end: taper candles in glass holders,
cream linen napkins, gold-rimmed glassware and plated courses receding into
warm bokeh, low marigold and eucalyptus runner, burgundy chair backs on both
sides. Elegant garden-venue dining room at dusk.
```
+ cierre común.

**g02 · `g02-boda-lake-mary.jpg`** — Servicio a la mesa, Lake Mary
```
Two servers in black aprons plating dishes at a back-of-house service station
during a wedding: hands spooning sauce onto a warm plate, a row of finished
plates under warmers waiting to go out, a stack of clean plates and a ticket
board with blank cards. Fast, focused, real kitchen-pass energy, faces partly
out of frame.
```
+ cierre común.

**g03 · `g03-boda-celebration.jpg`** — Buffet de boda, Celebration
```
A wedding buffet close-up: a wide clay dish of cochinita pibil in banana leaf
with pickled red onion, a tray of red rice beside it and a covered basket of
fresh corn tortillas in the foreground, serving tongs resting on the rim. Steam
just visible, cream linen under the trays.
```
+ cierre común.

**g04 · `g04-boda-windermere.jpg`** — Mole poblano emplatado, Windermere
```
A single plated course photographed from a high three-quarter angle: mole
poblano over free-range chicken, glossy dark sauce, sesame seeds, a quenelle of
red rice and a sprig of coriander, on a cream ceramic plate with a terracotta
rim. Burgundy napkin and one candle out of focus behind.
```
+ cierre común.

**g05 · `g05-boda-orlando-loft.jpg`** — Canapés en cóctel, loft del centro
```
A server's hands holding a slate tray of Latin canapés at a cocktail hour:
ceviche in porcelain spoons, small shredded-beef empanadas, tinga tostadas and
queso fundido in tiny clay cazuelas. Exposed brick and warm pendant lights of a
downtown loft blurred behind, guests as soft shapes.
```
+ cierre común.

**g06 · `g06-boda-jardin-kissimmee.jpg`** — Cocina de campo, boda en jardín
```
A field kitchen set up behind a marquee at a garden wedding: folding prep
tables, propane burners with large pots, a cook in a white jacket checking a
pan, plastic crates of produce stacked underneath, extension cords taped down.
Late afternoon Florida light through the tent canvas, palms and oaks behind.
Honest back-of-house, not glamorous.
```
+ cierre común.

### Quinceañeras

**g07 · `g07-quince-orlando.jpg`** — Buffet de quinceañera, Orlando
```
A quinceañera buffet seen along the line: two chafing trays of protein — chicken
in chipotle cream and shredded beef — followed by poblano rice and frijoles
charros with bacon and coriander, serving spoons in place, stacked plates at the
near end. Saffron uplighting on a sand-coloured wall behind.
```
+ cierre común.

**g08 · `g08-quince-salon-dorado.jpg`** — Estación de tacos al pastor
```
A tacos al pastor station with a real vertical trompo lit from the side: a cook
slicing pork with a pineapple wedge above the spit, small bowls of coriander,
onion and three house salsas in the foreground, a warm stack of corn tortillas.
Gold-lit ballroom blurred behind, guests waiting as soft shapes.
```
+ cierre común.

**g09 · `g09-quince-mesa-postres.jpg`** — Mesa de postres
```
A dessert table for a quinceañera: mosaic gelatin cubes on a glass stand,
Neapolitan flan with caramel, churros stacked upright in cups with a jug of
cajeta, seasonal fruit in low bowls, small cake plates and forks at the front.
Cream linen with a burgundy runner, warm candlelight, a clear space at the
centre where the client's own cake would sit.
```
+ cierre común.

**g10 · `g10-quince-hacienda.jpg`** — Montaje estilo hacienda
```
A hacienda-style quinceañera setting before guests arrive: round tables with
cream linen and burgundy overlays, terracotta and talavera-pattern tableware,
low centrepieces of marigold and dried grasses in clay pots, wrought-iron
candle lanterns, rustic whitewashed walls and dark timber beams. Warm evening
light, no people.
```
+ cierre común.

### Corporativos

**g11 · `g11-corp-conferencia.jpg`** — Almuerzo de conferencia en hotel
```
Conference lunch service in a hotel ballroom foyer: a long line of covered
chafing trays with small blank card holders in front of each for allergen
labels, stacked plates and rolled cutlery at the near end, two servers in
uniform standing ready behind the line. Neutral hotel carpet and warm
downlights, punctual and orderly.
```
+ cierre común.

**g12 · `g12-corp-almuerzo-oficina.jpg`** — Almuerzo de oficina
```
Build-your-own lunch bowls laid out on a meeting-room table: base trays of rice
and salad, achiote chicken, carnitas and roasted squash, six dressings in small
clear jars, compostable bowls stacked at the end, a glass water carafe. Laptops
and notebooks pushed to the far edge of the table, bright office daylight
through a window.
```
+ cierre común.

**g13 · `g13-corp-coctel-lake-eola.jpg`** — Cóctel corporativo
```
A corporate cocktail reception: a bar top with a non-alcoholic drinks
station — glass dispensers of agua de jamaica and horchata, sliced citrus,
sparkling water bottles — and a passed tray of Latin canapés entering the frame
from the left. Guests in business casual as warm blurred shapes, downtown park
greenery and evening light through tall windows behind.
```
+ cierre común.

**g14 · `g14-corp-desayuno-ejecutivo.jpg`** — Desayuno ejecutivo
```
A Latin executive breakfast spread seen from above at a slight angle: green
chilaquiles topped with cream and onion, huevos rancheros in a small clay dish,
a platter of seasonal fruit, a basket of pan dulce and a clay jug of café de
olla with small cups. Cream linen, warm morning window light, one hand reaching
for a cup.
```
+ cierre común.

### Montajes

**g15 · `g15-montaje-mesa-larga.jpg`** — Mesa larga montada
```
A long table fully set and completely empty before guests arrive: cream linen,
china, gold-rimmed glassware, folded burgundy napkins, unlit taper candles and a
low dried-flower runner, chairs pushed in evenly. Shot down the length of the
table, quiet and still, warm late-afternoon light raking across the cloth.
```
+ cierre común.

**g16 · `g16-montaje-buffet-caliente.jpg`** — Buffet caliente
```
A hot buffet ready for service, no guests yet: stainless chafing trays on their
racks with lids open and water pans steaming, fuel canisters lit underneath,
serving spoons and tongs resting on the rims, a stack of warm plates at the near
end. Burgundy table skirting, cream linen, warm side light on the metal.
```
+ cierre común.

**g17 · `g17-montaje-estacion-taqueria.jpg`** — Estación de taquería
```
A taqueria station set up and waiting: three house salsas in small clay bowls —
green, red and a dark chile de árbol — with diced onion, chopped coriander, lime
wedges and radish, a cloth-covered basket of warm corn tortillas and an empty
comal beside it. Warm wood surface, terracotta and cream tones, shot slightly
from above.
```
+ cierre común.

**g18 · `g18-montaje-carpa-jardin.jpg`** — Carpa en jardín
```
A garden marquee at blue hour with the catering set up inside: two service
stations under warm string lights, cream linen glowing, chafing trays and
stacked plates ready, round tables with low centrepieces beyond, Florida oaks
and palms silhouetted outside the tent. Warm light inside against the cooling
sky, no guests yet.
```
+ cierre común.

---

## 6. Imagen Open Graph

**Archivo:** `public/og.jpg` · **1200 × 630**

Es la que se ve en WhatsApp, Facebook y iMessage cuando alguien comparte el
sitio. **No lleva texto** (el título lo pone la red social), y se recorta a
distintos altos según la plataforma: motivo al centro, aire arriba y abajo.

```
A wide banquet setup photographed head-on from standing height: a long table
with cream linen, lit taper candles, gold-rimmed glassware and plated Latin
dishes, warm string lights above and burgundy fabric accents, an inviting
reception room at golden hour. Symmetrical, calm, generous empty space at the
top and bottom of the frame so the image survives being cropped shorter.
Editorial documentary photography for a family-run Latin catering business in
Orlando, Florida. Natural warm light, full-frame 35mm camera, 35mm lens at
f/2.8. Warm color grade built on deep burgundy, saffron gold, cream and warm
sand; no cool blue or teal cast. Authentic unretouched texture, subtle film
grain. No text, no lettering, no logos, no watermarks.
```

---

## 7. Después de generar

1. Guarde cada archivo con **el mismo nombre** que el placeholder que reemplaza
   (los imports de `services.ts`, `gallery.ts`, `Hero.astro` y `AboutPage.astro`
   siguen funcionando sin tocar código).
2. **Galería:** genere en 1200 × 1500 (4:5), no en 4:3. Si reemplaza con 4:3, la
   rejilla recorta los costados.
3. Borre el campo `replaceWith` de la entrada en `gallery.ts` / `services.ts`
   cuando la foto ya sea definitiva: ese campo existe solo para marcar que la
   imagen es un placeholder.
4. Actualice el `alt` si la foto generada no coincide con lo que describe el
   texto actual — el alt tiene que describir la imagen que se ve, en los dos
   idiomas.
5. Corra `pnpm build`. Astro reoptimiza a WebP/AVIF y regenera los tamaños.
6. Revise que el hero aguante los tres recortes (móvil 4:3, tablet 2:1,
   escritorio casi cuadrado) antes de darlo por bueno.
