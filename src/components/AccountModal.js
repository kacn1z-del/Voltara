import React,{useState} from 'react';

const h=React.createElement,ico=i=>h('i',{className:'fas '+i});
const WHEN=t=>t?new Date(t).toLocaleTimeString('es-CR',{hour:'numeric',minute:'2-digit'}):null;

export function AccountModal({account,onClose}){
  const {why,user,recovering,status,last,loadCloud,syncNow,logout,removeAccount,doneRecovering}=account;
  const [mode,setMode]=useState('in'),[email,setEmail]=useState(''),[pass,setPass]=useState(''),[msg,setMsg]=useState(null),[busy,setBusy]=useState(false),[sure,setSure]=useState('');
  const run=fn=>async e=>{e?.preventDefault();if(busy)return;setBusy(true);setMsg(null);try{const c=await loadCloud();await fn(c);}catch(err){console.error(err);const c=await loadCloud().catch(()=>null);setMsg({bad:true,t:c?c.friendly(err):'No hay conexión con la nube. Intentá de nuevo.'});}setBusy(false);};
  const field=(label,o)=>h('label',{className:'mname'},label,h('input',{className:'ri',required:true,...o}));
  const passField=label=>field(label,{type:'password',value:pass,minLength:mode==='in'&&!recovering?1:8,autoComplete:mode==='in'&&!recovering?'current-password':'new-password',onChange:e=>setPass(e.target.value)});
  const note=msg&&h('p',{role:'alert',className:'note'+(msg.bad?'':' good')},msg.t);
  const go=t=>h('button',{type:'submit',className:'bp',disabled:busy,style:{width:'100%',justifyContent:'center',minHeight:'46px'}},busy?'Un momento…':t);
  const link=(t,m)=>h('button',{type:'button',className:'lnk',onClick:()=>{setMode(m);setMsg(null);setPass('');}},t);
  let title,body;
  if(recovering){title='Nueva contraseña';body=h('form',{onSubmit:run(async c=>{await c.setPassword(pass);setPass('');doneRecovering();setMsg({t:'Contraseña cambiada ✓'});})},passField('Escribí tu contraseña nueva'),note,go('Guardar contraseña'));}
  else if(user){title='Tu cuenta';body=h(React.Fragment,null,
    h('p',{className:'acc'},ico('fa-circle-user'),h('b',null,user.email)),
    h('p',{className:'note'+(status==='error'?'':' good')},status==='sync'?'Sincronizando tus diseños…':status==='error'?`No se pudo sincronizar todo. Tus diseños siguen guardados en este aparato.${why?' '+why:''}`:`Tus diseños están en la nube${last?' · '+WHEN(last):''}`),note,
    h('div',{className:'mlist one'},
      h('button',{disabled:busy||status==='sync',onClick:run(syncNow)},ico('fa-arrows-rotate'),'Sincronizar ahora'),
      h('button',{disabled:busy,onClick:run(async()=>{if(await logout())onClose();})},ico('fa-right-from-bracket'),'Cerrar sesión'),
      mode!=='del'&&h('button',{className:'dn',onClick:()=>setMode('del')},ico('fa-trash'),'Eliminar mi cuenta')),
    mode==='del'&&h('form',{style:{marginTop:'14px'},onSubmit:run(async()=>{if(sure.trim().toUpperCase()!=='ELIMINAR')return setMsg({bad:true,t:'Escribí ELIMINAR para confirmar.'});await removeAccount();onClose();})},
      h('p',{style:{fontSize:'13px',lineHeight:1.5,marginBottom:'10px'}},'Se borran tu cuenta y tus diseños de la nube, y no se puede deshacer. Los que están en este aparato se quedan.'),
      field('Escribí ELIMINAR para confirmar',{value:sure,autoComplete:'off',onChange:e=>setSure(e.target.value)}),h('button',{type:'submit',className:'bg2',disabled:busy,style:{width:'100%',justifyContent:'center',color:'#ff7070',minHeight:'46px'}},'Eliminar para siempre')));}
  else{const up=mode==='up',forgot=mode==='forgot';title=forgot?'Recuperar contraseña':up?'Crear cuenta':'Entrar';
    body=h('form',{onSubmit:run(async c=>{
      if(forgot){await c.recover(email.trim());return setMsg({t:'Si hay una cuenta con ese correo, te llegará un enlace para cambiar la contraseña.'});}
      if(up){const d=await c.signUp(email.trim(),pass);if(!d.session)return setMsg({t:'Te enviamos un correo para confirmar la cuenta. Abrí el enlace y después entrá aquí. Si ya tenías cuenta, probá entrar.'});return onClose();}
      await c.signIn(email.trim(),pass);onClose();})},
      h('p',{style:{fontSize:'13px',lineHeight:1.5,color:'var(--tx2)',marginBottom:'14px'}},forgot?'Te enviamos un enlace a tu correo.':'Guardá tus diseños en la nube y abrilos en cualquier teléfono o computadora.'),
      field('Correo',{type:'email',value:email,autoComplete:'email',inputMode:'email',autoCapitalize:'none',onChange:e=>setEmail(e.target.value)}),!forgot&&passField(up?'Contraseña (mínimo 8 caracteres)':'Contraseña'),note,go(forgot?'Enviar enlace':up?'Crear cuenta':'Entrar'),
      h('div',{className:'lnks'},mode!=='in'&&link('Ya tengo cuenta','in'),!up&&link('Crear una cuenta','up'),!forgot&&!up&&link('Olvidé mi contraseña','forgot')));}
  return h('div',{className:'mo',onClick:onClose},h('div',{className:'mb',role:'dialog','aria-label':title,onClick:e=>e.stopPropagation()},h('div',{className:'mhd'},h('b',null,title),h('button',{className:'mbtn','aria-label':'Cerrar ventana',onClick:onClose},ico('fa-xmark'))),body));
}
