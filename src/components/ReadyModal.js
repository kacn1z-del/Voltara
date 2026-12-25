import React,{useEffect,useMemo} from 'react';

// Compartir exige un toque reciente, y generar el archivo tarda: por eso el botón aparece al final.
export function ReadyModal({files,onSave,onClose}){
  const first=files[0],isImg=first.type.startsWith('image/');
  const url=useMemo(()=>isImg?URL.createObjectURL(first):null,[first,isImg]);
  useEffect(()=>()=>{if(url)URL.revokeObjectURL(url);},[url]);
  const share=async()=>{try{await navigator.share({files});onClose();}catch(e){if(e.name!=='AbortError'){onSave();onClose();}}};
  return React.createElement('div',{className:'mo',onClick:onClose},
    React.createElement('div',{className:'mb rdy',role:'dialog','aria-label':'Archivo listo',onClick:e=>e.stopPropagation()},
      React.createElement('div',{className:'mt'},files.length>1?`${files.length} archivos listos`:'Tu archivo está listo'),
      url?React.createElement('img',{src:url,alt:'Vista previa'}):React.createElement('p',{style:{color:'var(--tx2)',marginBottom:'10px',wordBreak:'break-word'}},first.name),
      React.createElement('button',{className:'bp',onClick:share},React.createElement('i',{className:'fas fa-share-nodes'}),isImg?'Guardar en Fotos o compartir':'Guardar o compartir'),
      React.createElement('button',{className:'bg2',onClick:()=>{onSave();onClose();}},React.createElement('i',{className:'fas fa-download'}),'Descargar como archivo'),
      React.createElement('button',{className:'bg2',onClick:onClose},'Cerrar')
    )
  );
}
