import React from 'react';
import {pdims} from '../lib/helpers.js';

// Logo, pie de página y número, iguales en todas las diapositivas.
export function PageMaster({pg,zoom=1}){
  const m=pg.master;if(!m||(m.skipFirst&&pg.no===1))return null;
  const d=pdims(pg),u=Math.min(d.w,d.h)*zoom,pad=u*.045,fs=u*.026;
  const txt={position:'absolute',bottom:pad*.7+'px',fontSize:fs+'px',lineHeight:1.2,fontFamily:"'Manrope',sans-serif",fontWeight:600,color:m.color||'#ffffff',opacity:.8,pointerEvents:'none',whiteSpace:'nowrap'};
  return React.createElement(React.Fragment,null,
    m.logo&&React.createElement('img',{src:m.logo,alt:'',style:{position:'absolute',top:pad*.8+'px',right:pad+'px',height:u*.09+'px',maxWidth:d.w*zoom*.25+'px',objectFit:'contain',pointerEvents:'none'}}),
    m.foot&&React.createElement('div',{style:{...txt,left:pad+'px'}},m.foot),
    m.num&&React.createElement('div',{style:{...txt,right:pad+'px'}},pg.no||1)
  );
}
