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

export const SP=d=>dbSet('vp4',d);

export const LP=()=>dbGet('vp4');

export const SR=e=>{try{const p=JSON.parse(localStorage.getItem('vr')||'[]');localStorage.setItem('vr',JSON.stringify([e,...p.filter(x=>x.n!==e.n)].slice(0,8)));}catch(e2){}};

export const LR=()=>{try{return JSON.parse(localStorage.getItem('vr')||'[]');}catch(e){return[];}};
