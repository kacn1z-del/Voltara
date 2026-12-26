import React from 'react';
import {Brand} from '../components/Brand.js';
import {DesignThumb,TplThumb} from '../components/PageThumb.js';
import {TPLS} from '../data/templates.js';
import {DECK_TPLS} from '../lib/slides.js';
import sibo from '../assets/sibo.webp';
import {CATS,GROUPS} from '../data/formats.js';

const ago=ts=>{const d=Math.floor((Date.now()-ts)/864e5);return d<1?'hoy':d<2?'ayer':d<30?`hace ${d} días`:new Date(ts).toLocaleDateString('es-CR');};

export function HomeV(ed){
const {setDrawer,setLcat,setView,pages,openBlank,filt,setFilt,designs,openDesign,copyDesign,removeDesign,openTpl,openTool,setQrM,setPriceM,setMrM,backup,restore,importPptx,cloud,setDictM}=ed;
  return React.createElement('div',{className:'hw'},
    React.createElement('nav',{className:'hn'},
      React.createElement('button',{className:'bi',onClick:()=>setDrawer(true)},React.createElement('i',{className:'fas fa-bars'})),
      React.createElement(Brand,{size:26}),
      React.createElement('div',{style:{display:'flex',gap:'6px',alignItems:'center'}},
        React.createElement('button',{className:'bi'+(cloud.user?' on':''),'aria-label':cloud.user?'Tu cuenta':'Entrar o crear cuenta',title:cloud.user?cloud.user.email:'Entrar o crear cuenta',onClick:()=>cloud.setOpen(true)},React.createElement('i',{className:'fas '+(cloud.status==='sync'?'fa-arrows-rotate fa-spin':'fa-user')})),
        React.createElement('button',{className:'bg2 hcr',style:{fontSize:'12px'},onClick:()=>{setLcat('');setView('library');}},React.createElement('i',{className:'fas fa-plus'}),' Crear'),
        pages.length>0&&React.createElement('button',{className:'ba',style:{fontSize:'12px'},onClick:()=>setView('editor')},React.createElement('i',{className:'fas fa-pen-to-square'}),' Continuar')
      )
    ),
    React.createElement('div',{className:'hb'},
      React.createElement('div',{className:'hh'},
        React.createElement('div',{className:'hbg'},React.createElement('div',{className:'dp'}),'Editor profesional gratuito'),
        React.createElement('h1',{style:{fontSize:'clamp(24px,4vw,50px)',fontWeight:'700',lineHeight:'1.08',marginBottom:'9px',fontFamily:"'Space Grotesk',sans-serif"}},React.createElement('span',{className:'tb'},'Diseñá'),' lo que\n',React.createElement('span',{className:'ta'},'imaginás')),
        React.createElement('p',{className:'hs'},'Plantillas, fotos, gráficos y códigos QR. Listo para publicar en PNG, JPG o PDF.'),
        React.createElement('div',{className:'hc'},
          React.createElement('button',{className:'bp',onClick:()=>{setLcat('');setView('library');}},React.createElement('i',{className:'fas fa-plus'}),' Nuevo diseño'),
          pages.length>0&&React.createElement('button',{className:'bg2',onClick:()=>setView('editor')},React.createElement('i',{className:'fas fa-pen-to-square'}),' Continuar'),
          React.createElement('button',{className:'bg2',onClick:()=>openBlank('instagram')},React.createElement('i',{className:'fas fa-square-plus'}),' Vacío')
        )
      ),
      React.createElement('button',{className:'sbh',onClick:()=>openTool('ai')},React.createElement('img',{src:sibo,alt:'',width:72,height:72}),React.createElement('span',null,React.createElement('b',null,'Crear con Sibö ✦'),React.createElement('small',null,'Textos, presentaciones y dibujos con IA')),React.createElement('i',{className:'fas fa-chevron-right'})),
      React.createElement('div',{className:'hscroll-row',style:{marginBottom:'16px'}},
        [
          {i:'fa-font',l:'Texto',c:'#00FF88',go:()=>openTool('el')},
          {i:'fa-image',l:'Fotos',c:'#00A3FF',go:()=>openTool('ph')},
          {i:'fa-book-open',l:'Diccionario indígena',c:'#f59e0b',go:()=>openTool(null,()=>setDictM(true))},
          {i:'fa-qrcode',l:'Código QR',c:'#8b5cf6',go:()=>openTool(null,()=>setQrM(true))},
          {i:'fa-chart-column',l:'Gráficos',c:'#f59e0b',go:()=>openTool('el')},
          {i:'fa-certificate',l:'Stickers',c:'#ec4899',go:()=>openTool('stk')},
          {i:'fa-credit-card',l:'Precios',c:'#22c55e',go:()=>openTool(null,()=>setPriceM(true))},
          {i:'fa-wand-magic-sparkles',l:'Magic Resize',c:'#00A3FF',go:()=>openTool(null,()=>setMrM(true))},
        ].map((f,i)=>React.createElement('div',{key:i,className:'hscroll-chip',onClick:f.go},
          React.createElement('div',{style:{width:'26px',height:'26px',borderRadius:'7px',background:f.c+'22',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'12px',color:f.c,flexShrink:0}},React.createElement('i',{className:'fas '+f.i})),
          React.createElement('span',{style:{fontSize:'12px',fontWeight:700,color:'var(--tx)',whiteSpace:'nowrap'}},f.l)
        ))
      ),
              React.createElement('div',{className:'sb'},
        React.createElement('i',{className:'fas fa-magnifying-glass'}),
        React.createElement('input',{type:'text',placeholder:'Buscar plantillas...',value:filt,onChange:e=>setFilt(e.target.value),onFocus:()=>setView('library')})
      ),
      designs.length>0&&React.createElement('section',null,
        React.createElement('div',{className:'sl'},`Mis diseños (${designs.length})`),
        React.createElement('div',{className:'dsg'},
          designs.map(d=>React.createElement('div',{key:d.id,className:'dcard'},
            React.createElement('button',{className:'dopen',onClick:()=>openDesign(d.id)},
              React.createElement('span',{className:'dth'},React.createElement(DesignThumb,{id:d.id,ts:d.ts,w:150,h:120})),
              React.createElement('b',null,d.n||'Sin nombre'),
              React.createElement('small',null,`${CATS[d.c]?.l||d.c} · ${ago(d.ts)}`)
            ),
            React.createElement('div',{className:'dact'},
              React.createElement('button',{'aria-label':'Duplicar '+d.n,onClick:()=>copyDesign(d.id)},React.createElement('i',{className:'fas fa-clone'})),
              React.createElement('button',{'aria-label':'Eliminar '+d.n,onClick:()=>removeDesign(d.id,d.n)},React.createElement('i',{className:'fas fa-trash'}))
            )
          ))
        )
      ),
      designs.length>0&&React.createElement('button',{className:'cst '+cloud.status,onClick:()=>cloud.setOpen(true)},React.createElement('i',{className:'fas '+(!cloud.user?'fa-mobile-screen':cloud.status==='error'?'fa-triangle-exclamation':cloud.status==='sync'?'fa-arrows-rotate fa-spin':'fa-cloud')}),!cloud.user?'Guardados solo en este aparato. Entrá para tenerlos en la nube.':cloud.status==='error'?'Hay cambios sin subir. Tocá para ver.':cloud.status==='sync'?'Sincronizando…':'Guardados en la nube'),
      React.createElement('div',{className:'bkp'},
        designs.length>0&&React.createElement('button',{className:'bg2',onClick:backup},React.createElement('i',{className:'fas fa-download'}),'Respaldar mis diseños'),
        React.createElement('label',{className:'bg2'},React.createElement('i',{className:'fas fa-upload'}),'Abrir respaldo',React.createElement('input',{type:'file',accept:'.json,application/json',onChange:restore}))
      ),
      React.createElement('div',{className:'sl'},'Presentaciones'),
      React.createElement('div',{className:'dks'},
        React.createElement('label',{className:'pptin'},React.createElement('i',{className:'fas fa-file-powerpoint'}),React.createElement('b',null,'Abrir PowerPoint'),React.createElement('small',null,'Archivo .pptx'),React.createElement('input',{type:'file',accept:'.pptx,application/vnd.openxmlformats-officedocument.presentationml.presentation',onChange:importPptx})),
        DECK_TPLS.map(t=>React.createElement('button',{key:t.id,onClick:()=>openTpl(t)},React.createElement(TplThumb,{tpl:t,w:172,h:97}),React.createElement('b',null,t.t),React.createElement('small',null,t.slides.length+' diapositivas')))
      ),
      React.createElement('div',{className:'sl'},'Para tu negocio en Costa Rica'),
      React.createElement('div',{className:'hscroll-row',style:{padding:'0 0 6px'}},
        TPLS.filter(t=>t.k).slice(0,10).map(tpl=>React.createElement('button',{key:tpl.id,className:'crt','aria-label':'Usar plantilla '+tpl.t.replace(/\n/g,' '),onClick:()=>openTpl(tpl)},React.createElement(TplThumb,{tpl,w:130,h:170}))),
        React.createElement('button',{className:'crt all',onClick:()=>{setFilt('');setLcat('cr');setView('library');}},React.createElement('i',{className:'fas fa-arrow-right'}),'Ver todas')
      ),
      React.createElement('div',{className:'sl'},'Crear nuevo'),
      React.createElement('div',{className:'hscroll-row',style:{marginBottom:'20px'}},
        [{c:'instagram',l:'Post',dim:'640×640'},{c:'historia',l:'Historia',dim:'400×711'},{c:'reels',l:'Reels',dim:'1080×1920'},{c:'pres',l:'Presentación',dim:'960×540'},{c:'yt',l:'YouTube',dim:'1280×720'},{c:'poster',l:'Póster',dim:'500×700'},{c:'card',l:'Tarjeta',dim:'700×400'},{c:'linkedin',l:'LinkedIn',dim:'1200×627'},{c:'email',l:'Email',dim:'600×800'}]
        .map((f,i)=>React.createElement('div',{key:f.c,className:'hscroll-fmt',onClick:()=>openBlank(f.c)},
          React.createElement('div',{style:{fontSize:'11px',fontWeight:700,color:'var(--tx)',marginBottom:'3px',whiteSpace:'nowrap'}},f.l),
          React.createElement('div',{style:{fontSize:'9px',color:'var(--mu)',whiteSpace:'nowrap'}},f.dim)
        ))
      ),
              GROUPS.map(g=>React.createElement('div',{key:g.l},
        React.createElement('div',{className:'sl'},g.l),
        React.createElement('div',{className:'cg'},
          g.c.map(c=>{const m=CATS[c];if(!m)return null;return React.createElement('div',{key:c,className:'cc',onClick:()=>{setLcat(c);setView('library');}},
            React.createElement('div',{style:{width:'40px',height:'40px',borderRadius:'9px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'17px',background:`${['#00A3FF','#00FF88','#8b5cf6','#ec4899','#f59e0b','#ef4444','#22c55e','#facc15'][Object.keys(CATS).indexOf(c)%8]}22`,color:['#00A3FF','#00FF88','#8b5cf6','#ec4899','#f59e0b','#ef4444','#22c55e','#facc15'][Object.keys(CATS).indexOf(c)%8]}},React.createElement('i',{className:'fas '+m.i})),
            React.createElement('span',null,m.l)
          );})
        )
      ))
    )
  );
}
