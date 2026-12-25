import {cleanPages} from './share.js';
import {listDesigns,loadDesign,newId,saveDesign} from './storage.js';

export async function makeBackup(){
  const designs=[];
  for(const d of await listDesigns()){const full=await loadDesign(d.id);if(full?.pages)designs.push({pname:full.pname,pages:full.pages});}
  return{count:designs.length,file:new File([JSON.stringify({app:'voltara',version:1,designs})],`voltara-respaldo-${new Date().toLocaleDateString('sv')}.json`,{type:'application/json'})};
}
// Agrega los diseños del respaldo a los que ya hay; no reemplaza ninguno.
export async function restoreBackup(file){
  const d=JSON.parse(await file.text());
  if(d?.app!=='voltara'||!Array.isArray(d.designs))throw new Error('No es un respaldo de Voltara');
  let n=0;
  for(const x of d.designs.toReversed()){if(!await saveDesign({id:newId(),pname:String(x.pname||'Diseño'),pages:cleanPages(x.pages)}))throw new Error('Sin espacio');n++;}
  return n;
}
