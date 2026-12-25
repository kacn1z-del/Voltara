import React,{useEffect,useState} from 'react';
import {SlideView} from '../components/SlideView.js';
import {pdims} from '../lib/helpers.js';

export const ROOM='voltara-sala';

// Ventana para el proyector: solo muestra lo que indica la vista del presentador.
export function Audience(){
  const [pages,setPages]=useState([]),[pos,setPos]=useState({i:0,step:0}),[,resize]=useState(0);
  useEffect(()=>{
    const ch=new BroadcastChannel(ROOM);
    ch.onmessage=({data})=>{if(data.pages)setPages(data.pages);if(data.pos)setPos(data.pos);if(data.end)window.close();};
    ch.postMessage({hello:true});
    const r=()=>resize(n=>n+1);window.addEventListener('resize',r);document.title='Voltara · Pantalla para el público';
    return()=>{ch.close();window.removeEventListener('resize',r);};
  },[]);
  const pg=pages[pos.i],d=pdims(pg);
  return React.createElement('div',{style:{position:'fixed',inset:0,background:'#000',display:'flex',alignItems:'center',justifyContent:'center',color:'#9aa7b8'},onDoubleClick:()=>document.documentElement.requestFullscreen?.().catch(()=>{})},
    !pg?'Esperando la presentación…':pos.black?null:React.createElement(SlideView,{key:pg.id,pg,scale:Math.min(innerWidth/d.w,innerHeight/d.h),step:pos.step,transition:pos.transition,plain:true}));
}
