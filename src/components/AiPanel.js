import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {aiError,askAI,cleanSvg,deckFrom} from '../lib/ai.js';
import {svgUrl,uid} from '../lib/helpers.js';
import face from '../assets/sibo.webp';

const h=React.createElement,ico=i=>h('i',{className:'fas '+i});
const KINDS=[['chat','fa-comments','Conversar','Escribile a Sibö…',['¿Qué puedo publicar hoy?','¿Qué colores van con una cafetería?','Dame ideas para el Día de la Madre','¿Cómo exporto mi diseño?']],
  ['texto','fa-font','Texto','Ej: promoción de 2x1 en café los martes',['Promoción de fin de semana','Frase para una cafetería','Invitación a un evento','Descripción de un producto']],
  ['presentacion','fa-person-chalkboard','Presentación','Ej: propuesta para vender almuerzos a oficinas. Contá los detalles que tengás.',['Presentar mi negocio','Propuesta para un cliente','Clase sobre el reciclaje','Capacitación de servicio al cliente']],
  ['dibujo','fa-pen-nib','Dibujo','Ej: una taza de café con vapor',['Taza de café','Volcán con sol','Tucán en una rama','Carrito de compras']]];
const hello=(busy,say)=>h('div',{className:'sibo'+(busy?' busy':'')},h('img',{src:face,alt:'',width:64,height:64}),h('div',null,h('b',null,'Sibö ✦'),h('span',null,say)));
const EDITS=[['mejorar','Mejorar'],['acortar','Acortar'],['traducir','Traducir']];
const WAIT={chat:'Sibö está escribiendo…',texto:'Escribiendo…',presentacion:'Armando la presentación… puede tardar cerca de un minuto.',dibujo:'Dibujando… puede tardar cerca de un minuto.'};
// Se conserva al cambiar de pestaña o cerrar el panel, también mientras la IA trabaja.
let kept={kind:'chat',chat:[],text:'',busy:null,out:null,msg:'',left:null},draw=null;
const set=u=>{kept={...kept,...u};draw?.(kept);};

export function AiPanel({cloud,selEl,updE,addTxt,addE,dims,els,pname,openPages,showToast}){
  const [st,setSt]=useState(kept);
  useEffect(()=>{draw=setSt;setSt(kept);return()=>{if(draw===setSt)draw=null;};},[]);
  const root=useRef(null),res=useRef(null),end=useRef(null),user=cloud.user?.id;
  useEffect(()=>{if(st.kind!=='chat'&&(st.out||st.msg))res.current?.scrollIntoView({block:'start',behavior:'smooth'});},[st.out,st.msg]);
  useEffect(()=>{if(user)cloud.loadCloud().then(c=>c.aiLeft()).then(left=>set({left})).catch(()=>{});else set({left:null,out:null,msg:'',chat:[]});},[user]);
  useEffect(()=>{if(st.kind==='chat'&&st.chat.length){const e=end.current,b=e?.closest('.sheetb,.lc');if(b)b.scrollTop+=e.getBoundingClientRect().bottom-b.getBoundingClientRect().bottom+8;}},[st.chat,st.busy,st.kind,st.msg]);
  useLayoutEffect(()=>{if(!kept.chat.length)root.current?.closest('.sheetb,.lc')?.scrollTo(0,0);},[user]);
  const run=async(kind,prompt,target)=>{
    if(kept.busy||!prompt.trim())return;set({busy:kind,out:null,msg:'',...(target?{kind:'texto'}:{})});
    try{
      const r=await askAI(cloud,kind,prompt.trim(),kind==='texto'&&pname?'Diseño: '+pname.slice(0,100):'',left=>set({left}));
      if(kind==='dibujo')set({out:{kind,name:r.name,src:svgUrl(cleanSvg(r.svg))}});
      else if(kind==='presentacion')set({out:{kind,...deckFrom(r)}});
      else{const options=(r.options||[]).map(s=>s.trim()).filter(Boolean).slice(0,3);if(!options.length)throw new Error('INCOMPLETO');set({out:{kind:'texto',options,target}});}
      if(!draw)showToast('✨ Sibö terminó. Abrí su pestaña para verlo.');
    }catch(e){console.error(e);set({msg:aiError(e)});if(!draw)showToast('⚠️ '+aiError(e));}
    set({busy:null});
  };
  // Se mandan los últimos mensajes y los textos del diseño, para que siga el hilo.
  const talk=async say=>{
    say=say.trim();if(kept.busy||!say)return;
    const past=kept.chat,hist=past.slice(-8).map(m=>(m.me?'Persona: ':'Sibö: ')+m.t.slice(0,700)).join('\n').slice(-5500),texts=(els||[]).filter(e=>e.type==='text').map(e=>String(e.content)).join(' / ').slice(0,900);
    set({busy:'chat',msg:'',text:'',chat:[...past,{me:true,t:say}]});
    try{
      const r=await askAI(cloud,'chat',say,[pname&&'Diseño abierto: '+pname.slice(0,100),texts&&'Textos del diseño: '+texts,hist&&'Conversación hasta ahora:\n'+hist].filter(Boolean).join('\n\n'),left=>set({left})),t=(r.reply||'').trim();
      if(!t)throw new Error('INCOMPLETO');
      set({chat:[...kept.chat,{t,x:(r.texts||[]).map(s=>s.trim()).filter(Boolean).slice(0,3)}].slice(-40)});if(!draw)showToast('💬 Sibö te respondió.');
    }catch(e){console.error(e);set({msg:aiError(e),text:kept.text||say,chat:past});if(!draw)showToast('⚠️ '+aiError(e));}
    set({busy:null});
  };
  if(!cloud.user)return h('div',{className:'psk'},hello(false,'Tu asistente de diseño'),h('p',null,'Entrá con tu cuenta para escribir textos, armar presentaciones y crear dibujos con Sibö ✦, el asistente de IA.'),h('button',{className:'bp',onClick:()=>cloud.setOpen(true)},ico('fa-user'),'Entrar o crear cuenta'));
  const k=KINDS.find(x=>x[0]===st.kind),o=st.out,txt=selEl?.type==='text'?String(selEl.content||''):'',off=!!st.busy||st.left===0;
  const chat=st.kind==='chat',send=()=>chat?talk(st.text):run(st.kind,st.text);
  const field=h('textarea',{'data-ind':'',className:'ri',rows:chat?1:3,maxLength:3000,value:st.text,placeholder:k[3],'aria-label':chat?'Mensaje para Sibö':'Qué querés crear',enterKeyHint:chat?'send':undefined,onKeyDown:e=>{if(chat&&e.key==='Enter'&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();send();}},onChange:e=>set({text:e.target.value})});
  const same=o?.target&&selEl?.id===o.target;
  return h('div',{className:'aip',ref:root},
    hello(st.busy,st.busy?'Estoy trabajando en eso…':'¿Qué creamos hoy?'),
    txt.trim()&&h('div',{className:'aise'},h('b',null,'Texto elegido'),h('p',null,txt.length>90?txt.slice(0,90)+'…':txt),h('div',{className:'tbtn'},EDITS.map(([id,l])=>h('button',{key:id,className:'pl',disabled:off,onClick:()=>run(id,txt,selEl.id)},l)))),
    h('div',{className:'aik',role:'group','aria-label':'Qué crear'},KINDS.map(([id,i,l])=>h('button',{key:id,'aria-pressed':st.kind===id,className:st.kind===id?'on':'',onClick:()=>set({kind:id,msg:''})},ico(i),l))),
    chat&&h('div',{className:'cht',role:'log','aria-label':'Conversación con Sibö'},
      !st.chat.length&&h('div',{className:'him'},h('img',{src:face,alt:''}),h('p',null,'¡Pura vida! Soy Sibö. Preguntame lo que necesités para tu diseño o tu negocio.')),
      st.chat.map((m,i)=>h('div',{key:i,className:m.me?'me':'him'},!m.me&&h('img',{src:face,alt:'Sibö'}),h('div',null,h('p',null,m.t),m.x?.map((t,j)=>h('button',{key:j,className:'pl',onClick:()=>{addTxt(t,{size:Math.round(Math.min(dims.w,dims.h)*.05)});showToast('Texto agregado ✓');}},'+ '+t))))),
      st.busy==='chat'&&h('div',{className:'him'},h('img',{src:face,alt:''}),h('p',{className:'dots','aria-label':'Sibö está escribiendo'},h('i'),h('i'),h('i')))),
    !chat&&field,
    !(chat&&st.chat.length)&&h('div',{className:'tbtn'},k[4].map(t=>h('button',{key:t,className:'pl',disabled:chat&&off,onClick:()=>chat?talk(t):set({text:t})},t))),
    !chat&&h('button',{className:'bp aigo',disabled:off||!st.text.trim(),onClick:send},ico(st.busy?'fa-spinner fa-spin':'fa-wand-magic-sparkles'),st.busy?'Creando…':'Crear con Sibö'),
    chat&&h('div',{className:'chw',ref:end},h('div',null,field,h('button',{className:'bp','aria-label':'Enviar',disabled:off||!st.text.trim(),onClick:send},ico(st.busy?'fa-spinner fa-spin':'fa-paper-plane'))),h('small',{role:'status',className:st.msg?'bad':''},st.msg||(st.left===0?'Ya usaste a Sibö todas las veces de hoy. Mañana tenés más.':st.left!=null?`Cada mensaje gasta un uso · Te quedan ${st.left} hoy`:''))),
    !chat&&h('p',{ref:res,className:'note',role:'status'},st.busy?WAIT[st.busy]||WAIT.texto:st.msg||(st.left===0?'Ya usaste a Sibö todas las veces de hoy. Mañana tenés más.':st.left!=null?`Te quedan ${st.left} usos hoy.`:'')),
    !chat&&o?.kind==='texto'&&h('div',{className:'aio'},o.options.map((t,i)=>h('div',{key:i},h('p',null,t),h('div',null,
      same&&h('button',{className:'bp',onClick:()=>{updE(o.target,{content:t});showToast('Texto cambiado ✓');}},'Reemplazar'),
      h('button',{className:same?'bg2':'bp',onClick:()=>{addTxt(t,{size:Math.round(Math.min(dims.w,dims.h)*.05)});showToast('Texto agregado ✓');}},'Agregar'))))),
    !chat&&o?.kind==='dibujo'&&h('div',{className:'aio'},h('div',null,h('img',{src:o.src,alt:o.name||'Dibujo'}),h('button',{className:'bp',onClick:()=>{const s=Math.round(Math.min(dims.w,dims.h)*.5);addE({id:uid(),type:'image',src:o.src,x:Math.round((dims.w-s)/2),y:Math.round((dims.h-s)/2),width:s,height:s,rotation:0,of:'contain',radius:'0px',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}});showToast('Dibujo agregado ✓');}},'Agregar al diseño'))),
    !chat&&o?.kind==='presentacion'&&h('div',{className:'aio'},h('div',null,h('b',null,o.name),h('ol',null,o.pages.map(p=>h('li',{key:p.id},p.name))),h('button',{className:'bp',onClick:()=>{openPages(o.pages,o.name);set({out:null});}},'Abrir como diseño nuevo'),h('small',null,'Tu diseño actual queda guardado.'))),
    h('p',{className:'aif'},'Sibö ✦ es un asistente de IA y funciona con Claude, de Anthropic: lo que escribís se envía ahí para responderte. Puede equivocarse: revisá los datos antes de publicar.'));
}
