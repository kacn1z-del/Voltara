import {KeyboardButton} from './IndKeyboard.js';
import React,{useRef,useEffect,useState,useMemo} from 'react';
import {buildLink,MAX_LINK} from '../lib/share.js';
import {fdims,pdims} from '../lib/helpers.js';
import {ElFrame} from './ElFrame.js';
import {PageLayers,pageBg} from './PageLayers.js';
import {makeQR} from '../lib/qr.js';
import {PRICE_PLANS} from '../data/library.js';
import {CATS} from '../data/formats.js';
import {dbGet,dbSet} from '../lib/storage.js';

export function TextModal({val,onChange,onSave,onClose}){
  const r=useRef();
  useEffect(()=>{if(r.current){r.current.focus();const l=r.current.value.length;r.current.setSelectionRange(l,l);}},[]);
  return React.createElement('div',{className:'mo txm',onClick:onClose},
    React.createElement('div',{className:'mb',onClick:e=>e.stopPropagation()},
      React.createElement('div',{className:'txh'},React.createElement('b',null,'Editar texto'),React.createElement(KeyboardButton)),
      React.createElement('textarea',{ref:r,'data-ind':'',value:val,onChange:e=>onChange(e.target.value),rows:4,className:'ri',style:{resize:'none',width:'100%',fontSize:'17px',lineHeight:1.5,fontFamily:"'Noto Sans',system-ui,sans-serif"},onKeyDown:e=>{if(e.key==='Enter'&&(e.metaKey||e.ctrlKey))onSave();}}),
      React.createElement('div',{className:'mac'},
        React.createElement('button',{className:'bg2',style:{fontSize:'12px'},onClick:onClose},'Cancelar'),
        React.createElement('button',{className:'bp',style:{fontSize:'12px'},onClick:onSave},'Guardar')
      )
    )
  );
}

export function ShareModal({name,pages,onClose}){
  const [res,setRes]=useState(null);
  useEffect(()=>{let on=true;buildLink(name,pages).then(r=>on&&setRes(r),()=>on&&setRes({error:true}));return()=>{on=false;};},[name,pages]);
  const link=res?.link||'',tooLong=link.length>MAX_LINK,ok=!!link&&!tooLong;
  const info=!res?'Preparando el enlace…':res.error?'Este navegador no permite crear el enlace.':tooLong?'El diseño es demasiado grande para un enlace. Exportalo como PNG o PDF.':'Quien abra este link recibe una copia de tu diseño.'+(res.omitted?` No incluye ${res.omitted} imagen(es) que subiste.`:'');
  const [cp,setCp]=useState(false);
  const copy=async()=>{try{await navigator.clipboard.writeText(link);setCp(true);setTimeout(()=>setCp(false),2000);}catch(e){prompt('Copiá el link:',link);}};
  return React.createElement('div',{className:'mo',onClick:onClose},
    React.createElement('div',{className:'mb',onClick:e=>e.stopPropagation()},
      React.createElement('div',{className:'mt'},'🔗 Compartir diseño'),
      React.createElement('p',{style:{fontSize:'12px',color:'var(--mu)',marginBottom:'9px',lineHeight:'1.6'}},info),
      React.createElement('div',{className:'slb'},
        React.createElement('input',{readOnly:true,value:ok?link:''}),
        React.createElement('button',{className:'ba',style:{fontSize:'11px',padding:'5px 9px'},disabled:!ok,onClick:copy},cp?'✓ Copiado':'Copiar')
      ),
      React.createElement('div',{style:{marginTop:'10px',display:'flex',gap:'6px',flexWrap:'wrap'}},
        React.createElement('button',{className:'bg2',style:{fontSize:'11px'},disabled:!ok,onClick:()=>window.open('https://wa.me/?text='+encodeURIComponent('Mirá mi diseño: '+link),'_blank')},React.createElement('i',{className:'fab fa-whatsapp',style:{color:'#25d366'}}),' WhatsApp'),
        React.createElement('button',{className:'bg2',style:{fontSize:'11px'},disabled:!ok,onClick:copy},'📋 Copiar link')
      ),
      React.createElement('div',{className:'mac'},React.createElement('button',{className:'bg2',style:{fontSize:'12px'},onClick:onClose},'Cerrar'))
    )
  );
}

export function MockupModal({page,onClose}){
  const [mode,setMode]=useState('phone');
  const d=pdims(page);
  const bgSt=pageBg(page);
  const W=mode==='phone'?140:255;const sc=W/d.w;const H=Math.min(Math.round(d.h*sc),mode==='phone'?290:200);
  const els=()=>[React.createElement(PageLayers,{key:'fondo',pg:page,zoom:sc}),...page.elements.map(el=>el.visible===false?null:React.createElement(ElFrame,{key:el.id,el:{...el,locked:true},zoom:sc}))];
  return React.createElement('div',{className:'mo',onClick:onClose},
    React.createElement('div',{className:'mb',onClick:e=>e.stopPropagation()},
      React.createElement('div',{className:'mt'},'👀 Vista previa'),
      React.createElement('div',{style:{display:'flex',gap:'5px',marginBottom:'12px'}},
        React.createElement('button',{className:'pl'+(mode==='phone'?' on':''),onClick:()=>setMode('phone')},React.createElement('i',{className:'fas fa-mobile-screen'}),' Celular'),
        React.createElement('button',{className:'pl'+(mode==='laptop'?' on':''),onClick:()=>setMode('laptop')},React.createElement('i',{className:'fas fa-laptop'}),' Laptop')
      ),
      React.createElement('div',{style:{display:'flex',alignItems:'center',justifyContent:'center',padding:'10px 0'}},
        mode==='phone'
          ?React.createElement('div',{style:{border:'3px solid rgba(255,255,255,.15)',borderRadius:'20px',overflow:'hidden',boxShadow:'0 12px 40px rgba(0,0,0,.5)',width:W+'px'}},
              React.createElement('div',{style:{height:'9px',background:'#111',display:'flex',alignItems:'center',justifyContent:'center'}},React.createElement('div',{style:{width:'38px',height:'4px',borderRadius:'2px',background:'#333'}})),
              React.createElement('div',{style:{...bgSt,width:'100%',height:H+'px',position:'relative',overflow:'hidden'}},els()),
              React.createElement('div',{style:{height:'18px',background:'#111',display:'flex',alignItems:'center',justifyContent:'center'}},React.createElement('div',{style:{width:'26px',height:'26px',borderRadius:'50%',border:'2px solid #333'}}))
            )
          :React.createElement('div',null,
              React.createElement('div',{style:{border:'3px solid rgba(255,255,255,.12)',borderRadius:'10px 10px 0 0',overflow:'hidden',width:W+'px'}},
                React.createElement('div',{style:{height:'8px',background:'#1a1a1a',display:'flex',alignItems:'center',paddingLeft:'5px',gap:'3px'}},
                  ['#ff5f57','#febc2e','#28c840'].map(c=>React.createElement('div',{key:c,style:{width:'4px',height:'4px',borderRadius:'50%',background:c}}))
                ),
                React.createElement('div',{style:{...bgSt,width:'100%',height:H+'px',position:'relative',overflow:'hidden'}},els())
              ),
              React.createElement('div',{style:{height:'12px',background:'rgba(255,255,255,.08)',borderRadius:'0 0 10px 10px',border:'3px solid rgba(255,255,255,.1)',borderTop:'none',width:(W+6)+'px',marginLeft:'-3px'}})
            )
      ),
      React.createElement('div',{className:'mac'},React.createElement('button',{className:'bg2',style:{fontSize:'12px'},onClick:onClose},'Cerrar'))
    )
  );
}

export function QRModal({onInsert,onClose}){
  const [txt,setTxt]=useState('');
  const prev=useMemo(()=>txt.trim()?makeQR(txt.trim(),600):null,[txt]);
  return React.createElement('div',{className:'mo',onClick:onClose},
    React.createElement('div',{className:'mb',onClick:e=>e.stopPropagation()},
      React.createElement('div',{className:'mt'},'📱 Generar QR'),
      React.createElement('p',{style:{fontSize:'12px',color:'var(--mu)',marginBottom:'10px'}},'Ingresá el link o texto:'),
      React.createElement('input',{className:'ri',value:txt,onChange:e=>setTxt(e.target.value),style:{width:'100%',marginBottom:'12px'},placeholder:'https://...'}),
      React.createElement('div',{style:{display:'flex',justifyContent:'center',marginBottom:'14px'}},
        prev?React.createElement('img',{src:prev,width:150,height:150,style:{borderRadius:'8px'}}):React.createElement('p',{style:{fontSize:'11px',color:'var(--mu)',padding:'40px 0'}},txt.trim()?'El texto es demasiado largo para un QR':'Escribí un link para ver el QR')
      ),
      React.createElement('div',{className:'mac'},
        React.createElement('button',{className:'bg2',style:{fontSize:'12px'},onClick:onClose},'Cancelar'),
        React.createElement('button',{className:'bp',style:{fontSize:'12px'},disabled:!prev,onClick:()=>{onInsert(prev,txt.trim());onClose();}},React.createElement('i',{className:'fas fa-plus'}),' Insertar QR')
      )
    )
  );
}

export function PricingModal({onInsert,onClose}){
  const [plans,setPlans]=useState(JSON.parse(JSON.stringify(PRICE_PLANS)));
  return React.createElement('div',{className:'mo',onClick:onClose},
    React.createElement('div',{className:'mb',onClick:e=>e.stopPropagation()},
      React.createElement('div',{className:'mt'},'💰 Tabla de precios'),
      React.createElement('p',{style:{fontSize:'12px',color:'var(--mu)',marginBottom:'10px'}},'Editá los planes y hacé clic en Insertar:'),
      plans.map((p,pi)=>React.createElement('div',{key:pi,style:{background:'rgba(255,255,255,.04)',border:'1px solid var(--bo)',borderRadius:'9px',padding:'10px',marginBottom:'8px'}},
        React.createElement('div',{style:{display:'flex',gap:'6px',marginBottom:'5px'}},
          React.createElement('input',{className:'ri',value:p.title,onChange:e=>setPlans(ps=>ps.map((x,i)=>i===pi?{...x,title:e.target.value}:x)),style:{flex:1},placeholder:'Nombre'}),
          React.createElement('input',{className:'ri',value:p.price,onChange:e=>setPlans(ps=>ps.map((x,i)=>i===pi?{...x,price:e.target.value}:x)),style:{width:'58px'},placeholder:'$0'}),
          React.createElement('input',{type:'color',value:p.color,onChange:e=>setPlans(ps=>ps.map((x,i)=>i===pi?{...x,color:e.target.value}:x)),style:{width:'28px',height:'28px',cursor:'pointer',borderRadius:'5px',border:'1px solid var(--bo)',padding:'2px',background:'transparent'}})
        ),
        React.createElement('label',{style:{display:'flex',alignItems:'center',gap:'6px',fontSize:'11px',color:'var(--mu)',cursor:'pointer'}},
          React.createElement('input',{type:'checkbox',checked:!!p.highlight,onChange:e=>setPlans(ps=>ps.map((x,i)=>i===pi?{...x,highlight:e.target.checked}:x))}),' ⭐ Destacado'
        )
      )),
      React.createElement('div',{className:'mac'},
        React.createElement('button',{className:'bg2',style:{fontSize:'12px'},onClick:onClose},'Cancelar'),
        React.createElement('button',{className:'bp',style:{fontSize:'12px'},onClick:()=>{onInsert(plans);onClose();}},React.createElement('i',{className:'fas fa-plus'}),' Insertar')
      )
    )
  );
}

export function CanvasResizeModal({page,onResize,onClose}){
  const cats=Object.entries(CATS);
  const [selFmt,setSelFmt]=React.useState(page?.category||'instagram');
  const [cw,setCw]=React.useState(pdims(page).w);
  const [ch,setCh]=React.useState(pdims(page).h);
  const [mode,setMode]=React.useState('preset'); // preset | custom
  React.useEffect(()=>{if(mode==='preset'){const d=fdims(selFmt);setCw(d.w);setCh(d.h);}},[ selFmt,mode]);
  return React.createElement('div',{className:'mo',onClick:onClose},
    React.createElement('div',{className:'mb',onClick:e=>e.stopPropagation()},
      React.createElement('div',{className:'mt'},'📐 Cambiar tamaño del canvas'),
      React.createElement('div',{style:{display:'flex',gap:'5px',marginBottom:'12px'}},
        React.createElement('button',{className:'pl'+(mode==='preset'?' on':''),onClick:()=>setMode('preset')},'Presets'),
        React.createElement('button',{className:'pl'+(mode==='custom'?' on':''),onClick:()=>setMode('custom')},'Personalizado')
      ),
      mode==='preset'&&React.createElement('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'5px',maxHeight:'260px',overflowY:'auto',marginBottom:'12px'}},
        cats.map(([k,v])=>{const d=fdims(k);return React.createElement('div',{key:k,style:{padding:'8px 10px',borderRadius:'8px',border:`1px solid ${selFmt===k?'var(--ac)':'var(--bo)'}`,background:selFmt===k?'rgba(0,255,136,.07)':'rgba(255,255,255,.03)',cursor:'pointer',transition:'all .15s'},onClick:()=>setSelFmt(k)},
          React.createElement('div',{style:{fontSize:'11px',fontWeight:700,color:selFmt===k?'var(--ac)':'var(--tx)'}},v.l),
          React.createElement('div',{style:{fontSize:'10px',color:'var(--mu)'}},`${d.w}×${d.h}px`)
        );})),
      mode==='custom'&&React.createElement('div',{style:{marginBottom:'12px'}},
        React.createElement('div',{className:'rr',style:{marginBottom:'8px'}},
          React.createElement('span',{style:{fontSize:'11px',color:'var(--mu)',width:'30px'}},'W'),
          React.createElement('input',{className:'ri',type:'number',value:cw,onChange:e=>setCw(+e.target.value),min:100,max:5000}),
          React.createElement('span',{style:{fontSize:'11px',color:'var(--mu)'}},'px')
        ),
        React.createElement('div',{className:'rr'},
          React.createElement('span',{style:{fontSize:'11px',color:'var(--mu)',width:'30px'}},'H'),
          React.createElement('input',{className:'ri',type:'number',value:ch,onChange:e=>setCh(+e.target.value),min:100,max:5000}),
          React.createElement('span',{style:{fontSize:'11px',color:'var(--mu)'}},'px')
        )
      ),
      React.createElement('p',{style:{fontSize:'11px',color:'var(--mu)',marginBottom:'12px',lineHeight:'1.6'}},'Los elementos se escalarán automáticamente al nuevo tamaño.'),
      React.createElement('div',{className:'mac'},
        React.createElement('button',{className:'bg2',style:{fontSize:'12px'},onClick:onClose},'Cancelar'),
        React.createElement('button',{className:'bp',style:{fontSize:'12px'},onClick:()=>{onResize(selFmt,cw,ch);onClose();}},React.createElement('i',{className:'fas fa-check'}),' Aplicar')
      )
    )
  );
}

export function CropModal({el,onSave,onClose}){
  const cvRef=React.useRef(null);
  const [crop,setCrop]=React.useState({x:0,y:0,w:el.width,h:el.height});
  const [dragging,setDragging]=React.useState(null);
  const sc=Math.min(Math.min(360,window.innerWidth-90)/el.width,280/el.height,1);
  const W=Math.round(el.width*sc),H=Math.round(el.height*sc);

  function onMouseDown(e,handle){
    e.stopPropagation();
    setDragging({handle,startX:e.clientX,startY:e.clientY,startCrop:{...crop}});
  }
  function onMouseMove(e){
    if(!dragging)return;
    const dx=(e.clientX-dragging.startX)/sc,dy=(e.clientY-dragging.startY)/sc;
    const s={...dragging.startCrop};
    if(dragging.handle==='move'){
      setCrop({...s,x:Math.max(0,Math.min(el.width-s.w,s.x+dx)),y:Math.max(0,Math.min(el.height-s.h,s.y+dy))});
    }else if(dragging.handle==='se'){
      setCrop({...s,w:Math.max(40,Math.min(el.width-s.x,s.w+dx)),h:Math.max(40,Math.min(el.height-s.y,s.h+dy))});
    }else if(dragging.handle==='nw'){
      const nx=Math.max(0,s.x+dx),ny=Math.max(0,s.y+dy);
      setCrop({x:nx,y:ny,w:Math.max(40,s.w-(nx-s.x)),h:Math.max(40,s.h-(ny-s.y))});
    }
  }
  function onMouseUp(){setDragging(null);}

  const cx=Math.round(crop.x*sc),cy=Math.round(crop.y*sc),cw=Math.round(crop.w*sc),ch=Math.round(crop.h*sc);

  return React.createElement('div',{className:'mo',onClick:onClose,onPointerMove:onMouseMove,onPointerUp:onMouseUp},
    React.createElement('div',{className:'mb',style:{maxWidth:'420px'},onClick:e=>e.stopPropagation()},
      React.createElement('div',{className:'mt'},'✂️ Recortar imagen'),
      React.createElement('div',{ref:cvRef,style:{position:'relative',width:W+'px',height:H+'px',margin:'0 auto 14px',clipPath:'inset(-8px)',userSelect:'none',touchAction:'none'}},
        React.createElement('img',{src:el.src,style:{width:'100%',height:'100%',objectFit:el.of||'cover',display:'block',opacity:.5}}),
        React.createElement('div',{style:{position:'absolute',left:cx+'px',top:cy+'px',width:cw+'px',height:ch+'px',border:'2px solid var(--ac)',background:'transparent',boxShadow:'0 0 0 2000px rgba(0,0,0,.5)',cursor:'move'},
          onPointerDown:e=>onMouseDown(e,'move')},
          React.createElement('img',{src:el.src,style:{position:'absolute',left:(-cx)+'px',top:(-cy)+'px',width:W+'px',height:H+'px',objectFit:el.of||'cover'}}),
          // Handles
          ['nw','se'].map(h=>React.createElement('div',{key:h,style:{position:'absolute',width:'14px',height:'14px',background:'#fff',border:'2px solid var(--ac)',borderRadius:'2px',left:h==='nw'?'-7px':'auto',right:h==='se'?'-7px':'auto',top:h==='nw'?'-7px':'auto',bottom:h==='se'?'-7px':'auto',cursor:h+'-resize',zIndex:10},onPointerDown:e=>onMouseDown(e,h)})),
          // Rule-of-thirds grid
          [1,2].map(i=>React.createElement('div',{key:'h'+i,style:{position:'absolute',left:0,right:0,top:(ch/3*i)+'px',height:'1px',background:'rgba(255,255,255,.3)',pointerEvents:'none'}})),
          [1,2].map(i=>React.createElement('div',{key:'v'+i,style:{position:'absolute',top:0,bottom:0,left:(cw/3*i)+'px',width:'1px',background:'rgba(255,255,255,.3)',pointerEvents:'none'}}))
        )
      ),
      React.createElement('div',{style:{display:'flex',gap:'6px',marginBottom:'12px',flexWrap:'wrap'}},
        [{l:'Libre',r:null},{l:'1:1',r:1},{l:'4:3',r:4/3},{l:'16:9',r:16/9},{l:'3:4',r:3/4},{l:'9:16',r:9/16}]
        .map((p,i)=>React.createElement('button',{key:i,className:'pl',onClick:()=>{
          if(!p.r)return;
          const maxW=el.width,maxH=el.height;
          let w=maxW,h=w/p.r;
          if(h>maxH){h=maxH;w=h*p.r;}
          setCrop({x:Math.round((maxW-w)/2),y:Math.round((maxH-h)/2),w:Math.round(w),h:Math.round(h)});
        }},p.l))
      ),
      React.createElement('p',{style:{fontSize:'11px',color:'var(--mu)',marginBottom:'12px'}},
        `Recorte: ${Math.round(crop.w)}×${Math.round(crop.h)}px`),
      React.createElement('div',{className:'mac'},
        React.createElement('button',{className:'bg2',style:{fontSize:'12px'},onClick:onClose},'Cancelar'),
        React.createElement('button',{className:'bp',style:{fontSize:'12px'},onClick:()=>{onSave(crop);onClose();}},
          React.createElement('i',{className:'fas fa-check'}),' Aplicar recorte')
      )
    )
  );
}

export function MagicResizeModal({onResize,onClose,showToast}){
  const formats=[
    {c:'instagram',l:'Instagram Post',dim:'640×640',cat:'Redes'},
    {c:'historia',l:'Historia / Reels',dim:'400×711',cat:'Redes'},
    {c:'yt',l:'YouTube Thumbnail',dim:'1280×720',cat:'Redes'},
    {c:'fb',l:'Facebook Post',dim:'940×788',cat:'Redes'},
    {c:'linkedin',l:'LinkedIn Post',dim:'1200×627',cat:'Redes'},
    {c:'pin',l:'Pinterest Pin',dim:'600×900',cat:'Redes'},
    {c:'pres',l:'Presentación',dim:'960×540',cat:'Documentos'},
    {c:'poster',l:'Póster A3',dim:'500×700',cat:'Documentos'},
    {c:'bizcard',l:'Tarjeta de negocio',dim:'1050×600',cat:'Documentos'},
    {c:'banner',l:'Banner web',dim:'1200×628',cat:'Documentos'},
    {c:'ticket',l:'Ticket / Entrada',dim:'1500×500',cat:'Documentos'},
    {c:'resume2',l:'CV / Currículum',dim:'794×1123',cat:'Documentos'},
    {c:'email',l:'Email Header',dim:'600×800',cat:'Marketing'},
    {c:'flyer',l:'Flyer vertical',dim:'500×700',cat:'Marketing'},
    {c:'menu',l:'Menú restaurante',dim:'500×700',cat:'Especiales'},
    {c:'tshirt',l:'Playera',dim:'500×500',cat:'Especiales'},
  ];
  const cats=[...new Set(formats.map(f=>f.cat))];
  const [sel,setSel]=React.useState([]);
  const toggle=(c)=>setSel(p=>p.includes(c)?p.filter(x=>x!==c):[...p,c]);

  return React.createElement('div',{className:'mo',onClick:onClose},
    React.createElement('div',{className:'mb',style:{maxWidth:'480px'},onClick:e=>e.stopPropagation()},
      React.createElement('div',{className:'mt'},'✨ Magic Resize'),
      React.createElement('p',{style:{fontSize:'11px',color:'var(--mu)',marginBottom:'12px',lineHeight:'1.6'}},'Seleccioná los formatos a los que querés convertir este diseño. Se crearán nuevas páginas.'),
      cats.map(cat=>React.createElement('div',{key:cat,style:{marginBottom:'10px'}},
        React.createElement('div',{style:{fontSize:'10px',fontWeight:700,color:'var(--br)',letterSpacing:'.08em',textTransform:'uppercase',marginBottom:'5px'}},'── '+cat),
        React.createElement('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'4px'}},
          formats.filter(f=>f.cat===cat).map(f=>React.createElement('div',{key:f.c,style:{padding:'7px 10px',borderRadius:'8px',border:`1px solid ${sel.includes(f.c)?'var(--ac)':'var(--bo)'}`,background:sel.includes(f.c)?'rgba(0,255,136,.07)':'rgba(255,255,255,.02)',cursor:'pointer',transition:'all .15s',display:'flex',justifyContent:'space-between',alignItems:'center'},onClick:()=>toggle(f.c)},
            React.createElement('div',null,
              React.createElement('div',{style:{fontSize:'11px',fontWeight:700,color:sel.includes(f.c)?'var(--ac)':'var(--tx)'}},f.l),
              React.createElement('div',{style:{fontSize:'9px',color:'var(--mu)'}},f.dim)
            ),
            sel.includes(f.c)&&React.createElement('i',{className:'fas fa-check',style:{color:'var(--ac)',fontSize:'12px'}})
          ))
        )
      )),
      React.createElement('div',{style:{display:'flex',gap:'6px',marginTop:'4px'}},
        React.createElement('button',{className:'bg2',style:{fontSize:'11px'},onClick:()=>setSel(formats.map(f=>f.c))},'Seleccionar todo'),
        React.createElement('button',{className:'bg2',style:{fontSize:'11px'},onClick:()=>setSel([])},'Limpiar')
      ),
      React.createElement('div',{className:'mac'},
        React.createElement('button',{className:'bg2',style:{fontSize:'12px'},onClick:onClose},'Cancelar'),
        React.createElement('button',{className:'bp',style:{fontSize:'12px',opacity:sel.length?1:.5},onClick:()=>{if(sel.length){onResize(sel);onClose();}else showToast('Seleccioná al menos un formato');}},
          React.createElement('i',{className:'fas fa-wand-magic-sparkles'}),` Convertir a ${sel.length} formato${sel.length!==1?'s':''}`)
      )
    )
  );
}

export function VersionHistoryModal({pages,designId,onRestore,onClose}){
  const key='vhist_'+designId;
  const [versions,setVersions]=React.useState([]);
  React.useEffect(()=>{let on=true;dbGet(key).then(v=>{if(on)setVersions(v||[]);});return()=>{on=false;};},[key]);
  const saveVersion=async()=>{
    const name=prompt('Nombre de esta versión:','v'+new Date().toLocaleTimeString());
    if(!name)return;
    const updated=[{name,ts:Date.now(),pages:JSON.parse(JSON.stringify(pages))},...versions].slice(0,10);
    if(!await dbSet(key,updated))return alert('No se pudo guardar la versión: sin espacio en el navegador');
    setVersions(updated);
    alert('Versión "'+name+'" guardada ✓');
  };
  return React.createElement('div',{className:'mo',onClick:onClose},
    React.createElement('div',{className:'mb',onClick:e=>e.stopPropagation()},
      React.createElement('div',{className:'mt'},'🕐 Historial de versiones'),
      React.createElement('button',{className:'bp',style:{width:'100%',justifyContent:'center',fontSize:'12px',marginBottom:'12px',display:'flex',alignItems:'center',gap:'5px'},onClick:saveVersion},
        React.createElement('i',{className:'fas fa-floppy-disk'}),' Guardar versión actual'
      ),
      versions.length===0
        ?React.createElement('p',{style:{color:'var(--mu)',fontSize:'12px',textAlign:'center',padding:'20px'}},'Sin versiones guardadas aún')
        :React.createElement('div',{style:{display:'flex',flexDirection:'column',gap:'5px',maxHeight:'300px',overflowY:'auto'}},
          versions.map((v,i)=>React.createElement('div',{key:i,style:{display:'flex',alignItems:'center',gap:'8px',padding:'9px 10px',borderRadius:'8px',border:'1px solid var(--bo)',background:'rgba(255,255,255,.03)'}},
            React.createElement('div',{style:{flex:1}},
              React.createElement('div',{style:{fontSize:'12px',fontWeight:700,color:'var(--tx)'}},v.name),
              React.createElement('div',{style:{fontSize:'10px',color:'var(--mu)'}},new Date(v.ts).toLocaleString(),' · ',v.pages?.length||1,' página(s)')
            ),
            React.createElement('button',{className:'bg2',style:{fontSize:'11px'},onClick:()=>{if(confirm('¿Restaurar "'+v.name+'"? Los cambios actuales se perderán.')){onRestore(v.pages);onClose();}}},React.createElement('i',{className:'fas fa-rotate-left'}),' Restaurar'),
            React.createElement('button',{style:{background:'none',border:'none',color:'rgba(239,68,68,.6)',cursor:'pointer',fontSize:'12px',padding:'4px'},onClick:()=>{const upd=versions.filter((_,j)=>j!==i);setVersions(upd);dbSet(key,upd);}},React.createElement('i',{className:'fas fa-trash'}))
          ))
        ),
      React.createElement('div',{className:'mac'},
        React.createElement('button',{className:'bg2',style:{fontSize:'12px'},onClick:onClose},'Cerrar')
      )
    )
  );
}

export function CtxMenu({x,y,items,onClose}){
  useEffect(()=>{const h=()=>onClose();document.addEventListener('pointerdown',h);return()=>document.removeEventListener('pointerdown',h);},[]);
  const sx=Math.min(x,window.innerWidth-165),sy=Math.min(y,window.innerHeight-items.length*34-20);
  return React.createElement('div',{className:'cm',style:{left:sx+'px',top:sy+'px'},onPointerDown:e=>e.stopPropagation()},
    items.map((it,i)=>it==='d'?React.createElement('div',{key:i,className:'cd2'}):
      React.createElement('div',{key:i,className:'ci'+(it.dn?' dn':''),onClick:()=>{it.fn();onClose();}},
        React.createElement('i',{className:'fas '+it.ic}),it.l
      )
    )
  );
}
