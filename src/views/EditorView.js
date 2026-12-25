import React from 'react';
import LOGO from '../assets/logo.webp';
import {clamp,uid,isLight} from '../lib/helpers.js';
import {SR,LR} from '../lib/storage.js';
import {LeftContent} from './LeftPanel.js';
import {ElFrame} from '../components/ElFrame.js';
import {PropsPanel} from './PropsPanel.js';
import {FONTS,BCOLS} from '../data/styles.js';

export function EditorV(ed){
const {page,setView,dims,zoom,pname,setPname,save,hist,undo,fut,redo,setZoom,grid,setGrid,snapGrid,setSnapGrid,cvRef,ruler,setRuler,bleedOn,setBleedOn,sel,dupE,selEl,togLock,delE,selMulti,setPages,pIdx,setSelMulti,showToast,els,updE,setMockupM,setShareM,expPNG,expJPG,cpClip,expSel,pages,expPDF,setRecent,ltab,setLtab,setSel,setCtx,setPIdx,delPg,addPg,addE,mvZ,setCropM,setHov,hov,onPD,onRS,onRot,setEtxt,setEtxtV,snaps,wmOn,wmTxt,wmPos,wmSize,wmOpacity}=ed;
  if(!page)return React.createElement('div',{style:{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',height:'100vh',gap:'14px',color:'var(--mu)'}},
    React.createElement('i',{className:'fas fa-pen-to-square',style:{fontSize:'44px',color:'rgba(0,163,255,.2)'}}),
    React.createElement('p',null,'Abrí una plantilla para empezar'),
    React.createElement('button',{className:'bp',onClick:()=>setView('library')},React.createElement('i',{className:'fas fa-plus'}),' Ver plantillas')
  );
  const cw=Math.round(dims.w*zoom),ch=Math.round(dims.h*zoom);
  const isTransparent=page.backgroundType==='transparent';
  const bgSt=isTransparent?{backgroundImage:'linear-gradient(45deg,#444 25%,transparent 25%),linear-gradient(-45deg,#444 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#444 75%),linear-gradient(-45deg,transparent 75%,#444 75%)',backgroundSize:'12px 12px',backgroundPosition:'0 0,0 6px,6px -6px,-6px 0',backgroundColor:'#333'}:page.backgroundType==='photo'&&page.background?{backgroundImage:`url(${page.background})`,backgroundSize:'cover',backgroundPosition:'center'}:{background:page.background||'linear-gradient(135deg,#1a1f26,#0b0e13)'};
  return React.createElement('div',{className:'ew'},
    // Topbar
    React.createElement('div',{className:'et'},
      React.createElement('div',{className:'tl'},
        React.createElement('button',{className:'bi',onClick:()=>setView('home')},React.createElement('i',{className:'fas fa-house'})),
        React.createElement('div',{className:'dv'}),
        React.createElement('img',{src:LOGO,style:{height:'26px',width:'auto',objectFit:'contain',flexShrink:0}}),
        React.createElement('input',{className:'pn',value:pname,onChange:e=>setPname(e.target.value),onBlur:()=>{document.title='Voltara Pro · '+pname;save('✓ Nombre guardado');}})
      ),
      React.createElement('div',{className:'tm'},
        React.createElement('button',{className:'bi',disabled:!hist.length,onClick:undo,title:'⌘Z',style:{position:'relative'}},
          React.createElement('i',{className:'fas fa-rotate-left'}),
          hist.length>0&&React.createElement('span',{style:{position:'absolute',top:'-4px',right:'-4px',background:'var(--ac)',color:'#020B14',fontSize:'8px',fontWeight:800,width:'14px',height:'14px',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',lineHeight:1}},hist.length>9?'9+':hist.length)
        ),
        React.createElement('button',{className:'bi',disabled:!fut.length,onClick:redo,title:'⌘Y'},React.createElement('i',{className:'fas fa-rotate-right'})),
        React.createElement('div',{className:'dv'}),
        React.createElement('button',{className:'bi',onClick:()=>setZoom(z=>clamp(+(z-.1).toFixed(2),.12,3))},React.createElement('i',{className:'fas fa-minus'})),
        React.createElement('div',{className:'zl',onClick:()=>setZoom(.5)},Math.round(zoom*100)+'%'),
        React.createElement('button',{className:'bi',title:'Ajustar al canvas',style:{fontSize:'9px',fontWeight:700},onClick:()=>{const cw=document.querySelector('.ca')?.clientWidth-32;const ch=document.querySelector('.ca')?.clientHeight-60;if(cw&&ch){const zx=cw/dims.w;const zy=ch/dims.h;setZoom(Math.min(zx,zy,.95));}}},React.createElement('i',{className:'fas fa-compress-arrows-alt'})),
        React.createElement('button',{className:'bi',onClick:()=>setZoom(z=>clamp(+(z+.1).toFixed(2),.12,3))},React.createElement('i',{className:'fas fa-plus'})),
        React.createElement('div',{className:'dv'}),
        React.createElement('button',{className:'bi'+(grid?' on':''),title:'Grilla · G',onClick:()=>setGrid(g=>!g)},React.createElement('i',{className:'fas fa-hashtag'})),
        React.createElement('button',{className:'bi'+(snapGrid?' on':''),title:'Snap a grilla',onClick:()=>setSnapGrid(s=>!s)},React.createElement('i',{className:'fas fa-magnet'})),
        React.createElement('button',{className:'bi',title:'Centrar canvas',onClick:()=>{const cw=cvRef.current?.parentElement?.clientWidth;const ch=cvRef.current?.parentElement?.clientHeight;if(cw&&ch){setZoom(Math.min((cw-32)/dims.w,(ch-60)/dims.h,.95));}}},React.createElement('i',{className:'fas fa-compress-arrows-alt'})),
        React.createElement('button',{className:'bi'+(ruler?' on':''),title:'Regla',onClick:()=>setRuler(r=>!r)},React.createElement('i',{className:'fas fa-ruler'})),
        React.createElement('button',{className:'bi'+(bleedOn?' on':''),title:'Marcas de sangrado (impresión)',onClick:()=>setBleedOn(b=>!b)},React.createElement('i',{className:'fas fa-print'})),
        sel&&React.createElement(React.Fragment,null,
          React.createElement('div',{className:'dv'}),
          React.createElement('button',{className:'bi',title:'⌘D',onClick:()=>dupE(sel)},React.createElement('i',{className:'fas fa-clone'})),
          React.createElement('button',{className:'bi'+(selEl?.locked?' on':''),title:'⌘L',onClick:()=>togLock(sel)},React.createElement('i',{className:`fas ${selEl?.locked?'fa-lock':'fa-unlock'}`})),
          React.createElement('button',{className:'bi',style:{borderColor:'rgba(239,68,68,.3)',color:'#ef4444'},onClick:()=>delE(sel)},React.createElement('i',{className:'fas fa-trash'})),
          selMulti&&selMulti.length>1&&React.createElement(React.Fragment,null,
            React.createElement('div',{className:'dv'}),
            React.createElement('span',{style:{fontSize:'10px',color:'var(--ac)',fontWeight:700}},selMulti.length+' sel.'),
            React.createElement('button',{className:'bi',title:'Agrupar (G)',onClick:()=>{
              const groupId='grp_'+uid();
              setPages(ps=>ps.map((p,i)=>{if(i!==pIdx)return p;return{...p,elements:p.elements.map(el=>selMulti.includes(el.id)?{...el,group:groupId}:el)};}));
              setSelMulti([]);showToast('Agrupados ✓');
            }},React.createElement('i',{className:'fas fa-object-group'})),
            React.createElement('button',{className:'bi',title:'Alinear al centro',onClick:()=>{
              const els2=els.filter(e=>selMulti.includes(e.id));
              const cx=Math.round((Math.min(...els2.map(e=>e.x))+Math.max(...els2.map(e=>e.x+e.width)))/2);
              els2.forEach(e=>updE(e.id,{x:cx-Math.round(e.width/2)}));
              showToast('Centrado H ✓');
            }},React.createElement('i',{className:'fas fa-align-center'})),
            React.createElement('button',{className:'bi',title:'Duplicar todos',onClick:()=>{selMulti.forEach(id=>dupE(id));showToast('Duplicados ✓');}},React.createElement('i',{className:'fas fa-clone'})),
            React.createElement('button',{className:'bi',style:{color:'#ef4444',borderColor:'rgba(239,68,68,.3)'},title:'Eliminar todos',onClick:()=>{selMulti.forEach(id=>delE(id));setSelMulti([]);showToast('Eliminados ✓');}},React.createElement('i',{className:'fas fa-trash'}))
          )
        )
      ),
      React.createElement('div',{className:'tr'},
        React.createElement('button',{className:'bi',title:'Vista previa',onClick:()=>setMockupM(true)},React.createElement('i',{className:'fas fa-eye'})),
        React.createElement('button',{className:'bi',title:'Compartir',onClick:()=>setShareM(true)},React.createElement('i',{className:'fas fa-share-nodes'})),
        // Export dropdown
        React.createElement('div',{style:{position:'relative'}},
          React.createElement('button',{className:'bg2',style:{fontSize:'11px'},id:'exb',onClick:e=>{e.stopPropagation();const m=document.getElementById('exm');if(m)m.style.display=m.style.display==='none'?'flex':'none';}},
            React.createElement('i',{className:'fas fa-arrow-up-from-bracket'}),' Exportar'
          ),
          React.createElement('div',{id:'exm',style:{display:'none',position:'absolute',top:'38px',right:0,flexDirection:'column',gap:'2px',width:'210px',background:'rgba(5,26,42,.99)',backdropFilter:'blur(20px)',border:'1px solid var(--bo)',borderRadius:'10px',padding:'4px',zIndex:60,boxShadow:'0 8px 30px rgba(0,0,0,.7)'},onClick:e=>e.stopPropagation()},
            [
              {l:'PNG 1x',i:'fa-image',fn:()=>expPNG(false,1)},{l:'PNG 2x ✓',i:'fa-image',fn:()=>expPNG(false,2)},{l:'PNG 3x',i:'fa-image',fn:()=>expPNG(false,3)},
              {l:'JPG · Alta calidad',i:'fa-image',fn:expJPG},
              {l:'Copiar imagen',i:'fa-copy',fn:cpClip},
              {l:'Exportar elemento',i:'fa-crop',fn:expSel},
              pages.length>1&&{l:`PNG · ${pages.length} páginas`,i:'fa-images',fn:()=>expPNG(true)},
              {l:'PDF · Página actual',i:'fa-file-pdf',fn:()=>expPDF(false)},
              pages.length>1&&{l:`PDF · ${pages.length} páginas`,i:'fa-file-pdf',fn:()=>expPDF(true)},
            ].filter(Boolean).map((it,i)=>React.createElement('div',{key:i,style:{display:'flex',alignItems:'center',gap:'7px',padding:'6px 8px',borderRadius:'6px',cursor:'pointer',fontSize:'11px',fontWeight:'600',color:'var(--tx)',transition:'background .12s'},onMouseOver:e=>e.currentTarget.style.background='rgba(0,163,255,.1)',onMouseOut:e=>e.currentTarget.style.background='none',onClick:()=>{document.getElementById('exm').style.display='none';it.fn();}},React.createElement('i',{className:'fas '+it.i,style:{color:'var(--br)',width:'12px'}}),it.l))
          )
        ),
        React.createElement('button',{className:'bg2',style:{fontSize:'11px'},title:'Preview animaciones',onClick:()=>{
          // Replay all animations
          document.querySelectorAll('.el').forEach(el=>{el.style.animation='none';void el.offsetWidth;el.style.animation='';});
          showToast('▶ Animaciones reproducidas');
        }},React.createElement('i',{className:'fas fa-circle-play'})),
        React.createElement('button',{className:'ba',style:{fontSize:'11px'},onClick:()=>setView('present')},React.createElement('i',{className:'fas fa-display'}),' Presentar'),
        React.createElement('button',{className:'bp',style:{fontSize:'11px'},onClick:()=>{save('✓ Guardado');const pg=pages[0];SR({n:pname,th:pg?.backgroundType==='photo'&&pg?.background?.startsWith('http')?pg.background:null,c:pg?.category||'instagram',ts:Date.now()});setRecent(LR());}},React.createElement('i',{className:'fas fa-floppy-disk'}),' Guardar')
      )
    ),
    // Body
    React.createElement('div',{className:'eb'},
      // Left panel
      React.createElement('div',{className:'lp'},
        React.createElement('div',{className:'lts'},
          [{id:'el',i:'fa-shapes',l:'Elem.'},{id:'stk',i:'fa-certificate',l:'Stickers'},{id:'ph',i:'fa-image',l:'Fotos'},{id:'bg',i:'fa-droplet',l:'Fondo'},{id:'ly',i:'fa-layer-group',l:'Capas'},{id:'br',i:'fa-palette',l:'Marca'},{id:'ai',i:'fa-wand-magic-sparkles',l:'IA'}]
          .map(t=>React.createElement('div',{key:t.id,className:'lt2'+(ltab===t.id?' on':''),onClick:()=>setLtab(t.id)},React.createElement('i',{className:'fas '+t.i}),t.l))
        ),
        React.createElement('div',{className:'lc'},React.createElement(React.Fragment,{key:ltab},LeftContent(ed)))
      ),
      // Canvas
      React.createElement('div',{className:'ca',style:{background:isLight(page.background)?'rgba(100,115,130,.4)':'rgba(8,14,24,.7)'},onClick:e=>{if(e.target===e.currentTarget||e.target.classList.contains('ca')){setSel(null);setCtx(null);}}},
        // Page strip
        React.createElement('div',{className:'ps2',style:{flexWrap:'nowrap',overflowX:'auto',paddingBottom:'2px'}},
          pages.map((p,i)=>React.createElement('div',{key:p.id,style:{flexShrink:0,display:'flex',flexDirection:'column',alignItems:'center',gap:'2px',cursor:'pointer'},onClick:e=>{e.stopPropagation();setPIdx(i);}},
            React.createElement('div',{style:{width:'54px',height:'38px',borderRadius:'4px',border:`2px solid ${i===pIdx?'var(--ac)':'rgba(255,255,255,.15)'}`,overflow:'hidden',background:'#1a1f26',transition:'all .15s',display:'flex',alignItems:'center',justifyContent:'center',position:'relative'}},
              React.createElement('span',{style:{fontSize:'11px',fontWeight:800,color:'rgba(255,255,255,.4)'}},(i+1))
            ),
            React.createElement('div',{style:{display:'flex',alignItems:'center',gap:'2px'}},
              React.createElement('span',{style:{fontSize:'8px',fontWeight:600,color:i===pIdx?'var(--ac)':'var(--mu)',maxWidth:'44px',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',cursor:'text'},onDoubleClick:e=>{e.stopPropagation();const n=prompt('Nombre:',p.name||`P${i+1}`);if(n)setPages(ps=>ps.map((pg,pi)=>pi===i?{...pg,name:n}:pg));}},p.name||`P${i+1}`),
              pages.length>1&&React.createElement('span',{style:{fontSize:'8px',color:'rgba(239,68,68,.5)',cursor:'pointer'},onClick:e=>{e.stopPropagation();delPg(i);}},React.createElement('i',{className:'fas fa-xmark'}))
            )
          )),
          React.createElement('div',{style:{flexShrink:0,width:'54px',height:'38px',borderRadius:'4px',border:'1px dashed rgba(0,255,136,.3)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',fontSize:'18px',color:'rgba(0,255,136,.5)',transition:'all .15s'},
            onClick:e=>{e.stopPropagation();addPg();},
            onMouseOver:e=>{e.currentTarget.style.color='var(--ac)';e.currentTarget.style.borderColor='var(--ac)';},
            onMouseOut:e=>{e.currentTarget.style.color='rgba(0,255,136,.5)';e.currentTarget.style.borderColor='rgba(0,255,136,.3)';}
          },'+')
   
        ),
        // Slide notes
        React.createElement('div',{style:{padding:'4px 10px',borderTop:'1px solid var(--bo)',background:'rgba(6,9,15,.8)',flexShrink:0,display:'flex',alignItems:'center',gap:'6px'}},
          React.createElement('i',{className:'fas fa-note-sticky',style:{color:'var(--mu)',fontSize:'11px',flexShrink:0}}),
          React.createElement('input',{style:{flex:1,background:'none',border:'none',color:'var(--tx2)',fontSize:'11px',fontFamily:"'Manrope',sans-serif",outline:'none'},value:page?.notes||'',onChange:e=>setPages(ps=>ps.map((p,i)=>i===pIdx?{...p,notes:e.target.value}:p)),placeholder:'Notas del slide (solo visibles al presentar)...'})
        ),
        // Canvas box
        React.createElement('div',{ref:cvRef,className:'cb',style:{width:cw+'px',height:ch+'px',...bgSt,filter:`blur(${(page?.bgBlur||0)*zoom/2}px) brightness(${1-(page?.bgDim||0)/100}) sepia(${Math.max(0,page?.bgWarm||0)/100}) hue-rotate(${Math.min(0,page?.bgWarm||0)}deg)`},
          onDragOver:e=>{e.preventDefault();e.dataTransfer.dropEffect='copy';},
  onDrop:e=>{
    e.preventDefault();
    const file=e.dataTransfer.files?.[0];
    if(!file||!file.type.startsWith('image/'))return;
    const rd=new FileReader();
    rd.onload=ev=>{
      const src=ev.target.result;
      const rc=cvRef.current?.getBoundingClientRect();
      const x=Math.round((e.clientX-rc.left)/zoom);
      const y=Math.round((e.clientY-rc.top)/zoom);
      if(sel&&selEl?.type==='image'){updE(sel,{src});showToast('Imagen reemplazada ✓');}
      else{const img=new Image();img.onload=()=>{const w=Math.min(img.width,Math.round(dims.w*.5));const h=Math.round(w*img.height/img.width);addE({id:uid(),type:'image',src,x:Math.max(0,x-w/2),y:Math.max(0,y-h/2),width:w,height:h,rotation:0,of:'cover',radius:'8px',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}});showToast('Imagen agregada ✓');};img.src=src;}
    };
    rd.readAsDataURL(file);
  },
  onPointerDown:e=>{
    if(e.target===cvRef.current){
      setSel(null);
      setSelMulti([]);
    }
  },
          onContextMenu:e=>{e.preventDefault();if(sel){setCtx({x:e.clientX,y:e.clientY,items:[
            {i:'fa-clone',l:'Duplicar (⌘D)',fn:()=>dupE(sel)},
            {i:selEl?.locked?'fa-unlock':'fa-lock',l:selEl?.locked?'Desbloquear':'Bloquear (⌘L)',fn:()=>togLock(sel)},
            'd',
            {i:'fa-angles-up',l:'Al frente',fn:()=>mvZ(sel,'top')},
            {i:'fa-angle-up',l:'Subir capa',fn:()=>mvZ(sel,'up')},
            {i:'fa-angle-down',l:'Bajar capa',fn:()=>mvZ(sel,'dn')},
            {i:'fa-angles-down',l:'Al fondo',fn:()=>mvZ(sel,'bot')},
            'd',
            {i:'fa-crop',l:'Recortar imagen',fn:()=>{if(selEl?.type==='image')setCropM(true);else showToast('Solo funciona en imágenes');}},
            {i:'fa-crop',l:'Exportar elemento',fn:expSel},
            'd',
            {i:'fa-trash',l:'Eliminar',fn:()=>delE(sel),dn:true}
          ]});}},
          onMouseMove:e=>{if(!cvRef.current)return;const r=cvRef.current.getBoundingClientRect();const x=(e.clientX-r.left)/zoom,y=(e.clientY-r.top)/zoom;const hit=[...els].reverse().find(el=>el.visible!==false&&x>=el.x&&x<=el.x+el.width&&y>=el.y&&y<=el.y+el.height);setHov(hit?hit.id:null);}
        },
          grid&&React.createElement('div',{style:{position:'absolute',inset:0,pointerEvents:'none',backgroundImage:'linear-gradient(rgba(0,163,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(0,163,255,.06) 1px,transparent 1px)',backgroundSize:'40px 40px'}}),
          ruler&&React.createElement(React.Fragment,null,
            React.createElement('div',{className:'ruh'},Array.from({length:Math.ceil(cw/40)+1},(_,i)=>React.createElement('div',{key:i,style:{position:'absolute',left:i*40*zoom+'px',bottom:0,fontSize:'7px',color:'var(--mu)',lineHeight:1,paddingLeft:'1px'}},i*40))),
            React.createElement('div',{className:'ruv'},Array.from({length:Math.ceil(ch/40)+1},(_,i)=>React.createElement('div',{key:i,style:{position:'absolute',top:i*40*zoom+'px',left:0,fontSize:'7px',color:'var(--mu)',lineHeight:1,paddingLeft:'1px',writingMode:'vertical-rl'}},i*40)))
          ),
          page.backgroundType==='photo'&&React.createElement('div',{style:{position:'absolute',inset:0,pointerEvents:'none',background:'linear-gradient(180deg,rgba(0,0,0,.08),transparent 40%,rgba(0,0,0,.1))'}}),
          els.map(el=>el.visible===false?null:React.createElement(ElFrame,{key:el.id,el,zoom,isSel:el.id===sel,isMulti:selMulti.includes(el.id),isHov:el.id===hov&&el.id!==sel,onPD:e=>onPD(e,el.id),onRS:(e,h)=>onRS(e,h,el.id),onRot:e=>onRot(e,el.id),onDbl:()=>{setEtxt(el.id);setEtxtV(el.content);}})),
          snaps.map((sn,i)=>React.createElement('div',{key:i,className:'sn '+(sn.t==='h'?'snh':'snv'),style:sn.t==='h'?{top:sn.y+'px'}:{left:sn.x+'px'}},
            React.createElement('span',{style:{position:'absolute',top:'-14px',left:'4px',fontSize:'9px',fontWeight:700,color:'var(--ac)',background:'rgba(0,255,136,.15)',padding:'1px 4px',borderRadius:'3px',whiteSpace:'nowrap'}},sn.label||'')
          )),
          wmOn&&wmTxt&&React.createElement('div',{style:{position:'absolute',...(((wmPos||'br')==='br')?{bottom:'10px',right:'11px'}:(wmPos==='bl')?{bottom:'10px',left:'11px'}:(wmPos==='tr')?{top:'10px',right:'11px'}:(wmPos==='tl')?{top:'10px',left:'11px'}:{top:'50%',left:'50%',transform:'translate(-50%,-50%)'}),fontSize:Math.round((wmSize||16)*zoom)+'px',color:`rgba(255,255,255,${(wmOpacity||25)/100})`,pointerEvents:'none',fontWeight:'600'}},wmTxt)
        )
      ),
      // Props panel
      React.createElement('div',{className:'rp'},React.createElement(React.Fragment,{key:sel||'none'},PropsPanel(ed)))
    ),
    // Text toolbar
    selEl&&selEl.type==='text'&&React.createElement('div',{className:'tt'},
      React.createElement('button',{className:'tb2',onClick:()=>setSel(null)},React.createElement('i',{className:'fas fa-check'})),
      React.createElement('div',{style:{width:'1px',height:'19px',background:'var(--bo)',flexShrink:0}}),
      React.createElement('select',{className:'ts2',value:selEl.ff||FONTS[0].v,onChange:e=>updE(sel,{ff:e.target.value}),style:{fontFamily:selEl.ff||FONTS[0].v}},
        FONTS.map(f=>React.createElement('option',{key:f.v,value:f.v,style:{fontFamily:f.v}},f.l))),
      React.createElement('div',{className:'tsz'},
        React.createElement('button',{onClick:()=>updE(sel,{size:Math.max(6,(selEl.size||24)-2)})},'-'),
        React.createElement('input',{type:'number',value:selEl.size||24,onChange:e=>updE(sel,{size:Math.max(6,Math.min(400,+e.target.value))}),style:{width:'36px',height:'27px',background:'none',border:'none',color:'var(--tx)',textAlign:'center',fontSize:'11px',fontWeight:600,fontFamily:"'Manrope',sans-serif",outline:'none'}}),
        React.createElement('button',{onClick:()=>updE(sel,{size:Math.min(400,(selEl.size||24)+2)})},'+')
      ),
      React.createElement('div',{style:{width:'1px',height:'19px',background:'var(--bo)',flexShrink:0}}),
      React.createElement('button',{className:'tb2'+(selEl.fw==='700'?' on':''),style:{fontWeight:'700'},onClick:()=>updE(sel,{fw:selEl.fw==='700'?'400':'700'})},React.createElement('i',{className:'fas fa-bold'})),
      React.createElement('button',{className:'tb2'+(selEl.fs==='italic'?' on':''),style:{fontStyle:'italic'},onClick:()=>updE(sel,{fs:selEl.fs==='italic'?'normal':'italic'})},React.createElement('i',{className:'fas fa-italic'})),
      React.createElement('button',{className:'tb2'+(selEl.td==='underline'?' on':''),onClick:()=>updE(sel,{td:selEl.td==='underline'?'none':'underline'})},React.createElement('i',{className:'fas fa-underline'})),
      React.createElement('div',{style:{width:'1px',height:'19px',background:'var(--bo)',flexShrink:0}}),
      ['left','center','right'].map(a=>React.createElement('button',{key:a,className:'tb2'+(selEl.ta===a?' on':''),onClick:()=>updE(sel,{ta:a})},React.createElement('i',{className:`fas fa-align-${a}`}))),
      React.createElement('div',{style:{width:'1px',height:'19px',background:'var(--bo)',flexShrink:0}}),
      BCOLS.slice(0,8).map(c=>React.createElement('button',{key:c,onClick:()=>updE(sel,{color:c}),style:{width:'18px',height:'18px',borderRadius:'4px',background:c,border:selEl.color===c?'2px solid var(--ac)':'2px solid transparent',cursor:'pointer',flexShrink:0}})),
      React.createElement('label',{style:{width:'21px',height:'21px',borderRadius:'4px',overflow:'hidden',border:'1px solid var(--bo)',cursor:'pointer',position:'relative',flexShrink:0}},React.createElement('input',{type:'color',value:selEl.color||'#ffffff',onChange:e=>updE(sel,{color:e.target.value}),style:{position:'absolute',inset:0,opacity:0,cursor:'pointer'}}),React.createElement('div',{style:{width:'100%',height:'100%',background:selEl.color||'#fff'}})),
      React.createElement('div',{style:{width:'1px',height:'19px',background:'var(--bo)',flexShrink:0}}),
      React.createElement('input',{type:'range',min:.05,max:1,step:.05,value:String(selEl.opacity!==undefined?selEl.opacity:1),onChange:e=>updE(sel,{opacity:parseFloat(e.target.value)}),style:{width:'65px',flexShrink:0}}),
      React.createElement('button',{className:'tb2',title:'Editar',onClick:()=>{setEtxt(sel);setEtxtV(selEl.content);}},React.createElement('i',{className:'fas fa-pencil'}))
    )
  );
}
