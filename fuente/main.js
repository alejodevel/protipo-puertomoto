(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var store={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var CLP=function(n){return '$'+String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.')};
var WA=document.documentElement.getAttribute('data-wa')||'56966870058';

/* Menú móvil */
var burger=$('.burger');
if(burger){burger.addEventListener('click',function(){var o=document.body.classList.toggle('menu-open');burger.setAttribute('aria-expanded',o)});}

/* Foto faltante: ocultar img y dejar la marca de agua */
function imgFallback(){$$('img[data-ph]').forEach(function(i){var f=function(){i.classList.add('nf')};if(i.complete&&i.naturalWidth===0)f();i.addEventListener('error',f)})}
imgFallback();

/* Reveal */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});$$('.rv').forEach(function(n){io.observe(n)})}else{$$('.rv').forEach(function(n){n.classList.add('in')})}

/* Hero */
var slides=$$('.sl'),dots=$$('.hero__dots button'),cur=0,tm;
function go(i){if(!slides.length)return;cur=(i+slides.length)%slides.length;slides.forEach(function(s,k){s.classList.toggle('on',k===cur)});dots.forEach(function(d,k){d.classList.toggle('on',k===cur)})}
function auto(){clearInterval(tm);if(slides.length>1&&!matchMedia('(prefers-reduced-motion:reduce)').matches)tm=setInterval(function(){go(cur+1)},6500)}
dots.forEach(function(d,k){d.addEventListener('click',function(){go(k);auto()})});
if(slides.length){go(0);auto();var h=$('.hero');if(h){var sx=0;h.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});h.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50){go(cur+(dx<0?1:-1));auto()}})}}

/* Pestañas de la vitrina */
var tabs=$$('.tab[data-t]');
tabs.forEach(function(t){t.addEventListener('click',function(){
  tabs.forEach(function(x){x.setAttribute('aria-pressed',x===t)});
  var k=t.getAttribute('data-t');
  vitShow(k);
})});
function vitShow(k){$$('#vit .card').forEach(function(c){c.hidden=k==='todas'?!c.hasAttribute('data-top'):c.getAttribute('data-tipo')!==k});var r=$('#vit');if(r)r.scrollLeft=0}
if(tabs.length)vitShow('todas');

/* Buscador rápido del home */
var ff=$('#find');
if(ff){var rg=$('input[type=range]',ff),out=$('output',ff);var up=function(){out.textContent='Hasta '+CLP(rg.value)};rg.addEventListener('input',up);up();
  ff.addEventListener('submit',function(e){e.preventDefault();var t=$('select',ff).value,q=[];if(t)q.push('tipo='+t);q.push('max='+rg.value);location.href=ff.getAttribute('data-go')+'?'+q.join('&')})}

/* Contadores */
$$('[data-n]').forEach(function(n){var to=+n.getAttribute('data-n'),done=false;var run=function(){if(done)return;done=true;var t0=performance.now();(function f(t){var p=Math.min(1,(t-t0)/1200);n.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)};
  if('IntersectionObserver' in window){new IntersectionObserver(function(es,o){if(es[0].isIntersecting){run();o.disconnect()}}).observe(n)}else run()});

/* Formularios a WhatsApp */
$$('form[data-wa-form]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
  var d=new FormData(f),t=f.getAttribute('data-wa-form')+'\n';
  d.forEach(function(v,k){if(v&&String(v).trim()){t+='\n'+(f.querySelector('[name="'+k+'"]').getAttribute('data-l')||k)+': '+v}});
  window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(t),'_blank','noopener')})});

/* Estilo (solo prototipo) */
var root=document.documentElement,sb=$('.sty-b'),sp=$('.sty'),DEF={pal:'asfalto',red:'marca',ty:'jost'};
['pal','red','ty'].forEach(function(k){var v=store.get('pm-'+k);if(v)root.setAttribute('data-'+k,v)});
function setSty(k,v){root.setAttribute('data-'+k,v);store.set('pm-'+k,v);var i=sp&&$('input[name='+k+'][value="'+v+'"]',sp);if(i)i.checked=true}
if(sb&&sp){sb.addEventListener('click',function(){var o=sp.classList.toggle('on');sb.setAttribute('aria-expanded',o)});
  document.addEventListener('click',function(e){if(sp.classList.contains('on')&&!sp.contains(e.target)&&e.target!==sb){sp.classList.remove('on');sb.setAttribute('aria-expanded',false)}});
  $$('input[name=pal],input[name=red],input[name=ty]',sp).forEach(function(i){i.checked=i.value===(root.getAttribute('data-'+i.name)||DEF[i.name]);
    i.addEventListener('change',function(){setSty(i.name,i.value);if(i.name==='pal'&&i.getAttribute('data-red'))setSty('red',i.getAttribute('data-red'))})})}

/* Financiamiento: requisitos Autofin */
var chk=$('#chk');
if(chk){var res=$('#chk-r'),bx=$$('input',chk);var upd=function(){var n=bx.filter(function(b){return b.checked}).length,f=bx.length-n;
  res.classList.toggle('ok',!f);
  res.innerHTML=f?'Te '+(f===1?'falta 1 requisito':'faltan '+f+' requisitos')+' por marcar.':'<b>¡Cumples los requisitos básicos!</b> Envíanos tu nombre completo y RUT y lo mandamos a evaluar.<br><a class="btn btn--w btn--s" href="https://wa.me/'+WA+'?text='+encodeURIComponent('Hola Puerto Moto, cumplo los requisitos para el crédito Autofin y quiero que me evalúen. Mi nombre y RUT son: ')+'" target="_blank" rel="noopener">Enviar por WhatsApp</a>'};
  bx.forEach(function(b){b.addEventListener('change',upd)});upd()}
/* Financiamiento: calculadora de pie */
var cm=$('#c-m');
if(cm){var c30=$('#c-30'),c40=$('#c-40');var r1=function(n){return CLP(Math.round(n/1000)*1000)};cm.addEventListener('change',function(){var p=+cm.value;c30.textContent=p?r1(p*.3):'—';c40.textContent=p?r1(p*.4):'—'})}

/* Catálogo */
var grid=$('#grid');
if(grid){
  var DATA=JSON.parse($('#pm-data').textContent),BY={};DATA.forEach(function(d){BY[d.id]=d});
  var cards=$$('.card',grid),empty=$('.empty'),cnt=$('#cnt'),act=$('#act');
  var S={marca:[],tipo:[],cc:'',min:'',max:'',q:'',orden:'rel',disp:false};
  var CC={'0-125':[0,125],'126-250':[126,250],'251-400':[251,400],'401-650':[401,650],'651-9999':[651,9999]};
  var norm=function(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')};
  function readURL(){var p=new URLSearchParams(location.search);S.marca=(p.get('marca')||'').split(',').filter(Boolean);S.tipo=(p.get('tipo')||'').split(',').filter(Boolean);S.cc=p.get('cc')||'';S.min=p.get('min')||'';S.max=p.get('max')||'';S.q=p.get('q')||'';S.orden=p.get('orden')||'rel';S.disp=p.get('disp')==='1'}
  function writeURL(){var p=new URLSearchParams();if(S.marca.length)p.set('marca',S.marca.join(','));if(S.tipo.length)p.set('tipo',S.tipo.join(','));if(S.cc)p.set('cc',S.cc);if(S.min)p.set('min',S.min);if(S.max)p.set('max',S.max);if(S.q)p.set('q',S.q);if(S.orden!=='rel')p.set('orden',S.orden);if(S.disp)p.set('disp','1');var s=p.toString();history.replaceState(null,'',location.pathname+(s?'?'+s:''))}
  function pass(d,skip){
    if(skip!=='marca'&&S.marca.length&&S.marca.indexOf(d.marcaSlug)<0)return false;
    if(skip!=='tipo'&&S.tipo.length&&S.tipo.indexOf(d.tipoSlug)<0)return false;
    if(skip!=='cc'&&S.cc){var r=CC[S.cc];if(d.cc<r[0]||d.cc>r[1])return false}
    if(skip!=='precio'){if(S.min&&(d.precio<+S.min||!d.precio))return false;if(S.max&&(d.precio>+S.max||!d.precio))return false}
    if(S.disp&&d.estado!=='Disponible')return false;
    if(S.q){var h=norm(d.nombre+' '+d.tipo+' '+d.cc);var ok=norm(S.q).split(/\s+/).every(function(w){return h.indexOf(w)>=0});if(!ok)return false}
    return true}
  function sortKey(d,i){var base;switch(S.orden){case'precio-asc':base=d.precio||1e12;break;case'precio-desc':base=-(d.precio||0);break;case'cc-asc':base=d.cc;break;case'cc-desc':base=-d.cc;break;case'nombre':base=0;break;default:base=i}
    return base}
  function apply(){
    var vis=0,order=DATA.map(function(d,i){return{d:d,i:i}});
    if(S.orden==='nombre')order.sort(function(a,b){return a.d.nombre.localeCompare(b.d.nombre,'es')});
    else order.sort(function(a,b){var ag=a.d.estado==='Agotado',bg=b.d.estado==='Agotado';if(ag!==bg)return ag?1:-1;return sortKey(a.d,a.i)-sortKey(b.d,b.i)});
    var pos={};order.forEach(function(o,k){pos[o.d.id]=k});
    cards.forEach(function(c){var d=BY[c.getAttribute('data-id')],ok=pass(d);c.hidden=!ok;c.style.order=pos[d.id];if(ok)vis++});
    cnt.textContent=vis+(vis===1?' moto':' motos');empty.hidden=vis>0;
    // conteos por faceta
    $$('[data-f=marca] .opt').forEach(function(o){var v=o.getAttribute('data-v'),n=DATA.filter(function(d){return d.marcaSlug===v&&pass(d,'marca')}).length;$('span',o).textContent=n;o.classList.toggle('z',!n)});
    $$('[data-f=tipo] .opt').forEach(function(o){var v=o.getAttribute('data-v'),n=DATA.filter(function(d){return d.tipoSlug===v&&pass(d,'tipo')}).length;$('span',o).textContent=n;o.classList.toggle('z',!n)});
    // chips activos
    var a=[];S.marca.forEach(function(m){a.push(['marca',m,(DATA.find(function(d){return d.marcaSlug===m})||{}).marca])});
    S.tipo.forEach(function(m){a.push(['tipo',m,(DATA.find(function(d){return d.tipoSlug===m})||{}).tipo])});
    if(S.cc)a.push(['cc','',$('.chip[data-v="'+S.cc+'"]').textContent]);
    if(S.min)a.push(['min','','Desde '+CLP(S.min)]);if(S.max)a.push(['max','','Hasta '+CLP(S.max)]);
    if(S.disp)a.push(['disp','','Solo disponibles']);if(S.q)a.push(['q','','“'+S.q+'”']);
    act.innerHTML='';a.forEach(function(x){var b=document.createElement('button');b.type='button';b.textContent=x[2];b.addEventListener('click',function(){
      if(x[0]==='marca'||x[0]==='tipo'){S[x[0]]=S[x[0]].filter(function(v){return v!==x[1]})}else if(x[0]==='disp')S.disp=false;else S[x[0]]='';sync();apply()});act.appendChild(b)});
    writeURL()}
  function sync(){
    $$('[data-f=marca] input').forEach(function(i){i.checked=S.marca.indexOf(i.value)>=0});
    $$('[data-f=tipo] input').forEach(function(i){i.checked=S.tipo.indexOf(i.value)>=0});
    $$('.chip[data-v]').forEach(function(c){c.setAttribute('aria-pressed',c.getAttribute('data-v')===S.cc)});
    $('#pmin').value=S.min;$('#pmax').value=S.max;$('#q').value=S.q;$('#ord').value=S.orden;$('#disp').checked=S.disp}
  readURL();sync();
  ['marca','tipo'].forEach(function(f){$$('[data-f='+f+'] input').forEach(function(i){i.addEventListener('change',function(){S[f]=$$('[data-f='+f+'] input:checked').map(function(x){return x.value});apply()})})});
  $$('.chip[data-v]').forEach(function(c){c.addEventListener('click',function(){S.cc=S.cc===c.getAttribute('data-v')?'':c.getAttribute('data-v');sync();apply()})});
  var dbn;function deb(f){clearTimeout(dbn);dbn=setTimeout(f,180)}
  $('#pmin').addEventListener('input',function(e){S.min=e.target.value.replace(/\D/g,'');deb(apply)});
  $('#pmax').addEventListener('input',function(e){S.max=e.target.value.replace(/\D/g,'');deb(apply)});
  $('#q').addEventListener('input',function(e){S.q=e.target.value.trim();deb(apply)});
  $('#ord').addEventListener('change',function(e){S.orden=e.target.value;apply()});
  $('#disp').addEventListener('change',function(e){S.disp=e.target.checked;apply()});
  $('#reset').addEventListener('click',function(){S={marca:[],tipo:[],cc:'',min:'',max:'',q:'',orden:'rel',disp:false};sync();apply()});
  var fl=$('.flt');$$('.fbtn,.dr-x').forEach(function(b){b.addEventListener('click',function(){fl.classList.toggle('on')})});
  $('#apply-m')&&$('#apply-m').addEventListener('click',function(){fl.classList.remove('on')});
  apply();

  /* Comparador */
  var sel=[],bar=$('#cbar'),mod=$('#mod');
  function renderBar(){bar.classList.toggle('on',sel.length>0);document.body.classList.toggle('has-cbar',sel.length>0);
    $('#cbar-l').innerHTML=sel.map(function(id){return '<span>'+BY[id].nombre+'</span>'}).join('');$('#cbar-n').textContent=sel.length+'/3';$('#cbar-go').disabled=sel.length<2;$('#cbar-go').style.opacity=sel.length<2?.45:1}
  $$('.cmp input',grid).forEach(function(i){i.addEventListener('change',function(){var id=i.value;
    if(i.checked){if(sel.length>=3){i.checked=false;return}sel.push(id)}else sel=sel.filter(function(x){return x!==id});renderBar()})});
  $('#cbar-clr').addEventListener('click',function(){sel=[];$$('.cmp input',grid).forEach(function(i){i.checked=false});renderBar()});
  $('#cbar-go').addEventListener('click',function(){
    var rows=[['Marca',function(d){return d.marca}],['Tipo',function(d){return d.tipoSing}],['Cilindrada',function(d){return d.cc+' cc'}],['Precio',function(d){return d.precio?CLP(d.precio):'Consultar'}],['Estado',function(d){return d.estado}],['Potencia',function(d){return spec(d,'Potencia máxima')}],['Torque',function(d){return spec(d,'Torque máximo')}],['Motor',function(d){return spec(d,'Tipo de motor')}]];
    function spec(d,k){var s=(d.specs||[]).filter(function(x){return x[0]===k})[0];return s?s[1]:'—'}
    var h='<table><tr><th></th>'+sel.map(function(id){return '<td><b>'+BY[id].nombre+'</b></td>'}).join('')+'</tr>';
    rows.forEach(function(r){h+='<tr><th>'+r[0]+'</th>'+sel.map(function(id){return '<td>'+r[1](BY[id])+'</td>'}).join('')+'</tr>'});
    h+='<tr><th></th>'+sel.map(function(id){return '<td><a class="btn btn--p btn--s" href="'+BY[id].url+'">Ver ficha</a></td>'}).join('')+'</tr></table>';
    $('#mod-t').innerHTML=h;mod.classList.add('on')});
  $$('[data-close]',mod).forEach(function(b){b.addEventListener('click',function(){mod.classList.remove('on')})});
  mod.addEventListener('click',function(e){if(e.target===mod)mod.classList.remove('on')});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){mod.classList.remove('on');fl.classList.remove('on')}});
}
})();
