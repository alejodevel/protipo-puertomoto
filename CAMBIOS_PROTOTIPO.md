# Puerto Moto: cambios al prototipo (v2 y v3, 17 dic 2026)

Registro para el chat que construye el tema WordPress con `/sitio-wordpress-tema-propio`. Resume qué cambió en el prototipo, dónde están los archivos y qué debe replicar el tema.

## 1. Fotos de catálogo (58 de 58)

- **Ubicación:** `fuente/img/motos/<ID>.webp` (lado mayor de 1400 px, fondo transparente, recortada con un margen del 4 %) y `fuente/img/motos/<ID>-sm.webp` (720 px, para tarjetas). El build las copia a `docs/img/motos/`.
- **Origen:** solo material oficial del fabricante o de su importador, sin marcas de agua de terceros. Se eligió el modelo y año más recientes publicados. Ninguna foto viene de tiendas de la competencia.
  | Marca | Fuente |
  |---|---|
  | Bajaj | bajajauto.com/es-cl (vistas 360° oficiales). La NS 125 viene de la ficha LatAm (es-gt), porque no está en el sitio chileno |
  | Euromot, Haojue | euromot.cl, haojue.cl |
  | Lifan | lifan.cl |
  | Loncin | loncin.cl; la XWOLF 300 viene de loncinorv.co.uk |
  | QJ Motor | procircuit.cl (importador oficial en Chile) |
  | Kove | kovemoto.com (fábrica; no hay sitio chileno) |
  | Zontes | zontes.eu (MY26), zontesmexico.com y bikeup.uy (distribuidores oficiales; imoto.cl bloquea el acceso automático) |
  | Keeway | keeway.com/cl-es |
- **Fondo:** se quitó con rembg (modelo isnet-general-use) cuando la foto original no traía transparencia.
- **Detalle por moto:** `fotos_manifest.csv` (UTF-8 con BOM, se abre bien en Excel). Trae la URL de origen, la resolución original y final, la confianza de coincidencia y observaciones.
- **MOTO-045** usa la misma foto que MOTO-011 (XWOLF 700L duplicada).

### Fuentes de las 2 últimas (agregadas el 17 dic)
| ID | Modelo | Fuente |
|---|---|---|
| MOTO-004 | Zontes ZT 200 G1 | bikeup.uy (concesionario y servicio oficial Zontes en Uruguay). Es la única foto en alta: gris, vista 3/4 frontal |
| MOTO-043 | Loncin XWOLF 300 | loncinorv.co.uk (importador Loncin en el Reino Unido). Versión europea L7e, naranja |

El marcador "Foto próximamente" (`.soon`) sigue en el código como respaldo para modelos nuevos que se agreguen sin foto.

### Para confirmar con el cliente
- **Loncin (9 modelos):** loncin.cl solo publica fotos de 677×365 px, así que se ven bien en tarjetas pero no en grande. Conviene pedir las originales.
- **Euromot ADV 300 y ADV 350:** el original mide unos 576 px.
- **MOTO-006, Dominar 400 ADV:** se usó la Dominar 400 del sitio de Bajaj Chile. Hay que confirmar si la unidad que vende Puerto Moto lleva parabrisas, defensas y parrilla, como dice la descripción.
- **MOTO-029, QJ SRT 550 X:** Procircuit no publica una "550 X". Se usó la SRT 550 SX sin maletas, y la descripción del catálogo también corresponde a la 550 SX. Hay que confirmar si son la misma moto.
- **MOTO-017, Kove 450 Rally:** el fabricante tiene las versiones EX y RE. Se usó la EX.

## 2. Fotos ambientales y renders

**Ubicación:** `fuente/img/foto/<nombre>-{800,1600,2400}.webp`, en tamaños responsive. Los originales en JPG están en `recursos/fotos-sur-originales/` y `recursos/renders-canva/`. Todo queda en la carpeta del proyecto, así que no hace falta entrar a Canva.

| Nombre | Uso | Origen y licencia |
|---|---|---|
| hero-ruta | Fondo del hero de la home y cabeceras de marca/tipo | Carretera Austral, Cerro Castillo. Manxuc, CC BY-SA 4.0 (Wikimedia) |
| sur-bosque | Cabecera del catálogo | Bosque nativo en la Carretera Austral. Manuel Cañón P., CC BY-SA 3.0 |
| sur-amanecer | Galería "Hecho para el sur" | Amanecer en Puerto Montt. Samueltroncoso, CC BY-SA 3.0 |
| sur-rio | Galería | Río Baker. M M from Switzerland, CC BY-SA 2.0 |
| sur-lago | Galería | Lago General Carrera. M M from Switzerland, CC BY-SA 2.0 |
| pm-bahia | Galería y cabecera de Contacto | Volcán Calbuco desde Puerto Montt. Federico Mata, CC BY 3.0 |
| render-entrega | Panel y cabecera de Financiamiento | **Render IA** (Canva), sin marcas. Referencial |
| render-taller | Panel y cabecera de Servicio técnico | **Render IA** (Canva), sin marcas. Referencial |

> **Obligatorio en WordPress:** las licencias CC exigen atribución. El prototipo trae una página `/creditos/` con autor, licencia y enlace, y un enlace "Créditos de imágenes" en el pie. El tema tiene que mantenerlos.
> Los renders IA son referenciales. Lo ideal es reemplazarlos por fotos reales del taller y de entregas de Puerto Moto.

## 3. Cambios de diseño y funcionalidad

| Dónde | Cambio | Clases CSS |
|---|---|---|
| Hero (home) | Foto real de ruta austral detrás de las motos destacadas, con degradado oscuro y un zoom lento (Ken Burns) | `.hero__photo`, `.hero__bg` (degradado ahora semitransparente) |
| Home, nueva sección | **"Hecho para el sur"**: galería de 4 fotos con pie (Puerto Montt, Carretera Austral, Aysén, Los Lagos y Chiloé), entre "Casi dos décadas" y los paneles | `.rutas`, `.rutas__g`, `.ru`, `.ru--xl`, `.ru--w` |
| Paneles Financiamiento / Servicio | Con render (en v3 pasó a foto arriba y texto abajo, ver sección 6) | `.pan--img`, `.pan__bg` |
| Cabeceras interiores | Foto de fondo en Catálogo, Marca, Tipo, Financiamiento, Servicio técnico y Contacto | `.ph--img`, `.ph__bg` |
| Tarjetas y ficha | Moto sin foto: muestra marca + "Foto próximamente" en vez de un hueco | `.soon` |
| Nueva página | `/creditos/`: créditos y licencias de las imágenes | `.cred` |
| Navegación | Transiciones suaves entre páginas (View Transitions API, solo CSS; se desactiva con `prefers-reduced-motion`) | `@view-transition` |

## 4. Rendimiento y SEO

- **Tarjetas:** `srcset` con 720w y 1400w más `sizes`. En móvil se descarga la miniatura de unos 60 KB en vez de la foto de 1400 px.
- **Fotos ambientales:** `srcset` de 800/1600/2400w. Todas son `loading="lazy"`, salvo el hero y las cabeceras.
- **Ficha:** la foto principal lleva `fetchpriority="high"` y `srcset`.
- **Schema `Product.image` y `og:image`:** solo se emiten si la foto existe, para no apuntar a archivos inexistentes.
- **Build (`fuente/build.js`):** vacía `docs/` en vez de borrarla, porque en Windows fallaba si un servidor local la tenía abierta.

**Sugerencias para el tema WP:**
- Registrar tamaños `moto-card` (720) y `moto-full` (1400) y usar `wp_get_attachment_image()` para que WP genere el `srcset`.
- En el importador de contenido, enlazar `fuente/img/motos/<ID>.webp` como imagen destacada de cada moto (campo Pods) usando el `id` de `datos.json`.

## 5. Archivos tocados

- `fuente/build.js`: helpers `HAS`, `sm`, `soon`, `foto` y `CREDITOS`; tarjetas, ficha, hero, sección "rutas", paneles, cabeceras, página de créditos y el cambio en el vaciado de `docs/`.
- `fuente/styles.css`: nuevo bloque al final ("v2 (dic 2026)") y el degradado del `.hero__bg`.
- `fuente/img/motos/` (112 archivos) y `fuente/img/foto/` (21 archivos), nuevos.
- `fotos_manifest.csv`, `recursos/` (originales, fuera del build) y este archivo, nuevos.
- `fuente/main.js`: sin cambios.

Para regenerar: `node fuente/build.js` → `docs/` (GitHub Pages, carpeta `/docs`).

---

## 6. v3 (17 dic 2026): revisión del cliente

### 6.1 Información nueva del Drive
Fuente: Drive Volantín > `Puertomoto` > `Textos e Información` (`Datos e Información.pdf`, `Servicio Técnico Garantías y Envíos.pdf`, `Reseña Corporativa.pdf`) y `Manual de Marca/Manual de Marca.pdf`.

| Dato | Dónde se usa |
|---|---|
| Horario: lunes a viernes, 9:30 a 18:00 | Home (Visítanos), Contacto, Servicio técnico, footer, schema `openingHoursSpecification` |
| Instagram @puertomoto | Home, Contacto, footer, schema `sameAs` |
| Financiamiento: tarjetas de crédito y crédito **Autofin** | Página Financiamiento, paneles del home, franja de confianza, ficha |
| Requisitos Autofin: sin DICOM, 1 año de antigüedad laboral, mayor de 21, pie de 30% a 40%; enviar nombre completo y RUT | Verificador interactivo, pasos, formulario (ahora pide RUT y pie), FAQ |
| Taller propio: mantenciones por kilometraje y reparaciones en general | Servicio técnico, home, ficha |
| Garantía: según marca; en la mayoría, 2 años o 20.000 km (lo que ocurra primero); vigente con el plan de mantenciones al día | Servicio técnico (bloque `#garantia`), home, ficha, FAQ |
| Política de cambios: indumentaria/accesorios sin uso + boleta; cascos con política más estricta (sin uso, mica del visor, manuales, accesorios, boleta) | Servicio técnico (`#cambios`), FAQ |
| Envíos con **Transportes C.P.**, por pagar, valor según tarifa y distancia | Servicio técnico (`#envios`), ficha, FAQ |

Constantes en `build.js`: `HORARIO`, `IG`, `IGH`, `GARANTIA`, `TRANSPORTE`. En el tema deberían ser opciones editables (página de ajustes o Pods).

### 6.2 Diseño
| Cambio | Detalle | Clases / variables |
|---|---|---|
| Margen lateral en PC | `--maxw` 1320 → **1600 px** y `--pad` `clamp(16px,3vw,48px)`. A 1600 px el margen izquierdo baja de ~200 a 48 px. **El tema debe usar estos valores.** | `:root` |
| Botón Estilo | Pasó del borde inferior izquierdo a una pestaña vertical en el borde derecho. **Es solo del prototipo: no va en el tema.** | `.sty-b`, `.sty` |
| Logo header | 50 → **80 px** de alto (header de 94 px; 70 px en móvil, logo 56 px) | `--hh`, `.hd__logo img` |
| Logo footer | 84 → **110–140 px** | `.ft__logo` |
| Menú móvil transparente | Causa: `backdrop-filter` en `.hd` convierte al header en el bloque contenedor del menú `position:fixed`, que quedaba con altura negativa. Fix: el fondo y el blur pasan a `.hd::before`. **Replicar en el tema.** | `.hd`, `.hd::before` |
| Hero sin textos sobre la moto | Texto y moto en columnas separadas; la etiqueta (marca, modelo, precio) va debajo de la moto. Se eliminó el texto fantasma con el modelo. Los puntos del slider van bajo los botones. | `.hero__grid`, `.hero__stage`, `.sl`, `.sl__tag`, `.hero__dots` |
| Titular del hero | Más liviano y pequeño: `clamp(36px,5.2vw,84px)`, "contigo" a peso 500 (antes 118 px y 600) | `.hero h1` |
| Banda "¿Listo para moverte?" | Mucho más delgada (padding 14–20 px), con subtítulo | `.band` |
| Marquee de marcas | De rojo a oscuro con rombos rojos, para bajar la cantidad de rojo | `.mq` |
| Franja de confianza (nueva) | Bajo el marquee: garantía, taller propio, crédito Autofin, despachos | `.trust` |
| Paneles del home | Render arriba y texto abajo (antes el texto iba sobre el render) | `.pan__ph`, `.pan__b` |
| "Hecho para el sur" | Leyendas en barra sólida bajo cada foto (antes sobre la foto) | `.ru figcaption` |
| Cabeceras interiores | Foto a la derecha con fundido; el texto queda sobre fondo sólido. En móvil la foto va arriba y el texto debajo. | `.ph--img`, `.ph__bg` |
| Cabeceras de Catálogo, Marca y Tipo | En vez de paisaje, motos reales del catálogo a la derecha con brillo rojo: Catálogo muestra 3 (QJ SRK 25 R al frente, Zontes ZT 703 F y Bajaj Pulsar NS 400Z detrás, oscurecidas); Marca y Tipo muestran 2 de esa marca o tipo, priorizando las de la vitrina (`pickMotos`). Sin texto encima; en móvil las motos van arriba. En el tema: usar la imagen destacada de 2–3 motos de la taxonomía. | `.ph--motos`, `.ph__motos`, `.ph__m--0/1/2` |
| Tarjetas | La foto baja un poco para que "Comparar" no la tape | `.card__ph img` |
| Vitrina en móvil | Pestañas en una sola línea con deslizamiento | `.tabs` |

### 6.3 Estilos nuevos (para elegir en el prototipo)
- **Paletas nuevas:** `grafito` (oscuro gris azulado, tarjetas #22262B) y `niebla` (claro cálido #EEECE8, banda negra).
- **Rojo (selector nuevo, independiente de la paleta):** `marca` #D9232E (manual), `mat` matizado #C42B32 y `pro` profundo #A6242B. Al elegir paleta se aplica su rojo sugerido: Grafito → matizado, Niebla → profundo, las tres anteriores → marca. Ojo: el manual pide no cambiar los colores corporativos; si eligen un rojo matizado, conviene que el cliente lo apruebe.
- **Tipografías nuevas:** `barlow` (títulos en Barlow Condensed, texto en Barlow; deportiva) y `archivo` (Archivo con títulos expandidos al 118%; robusta).
- Todo funciona con variables: `--acc`, `--acc-d`, `--acc-rgb` (los `rgba()` rojos ahora usan `--acc-rgb`), `--band`, `--f` (texto), `--fh` (títulos), `--wh`/`--hb` (pesos de títulos), `--hls` (espaciado), `--hst` (ancho de títulos).
- En el tema se carga **solo** la combinación elegida (el prototipo carga las 5 familias para poder compararlas).

### 6.4 Textos (copy)
Reescritos con tono más comercial y local, cuidando SEO (palabras clave: motos nuevas, Puerto Montt, crédito Autofin, taller, garantía, despacho al sur). Solo se usan datos del Drive; no se inventaron tasas, plazos ni promociones.
- Home: hero ("Urbanas para la ciudad, adventure para el ripio y deportivas para las curvas…"), vitrina "Tu próxima moto está acá", buscador "¿Cómo ruedas tú?", cifras (la 4ª ahora es "2 años de garantía"), "Hecho para rodar en el sur", paneles "Estrénala con crédito Autofin" y "Taller propio en Puerto Montt", "Ven a verlas en persona".
- Meta descripciones de home, catálogo, fichas, financiamiento y servicio técnico, actualizadas con Autofin, garantía y despachos.
- Ficha: botón "Financiar con Autofin", línea "tu pie parte en $X (30%)" y 4 beneficios (garantía, taller, crédito, despacho).

### 6.5 Funciones nuevas
- **Financiamiento:** tarjetas "Dos formas de pagar"; **verificador de requisitos Autofin** (4 casillas; con las 4 marcadas aparece el botón para enviar nombre y RUT por WhatsApp); **calculadora de pie** (eliges la moto y muestra el 30% y el 40%, redondeado a miles); formulario con RUT y pie; FAQ.
- **Servicio técnico** (h1 "Servicio técnico, garantía y envíos"): servicios, bloque de garantía con anclas `#garantia`, `#cambios` y `#envios`, formulario con kilometraje, FAQ.
- **Schema:** `FAQPage` en Financiamiento y Servicio técnico; `MotorcycleDealer` con horario, `paymentAccepted`, `sameAs` y más ciudades en `areaServed`.
- Íconos nuevos: `truck`, `ig`, `helmet`.

### 6.6 Archivos tocados en v3
- `fuente/build.js`: constantes del Drive, íconos, layout (logo, banda, footer, panel de estilo), schema, `faqSchema`/`faqHtml`, home, catálogo, fichas, financiamiento, servicio técnico y contacto.
- `fuente/styles.css`: variables y paletas al inicio, header, hero, marquee, `.trust`, banda, footer, panel de estilo, responsive, bloque v2 reescrito (cabeceras, paneles, rutas) y bloque nuevo "v3" al final.
- `fuente/main.js`: panel de estilo (paleta + rojo + tipografía), verificador Autofin y calculadora de pie.
