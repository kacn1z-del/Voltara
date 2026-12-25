import React,{useState} from 'react';
import {PageThumb} from './PageThumb.js';
import {SLIDE_LAYOUTS,newSlide} from '../lib/slides.js';
import {readImage} from '../lib/images.js';

const h=React.createElement;
const ico=i=>h('i',{className:'fas '+i});
const Modal=({title,wide,onClose,children})=>h('div',{className:'mo',onClick:onClose},h('div',{className:'mb'+(wide?' wide':''),role:'dialog','aria-label':title,onClick:e=>e.stopPropagation()},
  h('div',{className:'mhd'},h('b',null,title),h('button',{className:'mbtn','aria-label':'Cerrar ventana',onClick:onClose},ico('fa-xmark'))),children));

export function NewSlideModal({page,onAdd,onDuplicate,onClose}){
  const [opts]=useState(()=>[['blanco','En blanco'],...SLIDE_LAYOUTS].map(([k,l])=>({k,l,pg:newSlide(k,page)})));
  return h(Modal,{title:'Nueva diapositiva',wide:true,onClose},h('div',{className:'sgrid'},
    page&&h('button',{onClick:()=>{onDuplicate();onClose();}},h('span',null,h(PageThumb,{pg:page,w:innerWidth<=768?124:150,h:110})),'Duplicar la actual'),
    opts.map(o=>h('button',{key:o.k,onClick:()=>{onAdd(o.k);onClose();}},h('span',null,h(PageThumb,{pg:o.pg,w:innerWidth<=768?124:150,h:110})),o.l))));
}

export function SorterModal({pages,pIdx,setPages,setPIdx,onDuplicate,onDelete,onClose}){
  const [drag,setDrag]=useState(null);
  const move=(a,b)=>{if(b<0||b>=pages.length||a===b)return;setPages(ps=>{const l=[...ps];l.splice(b,0,l.splice(a,1)[0]);return l;});setPIdx(b);};
  return h(Modal,{title:'Ordenar diapositivas',wide:true,onClose},h('div',{className:'sgrid sort'},pages.map((p,i)=>h('div',{key:p.id,className:(i===pIdx?'on':'')+(p.hidden?' hid':''),draggable:true,
    onDragStart:()=>setDrag(i),onDragOver:e=>e.preventDefault(),onDrop:e=>{e.preventDefault();if(drag!=null)move(drag,i);setDrag(null);}},
    h('button',{className:'sth','aria-label':'Ir a la diapositiva '+(i+1),onClick:()=>{setPIdx(i);onClose();}},h(PageThumb,{pg:p,w:innerWidth<=768?124:150,h:110})),
    h('small',null,`${i+1}. ${p.hidden?'Oculta · ':''}${p.name||'Página'}`),
    h('div',{className:'sact'},
      h('button',{'aria-label':'Mover antes',disabled:i===0,onClick:()=>move(i,i-1)},ico('fa-arrow-left')),
      h('button',{'aria-label':'Mover después',disabled:i===pages.length-1,onClick:()=>move(i,i+1)},ico('fa-arrow-right')),
      h('button',{'aria-label':p.hidden?'Mostrar al presentar':'Ocultar al presentar',onClick:()=>setPages(ps=>ps.map((x,j)=>j===i?{...x,hidden:!x.hidden}:x))},ico(p.hidden?'fa-eye-slash':'fa-eye')),
      h('button',{'aria-label':'Duplicar diapositiva',onClick:()=>onDuplicate(i)},ico('fa-clone')),
      h('button',{'aria-label':'Eliminar diapositiva',disabled:pages.length===1,onClick:()=>onDelete(i)},ico('fa-trash')))
  ))));
}

export function MasterModal({master,onApply,onClose}){
  const [m,setM]=useState(master||{num:true,foot:'',skipFirst:true,color:'#ffffff'});
  const set=o=>setM(x=>({...x,...o}));
  const check=(k,l)=>h('label',{className:'chk'},h('input',{type:'checkbox',checked:!!m[k],onChange:e=>set({[k]:e.target.checked})}),l);
  return h(Modal,{title:'Logo, pie y número',onClose},
    h('p',{style:{fontSize:'12px',color:'var(--tx2)',margin:'0 0 12px'}},'Se aplica a todas las diapositivas.'),
    check('num','Número de diapositiva'),check('skipFirst','No mostrar en la primera'),
    h('label',{className:'mname'},'Texto al pie',h('input',{className:'ri',value:m.foot||'',placeholder:'Nombre de tu negocio',onChange:e=>set({foot:e.target.value})})),
    h('label',{className:'chk'},h('input',{type:'color',value:m.color||'#ffffff',onChange:e=>set({color:e.target.value})}),'Color del texto'),
    h('div',{className:'rr'},h('label',{className:'upl'},ico('fa-upload'),m.logo?'Cambiar logo':'Subir logo',h('input',{type:'file',accept:'image/*',onChange:async e=>{const f=e.target.files?.[0];if(f)try{set({logo:(await readImage(f,500)).src});}catch(err){console.error(err);}}})),m.logo&&h('img',{src:m.logo,alt:'Logo',style:{height:'40px',maxWidth:'90px',objectFit:'contain'}}),m.logo&&h('button',{className:'bi','aria-label':'Quitar logo',onClick:()=>set({logo:undefined})},ico('fa-xmark'))),
    h('div',{className:'mac'},master&&h('button',{className:'bg2',onClick:()=>{onApply(undefined);onClose();}},'Quitar de todas'),h('button',{className:'bp',onClick:()=>{onApply(m);onClose();}},'Aplicar a todas')));
}
