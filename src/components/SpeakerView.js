import React,{useEffect,useState} from 'react';
import {PageThumb} from './PageThumb.js';
import {SlideView} from './SlideView.js';
import {pdims} from '../lib/helpers.js';

const h=React.createElement,ico=i=>h('i',{className:'fas '+i});
const mmss=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;

export function SpeakerView({page,next,step,index,total,black,onNext,onPrev,onBlack,onAudience,onExit}){
  const [t,setT]=useState(0),[run,setRun]=useState(true),[now,setNow]=useState(new Date());
  useEffect(()=>{const id=setInterval(()=>{setNow(new Date());if(run)setT(x=>x+1);},1000);return()=>clearInterval(id);},[run]);
  const d=pdims(page),mob=innerWidth<=768,sc=Math.min((mob?innerWidth-32:innerWidth*.62)/d.w,innerHeight*(mob?.36:.66)/d.h);
  return h('div',{style:{position:'fixed',inset:0,background:'#06090f',zIndex:9999,overflowY:'auto'}},h('div',{className:'spk'},
    h('div',null,h('h3',null,`Diapositiva ${index+1} de ${total}${black?' · Pantalla en negro':''}`),h('div',{onClick:onNext,style:{cursor:'pointer',opacity:black?.35:1}},h(SlideView,{key:page.id,pg:page,scale:sc,step})),
      h('div',{className:'row'},h('button',{className:'bg2',onClick:onPrev},ico('fa-chevron-left'),'Anterior'),h('button',{className:'bp',onClick:onNext},'Siguiente',ico('fa-chevron-right')),h('button',{className:'bg2',onClick:onBlack},ico('fa-square'),black?'Mostrar':'Negro'),h('button',{className:'bg2',onClick:onAudience},ico('fa-display'),'Pantalla para el público'),h('button',{className:'bg2',onClick:onExit},ico('fa-xmark'),'Terminar'))),
    h('div',{style:{display:'flex',flexDirection:'column',gap:'16px',minHeight:0}},
      h('div',null,h('div',{className:'tm2'},mmss(t)),h('div',{className:'row',style:{marginTop:0}},h('button',{className:'pl',onClick:()=>setRun(r=>!r)},run?'Pausar':'Seguir'),h('button',{className:'pl',onClick:()=>setT(0)},'Reiniciar'),h('span',{style:{fontSize:'13px',color:'var(--tx2)'}},now.toLocaleTimeString('es-CR',{hour:'numeric',minute:'2-digit'})))),
      h('div',null,h('h3',null,next?'Siguiente':'Última diapositiva'),next&&h(PageThumb,{pg:next,w:260,h:180})),
      h('div',{style:{flex:1,minHeight:0,display:'flex',flexDirection:'column'}},h('h3',null,'Notas'),h('div',{className:'nts'},page.notes||'Esta diapositiva no tiene notas.')))
  ));
}
