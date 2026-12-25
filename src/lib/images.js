const MAX=2000;
const readUrl=f=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(r.result);r.onerror=()=>rej(r.error);r.readAsDataURL(f);});
const load=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('Imagen no compatible'));i.src=src;});

// Una foto de celular pesa varios MB: se reduce a 2000 px para que la app siga ágil y quepan más diseños.
export async function readImage(file,max=MAX){
  if(file.type==='image/svg+xml'){const src=await readUrl(file),i=await load(src);return{src,w:i.width||400,h:i.height||400};}
  const url=URL.createObjectURL(file);
  try{
    const i=await load(url),k=Math.min(1,max/Math.max(i.naturalWidth,i.naturalHeight)),w=Math.round(i.naturalWidth*k),h=Math.round(i.naturalHeight*k);
    const alpha=/png|webp|gif/.test(file.type);
    if(k===1&&file.size<9e5&&/jpeg|png|webp/.test(file.type))return{src:await readUrl(file),w,h};
    const cv=document.createElement('canvas');cv.width=w;cv.height=h;cv.getContext('2d').drawImage(i,0,0,w,h);
    return{src:cv.toDataURL(alpha?'image/png':'image/jpeg',.88),w,h};
  }finally{URL.revokeObjectURL(url);}
}
