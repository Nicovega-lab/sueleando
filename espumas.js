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
  ['ff-luxe-plus','FF LUXE PLUS','ASICS',/FF LUXE PLUS/],
  ['ff-leap','FF LEAP','ASICS',/FF LEAP/],
  ['ff-turbo-2','FF TURBO²','ASICS',/FF TURBO²/],
  ['ff-turbo-plus','FF TURBO+','ASICS',/FF TURBO\+/],
  ['ff-turbo','FF TURBO','ASICS',/FF TURBO(?![+²])/],
  ['dna-loft','DNA Loft','Brooks',/DNA Loft/],
  ['dna-flash','DNA Flash','Brooks',/DNA Flash/],
  ['dna-gold','DNA Gold','Brooks',/DNA Gold/],
  ['dna-tuned','DNA Tuned','Brooks',/DNA Tuned/],
  ['dna-rise-tuned','DNA Rise Tuned','Brooks',/DNA Rise Tuned/],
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
  // Nico, 16-12-2026: Infinion se separa en dos fichas, una por material.
  ['infinion','Infinion TPEE','New Balance',/Infinion(?! A-TPU)/],
  ['infinion-atpu','Infinion A-TPU','New Balance',/Infinion A-TPU/],
  ['enerzy-nxt','MIZUNO ENERZY NXT','Mizuno',/ENERZY NXT/],
  ['enerzy','MIZUNO ENERZY','Mizuno',/ENERZY(?! NXT)/],
  ['helion','Helion','On',/Helion/],
  ['surreal','Surreal','On',/Surreal/],
  ['cmeva','CMEVA','HOKA',/CMEVA/],
  ['eva-supercritica-hoka','EVA supercrítica de HOKA','HOKA',/^EVA supercrítica$/],
  ['peba-hoka','PEBA de HOKA','HOKA',/PEBA Hoka/],
  ['profly-plus','PROFLY+','HOKA',/PROFLY/],
  ['energycell-plus','EnergyCell+','Salomon',/EnergyCell/],
  ['etpu-salomon','eTPU supercrítica de Salomon','Salomon',/^eTPU supercrítica$/],
  // Nico, 27-12-2026: Hyper Burst Pro pasa de EVA supercrítica a A-TPU. La Hyper Burst normal sigue siendo EVA.
  ['hyper-burst-pro','Hyper Burst Pro','Skechers',/Hyper Burst Pro/]
].map(([id,name,brand,re])=>({id,name,brand,re}));
const foamGuide='https://runrepeat.com/guides/running-shoe-foams-guide';
const famSources = {
  'lightstrike-pro':{note:'adidas mantiene el nombre Lightstrike Pro aunque cambie la fórmula, y eso complica clasificarla. En la Boston 13 y la Adios Pro 5 es TPEE, y desde la Evo SL 2 es TPU alifático (A-TPU). Va en el grupo TPEE porque es TPEE en dos de sus tres zapatillas actuales, aunque la ficha muestra las dos familias.',src:[[foamGuide,'RunRepeat · Guía de espumas: «adidas Lightstrike Pro (TPEE / PEBA / A-TPU)»']]},
  // Nico, 16-12-2026: React = TPE + EVA según RunRepeat.
  reactx:{src:[[foamGuide,'RunRepeat · Guía de espumas: «Nike React / ReactX (TPE + EVA)»']],
    note:'ReactX está a medio camino entre dos grupos. Su base es EVA, así que su vida útil se calcula con el rango de la EVA. Lo que la separa de una EVA modificada es el elastómero termoplástico (TPE) que, según RunRepeat, lleva mezclado, y que le da su respuesta y su confort propios. Por eso figura como TPE + EVA, dentro del grupo EVA.'},
  react:{fam:'TPE + EVA',note:'React es la antecesora de ReactX y comparte su mezcla: EVA con un elastómero termoplástico (TPE), según RunRepeat. Ese TPE le da una respuesta más elástica que la de una EVA clásica. Las fichas de sus zapatillas no tienen sección «Materiales», así que su familia sale de esa fuente.',src:[[foamGuide,'RunRepeat · Guía de espumas: «Nike React / ReactX (TPE + EVA)»']]},
  // Nico, 16-12-2026: Infinion de entrenamiento = TPEE. RunRepeat da TPEE + EVA para la 1080 v15; la Infinion A-TPU es otra fórmula, de competición.
  // Nico, 16-12-2026: la Infinion de TPU alifático tiene ficha propia antes de enlazarle ninguna zapatilla.
  'infinion-atpu':{fam:'TPU alifático (A-TPU)',note:'Es la segunda fórmula que New Balance vende con el nombre Infinion. Según RunRepeat, debutó en la SuperComp Elite v6; GearJunkie y RoadTrailRun la sitúan también en la Rebel Run v6, que llega en febrero de 2027. Ninguna de las dos está todavía en la biblioteca, así que esta ficha no tiene mediciones propias: se llenará cuando entre la primera zapatilla. No confundir con la <a href="#espumas/infinion">Infinion TPEE</a> de la 1080 v15.',src:[[foamGuide,'RunRepeat · Guía de espumas: «New Balance Infinion (A-TPU)», estrenada en la SuperComp Elite v6'],['https://gearjunkie.com/footwear/running-footwear/15-most-exciting-2027-shoes-the-running-event','GearJunkie · Rebel Run v6 con Infinion ATPU (15-12-2026)'],['https://www.roadtrailrun.com/2026/12/new-balance-rebel-run-v6-multi-tester.html','RoadTrailRun · Rebel Run v6: Infinion «probablemente ATPU»']]},
  'hyper-burst-pro':{fam:'TPU alifático (A-TPU)',note:'Skechers usa el nombre Hyper Burst para dos materiales. La Hyper Burst sin apellido es EVA supercrítica; la Pro es TPU alifático (A-TPU). La propia Pro ha cambiado: RunRepeat cuenta que la primera era de otro TPU y que la fórmula actual, en perlas de A-TPU, llegó con la Aero Razor. Si tienes una zapatilla más antigua con Hyper Burst Pro, esta clasificación puede no valer para ella.',src:[[foamGuide,'RunRepeat · Guía de espumas: «Skechers Hyper Burst Pro (A-TPU)»'],['https://runrepeat.com/skechers-aero-elite','RunRepeat · Aero Elite: Hyper Burst Pro es A-TPU supercrítico'],['https://www.roadtrailrun.com/2026/12/michael-ellenbergers-skechers.html','RoadTrailRun · SKX Aero Elite: A-TPU supercrítico']]},
  'ff-luxe-plus':{fam:'EVA modificada',by:'la biblioteca de Sueleando',note:'RoadTrailRun la describe como un elastómero de poliolefina (POE) sin proceso supercrítico, no como EVA. La biblioteca no tiene un grupo POE y ya coloca en «EVA modificada» a la FF BLAST MAX, así que esta va al mismo sitio. Es una asignación provisional: ASICS no ha publicado la composición.',src:[['https://www.roadtrailrun.com/2026/12/michael-ellenbergers-gel-nimbus-29.html','RoadTrailRun · GEL-Nimbus 29: FF LUXE PLUS, espuma de tipo POE']]},
  'dna-rise-tuned':{fam:'EVA modificada',by:'la biblioteca de Sueleando',note:'Es una mezcla con un 75 % de EVA y un 25 % de TPEE, espumada con nitrógeno. Cabría también en EVA supercrítica, pero la biblioteca la agrupa por la mezcla y no por el proceso. Con el rango de la EVA supercrítica, su vida útil estimada bajaría a 500–800 km.',src:[[foamGuide,'RunRepeat · Guía de espumas: DNA Rise Tuned, 75 % EVA y 25 % TPEE con nitrógeno'],['https://www.roadtrailrun.com/2026/12/brooks-glycerin-24-multi-tester-review.html','RoadTrailRun · Glycerin 24: mezcla supercrítica de EVA y TPEE']]},
  'etpu-salomon':{fam:'TPU expandido en perlas (eTPU)',by:'RoadTrailRun',src:[['https://www.roadtrailrun.com/2026/12/salomon-slab-slr-max-in-deptj-review.html','RoadTrailRun · S/Lab SLR Max: eTPU supercrítica en perlas']]},
  infinion:{note:'Con el nombre Infinion, New Balance vende dos espumas distintas. Esta ficha es la de la 1080 v15: base TPEE con un 20 % de EVA. La otra fórmula es TPU alifático y tiene su propia ficha, <a href="#espumas/infinion-atpu">Infinion A-TPU</a>.',src:[['https://runrepeat.com/new-balance-1080-v-15','RunRepeat · New Balance 1080 v15: espuma de base TPEE con un 20 % de EVA'],[foamGuide,'RunRepeat · Guía de espumas: Infinion de entrenamiento (TPEE + EVA); la de competición es A-TPU']]}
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
