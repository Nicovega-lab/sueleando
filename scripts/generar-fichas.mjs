#!/usr/bin/env node
// Genera fichas de zapatillas a partir de DATOS sueltos de RunRepeat y Runnea.
//
// Uso:   node scripts/generar-fichas.mjs <slug-runrepeat> [<slug-runrepeat> ...]
// Ej.:   node scripts/generar-fichas.mjs hoka-mach-x-3 brooks-ghost-max-4
//        node scripts/generar-fichas.mjs --clasificar   (solo recalcula estilos y fuentes de las fichas de data.js)
//
// Qué toma de cada web (y nada más):
//   RunRepeat → cifras de su tabla de laboratorio (con la media de su categoría) y los datos anunciados por la marca
//               (altura, peso, drop, terreno, tipo de zapatilla, ritmo, «arch support»).
//   Runnea    → las etiquetas de su ficha técnica: peso, drop, superficie, uso, ritmo, distancias y amortiguación.
// Qué NO toma nunca: textos de las reseñas, notas o puntuaciones, fotos, precios, enlaces de compra,
//   la etiqueta de pisada, «pie», «apoyo» ni las «condiciones» (lesiones) que RunRepeat asocia a un modelo.
//
// Los textos de la ficha los escribe este programa desde cero, comparando cada cifra con la media de su
// categoría. El resultado se guarda en fichas-auto.js y entra en la web solo cuando Nico fusiona la pull request.

import {execFileSync} from 'node:child_process';
import {readFileSync, writeFileSync, existsSync} from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STYLE = ['Diario','Máxima amortiguación','Estabilidad','Ritmo','Competición','Trail'];
const [DIARIO, MAXIMA, ESTABILIDAD, RITMO, COMPETICION, TRAIL] = [0,1,2,3,4,5];

// ---------- Descarga y limpieza ----------
// Con CACHE_DIR=/ruta guarda cada página descargada y no la vuelve a pedir (útil para pruebas).
function get(url){
  const dir = process.env.CACHE_DIR;
  const file = dir && path.join(dir, url.replace(/[^a-z0-9]+/gi,'_'));
  if(file && existsSync(file)) return readFileSync(file,'utf8');
  const html = fetchUrl(url);
  if(file && html) writeFileSync(file, html);
  return html;
}
function fetchUrl(url){
  try{ return execFileSync('curl',['-sL','--max-time','40','-A','Mozilla/5.0 (Sueleando; revision manual)',url],{encoding:'utf8',maxBuffer:30e6}); }
  catch{ return ''; }
}
function tokens(html){
  const ent = {amp:'&',lt:'<',gt:'>',quot:'"',nbsp:' ','#39':"'",'#x27':"'"};
  return html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g,'')
    .replace(/<[^>]+>/g,'\n')
    .replace(/&(#?\w+);/g,(m,k)=>ent[k]??(k[0]==='#'?String.fromCharCode(k[1]==='x'?parseInt(k.slice(2),16):+k.slice(1)):m))
    .split('\n').map(x=>x.trim()).filter(Boolean);
}
const num = t => { const m = String(t??'').replace(',','.').match(/-?\d+(\.\d+)?/); return m?Number(m[0]):null; };

// ---------- RunRepeat ----------
function runrepeat(slug){
  const html = get('https://runrepeat.com/'+slug);
  if(!/Lab test results/.test(html)) return null;
  const T = tokens(html);
  const title = (html.match(/<title>Cut in half:\s*(.*?) Review \((\d{4})/)||[]);
  const start = T.indexOf('Lab test results');
  const lab = {};
  const labels = ['Shock absorption heel','Energy return forefoot','Heel stack','Forefoot stack','Drop','Midsole softness','Toebox width','Flexibility / Stiffness','Torsional rigidity','Outsole thickness','Outsole durability','Forefoot traction','Weight','Midsole width - forefoot','Midsole width - heel','Breathability'];
  for(let i=start;i<T.length && T[i]!=='Specs (brand)';i++){
    if(labels.includes(T[i]) && !(T[i] in lab)){
      const k = T[i+1]===T[i]?i+1:i;   // «Weight | Weight | valor | media»
      const v=T[k+1]||'', a=T[k+2]||'';
      if(T[i]==='Weight'){ lab.Weight=[num((v.match(/\((\d+)g\)/)||[])[1]), num((a.match(/\((\d+)g\)/)||[])[1])]; }
      else lab[T[i]]=[num(v),num(a)];
    }
  }
  // Datos anunciados por la marca
  const spec = {}; const s0 = T.indexOf('Specs (brand)');
  if(s0>0){
    let key=null;
    for(let i=s0+1;i<T.length && i<s0+260;i++){
      const t=T[i];
      if(/^(Compare popularity|SKUs:|Author)/.test(t)) break;
      if(/:$/.test(t) && !/^(Men|Women):$/.test(t)){ key=t.slice(0,-1); spec[key]=spec[key]||[]; continue; }
      if(!key || t==='|' || t===',' || t==='BRAND') continue;
      if(/^(Men|Women):$/.test(t)){ spec[key].push(t); continue; }
      spec[key].push(t);
    }
  }
  const men = arr => { if(!arr) return null; const i=arr.indexOf('Men:'); return arr[i>=0?i+1:0]; };
  const text = T.join(' ');
  return {
    slug, name: title[1]||slug, year: Number(title[2])||null, text,
    lab,
    spec: {
      w: num((men(spec['Weight'])||'').match(/(\d+)g/)?.[1]),
      drop: num(men(spec['Drop'])), heel: num(men(spec['Heel height'])), fore: num(men(spec['Forefoot height'])),
      terrain: spec['Terrain']||[], arch: spec['Arch support']||[], pace: spec['Pace']||[], type: spec['Type']||[],
      widths: spec['Widths available']||[], brand: (spec['Brand']||[])[0]||null, collection: (spec['Collection']||[])[0]||null,
      release: (spec['Release date']||[])[0]||null
    }
  };
}

// ---------- Runnea ----------
let runneaIndex = null;
function runneaUrl(brand, rrSlug){
  if(!runneaIndex){
    const idx = get('https://www.runnea.com/sitemap.xml');
    const maps = [...idx.matchAll(/<loc>([^<]*sitemap\.productos\.(?!todas)[^<]*)<\/loc>/g)].map(m=>m[1]);
    runneaIndex = maps.flatMap(u=>[...get(u).matchAll(/<loc>(https:\/\/www\.runnea\.com\/zapatillas-running\/[^<]*)<\/loc>/g)].map(m=>m[1]));
  }
  const b = brand.toLowerCase().replace(/\s+/g,'-');
  const model = rrSlug.replace(new RegExp('^'+b+'-'),'').replace(/-v-(\d+)/,'-v$1');
  const norm = s => s.replace(/fuel-cell/g,'fuelcell').replace(/^gel-/,'');
  return runneaIndex.find(u=>{ const m=u.match(/zapatillas-running\/([^/]+)\/([^/]+)\//); return m && m[1]===b && norm(m[2])===norm(model); }) || null;
}
function runnea(url){
  if(!url) return null;
  const T = tokens(get(url));
  // La ficha técnica es el bloque «Características» que empieza por «Género». El índice del artículo
  // también se llama «Características» y no se lee.
  const i = T.findIndex((t,k)=>t==='Características' && T[k+1]==='Género'), j = T.findIndex((t,k)=>k>i && t==='Ligereza');
  if(i<0||j<0||j-i>120) return null;
  // Solo etiquetas cortas: si algo parece una frase, no se guarda.
  const block = T.slice(i+1,j).filter(t=>t.length<=30);
  const keys = ['Género','Peso Hombre','Peso Mujer','Drop','Amortiguacion','Constitución','Pisada','Superficie','Uso','Ritmo','Pie','Apoyo','Distancia','Color','Año'];
  const f = {}; let key=null;
  for(const t of block){ if(keys.includes(t)){ key=t; f[key]=[]; } else if(key) f[key].push(t); }
  // Solo lo que describe el uso. Pisada, pie, apoyo y constitución se descartan a propósito.
  return { url, w:num((f['Peso Hombre']||[])[0]), drop:num((f['Drop']||[])[0]),
    superficie:f['Superficie']||[], uso:f['Uso']||[], ritmo:f['Ritmo']||[], distancia:f['Distancia']||[], amortiguacion:f['Amortiguacion']||[] };
}

// ---------- Estilos (pueden ser varios) ----------
// Reglas públicas, explicadas en el README. El primer estilo de la lista es el principal.
function classify(rr, rn, lab){
  const has = (arr, re) => (arr||[]).some(x=>re.test(x));
  const s = new Set();
  const heel = lab?.heel ?? rr?.spec.heel;
  if(has(rr?.spec.terrain,/trail/i) || has(rn?.superficie,/monta|trail/i)) s.add(TRAIL);
  if(has(rr?.spec.arch,/stability/i)) s.add(ESTABILIDAD);
  // Runnea marca a menudo «Entrenamiento» y «Competición» a la vez: solo cuenta si es solo de competición.
  if(has(rr?.spec.pace,/competition|race/i) || (has(rn?.uso,/competici/i) && !has(rn?.uso,/entrenamiento/i))) s.add(COMPETICION);
  if(has(rr?.spec.pace,/tempo/i) || has(rn?.ritmo,/< ?4:30/)) s.add(RITMO);
  // Las de competición y las de trail ya son altas por diseño: ahí la altura no las hace de máxima amortiguación.
  if(!s.has(COMPETICION) && !s.has(TRAIL) && (has(rn?.amortiguacion,/tope/i) || (heel!=null && heel>=40))) s.add(MAXIMA);
  if(!s.has(TRAIL) && (has(rr?.spec.pace,/daily/i) || (has(rn?.uso,/entrenamiento/i) && has(rn?.ritmo,/> ?5:30|4:30 ?- ?5:30/)))) s.add(DIARIO);
  if(!s.size) s.add(DIARIO);
  const order = [TRAIL, ESTABILIDAD, COMPETICION, MAXIMA, RITMO, DIARIO];
  return order.filter(x=>s.has(x));
}

// ---------- Espuma y kilómetros (método de la biblioteca de espumas) ----------
const lib = JSON.parse(readFileSync(path.join(root,'scripts/espumas-km.json'),'utf8'));
const FOAM_PATTERNS = {
  'nike-zoomx':/\bZoomX\b/i,'nike-reactx':/\bReactX\b/i,'nike-cushlon':/\bCushlon\b/i,
  'adidas-lightstrike-pro':/Lightstrike Pro/i,'adidas-lightstrike-2':/Lightstrike 2/i,'adidas-boost':/\bBoost\b/,'adidas-dreamstrike-plus':/Dreamstrike\+/i,
  'asics-ff-luxe-plus':/FF ?Luxe ?(\+|Plus)/i,'asics-ff-turbo-plus':/FF ?Turbo ?(\+|Plus)/i,'asics-ff-turbo2':/FF ?Turbo ?(²|2|Squared)/i,'asics-ff-leap':/FF ?Leap/i,'asics-ff-blast-max':/FF ?Blast ?Max/i,'asics-ff-blast-plus':/FF ?Blast ?(\+|Plus)/i,
  'nb-infinion':/Infinion/i,'nb-fuelcell-peba':/FuelCell/i,'nb-fresh-foam-x':/Fresh ?Foam ?X/i,
  'brooks-dna-gold':/DNA Gold/i,'brooks-dna-hype':/DNA Hype/i,'brooks-dna-tuned':/DNA Tuned/i,'brooks-dna-flash':/DNA Flash/i,'brooks-dna-loft-v3':/DNA Loft/i,
  'saucony-pwrrun-pb':/PWRRUN ?PBX?\b/i,'saucony-pwrrun-hg':/PWRRUN ?HG/i,'saucony-incredilux':/incrediLUX/i,'saucony-incredirun':/incrediRUN/i,'saucony-pwrrun-plus':/PWRRUN ?\+/i,'saucony-pwrrun':/PWRRUN\b/i,
  'hoka-peba':/\bPEBA|Pebax/i,'hoka-sceva':/supercritical/i,'hoka-eva':/\bCMEVA\b|compression[- ]molded EVA/i,
  'mizuno-enerzy-xp':/Enerzy XP/i,'mizuno-enerzy-lite-plus':/Enerzy Lite ?\+/i,'mizuno-enerzy-nxt':/Enerzy NXT/i,'mizuno-enerzy-core':/Enerzy Core/i,
  'puma-nitro-elite':/Nitro Elite/i,'puma-nitro':/\bNitro(Foam)?\b/i,
  'on-helion-hf':/Helion HF|Helion hyperfoam/i,'on-helion':/Helion/i,
  'skechers-hyperburst-pro':/Hyper ?Burst ?Pro/i,'skechers-hyperburst':/Hyper ?Burst(?! ?Pro)/i,
  'salomon-optifoam2':/optiFOAM/i,'salomon-energy-foam':/Energy ?Foam|EnergyCell/i
};
function foamOf(brand, rr){
  const b = brand.toLowerCase().replace('new balance','new balance');
  const candidates = lib.espumas.filter(e=>FOAM_PATTERNS[e.id] && e.marca.toLowerCase().startsWith(b.split(' ')[0]));
  const hits = candidates.map(e=>({e, n:(rr.text.match(new RegExp(FOAM_PATTERNS[e.id].source,'gi'))||[]).length})).filter(x=>x.n>0).sort((a,b)=>b.n-a.n);
  // Evita contar dos veces la misma familia comercial (p. ej. FF Blast Max y FF Blast+)
  const picked=[]; for(const h of hits){ if(picked.length<2 && !picked.some(p=>p.e.familia===h.e.familia)) picked.push(h); }
  return picked.filter(p=>p.n>=Math.max(2,picked[0]?.n/3)).map(p=>p.e);
}
function kmOf(foams, sole){
  if(!foams.length) return null;
  const ranges = foams.map(f=>lib.familias[f.familia]?.km).filter(Boolean);
  if(!ranges.length) return null;
  let lo = ranges.reduce((a,r)=>a+r[0],0)/ranges.length, hi = ranges.reduce((a,r)=>a+r[1],0)/ranges.length;
  const factor = sole==null?1:sole>=3?1.1:sole>=2.5?1:0.9;
  const r50 = x => Math.round(x*factor/50)*50;
  lo=r50(lo); hi=r50(hi);
  const fam = foams.map(f=>f.familia);
  const top = fam.includes('PEBA')&&fam.length===1?300:fam.includes('TPEE')&&fam.length===1?250:Math.floor(lo*0.6/50)*50;
  return [lo,hi,50,top];
}

// ---------- Textos propios a partir de las cifras ----------
const es = n => n==null?'—':new Intl.NumberFormat('es-ES').format(n);
const list = a => a.length<2?a.join(''):a.slice(0,-1).join(', ')+' o '+a[a.length-1];
function compareText(v, avg, {more, less, same, tol}){
  if(v==null||avg==null) return null;
  return v>avg+tol?more:v<avg-tol?less:same;
}
function write(rr, rn, styles, foams, km, prevShoe){
  const L = rr.lab, sp = rr.spec;
  const lab = {
    w:L['Weight']?.[0], drop:L['Drop']?.[0], heel:L['Heel stack']?.[0], fore:L['Forefoot stack']?.[0],
    sa:L['Shock absorption heel']?.[0], er:L['Energy return forefoot']?.[0], soft:L['Midsole softness']?.[0],
    toe:L['Toebox width']?.[0], flex:L['Flexibility / Stiffness']?.[0], tors:L['Torsional rigidity']?.[0], sole:L['Outsole thickness']?.[0]
  };
  const avg = k => L[k]?.[1];
  const brandDrop = sp.drop ?? rn?.drop ?? null;
  const main = STYLE[styles[0]].toLowerCase();
  const other = styles.slice(1).map(i=>STYLE[i].toLowerCase());
  const foamName = foams.length?foams.map(f=>f.nombre).join(' + '):'Espuma sin identificar en las fuentes';
  const pros=[], cons=[];
  const soft = compareText(lab.soft, avg('Midsole softness'), {more:'firme', less:'blanda', same:'de dureza media', tol:3});
  const er = compareText(lab.er, avg('Energy return forefoot'), {more:'alto', less:'bajo', same:'en la media', tol:3});
  const sa = compareText(lab.sa, avg('Shock absorption heel'), {more:'alta', less:'baja', same:'en la media', tol:8});
  const w = compareText(lab.w, avg('Weight'), {more:'más pesada', less:'más ligera', same:'de peso medio', tol:8});
  const toe = compareText(lab.toe, avg('Toebox width'), {more:'amplia', less:'estrecha', same:'de anchura media', tol:1.5});
  const flex = compareText(lab.flex, avg('Flexibility / Stiffness'), {more:'rígida', less:'flexible', same:'de flexión media', tol:4});
  const tors = compareText(lab.tors, avg('Torsional rigidity'), {more:'alta', less:'baja', same:'media', tol:3});
  const sole = compareText(lab.sole, avg('Outsole thickness'), {more:'gruesa', less:'fina', same:'de grosor medio', tol:0.4});

  if(er==='alto') pros.push(`Retorno de energía alto en el antepié (${es(lab.er)} %)`); else if(er==='bajo') cons.push(`Retorno de energía bajo (${es(lab.er)} %)`);
  if(sa==='alta') pros.push('Absorción de impacto en el talón por encima de la media'); else if(sa==='baja') cons.push('Absorción de impacto en el talón por debajo de la media');
  if(w==='más ligera') pros.push(`Más ligera que la media de su categoría (${es(lab.w)} g)`); else if(w==='más pesada') cons.push(`Más pesada que la media de su categoría (${es(lab.w)} g)`);
  if(toe==='amplia') pros.push('Puntera amplia'); else if(toe==='estrecha') cons.push('Puntera estrecha');
  if(sole==='gruesa') pros.push('Suela gruesa'); else if(sole==='fina') cons.push('Suela fina');
  const [wear,wearAvg] = L['Outsole durability']||[];
  if(wear!=null && wearAvg && wear>=wearAvg*1.3) cons.push(`La suela se desgastó más que la media en el ensayo de abrasión (${es(wear)} mm; media ${es(wearAvg)} mm)`);
  if(tors==='alta') pros.push('Base rígida a la torsión'); else if(tors==='baja') cons.push('Poca rigidez a la torsión');
  if(lab.drop!=null && brandDrop!=null && Math.abs(lab.drop-brandDrop)>2) cons.push(`Drop medido (${es(lab.drop)} mm) distinto del anunciado (${es(brandDrop)} mm)`);
  if(sp.widths.some(x=>/wide/i.test(x))) pros.push('Existe versión ancha');

  const feel = [
    soft?`Mediasuela ${soft} según el durómetro${lab.soft!=null?` (${es(lab.soft)} AC; media ${es(avg('Midsole softness'))})`:''}.`:'',
    er?`Retorno de energía ${er} para su categoría.`:'',
    flex?`Al doblarla resulta ${flex}.`:''
  ].filter(Boolean).join(' ');
  const fit = toe?`Puntera ${toe} según las mediciones (${es(lab.toe)} mm; media ${es(avg('Toebox width'))} mm).${sp.widths.some(x=>/wide/i.test(x))?' Hay versión ancha.':''} Pruébala con el pie en carga y comprueba la holgura de los dedos.`:'Sin medición de la puntera. Pruébala con el pie en carga.';
  const usos = rn?.distancia?.length?` Runnea la indica para ${rn.distancia.map(x=>x.toLowerCase()).join(', ')}.`:'';
  const desc = `Zapatilla de ${main}${other.length?` que también encaja en ${other.length>1?other.slice(0,-1).join(', ')+' y '+other.at(-1):other[0]}`:''}, con ${foamName.toLowerCase().startsWith('espuma sin')?'una espuma que las fuentes no identifican':foamName} y ${es(lab.heel)} mm de altura en el talón.`;
  const yes = `Buscas una zapatilla de ${list([main,...other])}${soft==='blanda'?' con tacto blando':soft==='firme'?' con tacto firme':''}.${usos}`;
  const no = [w==='más pesada'?'buscas poco peso':'', toe==='estrecha'?'tienes el antepié ancho':'', er==='bajo'?'quieres rebote':'', soft==='blanda'?'prefieres una base firme':''].filter(Boolean);
  const criterion = `${brandDrop!=null?`La marca anuncia ${es(brandDrop)} mm de drop${lab.drop!=null?` y el laboratorio midió ${es(lab.drop)} mm`:''}. `:''}${lab.heel!=null?`Con ${es(lab.heel)} mm bajo el talón${lab.fore!=null?` y ${es(lab.fore)} mm bajo el antepié`:''}, `:''}la sensación cambia mucho de un corredor a otro: pruébala trotando, no solo caminando, antes de usarla en tiradas largas.`;
  const contrastParts = [];
  if(sp.w||lab.w||rn?.w) contrastParts.push(`Peso: ${[sp.w!=null?`la marca anuncia ${es(sp.w)} g`:null, lab.w!=null?`RunRepeat midió ${es(lab.w)} g`:null, rn?.w!=null?`Runnea indica ${es(rn.w)} g`:null].filter(Boolean).join(', ')}.`);
  if(brandDrop!=null||rn?.drop!=null) contrastParts.push(`Drop: ${[sp.drop!=null?`la marca anuncia ${es(sp.drop)} mm`:null, lab.drop!=null?`RunRepeat midió ${es(lab.drop)} mm`:null, rn?.drop!=null?`Runnea indica ${es(rn.drop)} mm`:null].filter(Boolean).join(', ')}.`);
  const change = prevShoe?.lab
    ? `Frente a la ${prevShoe.name}: peso ${es(prevShoe.lab[0])} → ${es(lab.w)} g, talón ${es(prevShoe.lab[3])} → ${es(lab.heel)} mm y retorno ${es(prevShoe.lab[6])} → ${es(lab.er)} %, según las muestras de RunRepeat.`
    : 'Primera versión de esta familia en la biblioteca de Sueleando.';
  return {
    lab:[lab.w, lab.drop, brandDrop, lab.heel, lab.fore, lab.sa, lab.er],
    extra:[lab.soft, lab.toe, lab.flex, lab.tors, lab.sole],
    desc, feel, fit,
    pros: pros.slice(0,3).length?pros.slice(0,3):['Datos de laboratorio completos'],
    cons: cons.slice(0,3).length?cons.slice(0,3):['Sin puntos débiles claros en las mediciones'],
    yes, no: no.length?`${list(no)[0].toUpperCase()+list(no).slice(1)}.`:'Buscas un uso muy distinto de los estilos que indica la ficha.',
    criterion, change, contrast: contrastParts.join(' ')
  };
}

function plateOf(text){
  const n = re => (text.match(re)||[]).length;
  const carbon = n(/carbon(-fiber| fiber)? plate|carbon-plated/gi), plate = n(/\bplate\b/gi);
  if(/carbon[- ]fiber[- ]reinforced nylon/i.test(text)) return 'Placa de nailon reforzado con fibra de carbono (según RunRepeat)';
  if(carbon>=2) return 'Placa de carbono (según RunRepeat)';
  if(plate>=3) return 'Placa (RunRepeat la menciona; tipo por confirmar)';
  return 'Sin placa mencionada';
}

// ---------- Programa ----------
function loadData(){
  // fichas-avance.js no se lee a propósito: al generar la ficha con mediciones, la de avance se borra a mano.
  const ctx = {}; vm.createContext(ctx);
  vm.runInContext(readFileSync(path.join(root,'data.js'),'utf8')+';this.shoes=shoes;this.older=older;',ctx);
  const autoFile = path.join(root,'fichas-auto.js');
  const auto = existsSync(autoFile)?JSON.parse(readFileSync(autoFile,'utf8').match(/const autoShoes = (\[[\s\S]*\]);/)[1]):[];
  return {shoes:ctx.shoes, older:ctx.older, auto};
}
function familyOf(name, collection, brand){
  const base = name.replace(new RegExp('^'+brand+'\\s+','i'),'').replace(/\s+v?\d+(\s|$).*/i,'').trim();
  return base || (collection||'').replace(new RegExp('^'+brand+'\\s+','i'),'');
}
const BRAND_NAMES = {nike:'Nike',asics:'ASICS',hoka:'HOKA',brooks:'Brooks',saucony:'Saucony',adidas:'adidas','new-balance':'New Balance',puma:'PUMA',mizuno:'Mizuno',on:'On',salomon:'Salomon',skechers:'Skechers'};
function brandOf(slug){ const k=Object.keys(BRAND_NAMES).sort((a,b)=>b.length-a.length).find(k=>slug.startsWith(k+'-')); return k?BRAND_NAMES[k]:null; }

const args = process.argv.slice(2);
const {shoes, older, auto} = loadData();
// FECHA=AAAA-MM-DD agrupa las fichas nuevas en la actualización de ese día (por defecto, hoy).
const today = process.env.FECHA || new Date().toISOString().slice(0,10);

if(args[0]==='--clasificar'){
  // Para las fichas escritas a mano: propone estilos y busca la ficha de Runnea. No toca los textos.
  const out = {};
  for(const s of shoes){
    const rr = runrepeat(s.id); const url = runneaUrl(s.brand, s.id); const rn = runnea(url);
    const lab = {heel:s.lab?.[3]};
    const proposed = classify(rr, rn, lab);
    const styles = [s.segment, ...proposed.filter(x=>x!==s.segment)];
    out[s.id] = {styles, runnea:url};
    console.error(`${s.id}: ${styles.map(i=>STYLE[i]).join(' · ')}${url?'':' (sin ficha en Runnea)'}`);
  }
  writeFileSync(path.join(root,'scripts/estilos-propuestos.json'), JSON.stringify(out,null,1));
  console.error('Guardado en scripts/estilos-propuestos.json');
  process.exit(0);
}

if(!args.length){ console.error('Uso: node scripts/generar-fichas.mjs <slug-runrepeat> [...]'); process.exit(1); }
const known = new Set([...shoes,...older].map(s=>s.id));
const result = auto.filter(a=>!args.includes(a.id));
for(const slug of args){
  if(known.has(slug)){ console.error(`${slug}: ya tiene ficha escrita a mano, se omite.`); continue; }
  const brand = brandOf(slug);
  const rr = runrepeat(slug);
  if(!rr || !brand){ console.error(`${slug}: RunRepeat no tiene datos de laboratorio de este modelo, se omite.`); continue; }
  const url = runneaUrl(brand, slug); const rn = runnea(url);
  const styles = classify(rr, rn, {heel:rr.lab['Heel stack']?.[0]});
  const foams = foamOf(brand, rr);
  const km = kmOf(foams, rr.lab['Outsole thickness']?.[0]);
  const name = rr.name.replace(new RegExp('^'+brand+'\\s+','i'),'');
  const family = familyOf(name, rr.spec.collection, brand);
  const prev = [...shoes,...older].filter(x=>x.brand===brand && x.family===family).sort((a,b)=>(b.year||0)-(a.year||0))[0] || null;
  const text = write(rr, rn, styles, foams, km, prev);
  const surface = styles.includes(TRAIL)?'Trail':'Asfalto';
  result.push({id:slug, brand, name, family, year: rr.year || Number((rr.spec.release||'').match(/\d{4}/)?.[0]) || null,
    segment: styles[0], styles, surface,
    foam: foams.length?foams.map(f=>f.nombre).join(' + '):'Sin identificar en las fuentes',
    plate: plateOf(rr.text),
    ...text, spec:{w:rr.spec.w, drop:rr.spec.drop, heel:rr.spec.heel, fore:rr.spec.fore}, sr:null,
    prev: prev?.id||null, km, runnea: rn?url:null, auto: today});
  console.error(`${slug}: ${styles.map(i=>STYLE[i]).join(' · ')} · espuma ${foams.map(f=>f.nombre).join(' + ')||'sin identificar'} · Runnea ${rn?'sí':'no'}`);
}
result.sort((a,b)=>a.brand.localeCompare(b.brand,'es')||a.name.localeCompare(b.name,'es'));
writeFileSync(path.join(root,'fichas-auto.js'),
`// Fichas generadas por scripts/generar-fichas.mjs a partir de datos sueltos de RunRepeat y Runnea.
// No se edita a mano: para corregir una ficha, pásala a data.js y bórrala de aquí.
// Sin fotos, sin precios y sin enlaces de compra.
const autoShoes = ${JSON.stringify(result,null,1)};
shoes.push(...autoShoes);
`);
console.error(`fichas-auto.js: ${result.length} fichas automáticas.`);
