import React,{useState,useEffect,useRef} from 'react';
import {clamp,fdims} from '../lib/helpers.js';
import {ElFrame} from '../components/ElFrame.js';
import {PageLayers,pageBg} from '../components/PageLayers.js';
import {PAGE_TRANSITIONS} from '../data/styles.js';

const TRANS_ANIM={fade:'pgFadeIn',slide:'pgSlideLeft',up:'pgSlideUp',zoom:'pgZoomIn',flip:'pgFlip',cube:'pgCube'};

export function PresentV({pages,page,pIdx,setPIdx,setPages,dims,pname,pageTransition,setPageTransition,setView,setShareM,setMockupM,expPNG,expPDF,addPg,showToast}){
    const [isPlaying,setIsPlaying]=useState(false);
    const goTo=i=>setPIdx(clamp(i,0,pages.length-1));
    const touch=useRef(0);
    const swipe={onTouchStart:e=>{touch.current=e.touches[0].clientX;},onTouchEnd:e=>{const dx=e.changedTouches[0].clientX-touch.current;if(Math.abs(dx)>50)goTo(pIdx+(dx<0?1:-1));}};
    useEffect(()=>{
      if(!isPlaying)return;
      if(pIdx>=pages.length-1){setIsPlaying(false);return;}
      const id=setTimeout(()=>setPIdx(pIdx+1),3000);
      return()=>clearTimeout(id);
    },[isPlaying,pIdx,pages.length]);
    const fsRef=useRef(null);const [fs,setFs]=useState(false);
    useEffect(()=>{function ok(e){if(e.key==='ArrowRight'||e.key==='ArrowDown')setPIdx(i=>Math.min(pages.length-1,i+1));if(e.key==='ArrowLeft'||e.key==='ArrowUp')setPIdx(i=>Math.max(0,i-1));if(e.key==='Escape'&&fs)setFs(false);}window.addEventListener('keydown',ok);return()=>window.removeEventListener('keydown',ok);},[fs,pages.length]);
    useEffect(()=>{function ch(){setFs(!!document.fullscreenElement);}document.addEventListener('fullscreenchange',ch);return()=>document.removeEventListener('fullscreenchange',ch);},[]);
    if(!page)return React.createElement('div',{className:'pw',style:{justifyContent:'center',gap:'14px',color:'var(--mu)'}},
      React.createElement('p',null,'No hay ningún diseño para presentar'),
      React.createElement('button',{className:'bp',onClick:()=>setView('library')},'Ver plantillas')
    );
    // iPhone no permite pantalla completa en páginas web: ahí se cubre la ventana.
    const exitFs=()=>{if(document.fullscreenElement)document.exitFullscreen();else setFs(false);};
    function togFs(){const el=fsRef.current;if(fs)exitFs();else if(el?.requestFullscreen)el.requestFullscreen().catch(()=>setFs(true));else setFs(true);}
    function slide(pg,sc){if(!pg)return null;const d=fdims(pg.category||'instagram');const bgSt=pageBg(pg);
      const anim=TRANS_ANIM[pageTransition];
      return React.createElement('div',{key:pg.id,style:{animation:anim?anim+' .5s ease both':'none',width:Math.round(d.w*sc)+'px',height:Math.round(d.h*sc)+'px',...bgSt,position:'relative',overflow:'hidden',borderRadius:fs?0:8,boxShadow:fs?'none':'0 0 60px rgba(0,163,255,.14),0 0 0 1px rgba(0,163,255,.1)'}},
        React.createElement(PageLayers,{pg,zoom:sc}),
        pg.elements.map(el=>el.visible===false?null:React.createElement(ElFrame,{key:el.id,el:{...el,locked:true},zoom:sc}))
      );
    }
    const aw=fs?window.innerWidth:Math.min(window.innerWidth*(pages.length>1?.72:.9),860),ah=fs?window.innerHeight:window.innerHeight*.54;
    const sc=Math.min(aw/dims.w,ah/dims.h,1);
    if(fs)return React.createElement('div',{ref:fsRef,style:{position:'fixed',inset:0,background:'#000',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',zIndex:9999,cursor:'pointer'},...swipe,onClick:()=>goTo(pIdx+1)},
      slide(page,sc),
      pages.length>1&&React.createElement('div',{style:{position:'absolute',bottom:'20px',left:'50%',transform:'translateX(-50%)',display:'flex',gap:'5px'},onClick:e=>e.stopPropagation()},pages.map((_,i)=>React.createElement('div',{key:i,className:'pd'+(i===pIdx?' on':''),onClick:()=>setPIdx(i)}))),
      React.createElement('button',{style:{position:'absolute',top:'12px',right:'12px',background:'rgba(2,11,20,.7)',border:'1px solid var(--bo)',borderRadius:'7px',color:'var(--tx)',width:'32px',height:'32px',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center'},onClick:e=>{e.stopPropagation();exitFs();}},React.createElement('i',{className:'fas fa-compress'})),
      React.createElement('div',{style:{position:'absolute',bottom:'20px',right:'16px',color:'rgba(255,255,255,.3)',fontSize:'11px'}},`${pIdx+1}/${pages.length}`)
    );
    return React.createElement('div',{ref:fsRef,className:'pw'},
      React.createElement('div',{style:{display:'flex',alignItems:'center',gap:'8px',marginBottom:'12px',width:'100%',maxWidth:'860px'}},
        React.createElement('button',{className:'bi',onClick:()=>setView('editor')},React.createElement('i',{className:'fas fa-arrow-left'})),
        React.createElement('h2',{className:'tb',style:{fontSize:'14px',fontWeight:'700',flex:1}},pname),
        React.createElement('span',{style:{fontSize:'11px',color:'var(--mu)'}},`${pIdx+1} / ${pages.length}`),
        React.createElement('button',{className:'bi',title:'Pantalla completa',onClick:togFs},React.createElement('i',{className:'fas fa-expand'}))
      ),
      React.createElement('div',{style:{display:'flex',alignItems:'center',gap:'8px'}},
        pages.length>1&&React.createElement('button',{className:'bi',disabled:pIdx===0,onClick:()=>goTo(Math.max(0,pIdx-1))},React.createElement('i',{className:'fas fa-chevron-left'})),
        React.createElement('div',{...swipe,onClick:()=>goTo(pIdx+1),style:{cursor:pages.length>1?'pointer':'default'}},slide(page,sc)),
        pages.length>1&&React.createElement('button',{className:'bi',disabled:pIdx===pages.length-1,onClick:()=>goTo(Math.min(pages.length-1,pIdx+1))},React.createElement('i',{className:'fas fa-chevron-right'}))
      ),
      pages.length>1&&React.createElement('div',{style:{display:'flex',gap:'5px',marginTop:'12px'}},pages.map((_,i)=>React.createElement('div',{key:i,className:'pd'+(i===pIdx?' on':''),onClick:()=>setPIdx(i)}))),
      React.createElement('div',{style:{display:'flex',gap:'6px',marginTop:'13px',flexWrap:'wrap',justifyContent:'center'}},
        React.createElement('button',{className:'bg2',style:{fontSize:'11px'},onClick:togFs},React.createElement('i',{className:'fas fa-expand'}),' Pantalla completa'),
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
        React.createElement('button',{className:'bg2',style:{fontSize:'11px'},onClick:()=>{setPIdx(0);showToast('← → para navegar · Esc para salir');}},React.createElement('i',{className:'fas fa-play'}),' Desde inicio'),
        React.createElement('button',{className:'bg2'+(isPlaying?' on':''),style:{fontSize:'11px'},onClick:()=>{
          if(!isPlaying)setPIdx(0);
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
