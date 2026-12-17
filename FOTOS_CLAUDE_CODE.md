# Fotos de las motos — prompt para Claude Code (en tu PC, con red libre)

Contexto: el proyecto tiene `fuente/datos.json` con 58 motos (campos `id`, `marca`, `modelo`, `cc`, `tipo`, `img`).
Cada moto espera su foto en `docs/img/motos/<ID>.webp` (ej. `MOTO-026.webp`) y también en `fuente/img/motos/` (el build copia `fuente/img` a `docs/img`).

Tarea:
1. Para cada moto, busca la foto oficial en el sitio del importador/fabricante de la marca (Bajaj, Euromot, Haojue, Kove, Lifan, Loncin, QJ Motor, Zontes, Keeway en Chile). Prioriza vistas laterales 3/4, color neutro o rojo/negro, ≥1200 px de ancho. No uses fotos de tiendas competidoras ni marcas de agua de terceros.
2. Descarga, quita el fondo (rembg) y exporta WebP con transparencia, lado mayor 1400 px, calidad 85.
3. Genera `fotos_manifest.csv`: id, modelo, url_origen, resolución_original, confianza_coincidencia (alta/media/baja), observaciones.
4. Modelos duplicados: MOTO-011 y MOTO-045 (XWOLF 700L) usan la misma foto.
5. Lista las motos sin foto confiable para pedir material de prensa al importador.
6. Ejecuta `node fuente/build.js` y revisa `docs/` con un servidor local.

## Estado (17 dic 2026)
Hecho: 58 de 58 fotos (ver `fotos_manifest.csv`). Detalles en `CAMBIOS_PROTOTIPO.md`.
