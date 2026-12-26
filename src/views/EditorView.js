import React from 'react';
import {Brand} from '../components/Brand.js';
import {InlineText} from '../components/InlineText.js';
import {PageMaster} from '../components/PageMaster.js';
import {PageLayers,pageBg} from '../components/PageLayers.js';
import {PageThumb} from '../components/PageThumb.js';
import {KeyboardButton} from '../components/IndKeyboard.js';
import {EDITOR_TABS,exportOptions} from './editorOptions.js';
import {MobileTop,MobileBottom} from './MobileEditor.js';
import {clamp,uid,isLight} from '../lib/helpers.js';
import {LeftContent} from './LeftPanel.js';
import {ElFrame} from '../components/ElFrame.js';
import {PropsPanel} from './PropsPanel.js';
import {FONTS,BCOLS} from '../data/styles.js';

// Con muchas páginas, la actual siempre queda a la vista en la tira.
function keepInView(n){const s=n?.parentElement;if(!s)return;const a=n.offsetLeft;if(a<s.scrollLeft)s.scrollLeft=a-8;else if(a+n.offsetWidth>s.scrollLeft+s.clientWidth)s.scrollLeft=a+n.offsetWidth-s.clientWidth+8;}

export function EditorV(ed){
const {page,setView,dims,zoom,pname,setPname,save,hist,undo,fut,redo,setZoom,grid,setGrid,snapGrid,setSnapGrid,cvRef,ruler,setRuler,bleedOn,setBleedOn,sel,dupE,selEl,togLock,delE,selMulti,setPages,pIdx,setSelMulti,showToast,els,updE,setMockupM,setShareM,expSel,pages,ltab,setLtab,setSel,setCtx,setPIdx,delPg,addPg,mvZ,setCropM,setHov,hov,onPD,onRS,onRot,setEtxt,setEtxtV,snaps,wmOn,wmTxt,wmPos,wmSize,wmOpacity,mobile,saveProject,takeImages,placeImage,setSlideM,etxt,etxtV,marq,startMarquee}=ed;
  if(!page)return React.createElement('div',{style:{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',height:'100vh',gap:'14px',color:'var(--mu)'}},
    React.createElement('i',{className:'fas fa-pen-to-square',style:{fontSize:'44px',color:'rgba(0,163,255,.2)'}}),
    React.createElement('p',null,'Abrí una plantilla para empezar'),
    React.createElement('button',{className:'bp',onClick:()=>setView('library')},React.createElement('i',{className:'fas fa-plus'}),' Ver plantillas')
  );
  const editing=els.find(e=>e.id===etxt);
  const cw=Math.round(dims.w*zoom),ch=Math.round(dims.h*zoom);
  const bgSt=page.backgroundType==='transparent'?{backgroundImage:'linear-gradient(45deg,#444 25%,transparent 25%),linear-gradient(-45deg,#444 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#444 75%),linear-gradient(-45deg,transparent 75%,#444 75%)',backgroundSize:'12px 12px',backgroundPosition:'0 0,0 6px,6px -6px,-6px 0',backgroundColor:'#333'}:pageBg(page);
  return React.createElement('div',{className:'ew'},
    // Topbar
    mobile?MobileTop(ed):React.createElement('div',{className:'et'},
      React.createElement('div',{className:'tl'},
        React.createElement('button',{className:'bi',onClick:()=>setView('home')},React.createElement('i',{className:'fas fa-house'})),
        React.createElement('div',{className:'dv'}),
        React.createElement(Brand,{size:24,text:false}),
        React.createElement('input',{className:'pn',value:pname,onChange:e=>setPname(e.target.value),onBlur:()=>{document.title='Voltara · '+pname;save('✓ Nombre guardado');}})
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
        React.createElement('button',{className:'bi',title:'Ordenar diapositivas','aria-label':'Ordenar diapositivas',onClick:()=>setSlideM('sort')},React.createElement('i',{className:'fas fa-table-cells-large'})),
        React.createElement('button',{className:'bi',title:'Logo, pie y número','aria-label':'Logo, pie y número',onClick:()=>setSlideM('master')},React.createElement('i',{className:'fas fa-list-ol'})),
        React.createElement('button',{className:'bi',title:'Vista previa',onClick:()=>setMockupM(true)},React.createElement('i',{className:'fas fa-eye'})),
        React.createElement('button',{className:'bi',title:'Compartir',onClick:()=>setShareM(true)},React.createElement('i',{className:'fas fa-share-nodes'})),
        // Export dropdown
        React.createElement('div',{style:{position:'relative'}},
          React.createElement('button',{className:'bg2',style:{fontSize:'11px'},id:'exb',onClick:e=>{e.stopPropagation();const m=document.getElementById('exm');if(m)m.style.display=m.style.display==='none'?'flex':'none';}},
            React.createElement('i',{className:'fas fa-arrow-up-from-bracket'}),' Exportar'
          ),
          React.createElement('div',{id:'exm',style:{display:'none',position:'absolute',top:'38px',right:0,flexDirection:'column',gap:'2px',width:'210px',background:'rgba(5,26,42,.99)',backdropFilter:'blur(20px)',border:'1px solid var(--bo)',borderRadius:'10px',padding:'4px',zIndex:60,boxShadow:'0 8px 30px rgba(0,0,0,.7)'},onClick:e=>e.stopPropagation()},
            exportOptions(ed).map((it,i)=>React.createElement('div',{key:i,style:{display:'flex',alignItems:'center',gap:'7px',padding:'6px 8px',borderRadius:'6px',cursor:'pointer',fontSize:'11px',fontWeight:'600',color:'var(--tx)',transition:'background .12s'},onMouseOver:e=>e.currentTarget.style.background='rgba(0,163,255,.1)',onMouseOut:e=>e.currentTarget.style.background='none',onClick:()=>{document.getElementById('exm').style.display='none';it.fn();}},React.createElement('i',{className:'fas '+it.i,style:{color:'var(--br)',width:'12px'}}),it.l))
          )
        ),
        React.createElement('button',{className:'bg2',style:{fontSize:'11px'},title:'Preview animaciones',onClick:()=>{
          // Replay all animations
          document.querySelectorAll('.el').forEach(el=>{el.style.animation='none';void el.offsetWidth;el.style.animation='';});
          showToast('▶ Animaciones reproducidas');
        }},React.createElement('i',{className:'fas fa-circle-play'})),
        React.createElement('button',{className:'ba',style:{fontSize:'11px'},onClick:()=>setView('present')},React.createElement('i',{className:'fas fa-display'}),' Presentar'),
        React.createElement('button',{className:'bp',style:{fontSize:'11px'},onClick:saveProject},React.createElement('i',{className:'fas fa-floppy-disk'}),' Guardar')
      )
    ),
    // Body
    React.createElement('div',{className:'eb'},
      // Left panel
      !mobile&&React.createElement('div',{className:'lp'},
        React.createElement('div',{className:'lts'},
          EDITOR_TABS
          .map(t=>React.createElement('div',{key:t.id,className:'lt2'+(ltab===t.id?' on':''),onClick:()=>setLtab(t.id)},t.img?React.createElement('img',{src:t.img,alt:'',className:'mface'}):React.createElement('i',{className:'fas '+t.i}),t.l))
        ),
        React.createElement('div',{className:'lc'},React.createElement(React.Fragment,{key:ltab},LeftContent(ed)))
      ),
      // Canvas
      React.createElement('div',{className:'ca',style:{background:isLight(page.background)?'rgba(100,115,130,.4)':'rgba(8,14,24,.7)'},onClick:e=>{if(e.target===e.currentTarget||e.target.classList.contains('ca')){setSel(null);setCtx(null);}}},
        // Page strip
        React.createElement('div',{className:'ps2',style:{flexWrap:'nowrap',overflowX:'auto',paddingBottom:'2px'}},
          pages.map((p,i)=>React.createElement('div',{key:p.id,ref:i===pIdx?keepInView:undefined,style:{flexShrink:0,display:'flex',flexDirection:'column',alignItems:'center',gap:'2px',cursor:'pointer'},onClick:e=>{e.stopPropagation();setPIdx(i);}},
            React.createElement('div',{className:'pgth'+(i===pIdx?' on':'')+(p.hidden?' hid':'')},React.createElement(PageThumb,{pg:p,w:58,h:42})),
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
        !mobile&&React.createElement('div',{style:{padding:'4px 10px',borderTop:'1px solid var(--bo)',background:'rgba(6,9,15,.8)',flexShrink:0,display:'flex',alignItems:'center',gap:'6px'}},
          React.createElement('i',{className:'fas fa-note-sticky',style:{color:'var(--mu)',fontSize:'11px',flexShrink:0}}),
          React.createElement('textarea',{rows:1,'aria-label':'Notas de la diapositiva',style:{flex:1,resize:'vertical',minWidth:'260px',background:'none',border:'none',color:'var(--tx2)',fontSize:'11px',fontFamily:"'Manrope',sans-serif",outline:'none'},value:page?.notes||'',onChange:e=>setPages(ps=>ps.map((p,i)=>i===pIdx?{...p,notes:e.target.value}:p)),placeholder:'Notas del slide (solo visibles al presentar)...'})
        ),
        // Canvas box
        React.createElement('div',{ref:cvRef,className:'cb',style:{width:cw+'px',height:ch+'px',...bgSt,filter:`blur(${(page?.bgBlur||0)*zoom/2}px) brightness(${1-(page?.bgDim||0)/100}) sepia(${Math.max(0,page?.bgWarm||0)/100}) hue-rotate(${Math.min(0,page?.bgWarm||0)}deg)`},
          onDragOver:e=>{e.preventDefault();e.dataTransfer.dropEffect='copy';},
  onDrop:e=>{
    e.preventDefault();
    const rc=cvRef.current.getBoundingClientRect(),at={x:(e.clientX-rc.left)/zoom,y:(e.clientY-rc.top)/zoom};
    takeImages(e.dataTransfer.files,l=>{if(sel&&selEl?.type==='image')updE(sel,{src:l[0].src});else l.forEach(i=>placeImage(i,at));});
  },
  onPointerDown:e=>{
    if(e.target===cvRef.current){
      setSel(null);
      setSelMulti([]);
      startMarquee(e);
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
          React.createElement(PageLayers,{pg:page,zoom}),
          els.map(el=>el.visible===false?null:React.createElement(ElFrame,{key:el.id,el:!mobile&&el.id===etxt?{...el,opacity:0}:el,zoom,isSel:el.id===sel,isMulti:selMulti.includes(el.id),isHov:el.id===hov&&el.id!==sel,onPD:e=>onPD(e,el.id),onRS:(e,h)=>onRS(e,h,el.id),onRot:e=>onRot(e,el.id),onDbl:()=>{setEtxt(el.id);setEtxtV(el.content);}})),
          React.createElement(PageMaster,{pg:page,zoom}),
          !mobile&&etxt!=null&&editing&&React.createElement(InlineText,{key:etxt,el:editing,zoom,value:etxtV,onChange:setEtxtV,onDone:()=>{if(etxtV!==editing.content)updE(etxt,{content:etxtV});setEtxt(null);},onCancel:()=>setEtxt(null)}),
          marq&&React.createElement('div',{className:'marq',style:{left:Math.min(marq.x,marq.x2)*zoom+'px',top:Math.min(marq.y,marq.y2)*zoom+'px',width:Math.abs(marq.x2-marq.x)*zoom+'px',height:Math.abs(marq.y2-marq.y)*zoom+'px'}}),
          selEl?.group&&(()=>{const g=els.filter(e=>e.group===selEl.group&&e.visible!==false),x=Math.min(...g.map(e=>e.x)),y=Math.min(...g.map(e=>e.y)),r=Math.max(...g.map(e=>e.x+e.width)),b=Math.max(...g.map(e=>e.y+e.height));return React.createElement('div',{className:'grpbox',style:{left:x*zoom-4+'px',top:y*zoom-4+'px',width:(r-x)*zoom+8+'px',height:(b-y)*zoom+8+'px'}});})(),
          bleedOn&&React.createElement('div',{className:'bleed',title:'Margen seguro de impresión'}),
          snaps.map((sn,i)=>React.createElement('div',{key:i,className:'sn '+(sn.t==='h'?'snh':'snv'),style:sn.t==='h'?{top:sn.y+'px'}:{left:sn.x+'px'}},
            React.createElement('span',{style:{position:'absolute',top:'-14px',left:'4px',fontSize:'9px',fontWeight:700,color:'var(--ac)',background:'rgba(0,255,136,.15)',padding:'1px 4px',borderRadius:'3px',whiteSpace:'nowrap'}},sn.label||'')
          )),
          wmOn&&wmTxt&&React.createElement('div',{style:{position:'absolute',...(((wmPos||'br')==='br')?{bottom:'10px',right:'11px'}:(wmPos==='bl')?{bottom:'10px',left:'11px'}:(wmPos==='tr')?{top:'10px',right:'11px'}:(wmPos==='tl')?{top:'10px',left:'11px'}:{top:'50%',left:'50%',transform:'translate(-50%,-50%)'}),fontSize:Math.round((wmSize||16)*zoom)+'px',color:`rgba(255,255,255,${(wmOpacity||25)/100})`,pointerEvents:'none',fontWeight:'600'}},wmTxt)
        )
      ),
      // Props panel
      !mobile&&React.createElement('div',{className:'rp'},React.createElement(React.Fragment,{key:sel||'none'},PropsPanel(ed)))
    ),
    // Text toolbar
    mobile?MobileBottom(ed):selEl&&selEl.type==='text'&&React.createElement('div',{className:'tt'},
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
      React.createElement('button',{className:'tb2',title:'Editar',onClick:()=>{setEtxt(sel);setEtxtV(selEl.content);}},React.createElement('i',{className:'fas fa-pencil'})),
      selEl.type==='text'&&React.createElement(KeyboardButton)
    )
  );
}
