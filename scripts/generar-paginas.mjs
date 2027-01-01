#!/usr/bin/env node
// Crea una página con dirección propia para cada ficha de zapatilla, para que Google pueda encontrarla.
//
// Uso:   node scripts/generar-paginas.mjs             (crea o actualiza todo)
//        node scripts/generar-paginas.mjs --comprobar (no escribe; avisa si falta ejecutarlo)
//
// Hay que ejecutarlo cada vez que cambian las fichas (data.js, fichas-auto.js, fichas-avance.js, espumas.js,
// podios.js), app.js o index.html, y subir el resultado en la misma pull request.
//
// Qué crea: zapatillas/<id>/index.html, zapatillas/index.html (la lista), fichas-paginas.js y sitemap.xml.
// No necesita navegador ni instalar nada: usa el mismo código de app.js que pinta las fichas en la web.
// Al comprar el dominio, cambia WEB aquí y la línea «canonical» de index.html, y vuelve a ejecutarlo.
import {readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, readdirSync} from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const WEB = 'https://nicovega-lab.github.io/sueleando/';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = f => readFileSync(path.join(root, f), 'utf8');
const check = process.argv.includes('--comprobar');
const esc = t => String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

// ---------- app.js sin navegador ----------
// Todo lo que no es el contenido principal se sustituye por un objeto que acepta cualquier llamada.
const nada = () => new Proxy(function(){}, {
  get: (t,k) => k===Symbol.toPrimitive ? () => '' : k===Symbol.iterator ? function*(){} : k==='length' ? 0 : k==='forEach' ? () => {} : k==='contains' ? () => false : nada(),
  set: () => true, apply: () => nada(), construct: () => nada()
});
function pintar(ruta, ids){
  const main = {innerHTML:'', dataset:{}, querySelector:()=>null, querySelectorAll:()=>[], addEventListener(){}, insertAdjacentHTML(){}, focus(){}};
  const document = {title:'', documentElement:{dataset:{ruta}}, body:nada(), activeElement:null,
    querySelector: s => s==='main' ? main : nada(), querySelectorAll: () => [], getElementById: () => null,
    addEventListener(){}, createElement: () => nada()};
  const window = {addEventListener(){}, scrollTo(){}};
  const ctx = vm.createContext({console, Intl, Date, URL, URLSearchParams, document, window, setTimeout(){}, matchMedia:nada(), CSS:{escape:x=>x},
    location:{hash:'', search:'', protocol:'https:', replace(){}}, localStorage:{getItem:()=>null, setItem(){}}});
  for(const f of codigo) f.runInContext(ctx);
  vm.runInContext('var paginasFicha='+JSON.stringify(ids), ctx);
  app.runInContext(ctx);
  return {html: main.innerHTML, title: document.title};
}
const script = f => new vm.Script(read(f), {filename:f});
const plantilla = read('index.html');
// Los mismos archivos de datos que carga index.html, en su orden.
const cargados = [...plantilla.matchAll(/<script defer src="([^"]+)"/g)].map(m => m[1]);
const sinPantalla = ['mi-espacio-zapatillas.js','mi-espacio-entrenos.js','mi-espacio.js','inicio-meta.js','secciones-meta.js','fichas-paginas.js','app.js'];
const codigo = cargados.filter(f => !sinPantalla.includes(f)).map(script);
const app = script('app.js');

const datos = vm.createContext({console, Intl, Date});
for(const f of codigo) f.runInContext(datos);
const fichas = vm.runInContext('[...shoes,...older].map(s=>({id:s.id,brand:s.brand,name:s.name,desc:s.desc}))', datos);
const ids = fichas.map(s => s.id).sort();
if(new Set(ids).size !== ids.length) throw new Error('Hay dos fichas con el mismo identificador.');
for(const id of ids) if(!/^[a-z0-9][a-z0-9.-]*$/.test(id)) throw new Error('Identificador no válido para una dirección: '+id);

// ---------- páginas ----------
function cambiar(html, de, a){
  if(!html.includes(de)) throw new Error('index.html ha cambiado y ya no contiene: '+de);
  return html.replace(de, () => a);
}
function pagina(ruta, dir, desc){
  const {html, title} = pintar(ruta, ids);
  if(!html || /undefined|no encontrada/i.test(html)) throw new Error('La página '+dir+' no se ha pintado bien.');
  const url = WEB + dir, base = '../'.repeat(dir.split('/').length - 1);
  let out = plantilla;
  out = cambiar(out, '<html lang="es">', `<html lang="es" data-ruta="${ruta}">`);
  out = cambiar(out, '<meta charset="utf-8">', `<meta charset="utf-8">\n  <base href="${base}">`);
  out = cambiar(out, out.match(/<meta name="description"[^>]*>/)[0], `<meta name="description" content="${esc(desc)}">`);
  out = cambiar(out, out.match(/<title>.*?<\/title>/)[0], `<title>${esc(title)}</title>`);
  out = cambiar(out, `<link rel="canonical" href="${WEB}">`, `<link rel="canonical" href="${url}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="Sueleando">
  <meta property="og:locale" content="es_ES">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${url}">`);
  out = cambiar(out, 'href="#contenido"', `href="${dir}#contenido"`);
  out = cambiar(out, '<main id="contenido" tabindex="-1"></main>', `<main id="contenido" tabindex="-1">${html}</main>`);
  return out.replace(/[ \t]+$/gm, '');
}

const salida = new Map();
for(const s of fichas) salida.set(`zapatillas/${s.id}/index.html`, pagina('ficha/'+s.id, `zapatillas/${s.id}/`, `${s.brand} ${s.name}. ${s.desc}`));
salida.set('zapatillas/index.html', pagina('fichas', 'zapatillas/', `Las ${fichas.length} fichas de zapatillas de running de Sueleando, por marca: peso, drop, espuma y fuentes de cada dato.`));
salida.set('fichas-paginas.js', `// Fichas que tienen página propia. Lo escribe scripts/generar-paginas.mjs: no se edita a mano.\nconst paginasFicha = ${JSON.stringify(ids, null, 1)};\n`);
const programas = readdirSync(root).filter(f => f.endsWith('.html') && f!=='index.html').sort();
salida.set('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', 'zapatillas/', ...programas, ...ids.map(id => `zapatillas/${id}/`)].map(u => `<url><loc>${WEB+u}</loc></url>`).join('\n')}\n</urlset>\n`);

// ---------- escribir o comprobar ----------
const carpeta = path.join(root, 'zapatillas');
const sobran = existsSync(carpeta) ? readdirSync(carpeta, {withFileTypes:true}).filter(d => d.isDirectory() && !ids.includes(d.name)).map(d => d.name) : [];
// Git puede guardar los saltos de línea de Windows: no cuentan como cambio.
const cambian = [...salida].filter(([f, t]) => !existsSync(path.join(root, f)) || read(f).replace(/\r\n/g,'\n') !== t);
if(check){
  if(cambian.length || sobran.length){
    console.error(`Faltan por actualizar ${cambian.length + sobran.length} archivos. Ejecuta: node scripts/generar-paginas.mjs`);
    process.exit(1);
  }
  console.log(`Todo al día: ${ids.length} fichas con página propia.`);
}else{
  for(const [f, t] of cambian){ mkdirSync(path.dirname(path.join(root, f)), {recursive:true}); writeFileSync(path.join(root, f), t); }
  for(const d of sobran) rmSync(path.join(carpeta, d), {recursive:true});
  console.log(`${ids.length} fichas. Archivos actualizados: ${cambian.length}. Páginas retiradas: ${sobran.length}.`);
}
