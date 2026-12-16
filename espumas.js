// Catálogo de espumas de Sueleando (Nico, 16-12-2026: cada espuma tiene su propia ficha).
// Aquí solo va el nombre, la marca y cómo se reconoce la espuma en el campo «foam» de las fichas de zapatillas.
// Todo lo demás (familia de material, retorno, blandura, km, modelos) se calcula a partir de las fichas
// de data.js y fichas-auto.js, para que la ficha de una espuma nunca contradiga a la de una zapatilla.
// Para añadir una espuma: una línea más con [id, nombre, marca, patrón]. El patrón busca en el texto «foam».
// famSources: fuente de la familia de material. «fam» solo se usa si ninguna ficha actual da la familia
// (por ejemplo, React: solo está en versiones anteriores, que no tienen sección «Materiales»).
const foamCatalog = [
  ['zoomx','ZoomX','Nike',/ZoomX/],
  ['reactx','ReactX','Nike',/ReactX/],
  ['react','React','Nike',/\bReact\b(?!X)/],
  ['ff-blast-max','FF BLAST MAX','ASICS',/FF BLAST MAX/],
  ['ff-blast-plus','FF BLAST PLUS','ASICS',/FF BLAST PLUS/],
  ['ff-leap','FF LEAP','ASICS',/FF LEAP/],
  ['ff-turbo-2','FF TURBO²','ASICS',/FF TURBO²/],
  ['ff-turbo-plus','FF TURBO+','ASICS',/FF TURBO\+/],
  ['ff-turbo','FF TURBO','ASICS',/FF TURBO(?![+²])/],
  ['dna-loft','DNA Loft','Brooks',/DNA Loft/],
  ['dna-flash','DNA Flash','Brooks',/DNA Flash/],
  ['dna-gold','DNA Gold','Brooks',/DNA Gold/],
  ['dna-tuned','DNA Tuned','Brooks',/DNA Tuned/],
  ['biomogo-dna','BioMoGo DNA','Brooks',/BioMoGo/],
  ['pwrrun','PWRRUN','Saucony',/PWRRUN(?!\+| PB| HG)/],
  ['pwrrun-plus','PWRRUN+','Saucony',/PWRRUN\+/],
  ['pwrrun-pb','PWRRUN PB','Saucony',/PWRRUN PB(?!X)/],
  ['pwrrun-pbx','PWRRUN PBX','Saucony',/PWRRUN PBX/],
  ['pwrrun-hg','PWRRUN HG','Saucony',/PWRRUN HG/],
  ['incredilux','incrediLUX','Saucony',/incrediLUX/],
  ['nitro','NITRO','PUMA',/NITRO(?! Elite)/],
  ['nitro-elite','NITRO Elite','PUMA',/NITRO Elite/],
  ['lightstrike-pro','Lightstrike Pro','adidas',/Lightstrike Pro/],
  ['lightstrike-2','Lightstrike 2.0','adidas',/Lightstrike 2\.0/],
  ['fresh-foam-x','Fresh Foam X','New Balance',/Fresh Foam X/],
  ['fuelcell','FuelCell','New Balance',/FuelCell/],
  ['infinion','Infinion','New Balance',/Infinion/],
  ['enerzy-nxt','MIZUNO ENERZY NXT','Mizuno',/ENERZY NXT/],
  ['enerzy','MIZUNO ENERZY','Mizuno',/ENERZY(?! NXT)/],
  ['helion','Helion','On',/Helion/],
  ['surreal','Surreal','On',/Surreal/],
  ['cmeva','CMEVA','HOKA',/CMEVA/],
  ['eva-supercritica-hoka','EVA supercrítica de HOKA','HOKA',/^EVA supercrítica$/],
  ['peba-hoka','PEBA de HOKA','HOKA',/PEBA Hoka/],
  ['profly-plus','PROFLY+','HOKA',/PROFLY/],
  ['energycell-plus','EnergyCell+','Salomon',/EnergyCell/]
].map(([id,name,brand,re])=>({id,name,brand,re}));
const foamGuide='https://runrepeat.com/guides/running-shoe-foams-guide';
const famSources = {
  'lightstrike-pro':{note:'Nos costó decidir dónde colocar Lightstrike Pro, porque adidas mantiene el nombre aunque cambie la fórmula. En la Boston 13 y la Adios Pro 5 es TPEE, y desde la Evo SL 2 es TPU alifático (A-TPU). La colocamos en PEBA y TPEE porque es TPEE en dos de sus tres zapatillas actuales, pero la ficha muestra las dos familias.',src:[[foamGuide,'RunRepeat · Guía de espumas: «adidas Lightstrike Pro (TPEE / PEBA / A-TPU)»']]},
  // Nico, 16-12-2026: React = TPE + EVA según RunRepeat.
  reactx:{src:[[foamGuide,'RunRepeat · Guía de espumas: «Nike React / ReactX (TPE + EVA)»']],
    note:'Nos costó decidir dónde colocar ReactX. Tiene base de EVA, como las espumas clásicas, y por eso su vida útil se calcula con el rango de la EVA. Pero RunRepeat indica que lleva un elastómero termoplástico (TPE) mezclado, que la separa de una EVA modificada y le da su respuesta y su confort propios. Por eso la clasificamos como TPE + EVA, dentro del grupo EVA.'},
  react:{fam:'TPE + EVA',note:'Nos costó decidir dónde colocar React. Tiene base de EVA, pero RunRepeat indica que lleva un elastómero termoplástico (TPE) mezclado, que le da una respuesta distinta a la de una EVA clásica. Por eso la clasificamos como TPE + EVA, dentro del grupo EVA.',src:[[foamGuide,'RunRepeat · Guía de espumas: «Nike React / ReactX (TPE + EVA)»']]},
  // Nico, 16-12-2026: Infinion de entrenamiento = TPEE. RunRepeat da TPEE + EVA para la 1080 v15; la Infinion A-TPU es otra fórmula, de competición.
  infinion:{note:'Nos costó decidir dónde colocar Infinion, porque New Balance usa el mismo nombre para dos fórmulas. La de entrenamiento, la de la 1080 v15, es de base TPEE con un 20 % de EVA, y es la que recoge esta ficha. Hay otra Infinion de competición que RunRepeat clasifica como A-TPU. Por eso la colocamos en PEBA y TPEE.',src:[['https://runrepeat.com/new-balance-1080-v-15','RunRepeat · New Balance 1080 v15: espuma de base TPEE con un 20 % de EVA'],[foamGuide,'RunRepeat · Guía de espumas: Infinion de entrenamiento (TPEE + EVA); la de competición es A-TPU']]}
};

// Espumas que aparecen en el texto de una zapatilla, en el orden en que se nombran.
function foamsIn(text){
  return foamCatalog.map(f=>{const m=String(text||'').match(f.re);return m?{f,pos:m.index}:null;})
    .filter(Boolean).sort((a,b)=>a.pos-b.pos).map(x=>x.f);
}
// Familia de material de cada espuma según la sección «Materiales» de cada ficha actual.
// Si la ficha da una familia, vale para todas sus espumas; si da tantas como espumas nombra, van en orden.
function foamFamilies(foam){
  const out=[];
  for(const s of shoes){
    const fam=(typeof materials!=='undefined'&&materials[s.id]&&materials[s.id].fam)||null;
    if(!fam||!fam.length) continue;
    const list=foamsIn(s.foam), i=list.indexOf(foam);
    if(i<0) continue;
    let value=null;
    if(fam.length===1) value=fam[0];
    else if(list.length===fam.length) value=fam[i];
    else if(list.length===1) value=fam.join(' + ');
    if(value) out.push({value,shoe:s});
  }
  const extra=famSources[foam.id];
  if(!out.length&&extra&&extra.fam) out.push({value:extra.fam,shoe:null});
  return out;
}
// Todas las zapatillas (actuales y anteriores) que llevan la espuma.
function foamShoes(foam){
  return [...shoes,...older].filter(s=>foamsIn(s.foam).includes(foam)).sort((a,b)=>a.year-b.year||a.name.localeCompare(b.name,'es'));
}
// Grupo de la espuma en el menú: la familia de su zapatilla actual más reciente.
function foamGroup(foam){
  const fams=foamFamilies(foam).sort((a,b)=>(b.shoe?b.shoe.year:0)-(a.shoe?a.shoe.year:0));
  return fams.length?fams[0].value:'Sin clasificar todavía';
}
