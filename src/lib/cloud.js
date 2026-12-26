import {createClient} from '@supabase/supabase-js';
import {packImages,printOf,unpackImages} from './cloudImages.js';
import {CLOUD_KEY,CLOUD_URL} from './cloudConfig.js';
import {clearCloudMarks,dropPendingDelete,forgetDesign,listDesigns,loadDesign,markSynced,newId,pendingDeletes,saveDesign,savePulled} from './storage.js';

export const sb=createClient(CLOUD_URL,CLOUD_KEY);
const bucket=()=>sb.storage.from('fotos');
const home=()=>location.origin+location.pathname;

const MSG={invalid_credentials:'Correo o contraseña incorrectos.',email_not_confirmed:'Falta confirmar tu correo. Revisá tu bandeja y el correo no deseado.',user_already_exists:'Ya hay una cuenta con ese correo. Probá entrar.',email_exists:'Ya hay una cuenta con ese correo. Probá entrar.',weak_password:'La contraseña es muy débil. Usá al menos 8 caracteres, con letras y números.',over_email_send_rate_limit:'Se enviaron demasiados correos. Esperá un rato e intentá de nuevo.',over_request_rate_limit:'Demasiados intentos. Esperá un momento.',same_password:'Esa ya es tu contraseña actual.',email_address_invalid:'Revisá el correo, parece que tiene un error.',email_address_not_authorized:'Todavía no se pueden enviar correos a esa dirección.',signup_disabled:'Por ahora no se están creando cuentas nuevas.',otp_expired:'Ese enlace ya venció. Pedí uno nuevo.'};
export const friendly=e=>MSG[e?.code]||(/fetch|network|load failed/i.test(e?.message||'')?'No hay conexión con la nube. Intentá de nuevo.':/LIMITE_DISENOS/.test(e?.message||'')?'Llegaste al máximo de 300 diseños en la nube.':e?.code==='23514'?'Un diseño es demasiado grande para la nube.':'No se pudo completar. Intentá de nuevo.');
// Causa concreta, con el código técnico entre paréntesis para poder ubicar el problema.
export const explain=e=>{const code=e?.code||e?.statusCode||e?.status||e?.name||'';const net=/fetch|network|load failed|abort/i.test(e?.message||'');return(net?'Se cortó la conexión mientras se subían.':friendly(e))+(net||!code?'':` (${code}: ${String(e.message||'').slice(0,140)})`);};
const must=({data,error})=>{if(error)throw error;return data;};

export const signIn=async(email,password)=>must(await sb.auth.signInWithPassword({email,password}));
export const signUp=async(email,password)=>must(await sb.auth.signUp({email,password,options:{emailRedirectTo:home()}}));
export const recover=async email=>must(await sb.auth.resetPasswordForEmail(email,{redirectTo:home()}));
export const setPassword=async password=>must(await sb.auth.updateUser({password}));
export const searchPhotos=async(q,page)=>must(await sb.rpc('search_photos',{search:q,page_number:page}));
export const photoData=async url=>must(await sb.rpc('fetch_photo',{photo_url:url}));
export const aiStart=async(kind,prompt,context='')=>must(await sb.rpc('ai_start',{kind,prompt,context}));
export const aiResult=async job=>must(await sb.rpc('ai_result',{job}));
export const aiLeft=async()=>must(await sb.rpc('ai_left'));
export const signOut=()=>sb.auth.signOut({scope:'local'});

async function push(uid,l,force){
  const d=await loadDesign(l.id);if(!d?.pages)return;
  const row={name:(l.n||'Mi diseño').slice(0,200),category:l.c||'instagram',page_count:d.pages.length,data:await packImages(d.pages,uid,bucket()),deleted:false};
  const sh=await printOf(row.name,row.data);
  if(l.sv&&!force&&sh===l.sh){await markSynced(l.id,{st:l.ts});return true;} // guardado de nuevo, sin cambios
  // Solo se escribe si nadie más cambió el diseño desde la última vez; si no, se resuelve en la próxima vuelta.
  const rows=must(l.sv?await sb.from('designs').update(row).eq('id',l.id).eq('user_id',uid).eq('updated_at',l.sv).select('updated_at'):await sb.from('designs').insert({id:l.id,user_id:uid,...row}).select('updated_at'));
  if(rows.length)await markSynced(l.id,{o:uid,sv:rows[0].updated_at,st:l.ts,sh});
  return rows.length>0;
}
const fetchRow=async(uid,id)=>must(await sb.from('designs').select('data,name,category,updated_at').eq('user_id',uid).eq('id',id).single());
async function pull(uid,row,id,expectTs){
  if(!row.data)return false;
  const pages=await unpackImages(row.data,uid,bucket()),ts=Date.parse(row.updated_at);
  return savePulled({id,pname:row.name,pages,expectTs,meta:{n:row.name,c:row.category,np:pages.length,ts,st:ts,sv:row.updated_at,o:uid,sh:await printOf(row.name,row.data)}});
}

// Compara la lista local con la de la nube y pasa los cambios en ambos sentidos.
// "busy(id)" evita reemplazar un diseño que se está editando; "onPulled(id)" avisa que cambió.
export async function syncAll(uid,{busy,onPulled}){
  const remote=[];for(let from=0;;from+=500){const p=must(await sb.from('designs').select('id,updated_at,deleted').eq('user_id',uid).order('id').range(from,from+499));remote.push(...p);if(p.length<500)break;}
  const byId=new Map(remote.map(r=>[r.id,r])),errors=[];
  for(const d of (await pendingDeletes()).filter(x=>x.o===uid)){
    const r=byId.get(d.id);
    if(r&&!r.deleted&&r.updated_at===d.sv){must(await sb.from('designs').update({deleted:true}).eq('user_id',uid).eq('id',d.id).eq('updated_at',d.sv).select('id'));r.deleted=true;}
    await dropPendingDelete(d.id);
  }
  const local=new Map((await listDesigns()).filter(l=>!l.o||l.o===uid).map(l=>[l.id,l]));
  const step=async fn=>{try{await fn();}catch(e){if(/fetch|network|load failed/i.test(e.message||''))throw e;console.error(e);errors.push(e);}};
  for(const r of remote){
    const l=local.get(r.id);
    await step(async()=>{
      if(!l){if(!r.deleted&&await pull(uid,await fetchRow(uid,r.id),r.id,null))onPulled(r.id);return;}
      const mine=!l.sv||l.ts!==l.st,theirs=l.sv!==r.updated_at;
      if(r.deleted){if(mine)await push(uid,{...l,sv:r.updated_at},true);else if(!busy(l.id)&&await forgetDesign(l.id,l.ts))onPulled(l.id,true);return;}
      if(mine&&!theirs)return void await push(uid,l);
      if(!theirs||busy(l.id))return;
      const row=await fetchRow(uid,r.id);
      if(mine){
        const d=await loadDesign(l.id),there=await printOf(row.name,row.data),here=await printOf(l.n,await packImages(d.pages,uid,bucket()));
        if(there===here)return void await markSynced(l.id,{o:uid,sv:row.updated_at,st:l.ts,sh:there});
        if(there===l.sh)return void await push(uid,{...l,sv:row.updated_at}); // allá solo cambió la hora
        await saveDesign({id:newId(),pname:l.n+' (copia de este aparato)',pages:d.pages});}
      if(await pull(uid,row,r.id,l.ts))onPulled(r.id);
    });
  }
  for(const l of local.values())if(!byId.has(l.id))await step(()=>push(uid,{...l,sv:null}));
  for(const l of await listDesigns())if(!l.o&&!local.has(l.id))await step(()=>push(uid,l));
  return errors;
}

export async function deleteAccount(uid){
  for(;;){const files=must(await bucket().list(uid,{limit:100}));if(!files.length)break;must(await bucket().remove(files.map(f=>`${uid}/${f.name}`)));}
  must(await sb.rpc('delete_my_account'));
  await clearCloudMarks(uid);localStorage.removeItem('vup_'+uid);await signOut();
}
