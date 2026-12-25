import React from 'react';
import {fdims} from '../lib/helpers.js';
import {ElFrame} from './ElFrame.js';

const WM_POS={br:{bottom:10,right:11},bl:{bottom:10,left:11},tr:{top:10,right:11},tl:{top:10,left:11}};

export function PageStatic({pg,wm}){
  const d=fdims(pg.category||'instagram');
  const photo=pg.backgroundType==='photo'&&pg.background;
  const bg=pg.backgroundType==='transparent'?{}:photo?{backgroundImage:`url("${pg.background}")`,backgroundSize:'cover',backgroundPosition:'center'}:{background:pg.background||'linear-gradient(135deg,#1a1f26,#0b0e13)'};
  return React.createElement('div',{style:{position:'relative',overflow:'hidden',width:d.w+'px',height:d.h+'px',...bg,filter:`blur(${(pg.bgBlur||0)/2}px) brightness(${1-(pg.bgDim||0)/100}) sepia(${Math.max(0,pg.bgWarm||0)/100}) hue-rotate(${Math.min(0,pg.bgWarm||0)}deg)`}},
    photo&&React.createElement('div',{style:{position:'absolute',inset:0,background:'linear-gradient(180deg,rgba(0,0,0,.08),transparent 40%,rgba(0,0,0,.1))'}}),
    pg.elements.map(el=>el.visible===false?null:React.createElement(ElFrame,{key:el.id,el:{...el,locked:true,animation:'none'},zoom:1})),
    wm&&React.createElement('div',{style:{position:'absolute',...(WM_POS[wm.pos]||{top:'50%',left:'50%',transform:'translate(-50%,-50%)'}),fontSize:wm.size+'px',color:`rgba(255,255,255,${wm.opacity/100})`,fontWeight:600}},wm.txt)
  );
}
