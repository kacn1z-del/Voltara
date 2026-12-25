import React,{useState,useRef,useEffect,useCallback,useMemo} from 'react';
import {LP,LR,SP,SR,dbDel} from './lib/storage.js';
import {readLink} from './lib/share.js';
import {uid,fdims,buildEls,clamp} from './lib/helpers.js';
import {FMT,CATS} from './data/formats.js';
import {TPLS} from './data/templates.js';
import {pageToCanvas} from './lib/export.js';
import LOGO from './assets/logo.webp';
import {HomeV} from './views/HomeView.js';
import {LibraryV} from './views/LibraryView.js';
import {EditorV} from './views/EditorView.js';
import {PresentV} from './views/PresentView.js';
import {CtxMenu,TextModal,ShareModal,QRModal,MagicResizeModal,PricingModal,CropModal,VersionHistoryModal,CanvasResizeModal,MockupModal} from './components/modals.js';

export function App(){
  const [view,setView]=useState('home');
  const [filt,setFilt]=useState('');
  const [lcat,setLcat]=useState('');
  const [pages,setPageRaw]=useState([]);
  const [hist,setHist]=useState([]);
  const [fut,setFut]=useState([]);
  const [pIdx,setPIdx]=useState(0);
  const [sel,setSel]=useState(null);
  const [hov,setHov]=useState(null);
  const [zoom,setZoom]=useState(.5);
  const [grid,setGrid]=useState(true);
  const [ruler,setRuler]=useState(false);
  const [ltab,setLtab]=useState('el');
  const [lsearch,setLsearch]=useState('');
  const [pname,setPname]=useState('Mi diseño');
  const [toast,setToast]=useState(null);
  const [etxt,setEtxt]=useState(null);
  const [etxtV,setEtxtV]=useState('');
  const [drawer,setDrawer]=useState(false);
  const [ctx,setCtx]=useState(null);
  const [sq,setSq]=useState('design');
  const [sphotos,setSphotos]=useState([]);
  const [sload,setSload]=useState(false);
  const [bcols,setBcols]=useState(()=>{try{return JSON.parse(localStorage.getItem('vcols')||'["#00A3FF","#00FF88","#8b5cf6","#facc15","#ef4444"]');}catch{return['#00A3FF','#00FF88','#8b5cf6','#facc15','#ef4444'];}});
  const saveBcols=(cols)=>{setBcols(cols);try{localStorage.setItem('vcols',JSON.stringify(cols));}catch{};};
  const [snaps,setSnaps]=useState([]);
  const [shareM,setShareM]=useState(false);
  const [mockupM,setMockupM]=useState(false);
  const [aiLoad,setAiLoad]=useState(false);
  const [aiRes,setAiRes]=useState('');
  const [aiPr,setAiPr]=useState('');
  const [wmTxt,setWmTxt]=useState('');
  const [wmOn,setWmOn]=useState(false);
  const [wmPos,setWmPos]=useState('br');
  const [wmOpacity,setWmOpacity]=useState(25);
  const [wmSize,setWmSize]=useState(16);
  const [recent,setRecent]=useState([]);
  const [pal,setPal]=useState([]);
  const [findT,setFindT]=useState('');
  const [repT,setRepT]=useState('');
  const [qrM,setQrM]=useState(false);
  const [mrM,setMrM]=useState(false);
  const [priceM,setPriceM]=useState(false);
  const cvRef=useRef(null);
  const dgRef=useRef(null);
  const fRef=useRef(null);
  const txRef=useRef(false);
  const txSnap=useRef(null);

  useEffect(()=>{
    (async()=>{
      const saved=await LP();let shared=null;
      if(location.hash.startsWith('#d=')){
        try{shared=await readLink(location.hash);}catch(e){console.error(e);showToast('⚠️ El enlace está incompleto o dañado');}
        history.replaceState(null,'',location.pathname+location.search);
        if(shared&&saved?.pages?.length&&!confirm('¿Abrir el diseño compartido? Reemplaza el proyecto que tenés abierto.'))shared=null;
      }
      const d=shared||saved;
      if(d?.pages?.length&&!pagesRef.current.length){setPageRaw(d.pages);setPname(d.pname||'Mi diseño');if(shared)setView('present');}
    })();
    setRecent(LR());loadStock('design');
  },[]);

  const pagesRef=useRef(pages);pagesRef.current=pages;
  const save=async msg=>{if(!pages.length)return;showToast(await SP({pages,pname})?msg:'⚠️ No se pudo guardar: sin espacio en el navegador');};
  const stTimer=useRef(null);
  useEffect(()=>{
    if(!pages.length)return;clearTimeout(stTimer.current);
    stTimer.current=setTimeout(async()=>{if(!await SP({pages,pname}))showToast('⚠️ No se pudo guardar: sin espacio en el navegador');},1400);
    return()=>clearTimeout(stTimer.current);
  },[pages,pname]);

  const toastTimer=useRef(null);
  const showToast=useCallback(msg=>{setToast(msg);clearTimeout(toastTimer.current);toastTimer.current=setTimeout(()=>setToast(null),2500);},[]);

  function setPages(fn){setPagesRaw(prev=>{const ns=typeof fn==='function'?fn(prev):fn;if(!txRef.current){setHist(h=>[...h.slice(-49),prev]);setFut([]);}else if(!txSnap.current){txSnap.current=prev;}return ns;});}
  function setPagesRaw(fn){setPageRaw(fn);}
  const bTx=()=>{txRef.current=true;txSnap.current=null;};
  const eTx=()=>{if(txSnap.current){const s=txSnap.current;setHist(h=>[...h.slice(-49),s]);setFut([]);}txRef.current=false;txSnap.current=null;};
  const undo=()=>{setHist(h=>{if(!h.length)return h;const p=h[h.length-1];setPageRaw(c=>{setFut(f=>[c,...f.slice(0,49)]);return p;});return h.slice(0,-1);});setSel(null);};
  const redo=()=>{setFut(f=>{if(!f.length)return f;const n=f[0];setPageRaw(c=>{setHist(h=>[...h.slice(-49),c]);return n;});return f.slice(1);});setSel(null);};
  const updP=fn=>setPages(ps=>ps.map((p,i)=>i===pIdx?fn(p):p));
  const updE=(id,u)=>updP(p=>({...p,elements:p.elements.map(e=>e.id===id?{...e,...u}:e)}));
  const addE=el=>{updP(p=>({...p,elements:[...p.elements,el]}));setSel(el.id);};
  const delE=id=>{updP(p=>({...p,elements:p.elements.filter(e=>e.id!==id)}));if(sel===id)setSel(null);};
  const dupE=id=>{const el=els.find(e=>e.id===id);if(!el)return;addE({...JSON.parse(JSON.stringify(el)),id:uid(),x:el.x+20,y:el.y+20});showToast('Duplicado ✓');};
  const [copiedStyle,setCopiedStyle]=React.useState(null);
  const copyStyle=()=>{if(!selEl)return;const{color,fw,fs,ff,ta,lh,ls,tt,ts,stroke,opacity,fi,radius,of}=selEl;setCopiedStyle({color,fw,fs,ff,ta,lh,ls,tt,ts,stroke,opacity,fi,radius,of});showToast('Estilo copiado ✓');};
  const pasteStyle=()=>{if(!selEl||!copiedStyle)return;updE(sel,copiedStyle);showToast('Estilo pegado ✓');};
  const [selMulti,setSelMulti]=React.useState([]);
  const [canvasResizeM,setCanvasResizeM]=React.useState(false);
  const [cropM,setCropM]=React.useState(false);
  const [animTab,setAnimTab]=React.useState('entrance');

  const [snapGrid,setSnapGrid]=React.useState(false);
  const [pageTransition,setPageTransition]=React.useState('none');
  const [iconPack,setIconPack]=React.useState('popular');
  const [bleedOn,setBleedOn]=React.useState(false);
  const [versionM,setVersionM]=React.useState(false);
  const mvZ=(id,dir)=>updP(p=>{const a=[...p.elements],i=a.findIndex(e=>e.id===id);if(dir==='top'){const e=a.splice(i,1)[0];a.push(e);}else if(dir==='bot'){const e=a.splice(i,1)[0];a.unshift(e);}else if(dir==='up'&&i<a.length-1){[a[i],a[i+1]]=[a[i+1],a[i]];}else if(dir==='dn'&&i>0){[a[i],a[i-1]]=[a[i-1],a[i]];}return{...p,elements:a};});
  const togVis=id=>{const el=els.find(e=>e.id===id);updE(id,{visible:el?.visible===false?true:false});};
  const togLock=id=>{const el=els.find(e=>e.id===id);updE(id,{locked:!el?.locked});if(!el?.locked)setSel(null);};

  const page=pages[pIdx]||null;
  const dims=page?fdims(page.category||'instagram'):FMT.square;
  const els=page?page.elements:[];
  const selEl=els.find(e=>e.id===sel)||null;

  // Templates
  

  const ftpls=useMemo(()=>TPLS.filter(t=>{const q=filt.toLowerCase();if(!q&&!lcat)return true;if(lcat&&t.c!==lcat)return false;if(!q)return true;return t.c.includes(q)||(CATS[t.c]?.l||'').toLowerCase().includes(q)||t.t.toLowerCase().includes(q);}),[filt,lcat,TPLS]);

  // Stock
  function loadStock(q){setSload(true);const photos=Array.from({length:20},(_,i)=>`https://picsum.photos/seed/${q||sq}${i+1}/${280+i*4}/${200+i*3}`);setTimeout(()=>{setSphotos(photos);setSload(false);},300);}

  // Open template / blank
  function openTpl(tpl){
    const d=fdims(tpl.c);const zf=Math.min((window.innerWidth*.52)/d.w,(window.innerHeight*.58)/d.h,.72);
    setZoom(Math.max(.18,zf));
    const usePicsum=Math.random()>.5&&tpl.bfull;
    const pg={id:uid(),category:tpl.c,background:usePicsum?tpl.bfull:(tpl.bgc||'linear-gradient(135deg,#020B14,#051A2A)'),backgroundType:usePicsum?'photo':'solid',name:'Página 1',elements:buildEls(tpl.c,tpl.t,tpl.s,tpl.a,'#fff',usePicsum?'photo':'gradient')};
    setPageRaw([pg]);setHist([]);setFut([]);setPIdx(0);setSel(null);
    const n=tpl.t.replace(/\n/g,' ').substring(0,26);setPname(n);
    SR({n,th:tpl.bg,c:tpl.c,ts:Date.now()});setRecent(LR());
    setView('editor');showToast('Plantilla abierta ✓');
  }
  function openBlank(cat){
    const d=fdims(cat);const zf=Math.min((window.innerWidth*.52)/d.w,(window.innerHeight*.58)/d.h,.72);setZoom(Math.max(.18,zf));
    setPageRaw([{id:uid(),category:cat,background:'linear-gradient(135deg,#1a1f26,#0b0e13)',backgroundType:'solid',name:'Página 1',elements:[]}]);
    setHist([]);setFut([]);setPIdx(0);setSel(null);setPname(CATS[cat]?.l||'Mi diseño');setView('editor');
  }
  const addPg=()=>{const pg={id:uid(),category:page?.category||'instagram',background:page?.background||'linear-gradient(135deg,#1a1f26,#0b0e13)',backgroundType:page?.backgroundType||'solid',name:`Página ${pages.length+1}`,elements:[]};setPages(ps=>[...ps,pg]);setPIdx(pages.length);setSel(null);};
  const dupPg=i=>{const pg=JSON.parse(JSON.stringify(pages[i]));pg.id=uid();pg.elements=pg.elements.map(e=>({...e,id:uid()}));pg.name=(pg.name||'Pág')+' (copia)';setPages(ps=>{const a=[...ps];a.splice(i+1,0,pg);return a;});setPIdx(i+1);};
  const delPg=i=>{if(pages.length===1)return;setPages(ps=>ps.filter((_,j)=>j!==i));setPIdx(Math.min(pIdx,pages.length-2));};

  // Add elements
  const addArcTxt=()=>addE({id:uid(),type:'text',content:'TEXTO EN ARCO',x:60,y:60,width:280,height:200,rotation:0,size:28,color:'#ffffff',fw:'700',ff:"'Space Grotesk',sans-serif",ta:'center',ts:'none',lh:'1.2',opacity:1,animation:'none',visible:true,locked:false,arc:true,arcR:80,arcSpan:4.4,fi:{brightness:100,contrast:100,saturation:100,blur:0}});
  const addTimer=()=>addE({id:uid(),type:'timer',x:40,y:60,width:280,height:100,rotation:0,size:36,color:'#00FF88',label:'OFERTA TERMINA EN',targetMs:Date.now()+48*3600000,opacity:1,animation:'none',visible:true,locked:false});
  const addChart=(type='bar')=>{
    addE({id:uid(),type:'chart',chartType:type,x:40,y:60,width:Math.round(dims.w*.65),height:Math.round(dims.h*.35),rotation:0,color:'#00A3FF',color2:'#00FF88',opacity:1,animation:'none',visible:true,locked:false,title:'Estadísticas 2026',chartData:[40,75,55,90,65,80,70],chartLabels:['Ene','Feb','Mar','Abr','May','Jun','Jul']});
    showToast('Gráfico '+type+' agregado ✓');
  };

  const addRibbon=(text='NUEVO',color='#00FF88')=>{
    [
      {id:uid(),type:'shape',shape:'parallelogram',x:Math.round(dims.w*.6),y:Math.round(dims.h*.05),width:Math.round(dims.w*.35),height:Math.round(dims.h*.1),rotation:-3,color,radius:'0px',opacity:.95,animation:'none',visible:true,locked:false},
      {id:uid(),type:'text',content:text,x:Math.round(dims.w*.63),y:Math.round(dims.h*.06),width:Math.round(dims.w*.29),height:Math.round(dims.h*.08),rotation:-3,size:18,color:'#020B14',fw:'800',ff:"'Space Grotesk',sans-serif",ta:'center',ts:'none',lh:'3',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}},
    ].forEach(addE);
    showToast('Cinta agregada ✓');
  };
  const addBadge=(text='OFERTA',color='#ef4444')=>{
    [
      {id:uid(),type:'shape',shape:'star',x:Math.round(dims.w*.7),y:Math.round(dims.h*.05),width:90,height:90,rotation:15,color,radius:'0px',opacity:.95,animation:'none',visible:true,locked:false},
      {id:uid(),type:'text',content:text,x:Math.round(dims.w*.7),y:Math.round(dims.h*.05),width:90,height:90,rotation:15,size:13,color:'#fff',fw:'800',ff:"'Space Grotesk',sans-serif",ta:'center',ts:'none',lh:'6.9',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}},
    ].forEach(addE);
    showToast('Badge estrella agregado ✓');
  };
  const addDivider=(style='line')=>{
    const y=Math.round(dims.h*.5);
    if(style==='line'){addE({id:uid(),type:'shape',shape:'rect',x:Math.round(dims.w*.1),y,width:Math.round(dims.w*.8),height:2,rotation:0,color:'rgba(255,255,255,.3)',radius:'1px',opacity:1,animation:'none',visible:true,locked:false});}
    else if(style==='dots'){
      for(let i=0;i<8;i++)addE({id:uid(),type:'shape',shape:'circle',x:Math.round(dims.w*.1)+i*Math.round(dims.w*.1),y:y-4,width:8,height:8,rotation:0,color:'rgba(255,255,255,.3)',opacity:1,animation:'none',visible:true,locked:false});
    }else if(style==='zigzag'){
      addE({id:uid(),type:'text',content:'∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿∿',x:Math.round(dims.w*.05),y:y-10,width:Math.round(dims.w*.9),height:30,rotation:0,size:20,color:'rgba(255,255,255,.2)',fw:'400',ff:'monospace',ta:'center',ts:'none',lh:'1',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}});
    }
    showToast('Divisor '+style+' agregado ✓');
  };
  const addCornerAccent=(color='#00A3FF')=>{
    const size=Math.round(Math.min(dims.w,dims.h)*.15);
    [[0,0,0],[dims.w-size,0,90],[0,dims.h-size,270],[dims.w-size,dims.h-size,180]].forEach(([x,y,rot])=>{
      addE({id:uid(),type:'shape',shape:'triangle',x,y,width:size,height:size,rotation:rot,color,radius:'0px',opacity:.6,animation:'none',visible:true,locked:false});
    });
    showToast('Esquinas decorativas ✓');
  };

  const addTable=(rows=3,cols=3)=>{
    const cw=Math.round(dims.w*.7/cols),rh=40,sx=Math.round(dims.w*.15),sy=80;
    const els=[];
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
      els.push({id:uid(),type:'shape',shape:'rect',x:sx+c*cw,y:sy+r*rh,width:cw-1,height:rh-1,rotation:0,color:r===0?'rgba(0,163,255,.3)':'rgba(255,255,255,.04)',radius:'0px',opacity:1,animation:'none',visible:true,locked:false});
      els.push({id:uid(),type:'text',content:r===0?['Columna 1','Columna 2','Columna 3'][c]||`Col ${c+1}`:`Dato ${r}.${c+1}`,x:sx+c*cw+6,y:sy+r*rh+4,width:cw-12,height:rh-8,rotation:0,size:11,color:r===0?'#fff':'rgba(255,255,255,.75)',fw:r===0?'700':'400',ff:"'Manrope',sans-serif",ta:'left',ts:'none',lh:'1',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}});
    }
    els.forEach(addE);showToast(`Tabla ${rows}×${cols} agregada ✓`);
  };
  const addTimeline=()=>{
    const items=['Enero 2024','Junio 2024','Enero 2025','Hoy'];
    const sx=60,sy=Math.round(dims.h*.45),w=Math.round((dims.w-120)/(items.length-1));
    addE({id:uid(),type:'shape',shape:'rect',x:sx,y:sy-1,width:dims.w-120,height:3,rotation:0,color:'#00A3FF',radius:'2px',opacity:.6,animation:'none',visible:true,locked:false});
    items.forEach((label,i)=>{
      const x=sx+i*w;
      addE({id:uid(),type:'shape',shape:'circle',x:x-8,y:sy-8,width:16,height:16,rotation:0,color:'#00A3FF',opacity:1,animation:'none',visible:true,locked:false});
      addE({id:uid(),type:'text',content:label,x:x-40,y:i%2===0?sy-40:sy+20,width:80,height:36,rotation:0,size:10,color:'#fff',fw:'600',ff:"'Manrope',sans-serif",ta:'center',ts:'none',lh:'1.4',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}});
    });
    showToast('Línea de tiempo agregada ✓');
  };
  const addSocialCard=()=>{
    const g=[
      {id:uid(),type:'shape',shape:'rect',x:40,y:60,width:240,height:140,rotation:0,color:'rgba(13,21,38,.9)',radius:'16px',opacity:1,animation:'none',visible:true,locked:false},
      {id:uid(),type:'shape',shape:'circle',x:56,y:76,width:50,height:50,rotation:0,color:'#00A3FF',opacity:1,animation:'none',visible:true,locked:false},
      {id:uid(),type:'text',content:'@usuario',x:114,y:76,width:150,height:24,rotation:0,size:14,color:'#fff',fw:'700',ff:"'Space Grotesk',sans-serif",ta:'left',ts:'none',lh:'1',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}},
      {id:uid(),type:'text',content:'Diseñador · KCN Studio',x:114,y:100,width:150,height:20,rotation:0,size:10,color:'rgba(255,255,255,.6)',fw:'400',ff:"'Manrope',sans-serif",ta:'left',ts:'none',lh:'1',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}},
      {id:uid(),type:'shape',shape:'rect',x:56,y:142,width:60,height:2,rotation:0,color:'#00FF88',radius:'1px',opacity:.8,animation:'none',visible:true,locked:false},
      {id:uid(),type:'text',content:'Seguir',x:220,y:132,width:52,height:26,rotation:0,size:10,color:'#020B14',fw:'700',ff:"'Manrope',sans-serif",ta:'center',ts:'none',lh:'2.6',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}},
      {id:uid(),type:'shape',shape:'rect',x:220,y:132,width:52,height:26,rotation:0,color:'#00FF88',radius:'13px',opacity:1,animation:'none',visible:true,locked:false},
    ];
    g.forEach(addE);
    showToast('Tarjeta de perfil agregada ✓');
  };
  const addStatCard=()=>{
    const s=[
      {id:uid(),type:'shape',shape:'rect',x:40,y:60,width:160,height:100,rotation:0,color:'rgba(0,163,255,.08)',radius:'12px',opacity:1,animation:'none',visible:true,locked:false},
      {id:uid(),type:'text',content:'10,240',x:48,y:72,width:144,height:44,rotation:0,size:32,color:'#00FF88',fw:'800',ff:"'Space Grotesk',sans-serif",ta:'center',ts:'none',lh:'1.3',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}},
      {id:uid(),type:'text',content:'↑ 24% este mes',x:48,y:116,width:144,height:20,rotation:0,size:10,color:'rgba(255,255,255,.6)',fw:'600',ff:"'Manrope',sans-serif",ta:'center',ts:'none',lh:'1',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}},
      {id:uid(),type:'text',content:'VISITANTES',x:48,y:138,width:144,height:16,rotation:0,size:9,color:'#00A3FF',fw:'700',ff:"'Manrope',sans-serif",ta:'center',ts:'none',lh:'1',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}},
    ];
    s.forEach(addE);
    showToast('Stat card agregada ✓');
  };
  const addPoll=(q='¿Cuál preferís?',a='Opción A',b='Opción B')=>{
    [
      {id:uid(),type:'shape',shape:'rect',x:Math.round(dims.w*.1),y:Math.round(dims.h*.35),width:Math.round(dims.w*.8),height:Math.round(dims.h*.32),rotation:0,color:'rgba(255,255,255,.12)',radius:'16px',opacity:1,animation:'none',visible:true,locked:false},
      {id:uid(),type:'text',content:q,x:Math.round(dims.w*.12),y:Math.round(dims.h*.38),width:Math.round(dims.w*.76),height:50,rotation:0,size:18,color:'#fff',fw:'700',ff:"'Space Grotesk',sans-serif",ta:'center',ts:'none',lh:'1.2',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}},
      {id:uid(),type:'shape',shape:'rect',x:Math.round(dims.w*.12),y:Math.round(dims.h*.5),width:Math.round(dims.w*.35),height:44,rotation:0,color:'#00FF88',radius:'22px',opacity:1,animation:'none',visible:true,locked:false},
      {id:uid(),type:'text',content:a,x:Math.round(dims.w*.12),y:Math.round(dims.h*.5),width:Math.round(dims.w*.35),height:44,rotation:0,size:14,color:'#020B14',fw:'700',ff:"'Manrope',sans-serif",ta:'center',ts:'none',lh:'3.1',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}},
      {id:uid(),type:'shape',shape:'rect',x:Math.round(dims.w*.53),y:Math.round(dims.h*.5),width:Math.round(dims.w*.35),height:44,rotation:0,color:'rgba(255,255,255,.15)',radius:'22px',opacity:1,animation:'none',visible:true,locked:false},
      {id:uid(),type:'text',content:b,x:Math.round(dims.w*.53),y:Math.round(dims.h*.5),width:Math.round(dims.w*.35),height:44,rotation:0,size:14,color:'#fff',fw:'700',ff:"'Manrope',sans-serif",ta:'center',ts:'none',lh:'3.1',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}},
    ].forEach(addE);
    showToast('Encuesta agregada ✓');
  };
  const addProgress=(label,pct,color)=>addE({id:uid(),type:'progress',x:40,y:80,width:Math.round(dims.w*.7),height:50,rotation:0,color:color||'#00A3FF',pct:pct||75,label:label||'Progreso',barH:10,opacity:1,animation:'none',visible:true,locked:false});
    const addArrow=()=>addE({id:uid(),type:'arrow',x:60,y:Math.round(dims.h/2)-10,width:200,height:20,rotation:0,color:'#00A3FF',arrowW:3,opacity:1,animation:'none',visible:true,locked:false});
  const addQR=(src,txt)=>addE({id:uid(),type:'qr',src,qrText:txt,x:Math.round(dims.w/2)-75,y:Math.round(dims.h/2)-75,width:150,height:150,rotation:0,opacity:1,animation:'none',visible:true,locked:false});
  const addPrice=plans=>plans.forEach((plan,i)=>addE({id:uid(),type:'price',plan,x:30+i*160,y:60,width:150,height:260,rotation:0,opacity:1,animation:'none',visible:true,locked:false,radius:'12px'}));
  const addCollage=urls=>{addE({id:uid(),type:'collage',photos:urls,cols:Math.ceil(Math.sqrt(urls.length)),x:40,y:40,width:Math.round(dims.w*.55),height:Math.round(dims.h*.45),rotation:0,gap:4,radius:'4px',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}});};
  function applyCrop(crop){
    if(!selEl||selEl.type!=='image')return;
    // Apply crop by adjusting src via canvas
    const img=new Image();img.crossOrigin='anonymous';
    img.onload=()=>{
      const cv=document.createElement('canvas');cv.width=crop.w;cv.height=crop.h;
      const ctx=cv.getContext('2d');
      ctx.drawImage(img,crop.x,crop.y,crop.w,crop.h,0,0,crop.w,crop.h);
      updE(sel,{src:cv.toDataURL('image/png'),width:crop.w,height:crop.h,of:'cover'});
      showToast('Recorte aplicado ✓');
    };
    img.onerror=()=>showToast('No se puede recortar esta imagen');
    img.src=selEl.src;
  }
  function doCanvasResize(cat,w,h){
    if(!page)return;
    const od=fdims(page.category||'instagram');
    const sx=w/od.w,sy=h/od.h;const sc=Math.min(sx,sy);
    setPages(ps=>ps.map((p,i)=>{
      if(i!==pIdx)return p;
      return{...p,category:cat||p.category,elements:p.elements.map(e=>({...e,x:Math.round(e.x*sx),y:Math.round(e.y*sy),width:Math.round(e.width*sc),height:Math.round(e.height*sc),size:e.size?Math.round(e.size*sc):undefined}))};
    }));
    showToast('Canvas redimensionado ✓');
  }
  function doMagicResize(fmts){if(!page)return;const od=fdims(page.category||'instagram');const newPages=fmts.map((fk,i)=>{const nd=fdims(fk);const sx=nd.w/od.w,sy=nd.h/od.h;const sc=Math.min(sx,sy);return{id:uid(),category:fk,background:page.background,backgroundType:page.backgroundType,name:fk+' '+(i+2),elements:page.elements.map(e=>({...e,id:uid(),x:Math.round(e.x*sx),y:Math.round(e.y*sy),width:Math.round(e.width*sc),height:Math.round(e.height*sc),size:e.size?Math.round(e.size*sc):undefined}))};});setPages(ps=>[...ps,...newPages]);showToast('✓ '+fmts.length+' formatos creados');}
    const addTxt=(content,opts)=>addE({id:uid(),type:'text',content:content||'Hacé clic para editar',x:60,y:80,width:240,height:80,rotation:0,size:opts?.size||30,color:'#ffffff',fw:opts?.fw||'700',fs:'normal',ff:opts?.ff||"'Space Grotesk',sans-serif",ta:'center',ts:'none',lh:'1.2',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}});
  const addSh=shape=>{const b={id:uid(),type:'shape',shape,x:100,y:100,width:120,height:120,rotation:0,color:'#00A3FF',opacity:1,animation:'none',visible:true,locked:false};if(shape==='rect')b.radius='8px';if(shape==='line'){b.height=4;b.width=220;b.radius='2px';b.shape='rect';}addE(b);};
  const addIco=emoji=>addE({id:uid(),type:'icon',emoji,x:100,y:100,width:80,height:80,rotation:0,opacity:1,animation:'none',visible:true,locked:false});

  function extractPal(url){const img=new Image();img.crossOrigin='anonymous';img.onload=()=>{const cv=document.createElement('canvas');cv.width=50;cv.height=50;const ctx=cv.getContext('2d');ctx.drawImage(img,0,0,50,50);const data=ctx.getImageData(0,0,50,50).data;const cols=[];for(let i=0;i<data.length;i+=200*4){const r=data[i],g=data[i+1],b=data[i+2];if(r+g+b>30&&r+g+b<720){const h='#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');if(!cols.includes(h))cols.push(h);}}setPal(cols.slice(0,8));};img.src=url;}
  const addPhoto=url=>{addE({id:uid(),type:'image',src:url,x:40,y:40,width:Math.round(dims.w*.5),height:Math.round(dims.h*.4),rotation:0,of:'cover',radius:'8px',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}});extractPal(url);showToast('Foto agregada ✓');};
  const setBg=url=>{updP(p=>({...p,background:url,backgroundType:'photo'}));extractPal(url);showToast('Fondo aplicado ✓');};
  function handleImg(e){const file=e.target.files?.[0];if(!file)return;const rd=new FileReader();rd.onload=ev=>{const src=ev.target.result;const im=new Image();im.onload=()=>{const mw=dims.w*.55;let w=im.width,h=im.height;if(w>mw){h=h*mw/w;w=mw;}addE({id:uid(),type:'image',src,x:Math.round((dims.w-w)/2),y:Math.round((dims.h-h)/2),width:Math.round(w),height:Math.round(h),rotation:0,of:'cover',radius:'8px',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}});showToast('Imagen añadida ✓');};im.src=src;};rd.readAsDataURL(file);e.target.value='';}
  const alignEl=type=>{if(!selEl)return;if(type==='l')updE(sel,{x:0});else if(type==='ch')updE(sel,{x:Math.round((dims.w-selEl.width)/2)});else if(type==='r')updE(sel,{x:dims.w-selEl.width});else if(type==='t')updE(sel,{y:0});else if(type==='cv')updE(sel,{y:Math.round((dims.h-selEl.height)/2)});else if(type==='b')updE(sel,{y:dims.h-selEl.height});else if(type==='c'){updE(sel,{x:Math.round((dims.w-selEl.width)/2),y:Math.round((dims.h-selEl.height)/2)});}};

  async function genAI(){
    if(!aiPr.trim())return;setAiLoad(true);setAiRes('');
    try{const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:'claude-sonnet-4-6',max_tokens:100,messages:[{role:'user',content:`Copywriting para diseño gráfico. Texto corto y poderoso para: "${aiPr}". Solo el texto, sin comillas. Máximo 2 líneas.`}]})});if(!r.ok)throw new Error('HTTP '+r.status);const d=await r.json();setAiRes(d?.content?.[0]?.text||'');}
    catch(e){showToast('⚠️ La IA todavía no está conectada');}
    setAiLoad(false);
  }
  function findHighlight(){const q=findT.trim().toLowerCase();if(!q)return;const f=els.filter(e=>e.type==='text'&&String(e.content).toLowerCase().includes(q));setSel(f[0]?.id||null);setSelMulti(f.length>1?f.map(e=>e.id):[]);showToast(f.length?`${f.length} encontrado(s) ✓`:'No encontrado');}
  function findReplace(){if(!findT.trim())return;let n=0;updP(p=>({...p,elements:p.elements.map(e=>{if(e.type==='text'&&e.content.includes(findT)){n++;return{...e,content:e.content.replaceAll(findT,repT)};}return e;})}));showToast(`${n} reemplazo(s) ✓`);}

  // Drag
  function onPD(e,id){
    e.stopPropagation();
    if(e.shiftKey){
      setSelMulti(prev=>prev.includes(id)?prev.filter(x=>x!==id):[...prev,id]);
      return;
    }
    setSel(id);setSelMulti([]);const el=els.find(x=>x.id===id);if(el?.locked)return;const rc=cvRef.current.getBoundingClientRect();const cx=(e.touches?e.touches[0].clientX:e.clientX)-rc.left;const cy=(e.touches?e.touches[0].clientY:e.clientY)-rc.top;dgRef.current={type:'mv',id,ox:cx/zoom-el.x,oy:cy/zoom-el.y,began:false};if(e.currentTarget.setPointerCapture)e.currentTarget.setPointerCapture(e.pointerId);}
  function onRS(e,h,id){e.stopPropagation();const el=els.find(x=>x.id===id);const rc=cvRef.current.getBoundingClientRect();dgRef.current={type:'rz',id,h,snap:JSON.parse(JSON.stringify(el)),sx:(e.touches?e.touches[0].clientX:e.clientX)-rc.left,sy:(e.touches?e.touches[0].clientY:e.clientY)-rc.top,began:false};if(e.currentTarget.setPointerCapture)e.currentTarget.setPointerCapture(e.pointerId);}
  function onRot(e,id){e.stopPropagation();const el=els.find(x=>x.id===id);const rc=cvRef.current.getBoundingClientRect();const cx=el.x*zoom+el.width*zoom/2+rc.left;const cy=el.y*zoom+el.height*zoom/2+rc.top;dgRef.current={type:'rt',id,cx,cy,began:false};if(e.currentTarget.setPointerCapture)e.currentTarget.setPointerCapture(e.pointerId);}

  useEffect(()=>{
    function onMv(e){
      if(!dgRef.current||!cvRef.current)return;
      const d=dgRef.current,rc=cvRef.current.getBoundingClientRect();
      const cx=e.touches?e.touches[0].clientX:e.clientX,cy=e.touches?e.touches[0].clientY:e.clientY;
      if(!d.began){d.began=true;bTx();}
      if(d.type==='mv'){
        let nx=Math.round((cx-rc.left)/zoom-d.ox),ny=Math.round((cy-rc.top)/zoom-d.oy);
        const sn=[],el=els.find(x=>x.id===d.id);
        if(el){
          if(Math.abs(nx+el.width/2-dims.w/2)<8){nx=Math.round(dims.w/2-el.width/2);sn.push({t:'v',x:dims.w/2*zoom,label:'Centro'});}
          if(Math.abs(ny+el.height/2-dims.h/2)<8){ny=Math.round(dims.h/2-el.height/2);sn.push({t:'h',y:dims.h/2*zoom,label:'Centro'});}
          if(Math.abs(nx)<8)nx=0;if(Math.abs(ny)<8)ny=0;
          if(Math.abs(nx+el.width-dims.w)<8)nx=dims.w-el.width;if(Math.abs(ny+el.height-dims.h)<8)ny=dims.h-el.height;
          // Snap to other elements
          els.filter(oe=>oe.id!==d.id&&oe.visible!==false).forEach(other=>{
            if(Math.abs(nx-other.x)<8)nx=other.x;
            if(Math.abs(nx+el.width-(other.x+other.width))<8)nx=other.x+other.width-el.width;
            if(Math.abs(ny-other.y)<8)ny=other.y;
            if(Math.abs(ny+el.height-(other.y+other.height))<8)ny=other.y+other.height-el.height;
          });
          if(snapGrid){const gs=20;nx=Math.round(nx/gs)*gs;ny=Math.round(ny/gs)*gs;}
        }
        setSnaps(sn);updE(d.id,{x:nx,y:ny});
      }else if(d.type==='rz'){
        const dx=(cx-rc.left-d.sx)/zoom,dy=(cy-rc.top-d.sy)/zoom,MIN=10;let{x,y,width,height}=d.snap;
        if(d.h.includes('e'))width=Math.max(MIN,d.snap.width+dx);if(d.h.includes('w')){width=Math.max(MIN,d.snap.width-dx);x=d.snap.x+d.snap.width-width;}
        if(d.h.includes('s'))height=Math.max(MIN,d.snap.height+dy);if(d.h.includes('n')){height=Math.max(MIN,d.snap.height-dy);y=d.snap.y+d.snap.height-height;}
        updE(d.id,{x:Math.round(x),y:Math.round(y),width:Math.round(width),height:Math.round(height)});
      }else if(d.type==='rt'){
        let r=Math.round(Math.atan2(cy-d.cy,cx-d.cx)*180/Math.PI+90);if(e.shiftKey)r=Math.round(r/15)*15;updE(d.id,{rotation:r});
      }
    }
    function onUp(){if(dgRef.current?.began)eTx();dgRef.current=null;setSnaps(s=>s.length?[]:s);}
    function onKey(e){
      if(e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA')return;
      if((e.metaKey||e.ctrlKey)&&e.key==='z'){e.preventDefault();undo();}
      if((e.metaKey||e.ctrlKey)&&(e.key==='y'||(e.shiftKey&&e.key==='z'))){e.preventDefault();redo();}
      if((e.key==='Delete'||e.key==='Backspace')&&sel){e.preventDefault();delE(sel);}
      if((e.metaKey||e.ctrlKey)&&e.key==='d'&&sel){e.preventDefault();dupE(sel);}
      if((e.metaKey||e.ctrlKey)&&e.key==='a'){e.preventDefault();if(els.length>0){setSel(els[els.length-1].id);showToast('Tip: Shift+clic para multi-seleccionar');}}
      if(e.key==='g'&&!e.metaKey&&!e.ctrlKey&&e.target.tagName!=='INPUT'&&e.target.tagName!=='TEXTAREA'){setGrid(g=>!g);showToast(grid?'Grilla oculta':'Grilla visible');}
      if(e.key==='r'&&!e.metaKey&&!e.ctrlKey&&e.target.tagName!=='INPUT'&&e.target.tagName!=='TEXTAREA'){setRuler(r=>!r);showToast(ruler?'Regla oculta':'Regla visible');}
      if((e.metaKey||e.ctrlKey)&&e.key==='f'){e.preventDefault();
        const q=prompt('Buscar elemento por texto:');
        if(q){const found=els.find(e=>e.type==='text'&&e.content?.toLowerCase().includes(q.toLowerCase()));
          if(found){setSel(found.id);showToast('Elemento encontrado ✓');}else showToast('No encontrado');}}
      if(e.key==='Tab'){e.preventDefault();if(els.length>0){const idx=els.findIndex(e=>e.id===sel);setSel(els[(idx+1)%els.length].id);}}
      if((e.metaKey||e.ctrlKey)&&e.key==='l'&&sel){e.preventDefault();togLock(sel);}
      if(sel&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){
        e.preventDefault();const step=e.shiftKey?10:1;const el=els.find(x=>x.id===sel);if(!el||el.locked)return;
        if(e.key==='ArrowLeft')updE(sel,{x:el.x-step});if(e.key==='ArrowRight')updE(sel,{x:el.x+step});
        if(e.key==='ArrowUp')updE(sel,{y:el.y-step});if(e.key==='ArrowDown')updE(sel,{y:el.y+step});
      }
      if(e.key==='Escape'){setSel(null);setCtx(null);}
      if((e.metaKey||e.ctrlKey)&&e.key==='='){e.preventDefault();setZoom(z=>clamp(+(z+.1).toFixed(2),.12,3));}
      if((e.metaKey||e.ctrlKey)&&e.key==='-'){e.preventDefault();setZoom(z=>clamp(+(z-.1).toFixed(2),.12,3));}
      if((e.metaKey||e.ctrlKey)&&e.key==='0'){e.preventDefault();setZoom(.5);}
      if((e.metaKey||e.ctrlKey)&&e.key==='1'){e.preventDefault();setZoom(1);}
      if(e.key==='?'||e.key=='/'){showToast('Atajos: ⌘Z Deshacer · ⌘D Duplicar · Tab Siguiente · Del Eliminar · ←↑→↓ Mover');}
    }
    let pd=0,pz=zoom;
    function onTS(e){if(e.touches.length===2){pd=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);pz=zoom;dgRef.current=null;}}
    function onTM(e){if(e.touches.length===2&&pd>0){e.preventDefault();const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);setZoom(z=>clamp(parseFloat((pz*d/pd).toFixed(2)),.12,3));}else onMv(e);}
    function onTE(e){if(e.touches.length<2)pd=0;onUp();}
    window.addEventListener('pointermove',onMv);window.addEventListener('pointerup',onUp);window.addEventListener('keydown',onKey);
    window.addEventListener('touchstart',onTS,{passive:true});window.addEventListener('touchmove',onTM,{passive:false});window.addEventListener('touchend',onTE);
    return()=>{window.removeEventListener('pointermove',onMv);window.removeEventListener('pointerup',onUp);window.removeEventListener('keydown',onKey);window.removeEventListener('touchstart',onTS);window.removeEventListener('touchmove',onTM);window.removeEventListener('touchend',onTE);};
  },[zoom,pages,pIdx,sel,els,dims]);

  // Export
  const renderCv=(pg,scale=2,opaque=false)=>pageToCanvas(pg,{scale,opaque,wm:wmOn&&wmTxt?{txt:wmTxt,pos:wmPos,size:wmSize||16,opacity:wmOpacity||25}:null});
  const download=(href,name)=>{const a=document.createElement('a');a.href=href;a.download=name;document.body.appendChild(a);a.click();a.remove();};
  const exporting=async(msg,fn)=>{showToast(msg);try{showToast(await fn());}catch(e){console.error(e);showToast('⚠️ No se pudo exportar');}};
  function expPNG(all,scale=2){const ps=all?pages:[page];if(!ps[0])return;
    return exporting(ps.length>1?`Generando ${ps.length} PNGs…`:'Generando PNG…',async()=>{
      for(let i=0;i<ps.length;i++){download((await renderCv(ps[i],scale)).toDataURL('image/png'),`${pname||'voltara'}${ps.length>1?`_p${i+1}`:''}.png`);if(i<ps.length-1)await new Promise(r=>setTimeout(r,300));}
      return '✓ PNG descargado';});}
  function expJPG(){if(!page)return;
    return exporting('Generando JPG…',async()=>{download((await renderCv(page,2,true)).toDataURL('image/jpeg',.92),`${pname||'voltara'}.jpg`);return '✓ JPG descargado';});}
  function expPDF(all){const ps=all?pages:[page];if(!ps[0])return;
    return exporting('Generando PDF…',async()=>{
      const {jsPDF}=await import('jspdf');
      let pdf=null;
      for(const pg of ps){const d=fdims(pg.category||'instagram'),o=d.w>=d.h?'l':'p';
        if(pdf)pdf.addPage([d.w,d.h],o);else pdf=new jsPDF({orientation:o,unit:'px',format:[d.w,d.h]});
        pdf.addImage((await renderCv(pg,2,true)).toDataURL('image/jpeg',.92),'JPEG',0,0,d.w,d.h);}
      pdf.save(`${pname||'voltara'}.pdf`);return '✓ PDF descargado';});}
  function cpClip(){if(!page)return;
    return exporting('Copiando…',async()=>{
      const blob=renderCv(page).then(cv=>new Promise(r=>cv.toBlob(r)));
      try{await navigator.clipboard.write([new ClipboardItem({'image/png':blob})]);return '✓ Imagen copiada';}catch(e){return 'No soportado en este navegador';}});}
  function expSel(){if(!selEl)return showToast('Seleccioná un elemento');
    return exporting('Generando PNG…',async()=>{
      const s=2,full=await renderCv(page,s),cv=document.createElement('canvas');cv.width=selEl.width*s;cv.height=selEl.height*s;
      cv.getContext('2d').drawImage(full,-selEl.x*s,-selEl.y*s);
      download(cv.toDataURL('image/png'),'elemento.png');return '✓ Elemento exportado';});}

  // ── Left panel content ──
  

  // ── Props panel ──
  

  // ── VIEWS ──
  const NAV=[{k:'home',i:'fa-house',l:'Inicio'},{k:'library',i:'fa-layer-group',l:'Plantillas'},{k:'editor',i:'fa-pen-to-square',l:'Editor'},{k:'present',i:'fa-display',l:'Presentar'}];

  

  

  

  // ── Final render ──
  const ed={ltab,addTxt,dims,addSh,addArcTxt,addArrow,setQrM,setPriceM,setMrM,els,addE,showToast,addIco,handleImg,addCollage,sq,setSq,loadStock,sload,sphotos,addPhoto,setBg,pal,selEl,updE,sel,saveBcols,bcols,updP,page,setSel,togVis,togLock,mvZ,delE,setBcols,wmOn,setWmOn,wmTxt,setWmTxt,aiPr,setAiPr,genAI,aiLoad,aiRes,findT,setFindT,repT,setRepT,findReplace,findHighlight,alignEl,dupE,setDrawer,setLcat,setView,pages,openBlank,filt,setFilt,recent,setRecent,lcat,TPLS,ftpls,openTpl,zoom,pname,setPname,save,hist,undo,fut,redo,setZoom,grid,setGrid,snapGrid,setSnapGrid,cvRef,ruler,setRuler,bleedOn,setBleedOn,selMulti,setPages,pIdx,setSelMulti,setMockupM,setShareM,expPNG,expJPG,cpClip,expSel,expPDF,setLtab,setCtx,setPIdx,delPg,addPg,setCropM,setHov,hov,onPD,onRS,onRot,setEtxt,setEtxtV,snaps,wmPos,wmSize,wmOpacity};
  return React.createElement('div',{style:{display:'flex',flexDirection:'column',height:'100vh',overflow:'hidden'}},
    React.createElement('input',{ref:fRef,type:'file',accept:'image/*',style:{display:'none'},onChange:handleImg}),
    // Drawer
    React.createElement('div',{className:'dro'+(drawer?' op':''),onClick:()=>setDrawer(false)}),
    React.createElement('div',{className:'dr'+(drawer?' op':'')},
      React.createElement('div',{className:'drh'},
        React.createElement('img',{src:LOGO,style:{height:'30px',width:'auto',objectFit:'contain'}}),
        React.createElement('button',{className:'bi',onClick:()=>setDrawer(false)},React.createElement('i',{className:'fas fa-xmark'}))
      ),
      React.createElement('div',{className:'drb'},
        React.createElement('div',{className:'drs'},'Navegación'),
        NAV.map(it=>React.createElement('div',{key:it.k,className:'dri'+(view===it.k?' on':''),onClick:()=>{setView(it.k);setDrawer(false);}},React.createElement('i',{className:'fas '+it.i}),it.l)),
        React.createElement('div',{className:'drs'},'Nuevo diseño'),
        ['instagram','historia','pres','poster','linkedin','email','flyer','logo','menu'].map(c=>React.createElement('div',{key:c,className:'dri',onClick:()=>{openBlank(c);setDrawer(false);}},React.createElement('i',{className:'fas fa-plus'}),`Nuevo ${CATS[c]?.l||c}`)),
        React.createElement('div',{className:'drs'},'Atajos'),
        [['⌘Z','Deshacer'],['⌘Y','Rehacer'],['⌘D','Duplicar'],['⌘L','Bloquear'],['Del','Eliminar'],['←↑→↓','Mover 1px']].map(([k,v])=>React.createElement('div',{key:k,style:{display:'flex',justifyContent:'space-between',padding:'4px 10px',fontSize:'11px',color:'var(--mu)'}},React.createElement('span',{style:{fontFamily:'monospace',background:'rgba(255,255,255,.06)',padding:'1px 4px',borderRadius:'4px',color:'var(--tx)'}},k),React.createElement('span',null,v))),
        React.createElement('div',{className:'drs'},'Proyecto'),
        React.createElement('div',{className:'dri',onClick:()=>{save('✓ Guardado');setDrawer(false);}},React.createElement('i',{className:'fas fa-floppy-disk'}),'Guardar'),
        React.createElement('div',{className:'dri',onClick:()=>{setShareM(true);setDrawer(false);}},React.createElement('i',{className:'fas fa-share-nodes'}),'Compartir'),
        React.createElement('div',{className:'dri',onClick:()=>{setVersionM(true);setDrawer(false);}},React.createElement('i',{className:'fas fa-clock-rotate-left'}),'Historial de versiones'),
        React.createElement('div',{className:'dri',style:{color:'rgba(239,68,68,.7)'},onClick:()=>{if(confirm('¿Borrar proyecto?')){setPageRaw([]);setHist([]);setFut([]);dbDel('vp4');setView('home');showToast('Proyecto borrado');setDrawer(false);}}},React.createElement('i',{className:'fas fa-trash',style:{color:'rgba(239,68,68,.6)'}}),'Borrar proyecto')
      ),
      React.createElement('div',{style:{padding:'9px 13px',borderTop:'1px solid var(--bo)',fontSize:'10px',color:'var(--mu)',display:'flex',justifyContent:'space-between',alignItems:'center'}},
        React.createElement('span',null,'Voltara Pro · v4.0'),
        React.createElement('span',{style:{background:'rgba(0,255,136,.1)',color:'var(--ac)',padding:'2px 6px',borderRadius:'999px',fontSize:'9px',fontWeight:'700'}},'GRATIS')
      )
    ),
    // Main
    React.createElement('div',{style:{flex:1,overflow:'hidden',display:'flex',flexDirection:'column',minHeight:0,position:'relative'}},
      view==='home'&&HomeV(ed),
      view==='library'&&LibraryV(ed),
      view==='editor'&&EditorV(ed),
      view==='present'&&React.createElement(PresentV,{pages,page,pIdx,setPIdx,setPages,dims,pname,pageTransition,setPageTransition,setView,setShareM,setMockupM,expPNG,expPDF,addPg,showToast})
    ),
    // Overlays
    ctx&&React.createElement(CtxMenu,{x:ctx.x,y:ctx.y,items:ctx.items,onClose:()=>setCtx(null)}),
    etxt!==null&&React.createElement(TextModal,{val:etxtV,onChange:setEtxtV,onClose:()=>setEtxt(null),onSave:()=>{updE(etxt,{content:etxtV});setEtxt(null);}}),
    shareM&&React.createElement(ShareModal,{name:pname,pages,onClose:()=>setShareM(false)}),
    qrM&&React.createElement(QRModal,{onInsert:addQR,onClose:()=>setQrM(false)}),
    mrM&&React.createElement(MagicResizeModal,{showToast,onResize:doMagicResize,onClose:()=>setMrM(false)}),
    priceM&&React.createElement(PricingModal,{onInsert:addPrice,onClose:()=>setPriceM(false)}),
    cropM&&selEl?.type==='image'&&React.createElement(CropModal,{el:selEl,zoom,onSave:applyCrop,onClose:()=>setCropM(false)}),
    versionM&&React.createElement(VersionHistoryModal,{pages,pname,onRestore:restored=>{setPagesRaw(restored);setSel(null);showToast('Versión restaurada ✓');},onClose:()=>setVersionM(false)}),
    canvasResizeM&&page&&React.createElement(CanvasResizeModal,{page,onResize:doCanvasResize,onClose:()=>setCanvasResizeM(false)}),
    mockupM&&page&&React.createElement(MockupModal,{page,onClose:()=>setMockupM(false)}),
    toast&&React.createElement('div',{className:'tos'},toast),
    // Bottom nav
    React.createElement('div',{className:'bn',style:{flexShrink:0}},
      React.createElement('button',{className:'bi',style:{margin:'0 4px',alignSelf:'center'},onClick:()=>setDrawer(true)},React.createElement('i',{className:'fas fa-bars'})),
      NAV.map(n=>React.createElement('button',{key:n.k,className:'bni'+(view===n.k?' on':''),onClick:()=>setView(n.k)},React.createElement('i',{className:'fas '+n.i}),React.createElement('span',null,n.l)))
    )
  );
}
