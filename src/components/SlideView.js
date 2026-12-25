import React from 'react';
import {pdims} from '../lib/helpers.js';
import {ElFrame} from './ElFrame.js';
import {PageLayers,pageBg} from './PageLayers.js';
import {PageMaster} from './PageMaster.js';

const TRANS_ANIM={fade:'pgFadeIn',slide:'pgSlideLeft',up:'pgSlideUp',zoom:'pgZoomIn',flip:'pgFlip',cube:'pgCube'};
const stepKey=e=>e.group||e.id;
// Cada clic muestra un elemento; los de un mismo grupo aparecen juntos.
export const clickSteps=pg=>[...new Set((pg?.elements||[]).filter(e=>e.visible!==false&&e.animStart==='click').map(stepKey))];
export const safeUrl=u=>/^(https?:\/\/|mailto:|tel:)/i.test(u||'')?u:null;

export function SlideView({pg,scale,step=Infinity,transition='none',plain=false}){
  const d=pdims(pg),order=clickSteps(pg),anim=TRANS_ANIM[transition];
  return React.createElement('div',{key:pg.id,style:{animation:anim?anim+' .5s ease both':'none',width:Math.round(d.w*scale)+'px',height:Math.round(d.h*scale)+'px',...pageBg(pg),position:'relative',overflow:'hidden',borderRadius:plain?0:8}},
    React.createElement(PageLayers,{pg,zoom:scale}),
    pg.elements.map(el=>{
      if(el.visible===false||(el.animStart==='click'&&order.indexOf(stepKey(el))>=step))return null;
      const url=safeUrl(el.url);
      return React.createElement(React.Fragment,{key:el.id},
        React.createElement(ElFrame,{el:{...el,locked:true},zoom:scale}),
        url&&React.createElement('a',{href:url,target:'_blank',rel:'noopener noreferrer','aria-label':'Abrir enlace: '+url,onClick:e=>e.stopPropagation(),style:{position:'absolute',left:el.x*scale+'px',top:el.y*scale+'px',width:el.width*scale+'px',height:el.height*scale+'px',transform:`rotate(${el.rotation||0}deg)`}}));
    }),
    React.createElement(PageMaster,{pg,zoom:scale})
  );
}
