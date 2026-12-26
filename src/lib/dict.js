// Diccionario de lenguas indígenas de Costa Rica, el mismo que trae Matriz Contable.
// Cada archivo es una lista de [español, palabra, nota]; se descarga solo al usarlo.
const urls=import.meta.glob('../data/dic/*.json',{query:'?url',import:'default',eager:true});
export const LANGS=[
  {id:'bribri',n:'Bribri',c:4553,own:['ä','ë','ö','ñ','’'],marks:[['\u0331','Nasal: rayita abajo'],['\u0300','Acento grave'],['\u0301','Tilde'],['\u0302','Circunflejo']]},
  {id:'cabecar',n:'Cabécar',c:6873,own:['ä','ë','ö','ñ','’'],marks:[['\u0331','Nasal: rayita abajo'],['\u0301','Tilde'],['\u0300','Acento grave']]},
  {id:'maleku',n:'Maléku',c:572,own:['á','é','í','ó','ú'],marks:[]},
  {id:'boruca',n:'Boruca',c:6664,own:['ᵛ','á','é','í','ó','ú','ñ','n̈'],marks:[]},
  {id:'ngabe',n:'Ngäbere',c:393,own:['ä','ö','ü','ï','ñ','á','é','ó'],marks:[]},
  {id:'terraba',n:'Térraba',c:1593,own:['ë','ö','ŕ','n̈','’'],marks:[['\u0301','Tilde'],['\u0332','Rayita abajo']]},
];
export const TOTAL=LANGS.reduce((s,l)=>s+l.c,0);
// Para buscar sin fijarse en tildes, marcas, mayúsculas ni la ᵛ.
export const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ᵛ/g,'v').toLowerCase();

const got={};
export const loadLang=id=>got[id]??=fetch(urls[`../data/dic/${id}.json`]).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json();}).then(l=>l.map(([es,w,note])=>({lang:id,es,w,note,nes:norm(es),nw:norm(w)}))).catch(e=>{delete got[id];throw e;});
export const loadWords=async id=>id==='todos'?(await Promise.all(LANGS.map(l=>loadLang(l.id)))).flat():loadLang(id);

const score=(w,q,re)=>{let best=99;[w.nes,w.nw].forEach((t,k)=>{const p=t===q?0:t.startsWith(q)?1:re.test(t)?2:t.includes(q)?3:99;best=Math.min(best,p*2+k);});return best;};
export function findWords(list,text){
  const q=norm(text.trim());if(!q)return[...list].sort((a,b)=>a.nes.localeCompare(b.nes));
  const re=new RegExp('(^|[^a-z0-9])'+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
  return list.map(w=>[score(w,q,re),w]).filter(x=>x[0]<99).sort((a,b)=>a[0]-b[0]||a[1].nes.length-b[1].nes.length||a[1].nes.localeCompare(b[1].nes)).map(x=>x[1]);
}
// Una entrada puede traer varias formas: "wìbali, wìbli".
export const forms=w=>w.split(/\s*[,;]\s*/).map(s=>s.trim()).filter(Boolean);

const sugs={};
const suggestList=id=>sugs[id]??=loadLang(id).then(all=>{
  const seen=new Map(),add=(w,es)=>{w=w.trim().replace(/^[.,;:¿?¡!()"]+|[.,;:¿?¡!()"]+$/g,'');if(!w||w.length>40)return;const k=w.toLowerCase(),o=seen.get(k);if(o){o.es||=es;return;}seen.set(k,{w,n:norm(w),es});};
  for(const e of all)for(const f of e.w.split(/\s*[,;/]\s*/)){const p=f.split(/\s+/);add(f,p.length===1?e.es:'');if(p.length>1)p.forEach(x=>add(x,''));}
  return[...seen.values()];
}).catch(e=>{delete sugs[id];throw e;});
export async function suggest(id,typed){
  const n=norm(typed);if(!n)return[];
  return(await suggestList(id)).filter(x=>x.n.startsWith(n)&&x.w!==typed).sort((a,b)=>a.w.includes(' ')-b.w.includes(' ')||a.n.length-b.n.length||a.n.localeCompare(b.n)).slice(0,3);
}

const K='voltara-lengua';
export const savedLang=()=>{try{return LANGS.find(l=>l.id===localStorage.getItem(K))||LANGS[0];}catch{return LANGS[0];}};
export const saveLang=id=>{try{localStorage.setItem(K,id);}catch{/* sin almacenamiento */}};
