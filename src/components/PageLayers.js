import React from 'react';
import {fdims} from '../lib/helpers.js';

// Fondo de una página, igual en el editor, las miniaturas, la presentación y la exportación.
export const pageBg=pg=>pg.backgroundType==='transparent'?{}
  :pg.backgroundType==='photo'&&pg.background?{backgroundImage:`url("${pg.background}")`,backgroundSize:'cover',backgroundPosition:'center'}
  :{background:pg.background||'linear-gradient(135deg,#1a1f26,#0b0e13)'};

export function PageLayers({pg,zoom=1}){
  const d=fdims(pg.category||'instagram');
  const layer={position:'absolute',inset:0,pointerEvents:'none'};
  return React.createElement(React.Fragment,null,
    pg.pattern&&React.createElement('div',{style:{position:'absolute',left:0,top:0,width:d.w+'px',height:d.h+'px',transformOrigin:'0 0',transform:`scale(${zoom})`,pointerEvents:'none',backgroundImage:pg.pattern.bg,backgroundSize:pg.pattern.bs}}),
    pg.backgroundType==='photo'&&React.createElement('div',{style:{...layer,background:'linear-gradient(180deg,rgba(0,0,0,.08),transparent 40%,rgba(0,0,0,.1))'}}),
    pg.overlay&&React.createElement('div',{style:{...layer,background:pg.overlayColor||'rgba(2,11,20,.5)',mixBlendMode:pg.overlayBlend||'normal'}})
  );
}
