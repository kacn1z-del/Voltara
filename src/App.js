import React,{useState,useRef,useEffect,useCallback,useMemo} from 'react';
import {newId,lastDesign,setLastDesign,saveDesign,loadDesign,deleteDesign,listDesigns} from './lib/storage.js';
import {readLink} from './lib/share.js';
import {uid,fdims,clamp} from './lib/helpers.js';
import {FMT,CATS} from './data/formats.js';
import {TPLS} from './data/templates.js';
import {pageToCanvas} from './lib/export.js';
import {Brand} from './components/Brand.js';
import {makeBlocks} from './lib/blocks.js';
import {templatePage} from './lib/layouts.js';
import {HomeV} from './views/HomeView.js';
import {LibraryV} from './views/LibraryView.js';
import {EditorV} from './views/EditorView.js';
import {PresentV} from './views/PresentView.js';
import {CtxMenu,TextModal,ShareModal,QRModal,MagicResizeModal,PricingModal,CropModal,VersionHistoryModal,CanvasResizeModal,MockupModal} from './components/modals.js';

const MOBILE='(max-width:768px)';

export function App(){
  const [view,setView]=useState('home');
  const [filt,setFilt]=useState('');
  const [lcat,setLcat]=useState('');
  const [pages,setPagesState]=useState([]);
  const pagesRef=useRef(pages); // siempre al día, aunque haya varios cambios en un mismo evento
  const setPageRaw=v=>{pagesRef.current=v;setPagesState(v);};
  const [hist,setHist]=useState([]);
  const [fut,setFut]=useState([]);
  const [pIdx,setPIdx]=useState(0);
  const [sel,setSel]=useState(null);
  const [hov,setHov]=useState(null);
  const [zoom,setZoom]=useState(.5);
  const [grid,setGrid]=useState(false);
  const [ruler,setRuler]=useState(false);
  const [ltab,setLtab]=useState('el');
  const [pname,setPnameState]=useState('Mi diseño');
  const pnameRef=useRef(pname);
  const dirtyRef=useRef(false); // hay cambios sin guardar
  const [designId,setDesignId]=useState(null);
  const designRef=useRef(null);
  const setPname=v=>{pnameRef.current=v;dirtyRef.current=true;setPnameState(v);};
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
  const [designs,setDesigns]=useState([]);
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

  const NO_SPACE='⚠️ No se pudo guardar: sin espacio en el navegador';
  async function persist(){
    if(!pagesRef.current.length)return true;
    dirtyRef.current=false;
    const ok=await saveDesign({id:designRef.current,pname:pnameRef.current,pages:pagesRef.current});
    if(ok)setDesigns(await listDesigns());else dirtyRef.current=true;
    return ok;
  }
  // Abre un diseño sin perder el anterior. Los nuevos se guardan al hacer el primer cambio.
  function startDesign({id=newId(),pages:ps,pname:n,dirty=false}){
    if(dirtyRef.current)persist().then(ok=>{if(!ok)showToast(NO_SPACE);});
    designRef.current=id;setDesignId(id);setLastDesign(id);
    pnameRef.current=n;setPnameState(n);dirtyRef.current=dirty;
    setPageRaw(ps);setHist([]);setFut([]);setPIdx(0);setSel(null);setSelMulti([]);setSheet(null);
  }
  async function openDesign(id){
    if(id===designRef.current&&pagesRef.current.length)return setView('editor');
    const d=await loadDesign(id);if(!d?.pages?.length)return showToast('⚠️ No se encontró el diseño');
    startDesign({id,...d});setView('editor');
  }
  async function copyDesign(id){
    if(id===designRef.current&&dirtyRef.current)await persist();
    const d=await loadDesign(id);if(!d)return;
    const ok=await saveDesign({id:newId(),pname:d.pname+' (copia)',pages:d.pages});setDesigns(await listDesigns());showToast(ok?'Copia creada ✓':NO_SPACE);
  }
  async function removeDesign(id,name){
    if(!confirm(`¿Eliminar "${name}"? No se puede deshacer.`))return;
    if(id===designRef.current){clearTimeout(stTimer.current);dirtyRef.current=false;designRef.current=null;setDesignId(null);setLastDesign(null);setPageRaw([]);setHist([]);setFut([]);setSel(null);setView('home');}
    await deleteDesign(id);setDesigns(await listDesigns());showToast('Diseño eliminado');
  }

  useEffect(()=>{
    (async()=>{
      let shared=null;
      if(location.hash.startsWith('#d=')){
        try{shared=await readLink(location.hash);}catch(e){console.error(e);showToast('⚠️ El enlace está incompleto o dañado');}
        history.replaceState(null,'',location.pathname+location.search);
      }
      const list=await listDesigns();setDesigns(list);
      if(pagesRef.current.length)return;
      if(shared){startDesign({...shared,dirty:true});setView('present');return;}
      const id=list.find(d=>d.id===lastDesign())?.id||list[0]?.id,d=id&&await loadDesign(id);
      if(d?.pages?.length&&!pagesRef.current.length)startDesign({id,...d});
    })();
    loadStock('design');
    // En el celular la página puede cerrarse sin aviso: guardar al salir.
    const flush=()=>{if(document.visibilityState==='hidden'&&dirtyRef.current)persist();};
    document.addEventListener('visibilitychange',flush);
    return()=>document.removeEventListener('visibilitychange',flush);
  },[]);

  const save=async msg=>{if(!pages.length)return;showToast(await persist()?msg:NO_SPACE);};
  const stTimer=useRef(null);
  useEffect(()=>{
    clearTimeout(stTimer.current);if(!pages.length||!dirtyRef.current)return;
    stTimer.current=setTimeout(async()=>{if(!await persist())showToast(NO_SPACE);},1000);
    return()=>clearTimeout(stTimer.current);
  },[pages,pname]);

  const toastTimer=useRef(null);
  const showToast=useCallback(msg=>{setToast(msg);clearTimeout(toastTimer.current);toastTimer.current=setTimeout(()=>setToast(null),2500);},[]);

  const pushHist=prev=>{setHist(h=>[...h.slice(-49),prev]);setFut([]);};
  function setPages(fn){
    const prev=pagesRef.current,next=typeof fn==='function'?fn(prev):fn;
    dirtyRef.current=true;
    if(!txRef.current)pushHist(prev);else if(!txSnap.current)txSnap.current=prev;
    setPageRaw(next);
  }
  const bTx=()=>{txRef.current=true;txSnap.current=null;};
  const eTx=()=>{if(txSnap.current)pushHist(txSnap.current);txRef.current=false;txSnap.current=null;};
  const undo=()=>{if(!hist.length)return;dirtyRef.current=true;setFut(f=>[pagesRef.current,...f.slice(0,49)]);setPageRaw(hist[hist.length-1]);setHist(hist.slice(0,-1));setSel(null);setPIdx(i=>Math.min(i,hist[hist.length-1].length-1));};
  const redo=()=>{if(!fut.length)return;dirtyRef.current=true;setHist(h=>[...h.slice(-49),pagesRef.current]);setPageRaw(fut[0]);setFut(fut.slice(1));setSel(null);setPIdx(i=>Math.min(i,fut[0].length-1));};
  const updP=fn=>setPages(ps=>ps.map((p,i)=>i===pIdx?fn(p):p));
  const updE=(id,u)=>updP(p=>({...p,elements:p.elements.map(e=>e.id===id?{...e,...u}:e)}));
  const addE=el=>{updP(p=>({...p,elements:[...p.elements,el]}));setSel(el.id);};
  // Los elementos agrupados se mueven, duplican y eliminan juntos.
  const members=id=>{const g=els.find(e=>e.id===id)?.group;return g?els.filter(e=>e.group===g).map(e=>e.id):[id];};
  const delE=id=>{const ids=members(id);updP(p=>({...p,elements:p.elements.filter(e=>!ids.includes(e.id))}));if(ids.includes(sel))setSel(null);};
  const ungroup=g=>{updP(p=>({...p,elements:p.elements.map(e=>e.group===g?{...e,group:undefined}:e)}));showToast('Elementos separados ✓');};
  const dupE=id=>{const ids=members(id),group=ids.length>1?'grp_'+uid():undefined;const list=els.filter(e=>ids.includes(e.id)).map(e=>({...JSON.parse(JSON.stringify(e)),id:uid(),group,x:e.x+20,y:e.y+20}));if(!list.length)return;addAll(list);showToast('Duplicado ✓');};
  const [selMulti,setSelMulti]=React.useState([]);
  const [canvasResizeM,setCanvasResizeM]=React.useState(false);
  const [cropM,setCropM]=React.useState(false);

  const [snapGrid,setSnapGrid]=React.useState(false);
  const [mobile,setMobile]=useState(()=>matchMedia(MOBILE).matches);
  const [tplMax,setTplMax]=useState(48);
  useEffect(()=>setTplMax(48),[filt,lcat]);
  const [sheet,setSheet]=useState(null); // panel inferior en celular: tool | props | more | export
  useEffect(()=>{const q=matchMedia(MOBILE),h=()=>setMobile(q.matches);q.addEventListener('change',h);return()=>q.removeEventListener('change',h);},[]);
  useEffect(()=>{setSheet(s=>s==='tool'||(s==='props'&&!sel)?null:s);},[sel]);
  const [pageTransition,setPageTransition]=React.useState('none');
  const [bleedOn,setBleedOn]=React.useState(false);
  const [versionM,setVersionM]=React.useState(false);
  const mvZ=(id,dir)=>updP(p=>{const a=[...p.elements],i=a.findIndex(e=>e.id===id);if(dir==='top'){const e=a.splice(i,1)[0];a.push(e);}else if(dir==='bot'){const e=a.splice(i,1)[0];a.unshift(e);}else if(dir==='up'&&i<a.length-1){[a[i],a[i+1]]=[a[i+1],a[i]];}else if(dir==='dn'&&i>0){[a[i],a[i-1]]=[a[i-1],a[i]];}return{...p,elements:a};});
  const togVis=id=>{const el=els.find(e=>e.id===id);updE(id,{visible:el?.visible===false?true:false});};
  const togLock=id=>{const el=els.find(e=>e.id===id);updE(id,{locked:!el?.locked});if(!el?.locked)setSel(null);};

  const page=pages[pIdx]||null;
  const dims=page?fdims(page.category||'instagram'):FMT.square;
  const els=page?page.elements:[];
  const selEl=els.find(e=>e.id===sel)||null;

  const saveProject=()=>save('✓ Guardado');
  // En celular el lienzo siempre ocupa el espacio libre entre la barra y el panel.
  useEffect(()=>{
    if(!mobile||view!=='editor'||!page)return;
    const ca=document.querySelector('.ca');if(!ca)return;
    const ro=new ResizeObserver(()=>{const strip=ca.querySelector('.ps2')?.offsetHeight||0;setZoom(clamp(Math.min((ca.clientWidth-28)/dims.w,(ca.clientHeight-strip-40)/dims.h),.05,2));});
    ro.observe(ca);return()=>ro.disconnect();
  },[mobile,view,!page,dims.w,dims.h]);
  

  const ftpls=useMemo(()=>TPLS.filter(t=>{const q=filt.toLowerCase();if(!q&&!lcat)return true;if(lcat&&(lcat==='cr'?!t.k:t.c!==lcat))return false;if(!q)return true;return t.c.includes(q)||((CATS[t.c]?.l||'')+' '+t.t+' '+(t.s||'')+(t.k?' costa rica negocio':'')).toLowerCase().includes(q);}),[filt,lcat,TPLS]);

  // Stock
  function loadStock(q){setSload(true);const photos=Array.from({length:20},(_,i)=>`https://picsum.photos/seed/${q||sq}${i+1}/${280+i*4}/${200+i*3}`);setTimeout(()=>{setSphotos(photos);setSload(false);},300);}

  // Open template / blank
  function openTpl(tpl){
    const d=fdims(tpl.c);setZoom(Math.max(.18,Math.min((window.innerWidth*.52)/d.w,(window.innerHeight*.58)/d.h,.72)));
    startDesign({pages:[templatePage(tpl)],pname:tpl.t.replace(/\n/g,' ').substring(0,40)});
    setView('editor');showToast('Plantilla abierta ✓');
  }
  function openBlank(cat){
    const d=fdims(cat);const zf=Math.min((window.innerWidth*.52)/d.w,(window.innerHeight*.58)/d.h,.72);setZoom(Math.max(.18,zf));
    startDesign({pages:[{id:uid(),category:cat,background:'linear-gradient(135deg,#1a1f26,#0b0e13)',backgroundType:'solid',name:'Página 1',elements:[]}],pname:CATS[cat]?.l||'Mi diseño'});
    setView('editor');
  }
  // Abre el editor en una herramienta; si no hay diseño, empieza con un lienzo vacío.
  function openTool(tab,fn){
    if(!pages.length)openBlank('instagram');
    setView('editor');
    if(tab){setLtab(tab);setSheet('tool');}
    if(fn)fn();
  }
  const addPg=()=>{const pg={id:uid(),category:page?.category||'instagram',background:page?.background||'linear-gradient(135deg,#1a1f26,#0b0e13)',backgroundType:page?.backgroundType||'solid',name:`Página ${pages.length+1}`,elements:[]};setPages(ps=>[...ps,pg]);setPIdx(pages.length);setSel(null);};
  const dupPg=i=>{const pg=JSON.parse(JSON.stringify(pages[i]));pg.id=uid();pg.elements=pg.elements.map(e=>({...e,id:uid()}));pg.name=(pg.name||'Pág')+' (copia)';setPages(ps=>{const a=[...ps];a.splice(i+1,0,pg);return a;});setPIdx(i+1);};
  const delPg=i=>{if(pages.length===1)return;setPages(ps=>ps.filter((_,j)=>j!==i));setPIdx(Math.min(pIdx,pages.length-2));};

  // Agregar elementos
  const addAll=list=>{updP(p=>({...p,elements:[...p.elements,...list]}));setSel(list[list.length-1].id);};
  const blocks=makeBlocks(dims,addAll,showToast);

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
    setSel(id);const many=selMulti.includes(id)?selMulti:members(id);if(!selMulti.includes(id))setSelMulti([]);const el=els.find(x=>x.id===id);if(el?.locked)return;const rc=cvRef.current.getBoundingClientRect();const cx=(e.touches?e.touches[0].clientX:e.clientX)-rc.left;const cy=(e.touches?e.touches[0].clientY:e.clientY)-rc.top;dgRef.current={type:'mv',id,ox:cx/zoom-el.x,oy:cy/zoom-el.y,px:e.clientX,py:e.clientY,start:els.filter(x=>many.includes(x.id)&&!x.locked).map(x=>({id:x.id,dx:x.x-el.x,dy:x.y-el.y})),began:false};if(e.currentTarget.setPointerCapture)e.currentTarget.setPointerCapture(e.pointerId);}
  function onRS(e,h,id){e.stopPropagation();const el=els.find(x=>x.id===id);const rc=cvRef.current.getBoundingClientRect();dgRef.current={type:'rz',id,h,snap:JSON.parse(JSON.stringify(el)),sx:(e.touches?e.touches[0].clientX:e.clientX)-rc.left,sy:(e.touches?e.touches[0].clientY:e.clientY)-rc.top,began:false};if(e.currentTarget.setPointerCapture)e.currentTarget.setPointerCapture(e.pointerId);}
  function onRot(e,id){e.stopPropagation();const el=els.find(x=>x.id===id);const rc=cvRef.current.getBoundingClientRect();const cx=el.x*zoom+el.width*zoom/2+rc.left;const cy=el.y*zoom+el.height*zoom/2+rc.top;dgRef.current={type:'rt',id,cx,cy,began:false};if(e.currentTarget.setPointerCapture)e.currentTarget.setPointerCapture(e.pointerId);}

  useEffect(()=>{
    function onMv(e){
      if(!dgRef.current||!cvRef.current)return;
      const d=dgRef.current,rc=cvRef.current.getBoundingClientRect();
      const cx=e.touches?e.touches[0].clientX:e.clientX,cy=e.touches?e.touches[0].clientY:e.clientY;
      // Un toque nunca es del todo quieto: no mover hasta pasar unos píxeles.
      if(!d.began&&d.type==='mv'&&Math.hypot(cx-d.px,cy-d.py)<4)return;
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
          els.filter(oe=>!d.start.some(s=>s.id===oe.id)&&oe.visible!==false).forEach(other=>{
            if(Math.abs(nx-other.x)<8)nx=other.x;
            if(Math.abs(nx+el.width-(other.x+other.width))<8)nx=other.x+other.width-el.width;
            if(Math.abs(ny-other.y)<8)ny=other.y;
            if(Math.abs(ny+el.height-(other.y+other.height))<8)ny=other.y+other.height-el.height;
          });
          if(snapGrid){const gs=20;nx=Math.round(nx/gs)*gs;ny=Math.round(ny/gs)*gs;}
        }
        setSnaps(sn);updP(p=>({...p,elements:p.elements.map(e=>{const s=d.start.find(s=>s.id===e.id);return s?{...e,x:nx+s.dx,y:ny+s.dy}:e;})}));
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
  },[zoom,pages,pIdx,sel,els,dims,hist,fut,selMulti,snapGrid]);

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
  function expPPTX(){if(!pages[0])return;
    return exporting('Generando PowerPoint…',async()=>{
      const {pagesToPptx}=await import('./lib/pptx.js');
      await pagesToPptx(pages,pname||'voltara',wmOn&&wmTxt?{txt:wmTxt,pos:wmPos,size:wmSize||16,opacity:wmOpacity||25}:null);
      return '✓ PowerPoint descargado';});}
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
  const ed={designs,designId,openDesign,copyDesign,removeDesign,expPPTX,tplMax,setTplMax,ltab,dims,setQrM,setPriceM,setMrM,els,addE,showToast,handleImg,addCollage,sq,setSq,loadStock,sload,sphotos,addPhoto,setBg,pal,selEl,updE,sel,saveBcols,bcols,updP,page,setSel,togVis,togLock,mvZ,delE,setBcols,wmOn,setWmOn,wmTxt,setWmTxt,aiPr,setAiPr,genAI,aiLoad,aiRes,findT,setFindT,repT,setRepT,findReplace,findHighlight,alignEl,dupE,setDrawer,setLcat,setView,pages,openBlank,filt,setFilt,lcat,TPLS,ftpls,openTpl,zoom,pname,setPname,save,hist,undo,fut,redo,setZoom,grid,setGrid,snapGrid,setSnapGrid,cvRef,ruler,setRuler,bleedOn,setBleedOn,selMulti,setPages,pIdx,setSelMulti,setMockupM,setShareM,expPNG,expJPG,cpClip,expSel,expPDF,setLtab,setCtx,setPIdx,delPg,addPg,setCropM,setHov,hov,onPD,onRS,onRot,setEtxt,setEtxtV,snaps,wmPos,wmSize,wmOpacity,...blocks,ungroup,mobile,sheet,setSheet,saveProject,setCanvasResizeM,setVersionM,dupPg,openTool,setWmSize,setWmPos,setWmOpacity};
  return React.createElement('div',{className:'app'},
    React.createElement('input',{ref:fRef,type:'file',accept:'image/*',style:{display:'none'},onChange:handleImg}),
    // Drawer
    React.createElement('div',{className:'dro'+(drawer?' op':''),onClick:()=>setDrawer(false)}),
    React.createElement('div',{className:'dr'+(drawer?' op':'')},
      React.createElement('div',{className:'drh'},
        React.createElement(Brand,{size:26}),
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
        designId&&pages.length>0&&React.createElement('div',{className:'dri',style:{color:'#ff7070'},onClick:()=>{setDrawer(false);removeDesign(designId,pname);}},React.createElement('i',{className:'fas fa-trash'}),'Eliminar diseño')
      ),
      React.createElement('div',{style:{padding:'9px 13px',borderTop:'1px solid var(--bo)',fontSize:'10px',color:'var(--mu)',display:'flex',justifyContent:'space-between',alignItems:'center'}},
        React.createElement('span',null,'Voltara · v5.0'),
        React.createElement('span',{style:{background:'rgba(0,255,136,.1)',color:'var(--ac)',padding:'2px 6px',borderRadius:'999px',fontSize:'9px',fontWeight:'700'}},'GRATIS')
      )
    ),
    // Main
    React.createElement('main',{key:view,className:'main'},
      view==='home'&&HomeV(ed),
      view==='library'&&LibraryV(ed),
      view==='editor'&&EditorV(ed),
      view==='present'&&React.createElement(PresentV,{pages,page,pIdx,setPIdx,setPages,dims,pname,pageTransition,setPageTransition,setView,setShareM,setMockupM,expPNG,expPDF,addPg,showToast})
    ),
    // Overlays
    ctx&&React.createElement(CtxMenu,{x:ctx.x,y:ctx.y,items:ctx.items,onClose:()=>setCtx(null)}),
    etxt!==null&&React.createElement(TextModal,{val:etxtV,onChange:setEtxtV,onClose:()=>setEtxt(null),onSave:()=>{updE(etxt,{content:etxtV});setEtxt(null);}}),
    shareM&&React.createElement(ShareModal,{name:pname,pages,onClose:()=>setShareM(false)}),
    qrM&&React.createElement(QRModal,{onInsert:blocks.addQR,onClose:()=>setQrM(false)}),
    mrM&&React.createElement(MagicResizeModal,{showToast,onResize:doMagicResize,onClose:()=>setMrM(false)}),
    priceM&&React.createElement(PricingModal,{onInsert:blocks.addPrice,onClose:()=>setPriceM(false)}),
    cropM&&selEl?.type==='image'&&React.createElement(CropModal,{el:selEl,zoom,onSave:applyCrop,onClose:()=>setCropM(false)}),
    versionM&&React.createElement(VersionHistoryModal,{pages,designId,onRestore:restored=>{setPages(restored);setPIdx(0);setSel(null);showToast('Versión restaurada ✓');},onClose:()=>setVersionM(false)}),
    canvasResizeM&&page&&React.createElement(CanvasResizeModal,{page,onResize:doCanvasResize,onClose:()=>setCanvasResizeM(false)}),
    mockupM&&page&&React.createElement(MockupModal,{page,onClose:()=>setMockupM(false)}),
    toast&&React.createElement('div',{className:'tos'},toast),
    // Bottom nav
    !(mobile&&view==='editor'&&page)&&React.createElement('div',{className:'bn'},
      React.createElement('button',{className:'bi',style:{margin:'0 4px',alignSelf:'center'},onClick:()=>setDrawer(true)},React.createElement('i',{className:'fas fa-bars'})),
      NAV.map(n=>React.createElement('button',{key:n.k,className:'bni'+(view===n.k?' on':''),onClick:()=>setView(n.k)},React.createElement('i',{className:'fas '+n.i}),React.createElement('span',null,n.l)))
    )
  );
}
