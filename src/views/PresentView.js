import React,{useState,useEffect,useRef} from 'react';
import {pdims} from '../lib/helpers.js';
import {SlideView,clickSteps} from '../components/SlideView.js';
import {SpeakerView} from '../components/SpeakerView.js';
import {Ink} from '../components/Ink.js';
import {PAGE_TRANSITIONS} from '../data/styles.js';
import {ROOM} from './Audience.js';

export function PresentV({pages,page,pIdx,setPIdx,setPages,dims,pname,pageTransition,setPageTransition,setView,setShareM,setMockupM,expPNG,expPDF,addPg,showToast}){
    const [isPlaying,setIsPlaying]=useState(false);
    const [pos,setPos]=useState({i:pIdx,step:0});
    const step=pos.i===pIdx?pos.step:0;
    const [fs,setFs]=useState(false);
    const [speaker,setSpeaker]=useState(false);
    const [black,setBlack]=useState(false);
    const [tool,setTool]=useState(null);
    const [ink,setInk]=useState({});
    const fsRef=useRef(null),touch=useRef(0),chan=useRef(null);
    const near=(from,dir)=>{for(let i=from+dir;i>=0&&i<pages.length;i+=dir)if(!pages[i].hidden)return i;return-1;};
    const show=(i,s=0)=>{setPIdx(i);setPos({i,step:s});};
    const goTo=i=>{if(i>=0&&i<pages.length)show(i);};
    const next=()=>{setBlack(false);if(step<clickSteps(page).length)return setPos({i:pIdx,step:step+1});const n=near(pIdx,1);if(n>=0)show(n);};
    const prev=()=>{setBlack(false);if(step>0)return setPos({i:pIdx,step:step-1});const n=near(pIdx,-1);if(n>=0)show(n,clickSteps(pages[n]).length);};
    const swipe=tool?{}:{onTouchStart:e=>{touch.current=e.touches[0].clientX;},onTouchEnd:e=>{const dx=e.changedTouches[0].clientX-touch.current;if(Math.abs(dx)>50)(dx<0?next:prev)();}};
    useEffect(()=>{
      if(!isPlaying||!page)return;
      if(near(pIdx,1)<0&&step>=clickSteps(page).length){setIsPlaying(false);return;}
      const id=setTimeout(next,3000);
      return()=>clearTimeout(id);
    },[isPlaying,pIdx,step,pages.length]);
    // iPhone no permite pantalla completa en páginas web: ahí se cubre la ventana.
    const exitFs=()=>{setTool(null);if(document.fullscreenElement)document.exitFullscreen();setFs(false);};
    function togFs(){const el=fsRef.current;if(fs)return exitFs();setFs(true);el?.requestFullscreen?.().catch(()=>{});}
    useEffect(()=>{function ch(){if(!document.fullscreenElement)setFs(false);}document.addEventListener('fullscreenchange',ch);return()=>document.removeEventListener('fullscreenchange',ch);},[]);
    useEffect(()=>{
      function ok(e){
        if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const k=e.key;
        if(['ArrowRight','ArrowDown','PageDown'].includes(k)||(k===' '&&(fs||speaker))){e.preventDefault();next();}
        else if(['ArrowLeft','ArrowUp','PageUp','Backspace'].includes(k)){e.preventDefault();prev();}
        else if(k==='Home')goTo(0);else if(k==='End')goTo(pages.length-1);
        else if((k==='b'||k==='B')&&(fs||speaker))setBlack(b=>!b);
        else if(k==='F5'&&!fs){e.preventDefault();togFs();}
        else if(k==='Escape'){if(speaker)endSpeaker();else if(fs)exitFs();}
      }
      window.addEventListener('keydown',ok);return()=>window.removeEventListener('keydown',ok);
    });
    // La pantalla del público recibe las páginas una vez y luego solo la posición.
    const state={i:pIdx,step,black,transition:pageTransition};const live=useRef();live.current={pages,pos:state};
    useEffect(()=>{if(!speaker||!window.BroadcastChannel)return;const c=new BroadcastChannel(ROOM);chan.current=c;c.onmessage=({data})=>{if(data.hello)c.postMessage(live.current);};return()=>{c.postMessage({end:true});c.close();chan.current=null;};},[speaker]);
    useEffect(()=>{chan.current?.postMessage({pos:state});},[pIdx,step,black,pageTransition]);
    const endSpeaker=()=>{setSpeaker(false);setBlack(false);};
    const openAudience=()=>{if(!window.open(location.pathname+'#sala','voltara-publico','width=1100,height=700'))showToast('⚠️ El navegador bloqueó la ventana');};

    if(!page)return React.createElement('div',{className:'pw',style:{justifyContent:'center',gap:'14px',color:'var(--mu)'}},
      React.createElement('p',null,'No hay ningún diseño para presentar'),
      React.createElement('button',{className:'bp',onClick:()=>setView('library')},'Ver plantillas')
    );
    if(speaker)return React.createElement(SpeakerView,{page,next:pages[near(pIdx,1)],step,index:pIdx,total:pages.length,black,onNext:next,onPrev:prev,onBlack:()=>setBlack(b=>!b),onAudience:openAudience,onExit:endSpeaker});
    const D=pdims(page);
    const aw=fs?window.innerWidth:Math.min(window.innerWidth*(pages.length>1?.72:.9),860),ah=fs?window.innerHeight:window.innerHeight*.54;
    const sc=fs?Math.min(aw/D.w,ah/D.h):Math.min(aw/D.w,ah/D.h,1);
    const slideView=React.createElement(SlideView,{key:page.id,pg:page,scale:sc,step,transition:pageTransition,plain:fs});
    const fsBtn=(i,l,on,fn)=>React.createElement('button',{key:l,title:l,'aria-label':l,className:on?'on':'',onClick:fn},React.createElement('i',{className:'fas '+i}));
    if(fs)return React.createElement('div',{ref:fsRef,style:{position:'fixed',inset:0,background:'#000',display:'flex',alignItems:'center',justifyContent:'center',zIndex:9999,cursor:'pointer'},...swipe,onClick:next},
      React.createElement('div',{style:{position:'relative',visibility:black?'hidden':'visible'}},slideView,React.createElement(Ink,{key:page.id,tool,w:D.w*sc,h:D.h*sc,strokes:ink[page.id]||[],onChange:s=>setInk(o=>({...o,[page.id]:s}))})),
      React.createElement('div',{className:'fsbar'+(tool?' act':''),onClick:e=>e.stopPropagation()},
        fsBtn('fa-pen','Lápiz',tool==='pen',()=>setTool(t=>t==='pen'?null:'pen')),
        fsBtn('fa-circle-dot','Puntero láser',tool==='laser',()=>setTool(t=>t==='laser'?null:'laser')),
        ink[page.id]?.length>0&&fsBtn('fa-eraser','Borrar trazos',false,()=>setInk(o=>({...o,[page.id]:[]}))),
        fsBtn('fa-square','Pantalla en negro',black,()=>setBlack(b=>!b)),
        fsBtn('fa-compress','Salir de pantalla completa',false,exitFs)),
      React.createElement('div',{style:{position:'absolute',bottom:'12px',right:'16px',color:'rgba(255,255,255,.35)',fontSize:'12px'}},`${pIdx+1}/${pages.length}`)
    );
    return React.createElement('div',{ref:fsRef,className:'pw'},
      React.createElement('div',{style:{display:'flex',alignItems:'center',gap:'8px',marginBottom:'12px',width:'100%',maxWidth:'860px'}},
        React.createElement('button',{className:'bi',onClick:()=>setView('editor')},React.createElement('i',{className:'fas fa-arrow-left'})),
        React.createElement('h2',{className:'tb',style:{fontSize:'14px',fontWeight:'700',flex:1}},pname),
        React.createElement('span',{style:{fontSize:'11px',color:'var(--mu)'}},`${pIdx+1} / ${pages.length}`),
        React.createElement('button',{className:'bi',title:'Pantalla completa',onClick:togFs},React.createElement('i',{className:'fas fa-expand'}))
      ),
      React.createElement('div',{style:{display:'flex',alignItems:'center',gap:'8px'}},
        pages.length>1&&React.createElement('button',{className:'bi','aria-label':'Anterior',disabled:pIdx===0&&step===0,onClick:prev},React.createElement('i',{className:'fas fa-chevron-left'})),
        React.createElement('div',{...swipe,onClick:next,style:{cursor:'pointer'}},slideView),
        pages.length>1&&React.createElement('button',{className:'bi','aria-label':'Siguiente',disabled:near(pIdx,1)<0&&step>=clickSteps(page).length,onClick:next},React.createElement('i',{className:'fas fa-chevron-right'}))
      ),
      pages.length>1&&React.createElement('div',{style:{display:'flex',gap:'5px',marginTop:'12px'}},pages.map((_,i)=>React.createElement('div',{key:i,className:'pd'+(i===pIdx?' on':''),onClick:()=>show(i)}))),
      React.createElement('div',{style:{display:'flex',gap:'6px',marginTop:'13px',flexWrap:'wrap',justifyContent:'center'}},
        React.createElement('button',{className:'bg2',style:{fontSize:'11px'},onClick:togFs},React.createElement('i',{className:'fas fa-expand'}),' Pantalla completa'),
        React.createElement('button',{className:'bg2',style:{fontSize:'11px'},onClick:()=>setSpeaker(true)},React.createElement('i',{className:'fas fa-person-chalkboard'}),' Vista del presentador'),
        React.createElement('button',{className:'bg2',style:{fontSize:'11px'},onClick:()=>expPNG(false)},React.createElement('i',{className:'fas fa-image'}),' PNG'),
        React.createElement('button',{className:'bg2',style:{fontSize:'11px'},onClick:()=>setMockupM(true)},React.createElement('i',{className:'fas fa-mobile-screen'}),' Mockup'),
        React.createElement('div',{style:{display:'flex',alignItems:'center',gap:'5px',background:'rgba(13,21,38,.7)',border:'1px solid var(--bo)',borderRadius:'8px',padding:'5px 10px'}},
          React.createElement('span',{style:{fontSize:'10px',color:'var(--mu)',flexShrink:0}},'Transición:'),
          React.createElement('select',{style:{background:'none',border:'none',color:'var(--tx)',fontSize:'11px',fontWeight:600,outline:'none',cursor:'pointer'},value:pageTransition,onChange:e=>setPageTransition(e.target.value)},
            PAGE_TRANSITIONS.map(t=>React.createElement('option',{key:t.i,value:t.i,style:{background:'#0a0f1a'}},t.emoji+' '+t.l))
          )
        ),
        React.createElement('button',{className:'bg2',style:{fontSize:'11px'},onClick:()=>expPDF(pages.length>1)},React.createElement('i',{className:'fas fa-file-pdf'}),' PDF'),
        React.createElement('button',{className:'bg2',style:{fontSize:'11px'},onClick:()=>setShareM(true)},React.createElement('i',{className:'fas fa-share-nodes'}),' Compartir'),
        React.createElement('button',{className:'bg2',style:{fontSize:'11px'},onClick:()=>{addPg();setView('editor');}},React.createElement('i',{className:'fas fa-plus'}),' Slide'),
        React.createElement('button',{className:'bg2',style:{fontSize:'11px'},onClick:()=>{show(0);showToast('← → para navegar · Esc para salir');}},React.createElement('i',{className:'fas fa-play'}),' Desde inicio'),
        React.createElement('button',{className:'bg2'+(isPlaying?' on':''),style:{fontSize:'11px'},onClick:()=>{
          if(!isPlaying)show(0);
          setIsPlaying(p=>!p);
        }},React.createElement('i',{className:isPlaying?'fas fa-stop':'fas fa-circle-play'}),isPlaying?' Detener':' Auto (3s)'),
        React.createElement('button',{className:'bg2',style:{fontSize:'11px'},onClick:()=>expPNG(true)},React.createElement('i',{className:'fas fa-images'}),' Exportar todo'),
        React.createElement('button',{className:'bg2',style:{fontSize:'11px'},onClick:()=>{const t=prompt('Notas del slide (solo vos las ves):',page?.notes||'');if(t!==null)setPages(ps=>ps.map((p,i)=>i===pIdx?{...p,notes:t}:p));showToast('Notas guardadas ✓');}},React.createElement('i',{className:'fas fa-note-sticky'}),' Notas'),
        page?.notes&&React.createElement('div',{style:{background:'rgba(250,204,21,.08)',border:'1px solid rgba(250,204,21,.2)',borderRadius:'8px',padding:'10px 14px',fontSize:'12px',color:'var(--tx2)',lineHeight:'1.7',maxWidth:'500px',textAlign:'left',width:'100%'}},
          React.createElement('div',{style:{fontSize:'10px',fontWeight:700,color:'#facc15',marginBottom:'4px',letterSpacing:'.08em'}},'📝 NOTAS DEL PRESENTADOR'),
          page.notes
        ),
        React.createElement('div',{style:{display:'flex',gap:'6px',fontSize:'11px',color:'var(--mu)',marginTop:'4px'}},
          React.createElement('span',null,`Slide ${pIdx+1} de ${pages.length}`),
          React.createElement('span',null,'·'),
          React.createElement('span',null,new Date().toLocaleTimeString())
        )
      )
    );
  }
