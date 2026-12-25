import React from 'react';
import {pdims} from '../lib/helpers.js';
import {ElFrame} from './ElFrame.js';
import {PageMaster} from './PageMaster.js';
import {PageLayers,pageBg} from './PageLayers.js';

const WM_POS={br:{bottom:10,right:11},bl:{bottom:10,left:11},tr:{top:10,right:11},tl:{top:10,left:11}};

export function PageStatic({pg,wm}){
  const d=pdims(pg);
  return React.createElement('div',{style:{position:'relative',overflow:'hidden',width:d.w+'px',height:d.h+'px',...pageBg(pg),filter:`blur(${(pg.bgBlur||0)/2}px) brightness(${1-(pg.bgDim||0)/100}) sepia(${Math.max(0,pg.bgWarm||0)/100}) hue-rotate(${Math.min(0,pg.bgWarm||0)}deg)`}},
    React.createElement(PageLayers,{pg}),
    pg.elements.map(el=>el.visible===false?null:React.createElement(ElFrame,{key:el.id,el:{...el,locked:true,animation:'none'},zoom:1})),
    React.createElement(PageMaster,{pg}),
    wm&&React.createElement('div',{style:{position:'absolute',...(WM_POS[wm.pos]||{top:'50%',left:'50%',transform:'translate(-50%,-50%)'}),fontSize:wm.size+'px',color:`rgba(255,255,255,${wm.opacity/100})`,fontWeight:600}},wm.txt)
  );
}
