import React from 'react';
import ReactDOM from 'react-dom';
import * as htmlToImage from 'html-to-image';
import {PageStatic} from '../components/PageStatic.js';
import {fdims} from './helpers.js';

// Dibuja la página con los mismos componentes del editor, para que el archivo salga igual.
export async function pageToCanvas(pg,{scale=1,wm=null,opaque=false}={}){
  const host=document.createElement('div');
  host.style.cssText='position:fixed;left:-20000px;top:0;pointer-events:none';
  document.body.appendChild(host);
  try{
    await new Promise(res=>ReactDOM.render(React.createElement(PageStatic,{pg,wm}),host,res));
    await document.fonts.ready;
    await Promise.all([...host.querySelectorAll('img')].map(i=>i.decode().catch(()=>{})));
    const d=pg.size||fdims(pg.category||'instagram');
    return await htmlToImage.toCanvas(host.firstChild,{width:d.w,height:d.h,pixelRatio:scale,backgroundColor:opaque?'#ffffff':undefined});
  }finally{ReactDOM.unmountComponentAtNode(host);host.remove();}
}
