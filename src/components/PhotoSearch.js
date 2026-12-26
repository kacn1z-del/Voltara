import React,{useRef,useState} from 'react';

const h=React.createElement,ico=i=>h('i',{className:'fas '+i});
const IDEAS=['Comida','Café','Playa','Negocios','Belleza','Deporte','Naturaleza','Tecnología','Moda','Familia','Mascotas','Texturas'];
const ERR={LIMITE_FOTOS:'Hiciste muchas búsquedas seguidas. Probá de nuevo en un rato.',FALTA_CLAVE:'El buscador todavía no está activado.',CLAVE_INVALIDA:'El buscador necesita una clave válida.',FOTOS_SIN_RESPUESTA:'El banco de fotos no respondió. Intentá de nuevo.'};
// El resultado se conserva al cambiar de pestaña.
const SITE={Pixabay:'https://pixabay.com',Pexels:'https://www.pexels.com'};
let kept={q:'',photos:[],page:0,more:false};

export function PhotoSearch({cloud,takeImages,placeImage,setBg,showToast}){
  const [st,setSt]=useState(kept),[text,setText]=useState(kept.q),[busy,setBusy]=useState(false),[msg,setMsg]=useState(''),[adding,setAdding]=useState(null),turn=useRef(0);
  const find=async(q,page=1)=>{
    q=q.trim();if(!q)return;const me=++turn.current;setBusy(true);setMsg('');
    try{
      const c=await cloud.loadCloud(),r=await c.searchPhotos(q,page);if(me!==turn.current)return;
      const seen=new Set(page>1?st.photos.map(p=>p.id):[]),photos=[...(page>1?st.photos:[]),...r.photos.filter(p=>p.src&&p.thumb&&!seen.has(p.id))];
      kept={q,photos,page,more:r.more&&r.photos.length>0,source:r.source};setSt(kept);if(!photos.length)setMsg(`No hay fotos de "${q}". Probá con otra palabra.`);
    }catch(e){console.error(e);if(me===turn.current)setMsg(Object.entries(ERR).find(([k])=>(e.message||'').includes(k))?.[1]||'No se pudo buscar. Revisá tu conexión.');}
    if(me===turn.current)setBusy(false);
  };
  // Se guarda una copia dentro del diseño: así se exporta, funciona sin internet y sube a la nube.
  const use=async(p,bg)=>{
    if(adding)return;setAdding(p.id);
    try{
      let b;
      try{const r=await fetch(p.src);if(!r.ok)throw new Error('HTTP '+r.status);b=await r.blob();}
      catch(e){console.warn('Descarga directa no disponible',e);b=await(await fetch(await(await cloud.loadCloud()).photoData(p.src))).blob();}
      await takeImages([new File([b],'foto.jpg',{type:b.type||'image/jpeg'})],([i])=>bg?setBg(i.src):placeImage(i));
    }catch(e){console.error(e);showToast('⚠️ No se pudo traer la foto. Intentá de nuevo.');}
    setAdding(null);
  };
  if(!cloud.user)return h('div',{className:'psk'},h('p',null,'Entrá con tu cuenta para buscar entre millones de fotos gratis.'),h('button',{className:'bp',onClick:()=>cloud.setOpen(true)},ico('fa-user'),'Entrar o crear cuenta'));
  return h('div',null,
    h('form',{className:'psf',role:'search',onSubmit:e=>{e.preventDefault();document.activeElement?.blur?.();find(text);}},h('input',{className:'ri',type:'search',value:text,placeholder:'Buscar fotos: casado, playa…','aria-label':'Buscar fotos',enterKeyHint:'search',maxLength:80,onChange:e=>setText(e.target.value)}),h('button',{className:'bi','aria-label':'Buscar',disabled:busy},ico(busy?'fa-spinner fa-spin':'fa-magnifying-glass'))),
    !st.photos.length&&h('div',{className:'tbtn'},IDEAS.map(t=>h('button',{key:t,className:'pl',disabled:busy,onClick:()=>{setText(t);find(t);}},t))),
    msg&&h('p',{className:'note',role:'status'},msg),
    st.photos.length>0&&h('p',{className:'pxl'},'Fotos gratis de ',h('a',{href:SITE[st.source]||SITE.Pixabay,target:'_blank',rel:'noopener noreferrer'},st.source||'Pixabay')),
    h('div',{className:'psg'},[0,1].map(col=>h('div',{key:col},st.photos.filter((_,i)=>i%2===col).map(p=>h('figure',{key:p.id,className:adding===p.id?'wait':''},
      h('button',{'aria-label':'Agregar foto: '+(p.alt||st.q),onClick:()=>use(p)},h('img',{src:p.thumb,alt:p.alt||'',loading:'lazy',style:{aspectRatio:p.w&&p.h?`${p.w}/${p.h}`:undefined}})),
      h('button',{className:'bgb','aria-label':'Usar de fondo',title:'Usar de fondo',onClick:()=>use(p,true)},ico('fa-panorama')),
      h('figcaption',null,h('a',{href:/^https:\/\/(www\.pexels|pixabay)\.com\//.test(p.url||'')?p.url:SITE[st.source]||SITE.Pixabay,target:'_blank',rel:'noopener noreferrer'},p.by||st.source))))))),
    st.more&&h('button',{className:'bg2',disabled:busy,style:{width:'100%',justifyContent:'center',margin:'8px 0'},onClick:()=>find(st.q,st.page+1)},busy?'Buscando…':'Más fotos'));
}
