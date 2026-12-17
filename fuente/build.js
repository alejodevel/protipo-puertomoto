#!/usr/bin/env node
/* PUERTO MOTO — generador del prototipo estático.  Uso: node fuente/build.js  ->  docs/  (GitHub Pages) */
const fs = require('fs'), path = require('path');
const SRC = __dirname, OUT = path.join(SRC, '..', 'docs');
const D = JSON.parse(fs.readFileSync(path.join(SRC, 'datos.json'), 'utf8'));
const PROTO = process.env.PROTO !== '0';           // prototipo: noindex. PROTO=0 para generar versión indexable
const SITE = 'https://puertomoto.cl';
const WA = '56966870058', TEL = '+56 9 6687 0058', MAIL = 'puertomoto.puertomontt@gmail.com';
const DIR = 'Urmeneta 974, Puerto Montt', RAZON = 'Puerto Moto Ltda.', RUT = '76.131.568-4';
const MAPQ = encodeURIComponent('Urmeneta 974, Puerto Montt, Chile');
// Datos actualizados desde Drive Volantín > Puertomoto > Textos e Información (dic 2026)
const HORARIO = 'Lunes a viernes, 9:30 a 18:00', IG = 'https://www.instagram.com/puertomoto/', IGH = '@puertomoto';
const GARANTIA = '2 años o 20.000 km', TRANSPORTE = 'Transportes C.P.';
const FEAT = ['MOTO-026', 'MOTO-021', 'MOTO-002', 'MOTO-046'];
const VIT = ['MOTO-026','MOTO-027','MOTO-005','MOTO-021','MOTO-002','MOTO-028','MOTO-010','MOTO-013','MOTO-038','MOTO-025','MOTO-004','MOTO-034','MOTO-056','MOTO-009','MOTO-046','MOTO-043'];
const NAV = [['Inicio', ''], ['Catálogo', 'motos/'], ['Financiamiento', 'financiamiento/'], ['Servicio técnico', 'servicio-tecnico/'], ['Contacto', 'contacto/']];

const clp = n => '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const byId = Object.fromEntries(D.map(d => [d.id, d]));
const marcas = [...new Map(D.map(d => [d.marcaSlug, d.marca])).entries()];
const tipos = [...new Map(D.map(d => [d.tipoSlug, d.tipo])).entries()];
const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const motoUrl = (d, r) => `${r}motos/${d.slug}/`;

/* ---------- Imágenes ---------- */
// Foto de moto: existe si está en fuente/img/motos/<ID>.webp (y su miniatura <ID>-sm.webp para tarjetas)
const HAS = d => fs.existsSync(path.join(SRC, d.img));
const sm = d => d.img.replace(/\.webp$/, '-sm.webp');
const soon = d => `<span class="soon" role="img" aria-label="${esc(d.nombre)}: foto próximamente"><b>${esc(d.marca)}</b>Foto próximamente</span>`;
// Foto ambiental responsive: fuente/img/foto/<n>-800|1600|2400.webp
const FOTO_W = n => [800, 1600, 2400].filter(w => fs.existsSync(path.join(SRC, 'img', 'foto', `${n}-${w}.webp`)));
const foto = (r, n, { cls = '', alt = '', eager = false, sizes = '100vw' } = {}) => {
  const ws = FOTO_W(n); if (!ws.length) return '';
  const src = `${r}img/foto/${n}-${ws.includes(1600) ? 1600 : ws[0]}.webp`;
  return `<img class="${cls}" src="${src}" srcset="${ws.map(w => `${r}img/foto/${n}-${w}.webp ${w}w`).join(', ')}" sizes="${sizes}" alt="${esc(alt)}"${alt ? '' : ' aria-hidden="true"'} ${eager ? 'decoding="async"' : 'loading="lazy" decoding="async"'}>`;
};
// Créditos de fotos ambientales (licencias CC: exigen atribución) y renders IA
const CREDITOS = [
  ['hero-ruta', 'Carretera Austral al norte de Cerro Castillo', 'Manxuc', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Carretera_Austral_al_norte_de_Cerro_Castillo.jpg'],
  ['sur-amanecer', 'Amanecer en Puerto Montt', 'Samueltroncoso', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Amancer_en_Puerto_Montt.JPG'],
  ['sur-rio', 'Carretera Austral, Chile (río Baker)', 'M M from Switzerland', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Carretera_Austral,_Chile_(10775459555).jpg'],
  ['sur-lago', 'Carretera Austral, Chile (lago General Carrera)', 'M M from Switzerland', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Carretera_Austral,_Chile_(10775667313).jpg'],
  ['sur-bosque', 'Bosque nativo en Carretera Austral', 'Manuel Cañón P.', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Bosque_nativo_en_carretera_austral_-_panoramio.jpg'],
  ['pm-bahia', 'Volcán Calbuco desde Puerto Montt', 'Federico Mata', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Calbuco_volcano_from_Puerto_Montt_-_panoramio.jpg'],
  ['render-taller', 'Taller de servicio (render generado con IA, referencial)', 'Volantín Creativo / Canva IA', 'Uso propio', ''],
  ['render-entrega', 'Entrega de moto (render generado con IA, referencial)', 'Volantín Creativo / Canva IA', 'Uso propio', '']
];

const ICON = {
  wa: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z',
  arrow: 'M4 11h12.2l-4.6-4.6L13 5l7 7-7 7-1.4-1.4 4.6-4.6H4z',
  pin: 'M12 2a7 7 0 00-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1114.5 9 2.5 2.5 0 0112 11.5z',
  phone: 'M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.57 3.6 1 1 0 01-.25 1z',
  mail: 'M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm9 7.2L4.4 7v.01L12 12.2 19.6 7 12 12.2zM4 8.3V17h16V8.3l-8 5.4z',
  wrench: 'M21.7 6.3a5 5 0 01-6.5 6.2L7.4 20.4a2 2 0 01-2.8-2.8l7.9-7.8a5 5 0 016.2-6.5l-3.1 3.1.9 2.2 2.2.9z',
  card: 'M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm1 3v2h16V8zm0 5v4h16v-4zm2 1h5v2H6z',
  filter: 'M3 5h18l-7 8v6l-4-2v-4z',
  search: 'M10 2a8 8 0 016.3 12.9l5.4 5.4-1.4 1.4-5.4-5.4A8 8 0 1110 2zm0 2a6 6 0 100 12 6 6 0 000-12z',
  check: 'M9.5 16.2L5.3 12l-1.4 1.4 5.6 5.6L20.6 7.9 19.2 6.5z',
  clock: 'M12 2a10 10 0 100 20 10 10 0 000-20zm1 5v5.4l4 2.4-1 1.7-5-3V7z',
  shield: 'M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z',
  truck: 'M1 5h13v10H1zM15 8h4.5L23 12v3h-8zM5.5 20a2.5 2.5 0 110-5 2.5 2.5 0 010 5zm12 0a2.5 2.5 0 110-5 2.5 2.5 0 010 5z',
  ig: 'M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3zm5 3.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 2a2.5 2.5 0 100 5 2.5 2.5 0 000-5zm5.5-4a1 1 0 110 2 1 1 0 010-2z',
  helmet: 'M12 3C6.5 3 2 7.3 2 12.6V17a2 2 0 002 2h9.5a2 2 0 001.7-1l1.3-2.2H21a1 1 0 001-1.1C21.4 8 17.2 3 12 3zm-6 9h6v3H6z'
};
const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true"><path${n === 'ig' || n === 'helmet' ? ' fill-rule="evenodd"' : ''} d="${ICON[n]}"/></svg>`;

/* ---------- Piezas ---------- */
function card(d, r, o = {}) {
  const ag = d.estado === 'Agotado', bj = d.estado === 'Bajo Stock';
  const msg = `Hola Puerto Moto, quiero cotizar la ${d.nombre}`;
  return `<article class="card" data-id="${d.id}" data-tipo="${d.tipoSlug}" data-marca="${d.marcaSlug}">
  ${ag ? '<span class="badge badge--g">Agotada</span>' : bj ? '<span class="badge">Últimas unidades</span>' : ''}
  ${o.cmp ? `<label class="cmp"><input type="checkbox" value="${d.id}" aria-label="Comparar ${esc(d.nombre)}"><span>Comparar</span></label>` : ''}
  <a class="card__ph" href="${motoUrl(d, r)}" tabindex="-1" aria-hidden="true">${HAS(d) ? `<img data-ph src="${r}${sm(d)}" srcset="${r}${sm(d)} 720w, ${r}${d.img} 1400w" sizes="(max-width:600px) 92vw, (max-width:1100px) 46vw, 330px" alt="${esc(d.nombre)}" width="640" height="480" loading="lazy" decoding="async">` : soon(d)}</a>
  <div class="card__b">
    <span class="card__br">${esc(d.marca)}</span>
    <h3 class="card__n"><a href="${motoUrl(d, r)}">${esc(d.modelo)}</a></h3>
    <p class="card__m">${esc(d.tipoSing)} · ${d.cc} cc</p>
    <p class="card__pr">${d.precio ? `<small>Precio</small>${clp(d.precio)}` : '<small>Precio</small>Consultar'}</p>
    <div class="card__act"><a class="btn btn--o btn--s" href="${motoUrl(d, r)}">Ver ficha</a><a class="btn btn--w btn--sq" href="${wa(msg)}" target="_blank" rel="noopener" title="Se abre WhatsApp" aria-label="Cotizar ${esc(d.nombre)} por WhatsApp">${ic('wa')}</a></div>
  </div></article>`;
}

function layout({ root, title, desc, path: p, body, schema = [], bodyClass = '', og }) {
  const canon = SITE + '/' + p;
  const nav = NAV.map(([t, h]) => `<a href="${root}${h}"${(h === p || (h === '' && p === '')) ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  return `<!doctype html>
<html lang="es-CL" data-pal="asfalto" data-red="marca" data-ty="jost" data-wa="${WA}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canon}">
${PROTO ? '<meta name="robots" content="noindex,nofollow">' : '<meta name="robots" content="index,follow,max-image-preview:large">'}
<meta property="og:type" content="website"><meta property="og:locale" content="es_CL"><meta property="og:site_name" content="Puerto Moto">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${canon}">
<meta property="og:image" content="${SITE}/${og || 'img/og.png'}">
<meta name="theme-color" content="#0A0A0A">
<link rel="icon" type="image/png" href="${root}img/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;600&family=Outfit:wght@300;400;500;600&family=Sora:wght@300;400;500;600&family=Barlow:wght@400;500;600&family=Barlow+Condensed:wght@400;500;600&family=Archivo:wdth,wght@100..125,300..700&display=swap">
<link rel="stylesheet" href="${root}styles.css">
${schema.map(s => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
</head>
<body class="${bodyClass}">
<header class="hd"><div class="wrap">
  <a class="hd__logo" href="${root}" aria-label="Puerto Moto — inicio"><img src="${root}img/logo-blanco.png" alt="Puerto Moto, se mueve contigo, desde 2008" width="90" height="80"></a>
  <nav class="nav" aria-label="Principal">${nav}</nav>
  <div class="hd__cta"><a class="btn btn--w btn--s" href="${wa('Hola Puerto Moto, quiero cotizar una moto')}" target="_blank" rel="noopener" title="Se abre WhatsApp">${ic('wa')} Cotizar</a>
  <button class="burger" aria-label="Menú" aria-expanded="false"><span></span></button></div>
</div></header>
<main id="main">${body}</main>
<section class="band"><div class="wrap"><h2>¿Listo para moverte?<small>Tu próxima moto te espera en Urmeneta 974, Puerto Montt.</small></h2><div class="tt" style="margin:0"><a class="btn btn--l" href="${root}motos/">Ver catálogo</a><a class="btn btn--l" href="${wa('Hola Puerto Moto, quiero cotizar una moto')}" target="_blank" rel="noopener" title="Se abre WhatsApp">${ic('wa')} Cotizar por WhatsApp</a></div></div></section>
<footer class="ft"><div class="wrap">
  <div class="ft__g">
    <div><img class="ft__logo" src="${root}img/logo-blanco.png" alt="Puerto Moto, se mueve contigo, desde 2008" width="158" height="140" loading="lazy"><p>Motos nuevas, crédito Autofin y taller propio en Puerto Montt desde 2008. Despachamos de Temuco a Puerto Natales.</p></div>
    <div><h4>Explora</h4><ul>${NAV.map(([t, h]) => `<li><a href="${root}${h}">${t}</a></li>`).join('')}</ul></div>
    <div><h4>Marcas</h4><ul>${marcas.map(([s, n]) => `<li><a href="${root}marca/${s}/">${n}</a></li>`).join('')}</ul></div>
    <div><h4>Visítanos</h4><ul><li>${DIR}</li><li>${HORARIO}</li><li><a href="tel:${TEL.replace(/\s/g, '')}">${TEL}</a></li><li><a href="mailto:${MAIL}">${MAIL}</a></li><li><a href="${IG}" target="_blank" rel="noopener">Instagram ${IGH}</a></li></ul></div>
  </div>
  <div class="ft__b"><span>© ${new Date().getFullYear()} ${RAZON} · RUT ${RUT} · Venta de motocicletas · <a href="${root}creditos/">Créditos de imágenes</a></span><span>Diseñado por <a href="https://volantincreativo.com" target="_blank" rel="noopener">Volantín Creativo</a></span></div>
</div></footer>
<a class="wa" href="${wa('Hola Puerto Moto, quiero cotizar una moto')}" target="_blank" rel="noopener" title="Se abre WhatsApp" aria-label="WhatsApp">${ic('wa')}</a>
<button class="sty-b" type="button" aria-controls="sty" aria-expanded="false">Estilo</button>
<div class="sty" id="sty" role="dialog" aria-label="Estilo del prototipo">
  <b>Paleta</b><p>Solo para elegir en el prototipo; el tema final usa una.</p><div class="g">
    <label><input type="radio" name="pal" value="asfalto" data-red="marca"> Asfalto <span class="sw"><i style="background:#0A0A0A"></i><i style="background:#D9232E"></i><i style="background:#fff"></i></span></label>
    <label><input type="radio" name="pal" value="plata" data-red="marca"> Plata <span class="sw"><i style="background:#F4F4F4;border:1px solid #ccc"></i><i style="background:#0A0A0A"></i><i style="background:#D9232E"></i></span></label>
    <label><input type="radio" name="pal" value="racing" data-red="marca"> Racing <span class="sw"><i style="background:#170608"></i><i style="background:#D9232E"></i><i style="background:#fff"></i></span></label>
    <label><input type="radio" name="pal" value="grafito" data-red="mat"> Grafito <small>nuevo</small><span class="sw"><i style="background:#16181B"></i><i style="background:#22262B"></i><i style="background:#C42B32"></i></span></label>
    <label><input type="radio" name="pal" value="niebla" data-red="pro"> Niebla <small>nuevo</small><span class="sw"><i style="background:#EEECE8;border:1px solid #ccc"></i><i style="background:#141414"></i><i style="background:#A6242B"></i></span></label>
  </div>
  <b>Rojo</b><p>Al elegir paleta se aplica su rojo sugerido; puedes cambiarlo.</p><div class="g">
    <label><input type="radio" name="red" value="marca"> Marca <small>#D9232E</small><span class="sw"><i style="background:#D9232E"></i></span></label>
    <label><input type="radio" name="red" value="mat"> Matizado <small>#C42B32</small><span class="sw"><i style="background:#C42B32"></i></span></label>
    <label><input type="radio" name="red" value="pro"> Profundo <small>#A6242B</small><span class="sw"><i style="background:#A6242B"></i></span></label>
  </div>
  <b>Tipografía</b><div class="g g2">
    <label style="font-family:Jost"><input type="radio" name="ty" value="jost"> Jost</label>
    <label style="font-family:Outfit"><input type="radio" name="ty" value="outfit"> Outfit</label>
    <label style="font-family:Sora"><input type="radio" name="ty" value="sora"> Sora</label>
    <label style="font-family:'Barlow Condensed';font-size:16px"><input type="radio" name="ty" value="barlow"> Barlow <small>nuevo</small></label>
    <label style="font-family:Archivo;font-stretch:118%"><input type="radio" name="ty" value="archivo"> Archivo <small>nuevo</small></label>
  </div>
</div>
<script src="${root}main.js" defer></script>
</body></html>`;
}

const dealer = () => ({
  '@context': 'https://schema.org', '@type': 'MotorcycleDealer', '@id': SITE + '/#negocio', name: 'Puerto Moto', url: SITE + '/',
  logo: SITE + '/img/logo-color.png', image: SITE + '/img/og.png', slogan: 'Se mueve contigo', foundingDate: '2008',
  telephone: TEL.replace(/\s/g, ''), email: MAIL, priceRange: '$$',
  address: { '@type': 'PostalAddress', streetAddress: 'Urmeneta 974', addressLocality: 'Puerto Montt', addressRegion: 'Los Lagos', addressCountry: 'CL' },
  areaServed: ['Puerto Montt', 'Región de Los Lagos', 'Osorno', 'Chiloé', 'Aysén', 'Coyhaique', 'Temuco', 'Puerto Natales'],
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:30', closes: '18:00' }],
  paymentAccepted: 'Tarjeta de crédito, crédito Autofin', sameAs: [IG]
});
const faqSchema = qa => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });
const faqHtml = qa => `<div class="faq">${qa.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
const crumbs = (items, root) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + '/' + p })) });
const crumbHtml = (items, root) => `<nav class="crumb" aria-label="Migas de pan">${items.map(([n, p], i) => i < items.length - 1 ? `<a href="${root}${p}">${n}</a><span>/</span>` : `<span>${n}</span>`).join('')}</nav>`;
// bg: nombre de foto ambiental, o lista de motos (catálogo, marca, tipo) que se muestran a la derecha
const motoImg = (r, d, cls, eager) => `<img class="${cls}" src="${r}${sm(d)}" srcset="${r}${sm(d)} 720w, ${r}${d.img} 1400w" sizes="(max-width:760px) 70vw, 34vw" alt="${esc(d.nombre)}" width="1400" height="935"${eager ? ' fetchpriority="high"' : ''} decoding="async">`;
const pickMotos = (list, n) => [...list].filter(HAS).sort((a, b) => ((VIT.indexOf(a.id) + 1) || 99) - ((VIT.indexOf(b.id) + 1) || 99)).slice(0, n);
const pageHead = (root, items, h1, lead, bg) => {
  const ms = Array.isArray(bg) && bg.length ? bg : null;
  if (Array.isArray(bg) && !bg.length) bg = 'hero-ruta';
  const media = ms ? `<div class="ph__motos ph__motos--${ms.length}">${ms.map((d, i) => motoImg(root, d, `ph__m ph__m--${i}`, i === 0)).join('')}</div>` : bg ? foto(root, bg, { cls: 'ph__bg', eager: true }) : '';
  return `<section class="ph${ms ? ' ph--motos' : bg ? ' ph--img' : ''}">${media}<div class="wrap">${crumbHtml(items, root)}<h1>${h1}</h1><p>${lead}</p></div></section>`;
};

const dataJson = (r, list) => JSON.stringify(list.map(d => ({ id: d.id, nombre: d.nombre, marca: d.marca, marcaSlug: d.marcaSlug, tipo: d.tipo, tipoSing: d.tipoSing, tipoSlug: d.tipoSlug, cc: d.cc, precio: d.precio, estado: d.estado, specs: d.specs, url: motoUrl(d, r) }))).replace(/</g, '\\u003c');

/* ---------- Catálogo (también marca/tipo) ---------- */
function catalogBody(root, list, { h1, lead, items, seo, full, motos }) {
  const facet = (name, arr, key) => arr.map(([s, n]) => `<label class="opt" data-v="${s}"><input type="checkbox" value="${s}"> ${n}<span></span></label>`).join('');
  return `${pageHead(root, items, h1, lead, motos || ['MOTO-026', 'MOTO-021', 'MOTO-005'].map(id => byId[id]))}
<div class="wrap"><div class="cat">
  <aside class="flt" aria-label="Filtros">
    <div class="flt__h"><b>Filtros</b><span><button type="button" id="reset">Limpiar</button> <button type="button" class="dr-x" aria-label="Cerrar">✕</button></span></div>
    <div class="fg" data-f="marca"><b>Marca</b>${facet('marca', marcas)}</div>
    <div class="fg" data-f="tipo"><b>Tipo</b>${facet('tipo', tipos)}</div>
    <div class="fg"><b>Cilindrada</b><div class="chips">${[['0-125', 'Hasta 125 cc'], ['126-250', '126–250'], ['251-400', '251–400'], ['401-650', '401–650'], ['651-9999', '651 o más']].map(([v, t]) => `<button type="button" class="chip" data-v="${v}" aria-pressed="false">${t}</button>`).join('')}</div></div>
    <div class="fg"><b>Precio (CLP)</b><div class="pr2"><input id="pmin" inputmode="numeric" placeholder="Mínimo" aria-label="Precio mínimo"><input id="pmax" inputmode="numeric" placeholder="Máximo" aria-label="Precio máximo"></div></div>
    <div class="fg"><label class="opt"><input type="checkbox" id="disp"> Solo disponibles</label></div>
    <div class="fg dr-x"><button type="button" class="btn btn--p" id="apply-m" style="width:100%">Ver resultados</button></div>
  </aside>
  <section aria-label="Resultados">
    <div class="cat__top">
      <button type="button" class="btn btn--o btn--s fbtn">${ic('filter')} Filtros</button>
      <div class="srch">${ic('search')}<input id="q" type="search" placeholder="Buscar marca o modelo" aria-label="Buscar"></div>
      <div class="sort"><select id="ord" aria-label="Ordenar"><option value="rel">Destacadas</option><option value="precio-asc">Precio: menor a mayor</option><option value="precio-desc">Precio: mayor a menor</option><option value="cc-asc">Cilindrada: menor a mayor</option><option value="cc-desc">Cilindrada: mayor a menor</option><option value="nombre">Nombre A–Z</option></select></div>
    </div>
    <p class="cnt" id="cnt"></p><div class="act" id="act"></div>
    <div class="grid" id="grid">${list.map(d => card(d, root, { cmp: true })).join('')}</div>
    <p class="empty" hidden>No encontramos motos con esos filtros. Prueba ampliando el rango o <button type="button" class="btn btn--o btn--s" onclick="document.getElementById('reset').click()">limpia los filtros</button></p>
    ${seo || ''}
  </section>
</div></div>
<div class="cbar" id="cbar"><div class="wrap"><div class="cbar__l" id="cbar-l"></div><div style="display:flex;gap:10px;align-items:center"><span id="cbar-n" class="cnt" style="color:#aaa"></span><button class="btn btn--o btn--s" type="button" id="cbar-clr" style="color:#fff">Quitar</button><button class="btn btn--p btn--s" type="button" id="cbar-go">Comparar</button></div></div></div>
<div class="mod" id="mod" role="dialog" aria-label="Comparador"><div class="mod__b"><div class="mod__h"><b style="letter-spacing:.2em;text-transform:uppercase;font-size:13px">Comparar motos</b><button type="button" data-close aria-label="Cerrar">✕</button></div><div id="mod-t"></div></div></div>
<script id="pm-data" type="application/json">${dataJson(root, D)}</script>`;
}

const pages = [];
function add(p, html) { pages.push([p, html]); }

/* ---------- Home ---------- */
(function home() {
  const r = '';
  const fe = FEAT.map(id => byId[id]);
  const slides = fe.map(d => `<div class="sl" aria-hidden="false">
    <img class="sl__img" data-ph src="${d.img}" alt="${esc(d.nombre)}" width="900" height="650" ${d.id === FEAT[0] ? 'fetchpriority="high"' : 'loading="lazy"'}>
    <div class="sl__tag"><div><small>${esc(d.marca)} · ${esc(d.tipoSing)} · ${d.cc} cc</small><strong>${esc(d.modelo)}</strong><span class="pr">${d.precio ? clp(d.precio) : 'Consultar'}</span></div><a class="btn btn--l btn--s" href="${motoUrl(d, r)}">Ver ficha ${ic('arrow')}</a></div></div>`).join('');
  const vit = VIT.map(id => byId[id]);
  const topN = 8;
  const vitCards = vit.map((d, i) => card(d, r).replace('<article class="card"', `<article class="card"${i < topN ? ' data-top="1"' : ''}`)).join('');
  const tabs = `<button class="tab" data-t="todas" aria-pressed="true">Todas</button>` + tipos.filter(([s]) => vit.some(d => d.tipoSlug === s)).map(([s, n]) => `<button class="tab" data-t="${s}" aria-pressed="false">${n}</button>`).join('');
  const minP = Math.min(...D.filter(d => d.precio).map(d => d.precio));
  const body = `
<section class="hero" aria-label="Portada">
  ${foto(r, 'hero-ruta', { cls: 'hero__photo', eager: true })}<div class="hero__bg"></div><img class="hero__wm" src="img/marca-agua.png" alt="" aria-hidden="true">
  <div class="wrap hero__grid"><div class="hero__txt">
    <span class="eyebrow">Puerto Montt · Desde 2008</span>
    <h1>Se mueve<br><b>contigo</b><span class="vh"> — motos nuevas en Puerto Montt</span></h1>
    <p class="hero__sub">Urbanas para la ciudad, adventure para el ripio y deportivas para las curvas. <strong>${D.length} motos nuevas</strong>, crédito Autofin y taller propio. Tú eliges el camino; nosotros te ponemos a rodar.</p>
    <div class="hero__btns"><a class="btn btn--p" href="motos/">Ver las ${D.length} motos</a><a class="btn btn--w" href="${wa('Hola Puerto Moto, quiero cotizar una moto')}" target="_blank" rel="noopener" title="Se abre WhatsApp">${ic('wa')} Cotizar</a></div>
    <div class="hero__dots" role="tablist" aria-label="Motos destacadas">${fe.map(d => `<button type="button" aria-label="Ver ${esc(d.nombre)}"></button>`).join('')}</div>
  </div><div class="hero__stage">${slides}</div></div>
</section>
<div class="mq" aria-hidden="true"><div class="mq__t">${[0, 1, 2, 3].map(() => marcas.map(([, n]) => `<span>${n}</span>`).join('')).join('')}</div></div>
<section class="trust" aria-label="Por qué comprar en Puerto Moto"><div class="wrap">
  <a href="servicio-tecnico/#garantia">${ic('shield')}<span><b>Garantía de hasta ${GARANTIA}</b><small>En la mayoría de los modelos, según marca</small></span></a>
  <a href="servicio-tecnico/">${ic('wrench')}<span><b>Taller propio</b><small>Mantenciones y reparaciones en Puerto Montt</small></span></a>
  <a href="financiamiento/">${ic('card')}<span><b>Crédito Autofin</b><small>Con pie desde 30% o tarjeta de crédito</small></span></a>
  <a href="servicio-tecnico/#envios">${ic('truck')}<span><b>Despachos al sur</b><small>De Temuco a Puerto Natales</small></span></a>
</div></section>

<section class="sec" aria-labelledby="t-vit"><div class="wrap">
  <div class="sec__head rv"><div><span class="eyebrow">Vitrina</span><h2 id="t-vit">Tu próxima moto está acá</h2></div><a class="btn btn--o" href="motos/">Ver catálogo completo ${ic('arrow')}</a></div>
  <div class="tabs rv" style="margin-bottom:22px" role="group" aria-label="Filtrar vitrina">${tabs}</div>
  <div class="rail" id="vit">${vitCards}</div>
  <div class="tt" style="justify-content:center;margin-top:28px"><a class="btn btn--p" href="motos/">Ver todo el catálogo · ${D.length} modelos</a></div>
</div></section>

<section class="sec find" aria-labelledby="t-find"><img class="find__wm" src="img/marca-agua.png" alt="" aria-hidden="true"><div class="wrap find__in">
  <div class="rv"><span class="eyebrow">Encuentra tu moto</span><h2 id="t-find" style="margin-top:10px">¿Cómo ruedas tú?</h2><p style="color:#4A4A4A;margin-top:10px">Elige el tipo de moto y tu presupuesto. En un clic te mostramos las que calzan contigo.</p></div>
  <form id="find" class="rv" data-go="motos/">
    <div class="fld"><label for="f-t">Tipo de moto</label><select id="f-t"><option value="">Todas</option>${tipos.map(([s, n]) => `<option value="${s}">${n}</option>`).join('')}</select></div>
    <div class="fld"><label for="f-p">Presupuesto</label><output for="f-p"></output><input id="f-p" type="range" min="1000000" max="11000000" step="100000" value="5000000"></div>
    <button class="btn btn--p" type="submit">Ver mis motos</button>
  </form>
</div></section>

<section class="sec"><div class="wrap">
  <div class="sec__head rv"><div><span class="eyebrow">Por qué Puerto Moto</span><h2>Casi dos décadas moviendo el sur</h2></div><p class="lead">Partimos en 2008 con el enduro y crecimos junto a nuestros clientes. Hoy acompañamos a distintas generaciones de motociclistas con asesoría cercana y honesta.</p></div>
  <div class="vals rv">
    <div class="val"><b data-n="2008">2008</b><span>Desde</span><p>Nacimos en Puerto Montt apostando por la moto como la forma más ágil y económica de moverse.</p></div>
    <div class="val"><b data-n="${D.length}">${D.length}</b><span>Motos en catálogo</span><p>Urbanas, deportivas, adventure, naked, scooters y ATV. Todas nuevas.</p></div>
    <div class="val"><b data-n="${marcas.length}">${marcas.length}</b><span>Marcas</span><p>${marcas.map(m => m[1]).join(', ')}.</p></div>
    <div class="val"><b data-n="2">2</b><span>Años de garantía</span><p>O 20.000 km en la mayoría de los modelos, con taller propio para respaldarte.</p></div>
  </div>
</div></section>

<section class="sec rutas" aria-labelledby="t-sur"><div class="wrap">
  <div class="sec__head rv"><div><span class="eyebrow">Nuestro territorio</span><h2 id="t-sur">Hecho para rodar en el sur</h2></div><p class="lead">Lluvia de lado, ripio, curvas con volcán de fondo. Acá las motos se prueban de verdad, y sabemos cuál aguanta tu ruta. Despachamos de Temuco a Puerto Natales.</p></div>
  <div class="rutas__g rv">
    <figure class="ru ru--xl">${foto(r, 'sur-amanecer', { alt: 'Amanecer sobre la bahía de Puerto Montt con los volcanes al fondo', sizes: '(max-width:900px) 100vw, 50vw' })}<figcaption><b>Puerto Montt</b>Nuestra casa desde 2008</figcaption></figure>
    <figure class="ru">${foto(r, 'sur-rio', { alt: 'Río Baker junto a la Carretera Austral', sizes: '(max-width:900px) 50vw, 25vw' })}<figcaption><b>Carretera Austral</b>Territorio adventure y trail</figcaption></figure>
    <figure class="ru">${foto(r, 'sur-lago', { alt: 'Lago General Carrera desde la Carretera Austral', sizes: '(max-width:900px) 50vw, 25vw' })}<figcaption><b>Aysén y Coyhaique</b>Despachos hasta el extremo sur</figcaption></figure>
    <figure class="ru ru--w">${foto(r, 'pm-bahia', { alt: 'Volcán Calbuco visto desde el puerto de Puerto Montt', sizes: '(max-width:900px) 100vw, 50vw' })}<figcaption><b>Los Lagos y Chiloé</b>Urbanas y scooters para el día a día</figcaption></figure>
  </div>
</div></section>

<section class="sec sec--alt"><div class="wrap pan2">
  <a class="pan pan--img rv" href="financiamiento/"><div class="pan__ph">${foto(r, 'render-entrega', { cls: 'pan__bg', alt: '', sizes: '(max-width:900px) 100vw, 50vw' })}</div><div class="pan__b">${ic('card', 'big')}<span class="eyebrow">Financiamiento</span><h2>Estrénala con crédito Autofin</h2><p>Pie desde 30%, evaluación con tu nombre y RUT, y también aceptamos tarjetas de crédito. Revisa en un minuto si calificas.</p><span class="btn btn--p" style="align-self:flex-start">¿Califico? Revisar ahora</span></div></a>
  <a class="pan pan--img rv" href="servicio-tecnico/"><div class="pan__ph">${foto(r, 'render-taller', { cls: 'pan__bg', alt: '', sizes: '(max-width:900px) 100vw, 50vw' })}</div><div class="pan__b">${ic('wrench', 'big')}<span class="eyebrow">Taller y garantía</span><h2>Taller propio en Puerto Montt</h2><p>Mantenciones por kilometraje y reparaciones en general, para que tu moto siga como el primer día y tu garantía, vigente.</p><span class="btn btn--o" style="align-self:flex-start">Ver servicio técnico</span></div></a>
</div></section>

<section class="sec" aria-labelledby="t-vis"><div class="wrap">
  <div class="sec__head rv"><div><span class="eyebrow">Tienda en Puerto Montt</span><h2 id="t-vis">Ven a verlas en persona</h2></div><p class="lead">Súbete, pregunta todo y sal con la moto que de verdad te sirve. Te atendemos sin apuro.</p></div>
  <div class="visit rv">
    <div class="info">
      <a href="https://www.google.com/maps/dir/?api=1&destination=${MAPQ}" target="_blank" rel="noopener">${ic('pin')}<span><small>Dirección</small><b>${DIR}</b></span></a>
      <div>${ic('clock')}<span><small>Horario</small><b>${HORARIO}</b></span></div>
      <a href="${wa('Hola Puerto Moto')}" target="_blank" rel="noopener" title="Se abre WhatsApp">${ic('wa')}<span><small>WhatsApp y teléfono</small><b>${TEL}</b></span></a>
      <a href="mailto:${MAIL}">${ic('mail')}<span><small>Correo</small><b>${MAIL}</b></span></a>
      <a href="${IG}" target="_blank" rel="noopener">${ic('ig')}<span><small>Instagram</small><b>${IGH}</b></span></a>
    </div>
    <div class="mapbox"><iframe title="Mapa de Puerto Moto en Puerto Montt" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${MAPQ}&output=embed"></iframe></div>
  </div>
</div></section>`;
  add('index.html', layout({
    root: r, path: '', title: 'Motos nuevas en Puerto Montt | Puerto Moto — Se mueve contigo',
    desc: `Motos nuevas en Puerto Montt desde 2008: ${D.length} modelos urbanos, deportivos, adventure, naked, scooters y ATV desde ${clp(minP)}. Crédito Autofin, taller propio y despachos de Temuco a Puerto Natales.`,
    body, schema: [dealer()]
  }));
})();

/* ---------- Catálogo ---------- */
add('motos/index.html', layout({
  root: '../', path: 'motos/', title: 'Catálogo de motos nuevas en Puerto Montt | Puerto Moto',
  desc: `Catálogo de motos nuevas en Puerto Montt: ${D.length} modelos de ${marcas.map(m => m[1]).join(', ')}. Filtra por marca, tipo, cilindrada y precio, compara y cotiza por WhatsApp. Crédito Autofin.`,
  body: catalogBody('../', D, { h1: 'Catálogo de motos', lead: `${D.length} motos nuevas de ${marcas.length} marcas. Filtra por tipo, cilindrada o precio, compara hasta 3 y cotiza por WhatsApp sin moverte de donde estás.`, items: [['Inicio', ''], ['Catálogo', 'motos/']] }),
  schema: [crumbs([['Inicio', ''], ['Catálogo', 'motos/']]), { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: D.map((d, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE}/motos/${d.slug}/`, name: d.nombre })) }]
}));

/* ---------- Marca y tipo ---------- */
function landing(kind, slug, name) {
  const list = D.filter(d => d[kind + 'Slug'] === slug);
  const pr = list.filter(d => d.precio).map(d => d.precio);
  const from = pr.length ? ` Desde ${clp(Math.min(...pr))}.` : '';
  const isM = kind === 'marca';
  const h1 = isM ? `Motos ${name} en Puerto Montt` : `Motos ${name.toLowerCase()} en Puerto Montt`;
  const lead = `${list.length} ${list.length === 1 ? 'modelo' : 'modelos'} ${isM ? 'de ' + name : 'en catálogo'}.${from}`;
  const other = (isM ? marcas : tipos).filter(([s]) => s !== slug).map(([s, n]) => `<a href="../../${kind}/${s}/">${isM ? 'Motos ' + n : n}</a>`).join('');
  const seo = `<div class="seo"><h2>${isM ? `${name} en Puerto Moto` : name}</h2><p>${isM ? `Puerto Moto, en Puerto Montt desde 2008, tiene ${list.length} ${list.length === 1 ? 'modelo' : 'modelos'} de ${name} en catálogo (${[...new Set(list.map(d => d.tipo))].join(', ').toLowerCase()}).` : `Revisa las ${name.toLowerCase()} disponibles en Puerto Moto, Puerto Montt: ${list.length} ${list.length === 1 ? 'modelo' : 'modelos'} de ${[...new Set(list.map(d => d.marca))].join(', ')}.`} Cotiza por WhatsApp, financia con crédito Autofin o tarjeta de crédito y te la despachamos de Temuco a Puerto Natales. Garantía de hasta ${GARANTIA} en la mayoría de los modelos y taller propio para tus mantenciones.</p><div class="lnk">${other}<a href="../../motos/">Todo el catálogo</a></div></div>`;
  const body = `${pageHead('../../', [['Inicio', ''], ['Catálogo', 'motos/'], [name, `${kind}/${slug}/`]], h1, lead, pickMotos(list, 2))}
<div class="wrap" style="padding-block:clamp(24px,3.4vw,40px) clamp(40px,5vw,70px)"><div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(250px,1fr))">${list.map(d => card(d, '../../')).join('')}</div>${seo}</div>`;
  add(`${kind}/${slug}/index.html`, layout({
    root: '../../', path: `${kind}/${slug}/`, title: `${h1} | Puerto Moto`, desc: `${h1}: ${list.length} ${list.length === 1 ? 'modelo' : 'modelos'} nuevos.${from} Cotiza por WhatsApp en Puerto Moto.`,
    body, schema: [crumbs([['Inicio', ''], ['Catálogo', 'motos/'], [name, `${kind}/${slug}/`]])]
  }));
}
marcas.forEach(([s, n]) => landing('marca', s, n));
tipos.forEach(([s, n]) => landing('tipo', s, n));

/* ---------- Fichas ---------- */
D.forEach(d => {
  const r = '../../', ag = d.estado === 'Agotado';
  const rel = D.filter(x => x.id !== d.id && (x.tipoSlug === d.tipoSlug || x.marcaSlug === d.marcaSlug)).sort((a, b) => (b.tipoSlug === d.tipoSlug) - (a.tipoSlug === d.tipoSlug) || Math.abs(a.cc - d.cc) - Math.abs(b.cc - d.cc)).slice(0, 4);
  const specRows = [['Marca', d.marca], ['Tipo', d.tipoSing], ['Cilindrada', d.cc + ' cc'], ...d.specs, ['Estado', ag ? 'Agotada' : d.estado === 'Bajo Stock' ? 'Últimas unidades' : 'Disponible']];
  const msg = `Hola Puerto Moto, quiero cotizar la ${d.nombre}${d.precio ? ' (' + clp(d.precio) + ')' : ''}`;
  const body = `<section class="ph"><div class="wrap">${crumbHtml([['Inicio', ''], ['Catálogo', 'motos/'], [d.marca, `marca/${d.marcaSlug}/`], [d.modelo, '']], r)}<span class="eyebrow" style="margin-top:14px">${esc(d.marca)} · ${esc(d.tipoSing)}</span></div></section>
<div class="wrap"><div class="fi">
  <div class="fi__ph">${HAS(d) ? `<img data-ph src="${r}${d.img}" srcset="${r}${sm(d)} 720w, ${r}${d.img} 1400w" sizes="(max-width:900px) 92vw, 50vw" alt="${esc(d.nombre)}" width="1200" height="900" fetchpriority="high">` : soon(d)}</div>
  <div><span class="eyebrow">${esc(d.marca)}</span><h1>${esc(d.modelo)}</h1>
    <p class="fi__pr">${d.precio ? `<small>Precio</small>${clp(d.precio)}` : '<small>Precio</small>Consultar'}</p>
    <p class="fi__d">${esc(d.desc)}</p>
    <table class="sp"><tbody>${specRows.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>
    <div class="fi__b"><a class="btn btn--w" href="${wa(msg)}" target="_blank" rel="noopener" title="Se abre WhatsApp">${ic('wa')} ${ag ? 'Consultar disponibilidad' : 'Cotizar por WhatsApp'}</a><a class="btn btn--o" href="${r}financiamiento/">Financiar con Autofin</a></div>
    ${d.precio && !ag ? `<p class="fi__pie">Con crédito Autofin, tu pie parte en <b>${clp(Math.round(d.precio * 0.3 / 1000) * 1000)}</b> (30%). <a href="${r}financiamiento/#califica">¿Calificas?</a></p>` : ''}
    <ul class="perks">
      <li>${ic('shield')}<span><b>Garantía de hasta ${GARANTIA}</b>Según marca, con mantenciones al día</span></li>
      <li>${ic('wrench')}<span><b>Taller propio</b>Mantenciones y reparaciones en Puerto Montt</span></li>
      <li>${ic('card')}<span><b>Crédito o tarjeta</b>Autofin con pie desde 30% o tarjeta de crédito</span></li>
      <li>${ic('truck')}<span><b>Despacho al sur</b>Con ${TRANSPORTE}, por pagar</span></li>
    </ul>
  </div>
</div>
<section class="sec" style="padding-top:10px"><div class="sec__head"><h2 style="font-size:clamp(22px,2.6vw,32px)">Si te gusta esta, mira estas</h2></div><div class="rail">${rel.map(x => card(x, r)).join('')}</div></section></div>`;
  const prod = { '@context': 'https://schema.org', '@type': 'Product', name: d.nombre, brand: { '@type': 'Brand', name: d.marca }, category: d.tipoSing, description: d.desc, ...(HAS(d) ? { image: `${SITE}/${d.img}` } : {}), sku: d.id, url: `${SITE}/motos/${d.slug}/` };
  if (d.precio) prod.offers = { '@type': 'Offer', priceCurrency: 'CLP', price: d.precio, availability: ag ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition', url: `${SITE}/motos/${d.slug}/`, seller: { '@id': SITE + '/#negocio' } };
  add(`motos/${d.slug}/index.html`, layout({
    root: r, path: `motos/${d.slug}/`, title: `${d.nombre} ${d.cc} cc en Puerto Montt${d.precio ? ' · ' + clp(d.precio) : ''} | Puerto Moto`,
    desc: `${d.nombre}: moto ${d.tipoSing.toLowerCase()} de ${d.cc} cc${d.precio ? ' a ' + clp(d.precio) : ''} en Puerto Moto, Puerto Montt. Crédito Autofin, garantía y despacho al sur. Cotiza por WhatsApp.`,
    body, schema: [prod, crumbs([['Inicio', ''], ['Catálogo', 'motos/'], [d.marca, `marca/${d.marcaSlug}/`], [d.modelo, `motos/${d.slug}/`]])], og: HAS(d) ? d.img : undefined
  }));
});

/* ---------- Financiamiento ---------- */
(function fin() {
  const r = '../';
  const REQ = [['Sin DICOM', 'No tener deudas morosas registradas.'], ['1 año de antigüedad laboral', 'Como mínimo, en tu trabajo actual.'], ['Mayor de 21 años', 'Edad mínima para optar al crédito.'], ['Pie de 30% a 40%', 'Del valor de la moto que elijas.']];
  const FAQ = [
    ['¿Qué necesito para optar al crédito Autofin?', 'Los requisitos básicos son: no tener DICOM, antigüedad laboral mínima de 1 año, ser mayor de 21 años y contar con un pie de entre 30% y 40% del valor de la moto. Si cumples, nos envías tu nombre completo y RUT y lo mandamos a evaluar.'],
    ['¿Cuánto pie necesito?', 'Entre un 30% y un 40% del valor de la moto. En esta página puedes elegir un modelo y ver al instante cuánto sería tu pie.'],
    ['¿Puedo pagar con tarjeta de crédito?', 'Sí. Además del crédito Autofin, aceptamos tarjetas de crédito; las cuotas dependen de tu banco emisor.'],
    ['¿Qué datos envío para la evaluación?', 'Tu nombre completo y tu RUT. Puedes mandarlos por WhatsApp o con el formulario de esta página.']
  ];
  const motos = D.filter(d => d.estado !== 'Agotado' && d.precio);
  const body = `${pageHead(r, [['Inicio', ''], ['Financiamiento', 'financiamiento/']], 'Financiamiento', 'Tu moto nueva, sin esperar a juntar el total. Trabajamos con crédito Autofin y tarjetas de crédito. Revisa si calificas en un minuto y te ayudamos con el resto.', 'render-entrega')}
<section class="sec"><div class="wrap">
  <div class="sec__head rv"><div><span class="eyebrow">Dos formas de pagar</span><h2>Elige cómo la estrenas</h2></div></div>
  <div class="pay rv">
    <div class="pay__c pay__c--hi">${ic('card', 'big')}<h3>Crédito Autofin</h3><p>Financia tu moto con un pie de entre 30% y 40%. Nos envías tu nombre y RUT, la mandamos a evaluar y te contamos el resultado.</p><a class="btn btn--p btn--s" href="#califica">¿Califico?</a></div>
    <div class="pay__c">${ic('card', 'big')}<h3>Tarjeta de crédito</h3><p>Paga con tu tarjeta de crédito directamente en la tienda. Las cuotas dependen de tu banco emisor.</p><a class="btn btn--o btn--s" href="${wa('Hola Puerto Moto, quiero pagar mi moto con tarjeta de crédito')}" target="_blank" rel="noopener" title="Se abre WhatsApp">Consultar</a></div>
  </div>
</div></section>
<section class="sec sec--alt" id="califica"><div class="wrap two">
  <div class="rv"><span class="eyebrow">Crédito Autofin</span><h2 style="margin:10px 0 14px">¿Calificas? Revísalo en 4 clics</h2>
    <p class="lead" style="margin-bottom:18px">Marca los requisitos que cumples. Si están los cuatro, ya puedes pedir tu evaluación.</p>
    <div class="chk" id="chk">${REQ.map(([t, d], i) => `<label><input type="checkbox" value="${i}"><span><b>${t}</b><small>${d}</small></span></label>`).join('')}</div>
    <p class="chk__r" id="chk-r" aria-live="polite">Te faltan 4 requisitos por marcar.</p>
  </div>
  <div class="calc rv"><span class="eyebrow">Calculadora de pie</span><h3>¿Cuánto pie necesito?</h3>
    <div class="fld"><label for="c-m">Elige tu moto</label><select id="c-m"><option value="">Selecciona un modelo</option>${motos.map(d => `<option value="${d.precio}">${esc(d.nombre)} · ${clp(d.precio)}</option>`).join('')}</select></div>
    <div class="calc__o"><div><small>Pie 30%</small><b id="c-30">—</b></div><div><small>Pie 40%</small><b id="c-40">—</b></div></div>
    <p class="calc__n">Monto referencial calculado sobre el precio publicado. El pie final y las condiciones del crédito los define Autofin en la evaluación.</p>
  </div>
</div></section>
<section class="sec"><div class="wrap">
  <div class="steps rv">
    <div class="st"><h3>Elige tu moto</h3><p>Revisa el catálogo y escoge la que va contigo.</p></div>
    <div class="st"><h3>Revisa requisitos</h3><p>Sin DICOM, 1 año de antigüedad laboral, mayor de 21 y pie de 30% a 40%.</p></div>
    <div class="st"><h3>Envía nombre y RUT</h3><p>Lo mandamos a evaluar a Autofin y te avisamos.</p></div>
    <div class="st"><h3>Retírala y rueda</h3><p>Te la entregamos lista en Urmeneta 974 o te la despachamos al sur.</p></div>
  </div>
</div></section>
<section class="sec sec--alt"><div class="wrap two">
  <div class="rv"><span class="eyebrow">Solicita tu evaluación</span><h2 style="margin:10px 0 14px">Mándala a evaluar hoy</h2>
    <ul class="ul">
      <li>${ic('check')}<span>Asesoría cercana y honesta: te decimos qué moto y qué pie te convienen.</span></li>
      <li>${ic('check')}<span>Solo necesitamos tu nombre completo y tu RUT para enviar la evaluación.</span></li>
      <li>${ic('check')}<span>¿Vives fuera de Puerto Montt? Despachamos de Temuco a Puerto Natales.</span></li>
    </ul>
    <div class="tt"><a class="btn btn--w" href="${wa('Hola Puerto Moto, quiero evaluar un crédito Autofin')}" target="_blank" rel="noopener" title="Se abre WhatsApp">${ic('wa')} Consultar por WhatsApp</a></div>
  </div>
  <form class="frm rv" data-wa-form="Hola Puerto Moto, quiero solicitar una evaluación de crédito Autofin.">
    <h2>Solicitud de evaluación</h2>
    <div class="fld"><label for="n">Nombre completo</label><input id="n" name="nombre" data-l="Nombre" required autocomplete="name"></div>
    <div class="r2"><div class="fld"><label for="rut">RUT</label><input id="rut" name="rut" data-l="RUT" required placeholder="12.345.678-9"></div><div class="fld"><label for="tl">Teléfono</label><input id="tl" name="telefono" data-l="Teléfono" inputmode="tel" required autocomplete="tel"></div></div>
    <div class="r2"><div class="fld"><label for="mt">Moto de interés</label><select id="mt" name="moto" data-l="Moto de interés"><option value="">Aún no lo sé</option>${D.filter(d => d.estado !== 'Agotado').map(d => `<option>${esc(d.nombre)}</option>`).join('')}</select></div><div class="fld"><label for="pie">Pie disponible</label><select id="pie" name="pie" data-l="Pie disponible"><option>30%</option><option>35%</option><option>40%</option><option>Más de 40%</option><option>No estoy seguro</option></select></div></div>
    <div class="fld"><label for="ms">Comentarios</label><textarea id="ms" name="mensaje" data-l="Comentarios"></textarea></div>
    <button class="btn btn--w" type="submit" title="Se abre WhatsApp">${ic('wa')} Enviar por WhatsApp</button>
  </form>
</div></section>
<section class="sec"><div class="wrap two" style="align-items:start">
  <div class="rv"><span class="eyebrow">Preguntas frecuentes</span><h2 style="margin-top:10px">Financiamiento, sin vueltas</h2></div>
  <div class="rv">${faqHtml(FAQ)}</div>
</div></section>`;
  add('financiamiento/index.html', layout({ root: r, path: 'financiamiento/', title: 'Financiamiento de motos en Puerto Montt: crédito Autofin | Puerto Moto', desc: 'Financia tu moto nueva en Puerto Montt con crédito Autofin (pie de 30% a 40%) o tarjeta de crédito. Revisa los requisitos, calcula tu pie y solicita tu evaluación.', body, schema: [crumbs([['Inicio', ''], ['Financiamiento', 'financiamiento/']]), faqSchema(FAQ)] }));
})();

/* ---------- Servicio técnico, garantía y envíos ---------- */
(function svc() {
  const r = '../';
  const S = [['wrench', 'Mantenciones por kilometraje', 'Cumplimos el plan de tu modelo en los plazos y kilómetros que indica el fabricante. Así tu moto rinde como el primer día.'], ['shield', 'Reparaciones en general', 'Diagnóstico y reparación en nuestro taller de Puerto Montt, con asesoría cercana y honesta.'], ['check', 'Garantía al día', 'Las mantenciones en regla mantienen vigente tu garantía. Te ayudamos a no saltarte ninguna.']];
  const FAQ = [
    ['¿Cuánto dura la garantía de mi moto?', `Depende de la marca. En la mayoría de los modelos que trabajamos es de ${GARANTIA}, lo que ocurra primero.`],
    ['¿Cómo mantengo vigente la garantía?', 'Haciendo el plan de mantenciones al día y respetando estrictamente los plazos de tiempo y kilometraje indicados para tu modelo.'],
    ['¿Puedo cambiar un casco?', 'Sí, pero por seguridad e higiene la política es más estricta: el casco debe devolverse tal cual fue entregado, sin uso, con la mica protectora del visor, manuales, accesorios originales y su boleta.'],
    ['¿Hacen envíos fuera de Puerto Montt?', `Sí. Coordinamos despachos a distintas ciudades del sur con ${TRANSPORTE}. Son por pagar: el valor lo define la empresa de transporte según tarifa y distancia.`]
  ];
  const body = `${pageHead(r, [['Inicio', ''], ['Servicio técnico', 'servicio-tecnico/']], 'Servicio técnico, garantía y envíos', 'Taller propio en Puerto Montt para respaldarte después de la compra. Mantenciones, reparaciones y todo lo que necesitas saber de garantía, cambios y despachos.', 'render-taller')}
<section class="sec"><div class="wrap">
  <div class="sec__head rv"><div><span class="eyebrow">Taller propio</span><h2>Tu moto, en buenas manos</h2></div><p class="lead">Hacemos todo tipo de mantenciones por kilometraje y reparaciones en general, para que tu moto se mantenga siempre en óptimas condiciones.</p></div>
  <div class="svc rv">${S.map(([i, t, p]) => `<div class="sv">${ic(i)}<h3>${t}</h3><p>${p}</p></div>`).join('')}</div>
</div></section>
<section class="sec sec--alt" id="garantia"><div class="wrap gar">
  <div class="gar__n rv"><small>Garantía de hasta</small><b>2 años</b><span>o 20.000 km</span><small>lo que ocurra primero</small></div>
  <div class="rv"><span class="eyebrow">Garantía</span><h2 style="margin:10px 0 14px">Rueda tranquilo</h2>
    <p class="lead">La duración de la garantía varía según la marca; en la mayoría de los modelos que trabajamos es de ${GARANTIA}, lo que ocurra primero.</p>
    <ul class="ul" style="margin-top:18px">
      <li>${ic('check')}<span><b>¿Cómo mantenerla vigente?</b> Haz el plan de mantenciones al día, respetando estrictamente los plazos de tiempo y kilometraje indicados para tu modelo.</span></li>
      <li>${ic('wrench')}<span>Agenda tus mantenciones con nosotros por WhatsApp o en la tienda.</span></li>
    </ul>
    <div class="tt"><a class="btn btn--w" href="${wa('Hola Puerto Moto, quiero agendar la mantención de mi moto')}" target="_blank" rel="noopener" title="Se abre WhatsApp">${ic('wa')} Agendar mantención</a></div>
  </div>
</div></section>
<section class="sec"><div class="wrap two" style="align-items:stretch">
  <div class="pol rv" id="cambios"><span class="eyebrow">Política de cambios</span><h2 style="margin:10px 0 18px">Cambios claros</h2>
    <div class="pol__i">${ic('check')}<div><h3>Indumentaria y accesorios</h3><p>El producto debe estar sin uso y presentarse junto con la boleta.</p></div></div>
    <div class="pol__i">${ic('helmet')}<div><h3>Cascos</h3><p>Por seguridad e higiene, la política es más estricta: el casco debe devolverse exactamente como fue entregado, sin uso, con la mica protectora del visor, manuales, accesorios originales y su boleta.</p></div></div>
  </div>
  <div class="pol pol--dk rv" id="envios"><span class="eyebrow">Envíos y despachos</span><h2 style="margin:10px 0 18px">Llegamos a todo el sur</h2>
    <p class="lead" style="margin-bottom:16px">Gestionamos y coordinamos los envíos a distintas ciudades del sur a través de ${TRANSPORTE}, de Temuco a Puerto Natales.</p>
    <div class="pol__i">${ic('truck')}<div><h3>Despachos por pagar</h3><p>El costo del envío lo asume el cliente y se paga al recibir.</p></div></div>
    <div class="pol__i">${ic('pin')}<div><h3>Valor según destino</h3><p>El valor final depende directamente de las tarifas y la distancia de la empresa de transporte.</p></div></div>
  </div>
</div></section>
<section class="sec sec--alt"><div class="wrap two">
  <div class="rv"><span class="eyebrow">Agenda tu servicio</span><h2 style="margin:10px 0 14px">Cuéntanos qué necesita tu moto</h2>
    <ul class="ul">
      <li>${ic('check')}<span>Te confirmamos la hora y el tipo de servicio por WhatsApp.</span></li>
      <li>${ic('clock')}<span>${HORARIO}.</span></li>
      <li>${ic('pin')}<span>${DIR}.</span></li>
    </ul>
    <div class="tt"><a class="btn btn--w" href="${wa('Hola Puerto Moto, quiero agendar servicio técnico')}" target="_blank" rel="noopener" title="Se abre WhatsApp">${ic('wa')} Agendar por WhatsApp</a></div>
  </div>
  <form class="frm rv" data-wa-form="Hola Puerto Moto, quiero agendar servicio técnico.">
    <h2>Solicitud de servicio</h2>
    <div class="fld"><label for="n">Nombre</label><input id="n" name="nombre" data-l="Nombre" required autocomplete="name"></div>
    <div class="r2"><div class="fld"><label for="mo">Marca y modelo</label><input id="mo" name="moto" data-l="Moto" placeholder="Ej: Zontes ZT 350 T2" required></div><div class="fld"><label for="km">Kilometraje</label><input id="km" name="km" data-l="Kilometraje" inputmode="numeric" placeholder="Ej: 5.000"></div></div>
    <div class="fld"><label for="sv">Servicio</label><select id="sv" name="servicio" data-l="Servicio"><option>Mantención por kilometraje</option><option>Reparación</option><option>Consulta de garantía</option><option>Otro</option></select></div>
    <div class="fld"><label for="ms">Cuéntanos qué necesita tu moto</label><textarea id="ms" name="mensaje" data-l="Detalle"></textarea></div>
    <button class="btn btn--w" type="submit" title="Se abre WhatsApp">${ic('wa')} Enviar por WhatsApp</button>
  </form>
</div></section>
<section class="sec"><div class="wrap two" style="align-items:start">
  <div class="rv"><span class="eyebrow">Preguntas frecuentes</span><h2 style="margin-top:10px">Lo que más nos preguntan</h2></div>
  <div class="rv">${faqHtml(FAQ)}</div>
</div></section>`;
  add('servicio-tecnico/index.html', layout({ root: r, path: 'servicio-tecnico/', title: 'Servicio técnico de motos en Puerto Montt, garantía y envíos | Puerto Moto', desc: `Taller propio en Puerto Montt: mantenciones por kilometraje y reparaciones. Garantía de hasta ${GARANTIA}, política de cambios y despachos al sur con ${TRANSPORTE}.`, body, schema: [crumbs([['Inicio', ''], ['Servicio técnico', 'servicio-tecnico/']]), faqSchema(FAQ)] }));
})();

/* ---------- Contacto ---------- */
(function ctc() {
  const r = '../';
  const body = `${pageHead(r, [['Inicio', ''], ['Contacto', 'contacto/']], 'Contacto', 'Escríbenos, llámanos o pasa por Urmeneta 974. Te ayudamos a elegir tu moto sin apuro y con datos claros.', 'pm-bahia')}
<section class="sec"><div class="wrap"><div class="visit rv">
  <div class="info">
    <a href="https://www.google.com/maps/dir/?api=1&destination=${MAPQ}" target="_blank" rel="noopener">${ic('pin')}<span><small>Dirección</small><b>${DIR}</b></span></a>
    <div>${ic('clock')}<span><small>Horario</small><b>${HORARIO}</b></span></div>
    <a href="${wa('Hola Puerto Moto')}" target="_blank" rel="noopener" title="Se abre WhatsApp">${ic('wa')}<span><small>WhatsApp</small><b>${TEL}</b></span></a>
    <a href="tel:${TEL.replace(/\s/g, '')}">${ic('phone')}<span><small>Teléfono</small><b>${TEL}</b></span></a>
    <a href="mailto:${MAIL}">${ic('mail')}<span><small>Correo</small><b>${MAIL}</b></span></a>
    <a href="${IG}" target="_blank" rel="noopener">${ic('ig')}<span><small>Instagram</small><b>${IGH}</b></span></a>
    <div>${ic('shield')}<span><small>Razón social</small><b>${RAZON}</b><br><span style="color:var(--mut);font-size:14px">RUT ${RUT}</span></span></div>
  </div>
  <div class="mapbox"><iframe title="Mapa de Puerto Moto en Puerto Montt" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${MAPQ}&output=embed"></iframe></div>
</div>
<div class="tt rv"><a class="btn btn--p" href="https://www.google.com/maps/dir/?api=1&destination=${MAPQ}" target="_blank" rel="noopener">Cómo llegar ${ic('arrow')}</a></div>
</div></section>
<section class="sec sec--alt"><div class="wrap two">
  <div class="rv"><span class="eyebrow">Escríbenos</span><h2 style="margin:10px 0 14px">¿En qué te ayudamos?</h2><p class="lead">Cuéntanos qué moto buscas, si quieres evaluar un crédito o agendar una mantención, y te respondemos por WhatsApp. Despachamos de Temuco a Puerto Natales.</p></div>
  <form class="frm rv" data-wa-form="Hola Puerto Moto, les escribo desde el sitio web.">
    <h2>Formulario de contacto</h2>
    <div class="fld"><label for="n">Nombre</label><input id="n" name="nombre" data-l="Nombre" required autocomplete="name"></div>
    <div class="r2"><div class="fld"><label for="tl">Teléfono</label><input id="tl" name="telefono" data-l="Teléfono" inputmode="tel" autocomplete="tel"></div><div class="fld"><label for="em">Correo</label><input id="em" name="correo" data-l="Correo" type="email" autocomplete="email"></div></div>
    <div class="fld"><label for="ms">Mensaje</label><textarea id="ms" name="mensaje" data-l="Mensaje" required></textarea></div>
    <button class="btn btn--w" type="submit" title="Se abre WhatsApp">${ic('wa')} Enviar por WhatsApp</button>
  </form>
</div></section>`;
  add('contacto/index.html', layout({ root: r, path: 'contacto/', title: 'Contacto y ubicación | Puerto Moto, Puerto Montt', desc: `Puerto Moto en ${DIR}. WhatsApp ${TEL}. Motos nuevas, financiamiento y servicio técnico. Cómo llegar.`, body, schema: [dealer(), crumbs([['Inicio', ''], ['Contacto', 'contacto/']])] }));
})();

/* ---------- Créditos de imágenes ---------- */
(function cred() {
  const r = '../';
  const fuentes = [...new Set(D.filter(HAS).map(d => d.marca))].join(', ');
  const body = `${pageHead(r, [['Inicio', ''], ['Créditos', 'creditos/']], 'Créditos de imágenes', 'Fotografías de modelos y del sur de Chile usadas en este sitio.')}
<section class="sec"><div class="wrap two" style="align-items:start">
  <div><h2 style="font-size:clamp(22px,2.6vw,32px);margin-bottom:14px">Fotos de motos</h2><p class="lead">Las fotografías de producto (${fuentes}) son material oficial de cada fabricante o de su importador, usado con fines de venta. Los modelos sin foto oficial publicada se muestran como “Foto próximamente”.</p></div>
  <div><h2 style="font-size:clamp(22px,2.6vw,32px);margin-bottom:14px">Fotos del sur</h2>
    <ul class="cred">${CREDITOS.map(([n, t, a, l, u]) => `<li>${foto(r, n, { sizes: '120px' })}<span><b>${esc(t)}</b>${esc(a)} · ${u ? `<a href="${u}" target="_blank" rel="noopener">${esc(l)}, Wikimedia Commons</a>` : esc(l)}</span></li>`).join('')}</ul>
  </div>
</div></section>`;
  add('creditos/index.html', layout({ root: r, path: 'creditos/', title: 'Créditos de imágenes | Puerto Moto', desc: 'Créditos y licencias de las fotografías usadas en el sitio de Puerto Moto.', body, schema: [crumbs([['Inicio', ''], ['Créditos', 'creditos/']])] }));
})();

/* ---------- 404, sitemap, robots, assets ---------- */
add('404.html', layout({
  root: '/protipo-puertomoto/', path: '404.html', title: 'Página no encontrada | Puerto Moto', desc: 'La página que buscas no existe.',
  body: `<section class="ph"><div class="wrap"><h1>Página no encontrada</h1><p>Vuelve al inicio o revisa el catálogo.</p><div class="tt"><a class="btn btn--p" href="/protipo-puertomoto/">Inicio</a><a class="btn btn--o" href="/protipo-puertomoto/motos/" style="color:#fff">Catálogo</a></div></div></section>`
}));

// Vacía docs/ sin borrar la carpeta (en Windows falla si un servidor local la tiene abierta)
fs.mkdirSync(OUT, { recursive: true });
fs.readdirSync(OUT).forEach(f => fs.rmSync(path.join(OUT, f), { recursive: true, force: true }));
pages.forEach(([p, html]) => { const f = path.join(OUT, p); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); });
const urls = pages.map(([p]) => p).filter(p => p !== '404.html').map(p => p.replace(/index\.html$/, ''));
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${SITE}/${u}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), PROTO ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
fs.copyFileSync(path.join(SRC, 'styles.css'), path.join(OUT, 'styles.css'));
fs.copyFileSync(path.join(SRC, 'main.js'), path.join(OUT, 'main.js'));
fs.cpSync(path.join(SRC, 'img'), path.join(OUT, 'img'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'img', 'motos'), { recursive: true });
console.log(`OK: ${pages.length} páginas -> docs/  (PROTO=${PROTO})`);
