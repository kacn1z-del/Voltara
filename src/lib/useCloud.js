import {useEffect,useRef,useState} from 'react';
import {cloudNeeded} from './cloudConfig.js';
import {forgetOwned} from './storage.js';

let mod=null;const loadCloud=()=>mod??=import('./cloud.js').catch(e=>{mod=null;throw e;});

// Sesión y sincronización. Sin cuenta, la app sigue igual y no descarga nada de esto.
export function useCloud({persist,busy,onPulled,refresh,toast}){
  const [user,setUser]=useState(null),[recovering,setRecovering]=useState(false),[status,setStatus]=useState('idle'),[last,setLast]=useState(null),[open,setOpen]=useState(false);
  const uid=useRef(null),running=useRef(null),again=useRef(false),timer=useRef(null),cb=useRef({});cb.current={persist,busy,onPulled,refresh};
  const syncNow=()=>{
    if(!uid.current)return Promise.resolve(true);if(running.current){again.current=true;return running.current;}
    const me=uid.current;setStatus('sync');
    return running.current=(async()=>{let ok;
      try{const c=await loadCloud();do{again.current=false;await cb.current.persist();ok=!(await c.syncAll(me,{busy:id=>cb.current.busy(id),onPulled:(id,gone)=>cb.current.onPulled(id,gone)})).length;}while(again.current&&uid.current===me);}
      catch(e){console.error(e);ok=false;}
      running.current=null;await cb.current.refresh();if(uid.current===me){setStatus(ok?'ok':'error');if(ok)setLast(Date.now());}return ok;})();
  };
  const later=()=>{if(!uid.current)return;clearTimeout(timer.current);timer.current=setTimeout(syncNow,4000);};
  const watched=useRef(false);
  const connect=async()=>{
    const c=await loadCloud();if(watched.current)return c;watched.current=true;
    c.sb.auth.onAuthStateChange((event,session)=>{
      const u=session?.user||null,isNew=u&&u.id!==uid.current;uid.current=u?.id||null;setUser(u&&{id:u.id,email:u.email});
      if(event==='PASSWORD_RECOVERY'){setRecovering(true);setOpen(true);}
      if(isNew)setTimeout(syncNow,0);if(!u){setStatus('idle');cb.current.refresh();}
    });
    return c;
  };
  useEffect(()=>{
    if(cloudNeeded()){const h=new URLSearchParams(location.hash.slice(1));if(h.get('error_code')){toast('⚠️ Ese enlace ya venció. Pedí uno nuevo.');history.replaceState(null,'',location.pathname);}connect().catch(console.error);}
    const wake=()=>{if(document.visibilityState==='visible')syncNow();};
    addEventListener('online',syncNow);document.addEventListener('visibilitychange',wake);
    return()=>{removeEventListener('online',syncNow);document.removeEventListener('visibilitychange',wake);clearTimeout(timer.current);};
  },[]);
  const logout=async()=>{
    const me=uid.current,ok=await syncNow();
    if(!ok&&!confirm('Hay cambios que no se pudieron subir a la nube. ¿Cerrar sesión igual? Se quedan en este aparato.'))return false;
    const wipe=ok&&confirm('¿Quitar tus diseños de este aparato? Siguen en la nube. Aceptá si el aparato es compartido.');
    const c=await loadCloud();uid.current=null;await c.signOut();if(wipe)await forgetOwned(me);await cb.current.onPulled(null,wipe);await cb.current.refresh();toast('Sesión cerrada');return true;
  };
  const removeAccount=async()=>{const c=await loadCloud();clearTimeout(timer.current);if(running.current)await running.current;await c.deleteAccount(uid.current);await cb.current.refresh();toast('Cuenta eliminada');};
  return{user,recovering,status,last,open,setOpen,loadCloud:connect,syncNow,later,logout,removeAccount,doneRecovering:()=>setRecovering(false)};
}
