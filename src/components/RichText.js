import React from 'react';

// Texto con varios estilos: una lista de líneas y, en cada una, tramos {t,c,b,i,u,s}.
// "s" es el tamaño relativo al del elemento, para que cambiarlo escale todo.
export function RichText({lines,size,align}){
  let n=0;
  return React.createElement('div',{style:{width:'100%'}},lines.map((l,i)=>{
    const empty=!l.r.some(r=>r.t.trim());n=l.li==='number'&&!empty?n+1:l.li==='number'?n:0;
    const mark=!empty&&l.li?(l.li==='number'?n+'.':'•'):null,first=l.r[0]||{};
    const runs=React.createElement('span',{style:{minWidth:0,flex:mark?1:undefined}},empty?' ':l.r.map((r,k)=>React.createElement('span',{key:k,style:{color:r.c,fontWeight:r.b==null?undefined:r.b?700:400,fontStyle:r.i==null?undefined:r.i?'italic':'normal',textDecoration:r.u?'underline':undefined,fontSize:r.s&&r.s!==1?size*r.s+'px':undefined}},r.t)));
    return React.createElement('div',{key:i,style:{marginTop:l.g?l.g*size+'px':undefined,textAlign:l.al||align,paddingLeft:(l.lv||0)*1.1*size+'px',fontSize:empty&&first.s?size*first.s+'px':undefined,display:mark?'flex':'block',gap:size*.45+'px'}},mark&&React.createElement('span',{style:{color:first.c,fontSize:size*(first.s||1)+'px',flexShrink:0}},mark),runs);
  }));
}
