// En la nube, las fotos se guardan una sola vez en Storage y el diseño solo lleva su huella.
const REF='sbimg:',MIN=6000,OK=/^data:image\/(png|jpeg|webp|gif|svg\+xml|bmp)[;,]/;
const mapStrings=(v,fn)=>typeof v==='string'?fn(v):Array.isArray(v)?v.map(x=>mapStrings(x,fn)):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,mapStrings(x,fn)])):v;
export const hashOf=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))].slice(0,20).map(b=>b.toString(16).padStart(2,'0')).join('');
// Huella del contenido, sin importar el orden de las claves (Postgres las reordena).
const canon=v=>Array.isArray(v)?v.map(canon):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().filter(k=>v[k]!==undefined).map(k=>[k,canon(v[k])])):v;
export const printOf=(name,data)=>hashOf(JSON.stringify([name,canon(data)]));
const toDataUrl=b=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=()=>rej(r.error);r.readAsDataURL(b);});
const isImg=s=>s.length>MIN&&OK.test(s);

export async function packImages(pages,uid,bucket){
  const key='vup_'+uid,done=new Set(JSON.parse(localStorage.getItem(key)||'[]')),found=new Map();
  mapStrings(pages,s=>{if(isImg(s))found.set(s,null);return s;});
  for(const s of found.keys()){
    const h=await hashOf(s);found.set(s,h);if(done.has(h))continue;
    const blob=await(await fetch(s)).blob(),{error}=await bucket.upload(`${uid}/${h}`,blob,{contentType:blob.type.split(';')[0],cacheControl:'31536000'});
    if(error&&!/exist|duplicate/i.test(error.message)&&String(error.statusCode)!=='409')throw error;
    done.add(h);
  }
  localStorage.setItem(key,JSON.stringify([...done].slice(-3000)));
  return mapStrings(pages,s=>found.has(s)?REF+found.get(s):s);
}
export async function unpackImages(pages,uid,bucket){
  const refs=new Map();mapStrings(pages,s=>{if(s.startsWith(REF))refs.set(s,null);return s;});
  for(const r of refs.keys()){const {data,error}=await bucket.download(`${uid}/${r.slice(REF.length)}`);if(error)throw error;refs.set(r,await toDataUrl(data));}
  return mapStrings(pages,s=>refs.has(s)?refs.get(s):s);
}
