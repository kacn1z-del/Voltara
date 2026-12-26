import React,{useLayoutEffect,useRef} from 'react';

// Editar el texto sobre el propio diseño, con su misma letra, tamaño y color.
export function InlineText({el,zoom:z,value,onChange,onDone,onCancel}){
  const ref=useRef(null),done=useRef(false);
  const fit=()=>{const t=ref.current;t.style.height='0';t.style.height=t.scrollHeight+'px';};
  useLayoutEffect(()=>{ref.current.focus();ref.current.select();},[]);
  useLayoutEffect(fit,[value]);
  const end=fn=>{if(done.current)return;done.current=true;fn();};
  return React.createElement('div',{style:{position:'absolute',zIndex:60,left:el.x*z+'px',top:el.y*z+'px',width:el.width*z+'px',height:el.height*z+'px',transform:`rotate(${el.rotation||0}deg)`,display:'flex',alignItems:el.va==='top'?'flex-start':el.va==='bottom'?'flex-end':'center',outline:'2px solid var(--br)',outlineOffset:'2px'},onPointerDown:e=>e.stopPropagation()},
    React.createElement('textarea',{ref,'data-ind':'',value,'aria-label':'Editar texto',onChange:e=>onChange(e.target.value),onBlur:()=>end(onDone),
      onKeyDown:e=>{e.stopPropagation();if(e.key==='Escape')end(onCancel);if(e.key==='Enter'&&(e.metaKey||e.ctrlKey))end(onDone);},
      style:{width:'100%',background:'transparent',border:'none',outline:'none',resize:'none',overflow:'hidden',padding:`0 ${5*z}px`,color:el.color,fontSize:el.size*z+'px',fontWeight:el.fw||'400',fontStyle:el.fs||'normal',fontFamily:el.ff||"'Manrope',sans-serif",textAlign:el.list?'left':el.ta||'center',lineHeight:el.lh||'normal',letterSpacing:el.ls||'normal',textTransform:el.tt||'none'}}));
}
