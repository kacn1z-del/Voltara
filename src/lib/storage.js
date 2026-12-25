// Proyecto e historial van en IndexedDB: localStorage (~5 MB) no alcanza para imágenes.
const idb=(mode,fn)=>new Promise((res,rej)=>{
  const o=indexedDB.open('voltara',1);
  o.onupgradeneeded=()=>o.result.createObjectStore('kv');
  o.onerror=()=>rej(o.error);
  o.onsuccess=()=>{const db=o.result,tx=db.transaction('kv',mode),rq=fn(tx.objectStore('kv'));
    tx.oncomplete=()=>{db.close();res(rq.result);};tx.onabort=tx.onerror=()=>{db.close();rej(tx.error);};};
});

export const dbSet=(k,v)=>idb('readwrite',s=>s.put(v,k)).then(()=>true,e=>{console.error('No se pudo guardar',e);return false;});

// Lee de IndexedDB y, si no hay nada, lo que versiones anteriores dejaron en localStorage.
export const dbGet=async k=>{
  try{const v=await idb('readonly',s=>s.get(k));if(v!==undefined)return v;}catch(e){console.error('No se pudo leer',e);}
  try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}
};

export const dbDel=async k=>{localStorage.removeItem(k);try{await idb('readwrite',s=>s.delete(k));}catch(e){console.error(e);}};

// Cada diseño se guarda en 'd:<id>'; 'designs' es el índice que se muestra en Inicio.
const LAST='vlast';
export const lastDesign=()=>localStorage.getItem(LAST);
export const setLastDesign=id=>{try{if(id)localStorage.setItem(LAST,id);else localStorage.removeItem(LAST);}catch(e){}};
export const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);

const updateIndex=(s,fn)=>{const rq=s.get('designs');rq.onsuccess=()=>s.put(fn(rq.result||[]),'designs');return rq;};

export const saveDesign=({id,pname,pages})=>idb('readwrite',s=>{
  s.put({pname,pages},'d:'+id);
  return updateIndex(s,l=>[{id,n:pname,c:pages[0]?.category||'instagram',np:pages.length,ts:Date.now()},...l.filter(d=>d.id!==id)]);
}).then(()=>true,e=>{console.error('No se pudo guardar',e);return false;});

export const loadDesign=id=>dbGet('d:'+id);

export const deleteDesign=id=>idb('readwrite',s=>{s.delete('d:'+id);s.delete('vhist_'+id);return updateIndex(s,l=>l.filter(d=>d.id!==id));}).then(()=>true,e=>{console.error(e);return false;});

export async function listDesigns(){
  // Antes había un solo proyecto, en 'vp4': pasa a ser el primer diseño de la lista.
  const old=await dbGet('vp4');
  if(old?.pages?.length){
    const id=newId();
    const versions=await dbGet('vhist_'+(old.pname||'Mi diseño'));
    if(await saveDesign({id,pname:old.pname||'Mi diseño',pages:old.pages})){if(versions)await dbSet('vhist_'+id,versions);await dbDel('vp4');setLastDesign(id);}
  }
  return await dbGet('designs')||[];
}
