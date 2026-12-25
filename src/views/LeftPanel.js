import React from 'react';
import {uid,svgUrl} from '../lib/helpers.js';
import {ICONS,STICKERS} from '../data/library.js';
import {BCOLS,GRADS,FONTS,TEXT_EFFECTS,COLOR_SCHEMES} from '../data/styles.js';

export function LeftContent(ed){
const {ltab,addTxt,dims,addSh,addArcTxt,addArrow,setQrM,setPriceM,setMrM,els,addE,showToast,addIco,handleImg,addCollage,loadStock,sphotos,addPhoto,setBg,pal,selEl,updE,sel,saveBcols,bcols,updP,page,setSel,togVis,togLock,mvZ,delE,setBcols,wmOn,setWmOn,wmTxt,setWmTxt,aiPr,setAiPr,genAI,aiLoad,aiRes,findT,setFindT,repT,setRepT,findReplace,findHighlight,addChart,addTable,addProgress,addTimer,addPoll,addTimeline,addSocialCard,addStatCard,addRibbon,addBadge,addDivider,addCornerAccent,wmPos,setWmPos,wmSize,setWmSize,wmOpacity,setWmOpacity,myPhotos,pickImages,removePhoto,placeImage,scheme,addProcess,addCycle,addPyramid,addOrg,addFoda}=ed;
  // Elements tab
  if(ltab==='el')return React.createElement('div',null,
    React.createElement('div',{className:'sl',style:{marginTop:'4px'}},'Texto'),
    React.createElement('div',{className:'eg'},
      [{i:'fa-heading',l:'Título',fn:()=>addTxt('TÍTULO AQUÍ',{size:Math.round(dims.w*.075),fw:'700',ff:"'Space Grotesk',sans-serif"})},
       {i:'fa-paragraph',l:'Subtítulo',fn:()=>addTxt('Subtítulo aquí',{size:Math.round(dims.w*.032),fw:'400'})},
       {i:'fa-font',l:'Texto',fn:()=>addTxt()},
       {i:'fa-quote-left',l:'Cita',fn:()=>addTxt('"Tu cita aquí"',{size:Math.round(dims.w*.038),fw:'400',ff:"'Playfair Display',serif"})},
      ].map((it,i)=>React.createElement('div',{key:i,className:'ei',onClick:it.fn},React.createElement('i',{className:'fas '+it.i}),React.createElement('span',null,it.l)))
    ),
    React.createElement('div',{className:'sl'},'Formas'),
    React.createElement('div',{className:'eg'},
      [
        {l:'Rect.',fn:()=>addSh('rect'),emoji:'▬'},{l:'Círculo',fn:()=>addSh('circle'),emoji:'●'},
        {l:'Triáng.',fn:()=>addSh('triangle'),emoji:'▲'},{l:'Triáng.↓',fn:()=>addSh('triangleD'),emoji:'▼'},
        {l:'Estrella',fn:()=>addSh('star'),emoji:'★'},{l:'Estrella4',fn:()=>addSh('star4'),emoji:'✦'},
        {l:'Hexág.',fn:()=>addSh('hexagon'),emoji:'⬡'},{l:'Rombo',fn:()=>addSh('diamond'),emoji:'◆'},
        {l:'Pentág.',fn:()=>addSh('pentagon'),emoji:'⬠'},{l:'Octág.',fn:()=>addSh('octagon'),emoji:'⯃'},
        {l:'Corazón',fn:()=>addSh('heart'),emoji:'♥'},{l:'Cruz',fn:()=>addSh('cross'),emoji:'✚'},
        {l:'→',fn:()=>addSh('arrow'),emoji:'➤'},{l:'←',fn:()=>addSh('arrowL'),emoji:'◄'},
        {l:'↑',fn:()=>addSh('arrowU'),emoji:'▲'},{l:'↓',fn:()=>addSh('arrowD'),emoji:'▼'},
        {l:'Chevron→',fn:()=>addSh('chevronR'),emoji:'❯'},{l:'Badge',fn:()=>addSh('badge'),emoji:'⬡'},
        {l:'Burst',fn:()=>addSh('burst'),emoji:'✸'},{l:'Burbuja',fn:()=>addSh('speech'),emoji:'💬'},
        {l:'Línea',fn:()=>addSh('line'),emoji:'—'},{l:'Paralel.',fn:()=>addSh('parallelogram'),emoji:'▱'},
      ].map((it,i)=>React.createElement('div',{key:i,style:{background:'rgba(255,255,255,.04)',border:'1px solid var(--bo)',borderRadius:'8px',padding:'8px 4px',cursor:'pointer',textAlign:'center',transition:'all .15s',display:'flex',flexDirection:'column',alignItems:'center',gap:'4px'},onClick:it.fn,
        onMouseOver:e=>{e.currentTarget.style.borderColor='var(--bog)';e.currentTarget.style.background='rgba(0,255,136,.04)';},
        onMouseOut:e=>{e.currentTarget.style.borderColor='var(--bo)';e.currentTarget.style.background='rgba(255,255,255,.04)';}
      },React.createElement('span',{style:{fontSize:'16px',lineHeight:1}},it.emoji),React.createElement('span',{style:{fontSize:'9px',fontWeight:600,color:'var(--tx2)'}},it.l)))
    ),
    
    React.createElement('div',{className:'sl',style:{marginTop:'10px'}},'Especiales'),
    React.createElement('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'4px',marginBottom:'6px'}},
      [{i:'fa-rotate',l:'Texto arco',fn:()=>(addArcTxt())},{i:'fa-arrow-right',l:'Flecha',fn:()=>addArrow()},
       {i:'fa-qrcode',l:'QR Code',fn:()=>setQrM(true)},{i:'fa-credit-card',l:'Tabla precios',fn:()=>setPriceM(true)},
       {i:'fa-wand-magic-sparkles',l:'Magic Resize',fn:()=>setMrM(true)},{i:'fa-plus-minus',l:'Cruz',fn:()=>addSh('cross')},
      ].map((it,i)=>React.createElement('div',{key:i,className:'ei',onClick:it.fn},React.createElement('i',{className:'fas '+it.i}),React.createElement('span',null,it.l)))
    ),
    React.createElement('div',{className:'sl'},'Gráficos y bloques'),
    React.createElement('div',{className:'eg'},
      [['fa-chart-column','Barras',()=>addChart('bar')],['fa-chart-line','Líneas',()=>addChart('line')],['fa-chart-pie','Pastel',()=>addChart('pie')],['fa-table','Tabla',()=>addTable()],
       ['fa-bars-progress','Progreso',addProgress],['fa-hourglass-half','Cuenta atrás',addTimer],['fa-square-poll-vertical','Encuesta',addPoll],['fa-timeline','Línea de tiempo',addTimeline],
       ['fa-address-card','Perfil',addSocialCard],['fa-arrow-trend-up','Estadística',addStatCard],['fa-ribbon','Cinta',addRibbon],['fa-certificate','Insignia',addBadge],
       ['fa-diagram-next','Proceso',addProcess],['fa-arrows-spin','Ciclo',addCycle],['fa-layer-group','Pirámide',addPyramid],['fa-sitemap','Organigrama',addOrg],['fa-table-cells-large','FODA',addFoda],
       ['fa-grip-lines','Divisor',addDivider],['fa-vector-square','Esquinas',addCornerAccent],
      ].map(([i,t,fn])=>React.createElement('div',{key:t,className:'ei',onClick:()=>fn()},React.createElement('i',{className:'fas '+i}),React.createElement('span',null,t)))
    ),
    React.createElement('div',{className:'lsep',style:{marginTop:'2px'}},'Usados recientemente'),
    React.createElement('div',{style:{display:'flex',gap:'4px',overflowX:'auto',marginBottom:'8px',paddingBottom:'2px'}},
      els.slice(-8).reverse().map((el,i)=>React.createElement('div',{key:i,style:{flexShrink:0,width:'36px',height:'36px',borderRadius:'8px',border:'1px solid var(--bo)',background:'rgba(255,255,255,.04)',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'11px',transition:'all .15s'},
        title:el.type,
        onClick:()=>{const copy={...JSON.parse(JSON.stringify(el)),id:uid(),x:el.x+30,y:el.y+30};addE(copy);showToast('Elemento duplicado ✓');},
        onMouseOver:e=>e.currentTarget.style.borderColor='var(--ac)',
        onMouseOut:e=>e.currentTarget.style.borderColor='var(--bo)'
      },el.type==='text'?'T':el.type==='icon'?el.emoji:el.type==='chart'?'📊':el.type==='shape'?'◆':'🖼'))
    ),
    React.createElement('div',{className:'sl'},'Íconos'),
    React.createElement('div',{style:{display:'grid',gridTemplateColumns:'repeat(6,1fr)',gap:'3px'}},
      ICONS.map((em,i)=>React.createElement('div',{key:i,title:em,style:{padding:'6px 2px',borderRadius:'6px',border:'1px solid var(--bo)',cursor:'pointer',textAlign:'center',fontSize:'15px',transition:'all .15s'},onClick:()=>addIco(em),onMouseOver:e=>{e.currentTarget.style.borderColor='var(--br)';e.currentTarget.style.background='rgba(0,163,255,.07)';},onMouseOut:e=>{e.currentTarget.style.borderColor='var(--bo)';e.currentTarget.style.background='transparent';}},em))
    ),
    React.createElement('div',{className:'sl'},'Imagen'),
    React.createElement('label',{style:{display:'flex',alignItems:'center',gap:'7px',padding:'8px',borderRadius:'7px',border:'1px dashed var(--bo)',cursor:'pointer',fontSize:'11px',color:'var(--mu)',transition:'all .15s'},onMouseOver:e=>e.currentTarget.style.borderColor='var(--br)',onMouseOut:e=>e.currentTarget.style.borderColor='var(--bo)'},
      React.createElement('i',{className:'fas fa-upload',style:{color:'var(--br)'}}),'Subir imagen',
      React.createElement('input',{type:'file',accept:'image/*',style:{display:'none'},onChange:handleImg})
    ),
    React.createElement('label',{style:{display:'flex',alignItems:'center',gap:'7px',padding:'8px',borderRadius:'7px',border:'1px dashed rgba(0,255,136,.3)',cursor:'pointer',fontSize:'11px',color:'var(--mu)',transition:'all .15s',marginTop:'4px'},onMouseOver:e=>e.currentTarget.style.borderColor='var(--ac)',onMouseOut:e=>e.currentTarget.style.borderColor='rgba(0,255,136,.3)'},
      React.createElement('i',{className:'fas fa-images',style:{color:'var(--ac)'}}),'Collage (múltiples)',
      React.createElement('input',{type:'file',accept:'image/*',multiple:true,style:{display:'none'},onChange:pickImages(l=>{addCollage(l.slice(0,6).map(i=>i.src));showToast('Collage ✓');})})
    )
  );

  // Photos tab
  if(ltab==='ph')return React.createElement('div',null,
    React.createElement('div',{className:'sl',style:{marginTop:'4px'}},`Mis fotos (${myPhotos.length})`),
    React.createElement('label',{className:'upl'},React.createElement('i',{className:'fas fa-upload'}),'Subir fotos',React.createElement('input',{type:'file',accept:'image/*',multiple:true,onChange:handleImg})),
    React.createElement('div',{className:'phg'},myPhotos.map(p=>React.createElement('div',{key:p.id,className:'ph'},
      React.createElement('button',{'aria-label':'Agregar esta foto',onClick:()=>placeImage(p)},React.createElement('img',{src:p.src,alt:''})),
      React.createElement('div',null,
        React.createElement('button',{'aria-label':'Usar de fondo',title:'Usar de fondo',onClick:()=>setBg(p.src)},React.createElement('i',{className:'fas fa-panorama'})),
        React.createElement('button',{'aria-label':'Quitar de Mis fotos',title:'Quitar de Mis fotos',onClick:()=>removePhoto(p.id)},React.createElement('i',{className:'fas fa-xmark'})))
    ))),
    React.createElement('div',{className:'sl'},'Fotos de ejemplo'),
    React.createElement('button',{className:'bg2',style:{width:'100%',justifyContent:'center',fontSize:'11px',marginBottom:'6px'},onClick:loadStock},React.createElement('i',{className:'fas fa-shuffle'}),' Ver otras'),
          React.createElement('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'3px'}},
      sphotos.map((url,i)=>React.createElement('div',{key:i,className:'pi'},
        React.createElement('img',{src:url,alt:'stock',loading:'lazy'}),
        React.createElement('div',{className:'pia'},
          React.createElement('button',{className:'pb',onClick:e=>{e.stopPropagation();addPhoto(url);}},'+Agregar'),
          React.createElement('button',{className:'pb pbg',onClick:e=>{e.stopPropagation();setBg(url);}},React.createElement('i',{className:'fas fa-image'}))
        )
      ))
    ),
    pal.length>0&&React.createElement('div',{style:{marginTop:'8px'}},
      React.createElement('div',{className:'sl',style:{margin:'0 0 5px'}},'Paleta detectada'),
      React.createElement('div',{style:{display:'flex',gap:'4px',flexWrap:'wrap'}},
        pal.map((c,i)=>React.createElement('div',{key:i,title:c,style:{width:'24px',height:'24px',borderRadius:'50%',background:c,cursor:'pointer',border:'2px solid transparent',transition:'all .15s'},onClick:()=>{if(selEl)updE(sel,{color:c});saveBcols([...new Set([c,...bcols])].slice(0,10));showToast('Color extraído ✓');},onMouseOver:e=>e.currentTarget.style.borderColor='#fff',onMouseOut:e=>e.currentTarget.style.borderColor='transparent'}))
      )
    )
  );

  // Background tab
  if(ltab==='bg')return React.createElement('div',null,
    React.createElement('div',{className:'sl',style:{marginTop:'4px'}},'Color sólido'),
    React.createElement('div',{style:{display:'flex',gap:'3px',flexWrap:'wrap',marginBottom:'9px'}},
      [...BCOLS,'#1a1f26','#0b0e13'].map(c=>React.createElement('div',{key:c,style:{width:'22px',height:'22px',borderRadius:'4px',background:c,cursor:'pointer',border:'2px solid transparent',transition:'all .15s'},onClick:()=>updP(p=>({...p,background:c,backgroundType:'solid'})),onMouseOver:e=>e.currentTarget.style.borderColor='#fff',onMouseOut:e=>e.currentTarget.style.borderColor='transparent'})),
      React.createElement('label',{style:{width:'22px',height:'22px',borderRadius:'4px',border:'1px dashed var(--bo)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',fontSize:'11px',color:'var(--mu)',position:'relative'}},'+',React.createElement('input',{type:'color',style:{position:'absolute',opacity:0,width:'100%',height:'100%',cursor:'pointer'},onChange:e=>updP(p=>({...p,background:e.target.value,backgroundType:'solid'}))}))
    ),
    React.createElement('div',{className:'sl',style:{margin:'0 0 5px'}},'Degradados'),
    React.createElement('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:'4px',marginBottom:'9px'}},
      GRADS.map(g=>React.createElement('div',{key:g.l,title:g.l,className:'gs',style:{height:'30px',background:g.v,display:'flex',alignItems:'flex-end',justifyContent:'center',paddingBottom:'2px'},onClick:()=>updP(p=>({...p,background:g.v,backgroundType:'solid'}))},
        React.createElement('span',{style:{fontSize:'8px',fontWeight:'700',color:'rgba(255,255,255,.8)',textShadow:'0 1px 2px rgba(0,0,0,.9)'}},g.l)
      ))
    ),
          React.createElement('div',{className:'sl',style:{margin:'8px 0 5px'}},'Superposición de color'),
    React.createElement('div',{style:{display:'flex',gap:'5px',alignItems:'center',marginBottom:'10px'}},
      React.createElement('label',{style:{display:'flex',alignItems:'center',gap:'5px',fontSize:'11px',color:'var(--mu)',cursor:'pointer'}},
        React.createElement('input',{type:'checkbox',checked:!!page?.overlay,onChange:e=>updP(p=>({...p,overlay:e.target.checked,overlayColor:p.overlayColor||'rgba(2,11,20,.5)',overlayBlend:p.overlayBlend||'normal'}))}),
        'Activar overlay'
      ),
      page?.overlay&&React.createElement(React.Fragment,null,
        React.createElement('input',{type:'color',value:(page?.overlayColor||'#020B14').replace(/rgba?\([^)]+\)/,'#020B14'),onChange:e=>updP(p=>({...p,overlayColor:e.target.value+'99'}))}),
        React.createElement('select',{className:'rsel',style:{flex:1,fontSize:'10px'},value:page?.overlayBlend||'normal',onChange:e=>updP(p=>({...p,overlayBlend:e.target.value}))},
          ['normal','multiply','screen','overlay','darken','lighten','color-dodge','color-burn'].map(m=>React.createElement('option',{key:m,value:m},m))
        )
      )
    ),
    React.createElement('div',{className:'sl',style:{margin:'0 0 5px'}},'Foto de fondo'),
    React.createElement('label',{style:{display:'flex',alignItems:'center',gap:'7px',padding:'8px',borderRadius:'7px',border:'1px dashed var(--bo)',cursor:'pointer',fontSize:'11px',color:'var(--mu)',transition:'all .15s',marginBottom:'7px'},onMouseOver:e=>e.currentTarget.style.borderColor='var(--br)',onMouseOut:e=>e.currentTarget.style.borderColor='var(--bo)'},
      React.createElement('i',{className:'fas fa-upload',style:{color:'var(--br)'}}),'Subir foto de fondo',
      React.createElement('input',{type:'file',accept:'image/*',style:{display:'none'},onChange:pickImages(l=>setBg(l[0].src))})
    ),
    
    React.createElement('div',{className:'lsep',style:{marginTop:'4px'}},'Transparente'),
    React.createElement('div',{className:'lsep',style:{margin:'8px 0 5px'}},'Texturas'),
    React.createElement('div',{style:{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'4px',marginBottom:'10px'}},
      [{l:'Ruido',fn:()=>{const cv=document.createElement('canvas');cv.width=200;cv.height=200;const ctx=cv.getContext('2d');const id=ctx.createImageData(200,200);for(let i=0;i<id.data.length;i+=4){const v=Math.floor(Math.random()*25)+5;id.data[i]=v;id.data[i+1]=v+5;id.data[i+2]=v+15;id.data[i+3]=255;}ctx.putImageData(id,0,0);updP(p=>({...p,background:cv.toDataURL(),backgroundType:'photo'}));showToast('Ruido ✓');}},
      {l:'Grano',fn:()=>{const cv=document.createElement('canvas');cv.width=100;cv.height=100;const ctx=cv.getContext('2d');ctx.fillStyle='#020B14';ctx.fillRect(0,0,100,100);for(let i=0;i<2000;i++){ctx.fillStyle=`rgba(0,163,255,${Math.random()*.1})`;ctx.fillRect(Math.random()*100,Math.random()*100,1,1);}updP(p=>({...p,background:cv.toDataURL(),backgroundType:'photo'}));showToast('Grano ✓');}},
      {l:'Fibra',fn:()=>{const cv=document.createElement('canvas');cv.width=200;cv.height=200;const ctx=cv.getContext('2d');ctx.fillStyle='#0a0f1a';ctx.fillRect(0,0,200,200);for(let i=0;i<200;i+=2){ctx.strokeStyle=`rgba(0,163,255,${Math.random()*.07})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(200,i);ctx.stroke();}updP(p=>({...p,background:cv.toDataURL(),backgroundType:'photo'}));showToast('Fibra ✓');}},
      {l:'Mármol',fn:()=>{const cv=document.createElement('canvas');cv.width=400;cv.height=400;const ctx=cv.getContext('2d');const g=ctx.createLinearGradient(0,0,400,400);g.addColorStop(0,'#e8e8e8');g.addColorStop(.5,'#f5f5f5');g.addColorStop(1,'#c8c8c8');ctx.fillStyle=g;ctx.fillRect(0,0,400,400);for(let i=0;i<8;i++){ctx.strokeStyle=`rgba(160,160,160,${Math.random()*.4+.1})`;ctx.lineWidth=Math.random()*3+.5;ctx.beginPath();ctx.moveTo(Math.random()*400,0);ctx.bezierCurveTo(Math.random()*400,Math.random()*400,Math.random()*400,Math.random()*400,Math.random()*400,400);ctx.stroke();}updP(p=>({...p,background:cv.toDataURL(),backgroundType:'photo'}));showToast('Mármol ✓');}},
      ].map((t,i)=>React.createElement('div',{key:i,style:{height:'38px',borderRadius:'6px',border:'1px solid var(--bo)',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'10px',fontWeight:700,color:'var(--mu)',transition:'all .15s'},onClick:t.fn,onMouseOver:e=>e.currentTarget.style.borderColor='var(--br)',onMouseOut:e=>e.currentTarget.style.borderColor='var(--bo)'},t.l))
    ),
    React.createElement('div',{style:{display:'flex',gap:'5px',marginBottom:'10px'}},
      React.createElement('div',{style:{width:'44px',height:'44px',borderRadius:'8px',cursor:'pointer',border:'2px solid transparent',backgroundImage:'linear-gradient(45deg,#ccc 25%,transparent 25%),linear-gradient(-45deg,#ccc 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#ccc 75%),linear-gradient(-45deg,transparent 75%,#ccc 75%)',backgroundSize:'8px 8px',backgroundPosition:'0 0,0 4px,4px -4px,-4px 0',transition:'all .15s'},
        onClick:()=>updP(p=>({...p,background:'transparent',backgroundType:'transparent'})),
        onMouseOver:e=>e.currentTarget.style.borderColor='var(--ac)',
        onMouseOut:e=>e.currentTarget.style.borderColor='transparent'
      },React.createElement('div',{style:{width:'100%',height:'100%',borderRadius:'6px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'9px',fontWeight:700,color:'rgba(0,0,0,.5)'}},'PNG')),
      React.createElement('div',{style:{flex:1,background:'rgba(255,255,255,.04)',border:'1px solid var(--bo)',borderRadius:'8px',padding:'8px',display:'flex',flexDirection:'column',gap:'3px'}},
        React.createElement('span',{style:{fontSize:'9px',color:'var(--mu)',fontWeight:700}},'Fondo transparente'),
        React.createElement('span',{style:{fontSize:'9px',color:'var(--mu)',lineHeight:1.5}},'El PNG exportado tendrá fondo transparente.')
      )
    ),
          React.createElement('div',{className:'sl',style:{margin:'8px 0 6px'}},'Patrones'),
    React.createElement('div',{style:{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'5px',marginBottom:'10px'}},
      [
        {l:'Ninguno',bg:'none',bs:'auto'},
        {l:'Puntos',bg:'radial-gradient(circle,rgba(0,163,255,.25) 1px,transparent 1px)',bs:'20px 20px'},
        {l:'Líneas H',bg:'repeating-linear-gradient(0deg,transparent,transparent 18px,rgba(0,163,255,.2) 18px,rgba(0,163,255,.2) 19px)',bs:'auto'},
        {l:'Líneas V',bg:'repeating-linear-gradient(90deg,transparent,transparent 18px,rgba(0,163,255,.2) 18px,rgba(0,163,255,.2) 19px)',bs:'auto'},
        {l:'Grilla',bg:'linear-gradient(rgba(0,163,255,.15) 1px,transparent 1px),linear-gradient(90deg,rgba(0,163,255,.15) 1px,transparent 1px)',bs:'20px 20px'},
        {l:'Diagonal',bg:'repeating-linear-gradient(45deg,transparent,transparent 10px,rgba(0,163,255,.15) 10px,rgba(0,163,255,.15) 11px)',bs:'auto'},
        {l:'Checker',bg:'repeating-conic-gradient(rgba(0,163,255,.1) 0% 25%,transparent 0% 50%)',bs:'20px 20px'},
        {l:'Zigzag',bg:'repeating-linear-gradient(-45deg,transparent,transparent 5px,rgba(0,163,255,.2) 5px,rgba(0,163,255,.2) 6px,transparent 6px,transparent 11px)',bs:'auto'},
        {l:'Escala',bg:'repeating-linear-gradient(0deg,transparent,transparent 14px,rgba(0,163,255,.15) 14px,rgba(0,163,255,.15) 15px),repeating-linear-gradient(90deg,transparent,transparent 14px,rgba(0,163,255,.15) 14px,rgba(0,163,255,.15) 15px)',bs:'auto'},
      ].map((p,i)=>React.createElement('div',{key:i,style:{height:'40px',background:`#020B14`,borderRadius:'6px',overflow:'hidden',cursor:'pointer',border:'1px solid var(--bo)',position:'relative',transition:'all .15s'},
        onClick:()=>updP(pg=>({...pg,pattern:p.bg==='none'?undefined:{bg:p.bg,bs:p.bs}})),
        onMouseOver:e=>{e.currentTarget.style.borderColor='var(--ac)';},
        onMouseOut:e=>{e.currentTarget.style.borderColor='var(--bo)';}
      },
        React.createElement('div',{style:{position:'absolute',inset:0,backgroundImage:p.bg,backgroundSize:p.bs}}),
        React.createElement('span',{style:{position:'absolute',bottom:'2px',left:0,right:0,textAlign:'center',fontSize:'8px',fontWeight:700,color:'rgba(255,255,255,.7)'}},p.l)
      ))
    ),
    React.createElement('div',{className:'sl',style:{margin:'0 0 5px'}},'Degradado personalizado'),
    React.createElement('div',{style:{display:'flex',gap:'4px',alignItems:'center'}},
      React.createElement('label',{style:{width:'24px',height:'24px',borderRadius:'4px',overflow:'hidden',border:'1px solid var(--bo)',cursor:'pointer'}},React.createElement('input',{id:'bc1',type:'color',defaultValue:'#00A3FF',style:{width:'100%',height:'100%',padding:0,border:'none',cursor:'pointer'}})),
      React.createElement('label',{style:{width:'24px',height:'24px',borderRadius:'4px',overflow:'hidden',border:'1px solid var(--bo)',cursor:'pointer'}},React.createElement('input',{id:'bc2',type:'color',defaultValue:'#020B14',style:{width:'100%',height:'100%',padding:0,border:'none',cursor:'pointer'}})),
      React.createElement('select',{id:'bdir',defaultValue:'135deg',style:{flex:1,background:'rgba(255,255,255,.06)',border:'1px solid var(--bo)',borderRadius:'5px',padding:'4px',color:'var(--tx)',fontSize:'10px',outline:'none'}},
        React.createElement('option',{value:'135deg'},'↗ Diagonal'),React.createElement('option',{value:'180deg'},'↓ Abajo'),React.createElement('option',{value:'90deg'},'→ Derecha')
      ),
      React.createElement('button',{className:'ba',style:{padding:'4px 7px',fontSize:'11px',borderRadius:'5px'},onClick:()=>{const c1=document.getElementById('bc1')?.value||'#00A3FF';const c2=document.getElementById('bc2')?.value||'#020B14';const dir=document.getElementById('bdir')?.value||'135deg';updP(p=>({...p,background:`linear-gradient(${dir},${c1},${c2})`,backgroundType:'solid'}));}}, 'OK')
    )
  );

  // Layers tab
  if(ltab==='ly')return React.createElement('div',null,
    React.createElement('div',{className:'sl',style:{marginTop:'4px'}},`Capas (${els.length})`),
    els.length===0?React.createElement('p',{style:{color:'var(--mu)',fontSize:'12px',textAlign:'center',padding:'18px'}},'Sin elementos aún'):
    React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:'2px'}},
      [...els].reverse().map((el,idx)=>React.createElement('div',{key:el.id,className:'lr'+(sel===el.id?' on':''),onClick:()=>setSel(el.id)},
        React.createElement('i',{className:`fas ${el.type==='text'?'fa-font':el.type==='image'?'fa-image':el.type==='icon'?'fa-star':'fa-shapes'}`,style:{fontSize:'10px',color:'var(--mu)',width:'12px',textAlign:'center'}}),
        React.createElement('span',{style:{flex:1,fontSize:'10px',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap',opacity:el.visible===false?.4:1}},el.type==='text'?el.content.substring(0,14):el.emoji||el.shape||el.type),
        el.locked&&React.createElement('i',{className:'fas fa-lock',style:{fontSize:'9px',color:'var(--mu)'}}),
        React.createElement('span',{style:{fontSize:'10px',color:'var(--mu)',cursor:'pointer',padding:'1px 2px'},onClick:e=>{e.stopPropagation();togVis(el.id);}},React.createElement('i',{className:`fas ${el.visible===false?'fa-eye-slash':'fa-eye'}`})),
        React.createElement('span',{style:{fontSize:'10px',color:el.locked?'var(--ac)':'var(--mu)',cursor:'pointer',padding:'1px 2px'},onClick:e=>{e.stopPropagation();togLock(el.id);}},React.createElement('i',{className:`fas ${el.locked?'fa-lock':'fa-unlock'}`})),
        React.createElement('span',{style:{fontSize:'10px',color:'var(--mu)',cursor:'pointer',padding:'1px 2px'},onClick:e=>{e.stopPropagation();mvZ(el.id,'up');}},React.createElement('i',{className:'fas fa-arrow-up'})),
        React.createElement('span',{style:{fontSize:'10px',color:'rgba(239,68,68,.6)',cursor:'pointer',padding:'1px 2px'},onClick:e=>{e.stopPropagation();delE(el.id);}},React.createElement('i',{className:'fas fa-trash-can'}))
      ))
    )
  );

  // Brand tab
  if(ltab==='br')return React.createElement('div',null,
    React.createElement('div',{className:'sl',style:{marginTop:'4px'}},'Cambiar colores del diseño'),
    React.createElement('div',{className:'schs'},COLOR_SCHEMES.map(s=>React.createElement('button',{key:s.l,title:s.l,'aria-label':'Colores '+s.l,style:{background:s.bg,color:s.tx},onClick:()=>scheme(s,true)},
      React.createElement('span',null,s.l),React.createElement('i',{style:{background:s.ac}}),React.createElement('i',{style:{background:s.ac2}})))),
    React.createElement('div',{className:'sl'},'Colores de marca'),
    React.createElement('div',{style:{display:'flex',gap:'4px',flexWrap:'wrap',marginBottom:'9px'}},
      bcols.map((c,i)=>React.createElement('div',{key:i,title:c,style:{width:'24px',height:'24px',borderRadius:'5px',background:c,cursor:'pointer',border:'2px solid transparent',transition:'all .15s'},onClick:()=>{if(selEl){updE(sel,{color:c});showToast('Color aplicado');}},onMouseOver:e=>e.currentTarget.style.borderColor='#fff',onMouseOut:e=>e.currentTarget.style.borderColor='transparent'})),
      React.createElement('label',{style:{width:'24px',height:'24px',borderRadius:'5px',border:'1px dashed var(--bo)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',fontSize:'12px',color:'var(--mu)',position:'relative'}},'+',React.createElement('input',{type:'color',style:{position:'absolute',opacity:0,width:'100%',height:'100%',cursor:'pointer'},onChange:e=>setBcols(p=>[...new Set([...p,e.target.value])].slice(0,12))}))
    ),
    React.createElement('div',{className:'sl',style:{margin:'0 0 5px'}},'Degradados'),
    React.createElement('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:'4px',marginBottom:'9px'}},
      GRADS.map(g=>React.createElement('div',{key:g.l,title:g.l,className:'gs',style:{height:'26px',background:g.v},onClick:()=>updP(p=>({...p,background:g.v,backgroundType:'solid'}))}))
    ),
    React.createElement('div',{className:'sl',style:{margin:'0 0 5px'}},'Fuentes de marca'),
    React.createElement('div',{className:'lsep',style:{margin:'0 0 6px'}},'Combinaciones populares'),
    React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:'4px',marginBottom:'10px'}},
      [
        {title:'Space Grotesk',sub:'Manrope',desc:'Tech / Moderno'},
        {title:'Playfair Display',sub:'DM Sans',desc:'Elegante / Editorial'},
        {title:'Oswald',sub:'Georgia',desc:'Bold / Clásico'},
        {title:'Impact',sub:'Manrope',desc:'Impactante / Urbano'},
      ].map((pair,i)=>React.createElement('div',{key:i,style:{padding:'8px 10px',borderRadius:'8px',border:'1px solid var(--bo)',cursor:'pointer',transition:'all .15s',display:'flex',alignItems:'center',gap:'10px'},
        onClick:()=>{if(selEl?.type==='text'){updE(sel,{ff:`'${pair.title}',sans-serif`});showToast('Fuente aplicada ✓');}},
        onMouseOver:e=>e.currentTarget.style.borderColor='var(--br)',
        onMouseOut:e=>e.currentTarget.style.borderColor='var(--bo)'
      },
        React.createElement('div',{style:{flex:1}},
          React.createElement('span',{style:{fontFamily:`'${pair.title}',sans-serif`,fontSize:'13px',fontWeight:700,color:'var(--tx)',display:'block'}},pair.title),
          React.createElement('span',{style:{fontFamily:`'${pair.sub}',sans-serif`,fontSize:'10px',color:'var(--mu)'}},pair.sub)
        ),
        React.createElement('span',{style:{fontSize:'9px',color:'var(--mu)',background:'rgba(0,163,255,.1)',padding:'2px 6px',borderRadius:'4px'}},pair.desc)
      ))
    ),
    React.createElement('div',{className:'lsep',style:{margin:'0 0 6px'}},'Todas las fuentes'),
    FONTS.slice(0,5).map(f=>React.createElement('div',{key:f.v,style:{padding:'6px 8px',borderRadius:'7px',border:'1px solid var(--bo)',cursor:'pointer',marginBottom:'4px',fontFamily:f.v,transition:'all .15s'},onClick:()=>{if(selEl&&selEl.type==='text'){updE(sel,{ff:f.v});showToast('Fuente aplicada');}},onMouseOver:e=>e.currentTarget.style.borderColor='var(--br)',onMouseOut:e=>e.currentTarget.style.borderColor='var(--bo)'},
      React.createElement('span',{style:{fontSize:'12px',color:'var(--tx)'}},f.l,' — Aa Bb')
    )),
    React.createElement('div',{className:'sl',style:{marginTop:'8px'}},'Marca de agua'),
    React.createElement('div',{style:{display:'flex',gap:'4px',alignItems:'center',marginBottom:'5px'}},
      React.createElement('button',{className:'bi'+(wmOn?' on':''),style:{width:'28px',height:'28px',fontSize:'11px'},onClick:()=>setWmOn(v=>!v)},React.createElement('i',{className:`fas ${wmOn?'fa-toggle-on':'fa-toggle-off'}`})),
      React.createElement('input',{className:'ri',placeholder:'Texto de marca de agua',value:wmTxt,onChange:e=>setWmTxt(e.target.value)})
    ),
    wmOn&&React.createElement(React.Fragment,null,
      React.createElement('div',{style:{display:'flex',gap:'4px',flexWrap:'wrap',marginBottom:'6px'}},[['tl','Arriba izq.'],['tr','Arriba der.'],['c','Centro'],['bl','Abajo izq.'],['br','Abajo der.']].map(([k,t])=>React.createElement('button',{key:k,className:'pl'+(wmPos===k?' on':''),onClick:()=>setWmPos(k)},t))),
      [['Tamaño',8,120,wmSize,setWmSize],['Opacidad',5,100,wmOpacity,setWmOpacity]].map(([t,min,max,v,set])=>React.createElement('div',{key:t,className:'rr'},React.createElement('span',{style:{fontSize:'10px',color:'var(--mu)',width:'52px'}},t),React.createElement('input',{type:'range',min,max,value:v,onChange:e=>set(+e.target.value)})))
    )
  );

  // AI tab
  if(ltab==='stk')return React.createElement('div',null,
    React.createElement('div',{className:'sl',style:{marginTop:'4px'}},'Stickers & Badges'),
    React.createElement('p',{style:{fontSize:'11px',color:'var(--mu)',marginBottom:'8px',lineHeight:'1.6'}},'Hacé clic para agregar al canvas.'),
    React.createElement('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'6px',marginBottom:'12px'}},
      STICKERS.map((s,i)=>React.createElement('div',{key:s.id,style:{background:'rgba(255,255,255,.04)',border:'1px solid var(--bo)',borderRadius:'8px',padding:'10px 6px',cursor:'pointer',textAlign:'center',transition:'all .18s',display:'flex',flexDirection:'column',alignItems:'center',gap:'4px'},
        onClick:()=>{
          const svgStr=s.svg.replace(/__COLOR__/g,s.c);
          const url=svgUrl(svgStr);
          addE({id:uid(),type:'image',src:url,x:Math.round(dims.w*.3),y:Math.round(dims.h*.3),width:120,height:60,rotation:0,of:'contain',radius:'0px',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}});
          showToast('Sticker agregado ✓');
        },
        onMouseOver:e=>{e.currentTarget.style.borderColor='var(--ac)';e.currentTarget.style.background='rgba(0,255,136,.05)';},
        onMouseOut:e=>{e.currentTarget.style.borderColor='var(--bo)';e.currentTarget.style.background='rgba(255,255,255,.04)';}
      },
        React.createElement('div',{dangerouslySetInnerHTML:{__html:s.svg.replace(/__COLOR__/g,s.c)},style:{width:'60px',height:'30px',display:'flex',alignItems:'center',justifyContent:'center'}}),
        React.createElement('span',{style:{fontSize:'9px',fontWeight:'600',color:'var(--tx2)'}},s.l)
      ))
    ),
    React.createElement('div',{className:'sl'},'Efectos de texto'),
    React.createElement('p',{style:{fontSize:'11px',color:'var(--mu)',marginBottom:'8px'}},'Seleccioná texto y aplicá un efecto:'),
    React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:'4px'}},
      TEXT_EFFECTS.map((ef,i)=>React.createElement('div',{key:i,style:{padding:'8px 10px',borderRadius:'8px',border:'1px solid '+(selEl?.ts===ef.v.ts&&selEl?.stroke===ef.v.stroke?'var(--ac)':'var(--bo)'),background:selEl?.ts===ef.v.ts?'rgba(0,255,136,.06)':'rgba(255,255,255,.03)',cursor:'pointer',transition:'all .15s',display:'flex',alignItems:'center',gap:'8px'},
        onClick:()=>{if(selEl&&selEl.type==='text'){updE(sel,ef.v);showToast('Efecto aplicado ✓');}else showToast('Seleccioná un texto primero');}
      },
        React.createElement('span',{style:{fontFamily:"'Space Grotesk',sans-serif",fontWeight:700,fontSize:'13px',color:'#fff',textShadow:ef.v.ts||'none',WebkitTextStroke:ef.v.stroke||'none',flexShrink:0,width:'40px',textAlign:'center'}},'Aa'),
        React.createElement('span',{style:{fontSize:'11px',color:'var(--tx2)',fontWeight:600}},ef.l)
      ))
    )
  );
      if(ltab==='ai')return React.createElement('div',null,
    React.createElement('p',{className:'note'},'La generación con IA estará disponible pronto. Mientras tanto, podés usar Buscar y reemplazar, más abajo.'),
    React.createElement('div',{className:'lsep',style:{marginTop:'4px'}},'🤖 Generar imagen con IA'),
    React.createElement('div',{style:{background:'rgba(139,92,246,.08)',border:'1px solid rgba(139,92,246,.3)',borderRadius:'10px',padding:'12px',marginBottom:'12px'}},
      React.createElement('p',{style:{fontSize:'11px',color:'var(--tx2)',lineHeight:'1.7',marginBottom:'8px'}},'Describí la imagen que querés y la IA la generará para vos.'),
      React.createElement('textarea',{id:'aiImgPrompt',style:{width:'100%',background:'rgba(255,255,255,.05)',border:'1px solid var(--bo)',borderRadius:'8px',padding:'8px',color:'var(--tx)',fontSize:'11px',fontFamily:"'Manrope',sans-serif",resize:'vertical',minHeight:'70px',outline:'none'},placeholder:'Ej: Un logo minimalista azul y verde, estilo moderno, sin texto...'}),
      React.createElement('div',{style:{display:'flex',gap:'5px',marginTop:'6px',flexWrap:'wrap'}},
        ['Logo minimalista','Fondo abstracto','Retrato artístico','Paisaje digital','Ícono plano','Textura futurista'].map((p,i)=>
          React.createElement('span',{key:i,className:'pl',style:{fontSize:'10px'},onClick:()=>{document.getElementById('aiImgPrompt').value=p;}},p)
        )
      ),
      React.createElement('button',{className:'bp',style:{width:'100%',justifyContent:'center',marginTop:'8px',fontSize:'11px',display:'flex',gap:'5px'},
        onClick:async()=>{
          const prompt=document.getElementById('aiImgPrompt')?.value?.trim();
          if(!prompt)return showToast('Escribí una descripción primero');
          showToast('✨ Generando con IA...');
          // Use Claude to generate SVG-based image description
          try{
            const resp=await fetch('https://api.anthropic.com/v1/messages',{
              method:'POST',headers:{'Content-Type':'application/json'},
              body:JSON.stringify({model:'claude-sonnet-4-6',max_tokens:1000,messages:[{role:'user',content:`Creá un SVG minimalista y creativo para: "${prompt}". 
              Retorná SOLO el código SVG (sin markdown, sin explicación), con viewBox="0 0 400 400", colores modernos relacionados al tema. Máximo 30 elementos SVG.`}]})
            });
            if(!resp.ok)throw new Error('HTTP '+resp.status);
            const data=await resp.json();
            const svgCode=data.content?.[0]?.text?.trim();
            if(svgCode?.startsWith('<svg')){
              const url=svgUrl(svgCode);
              addE({id:uid(),type:'image',src:url,x:40,y:60,width:Math.round(dims.w*.5),height:Math.round(dims.w*.5),rotation:0,of:'contain',radius:'8px',opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}});
              showToast('✨ Imagen SVG generada ✓');
            }else showToast('No se pudo generar. Intentá de nuevo.');
          }catch(e){showToast('⚠️ La IA todavía no está conectada');}
        }
      },React.createElement('i',{className:'fas fa-wand-magic-sparkles'}),' Generar imagen SVG')
    ),
    
    React.createElement('div',{className:'sl',style:{marginTop:'4px'}},'✨ Texto con IA'),
    React.createElement('p',{style:{fontSize:'11px',color:'var(--mu)',marginBottom:'7px',lineHeight:'1.6'}},'Describí lo que necesitás y la IA genera el texto.'),
    React.createElement('textarea',{className:'ri',rows:3,placeholder:'Ej: Slogan para cafetería artesanal...',value:aiPr,onChange:e=>setAiPr(e.target.value),style:{resize:'none',width:'100%',marginBottom:'5px'}}),
    React.createElement('div',{style:{display:'flex',gap:'3px',flexWrap:'wrap',marginBottom:'6px'}},
      ['Slogan cafetería','Título evento','Call to action','Frase gym'].map((p,i)=>React.createElement('span',{key:i,className:'pl',onClick:()=>setAiPr(p)},p))
    ),
    React.createElement('button',{className:'ba',style:{width:'100%',justifyContent:'center',fontSize:'12px',marginBottom:'7px',display:'flex',alignItems:'center',gap:'5px'},onClick:genAI,disabled:aiLoad},
      aiLoad?React.createElement(React.Fragment,null,React.createElement('i',{className:'fas fa-spinner fa-spin'}),' Generando...'):React.createElement(React.Fragment,null,React.createElement('i',{className:'fas fa-wand-magic-sparkles'}),' Generar con IA')
    ),
    aiRes&&React.createElement('div',{style:{background:'rgba(0,255,136,.06)',border:'1px solid rgba(0,255,136,.2)',borderRadius:'8px',padding:'9px',marginBottom:'9px'}},
      React.createElement('p',{style:{fontSize:'12px',fontWeight:'600',marginBottom:'7px',lineHeight:'1.5',color:'var(--tx)'}},aiRes),
      React.createElement('div',{style:{display:'flex',gap:'4px'}},
        React.createElement('button',{className:'bp',style:{fontSize:'11px',padding:'5px 9px',flex:1,display:'flex',alignItems:'center',gap:'4px',justifyContent:'center'},onClick:()=>{addTxt(aiRes,{size:Math.round(dims.w*.04)});showToast('Texto agregado ✓');}},React.createElement('i',{className:'fas fa-plus'}),' Usar'),
        React.createElement('button',{className:'bg2',style:{fontSize:'11px',padding:'5px 9px'},onClick:genAI},React.createElement('i',{className:'fas fa-rotate-right'}))
      )
    ),
    React.createElement('div',{className:'sl',style:{marginTop:'10px'}},'🔍 Buscar y reemplazar'),
    React.createElement('input',{className:'ri',placeholder:'Buscar texto...',value:findT,onChange:e=>setFindT(e.target.value),style:{width:'100%',marginBottom:'4px'}}),
    React.createElement('input',{className:'ri',placeholder:'Reemplazar por...',value:repT,onChange:e=>setRepT(e.target.value),style:{width:'100%',marginBottom:'5px'}}),
    React.createElement('button',{className:'bg2',style:{width:'100%',justifyContent:'center',fontSize:'11px',display:'flex',alignItems:'center',gap:'5px'},onClick:findReplace},React.createElement('i',{className:'fas fa-magnifying-glass'}),' Buscar y reemplazar'),
    React.createElement('button',{className:'bg2',style:{width:'100%',justifyContent:'center',fontSize:'11px',display:'flex',alignItems:'center',gap:'5px',marginTop:'4px'},onClick:findHighlight},React.createElement('i',{className:'fas fa-highlighter'}),' Buscar y seleccionar'),
    React.createElement('div',{className:'sl',style:{marginTop:'14px'}},'⌨️ Atajos de teclado'),
    React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:'4px'}},
      [['⌘Z','Deshacer'],['⌘Y','Rehacer'],['⌘D','Duplicar elemento'],['⌘L','Bloquear/desbloquear'],['Del','Eliminar elemento'],['←↑→↓','Mover 1px'],['Shift+←↑→↓','Mover 10px'],['Esc','Deseleccionar'],['⌘+Enter','Guardar texto']].map(([k,v],i)=>
        React.createElement('div',{key:i,style:{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'5px 8px',borderRadius:'6px',background:'rgba(255,255,255,.03)',border:'1px solid var(--bo)'}},
          React.createElement('span',{style:{fontFamily:'monospace',fontSize:'11px',background:'rgba(0,163,255,.1)',color:'var(--br)',padding:'2px 6px',borderRadius:'4px',fontWeight:700}},k),
          React.createElement('span',{style:{fontSize:'10px',color:'var(--mu)'}},v)
        )
      )
    )
  );

  return null;
}
