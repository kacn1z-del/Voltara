import React from 'react';
import {Brand} from '../components/Brand.js';
import {PageThumb,TplThumb} from '../components/PageThumb.js';
import {TPLS} from '../data/templates.js';
import {CATS,GROUPS} from '../data/formats.js';

export function HomeV(ed){
const {setDrawer,setLcat,setView,pages,openBlank,filt,setFilt,recent,setRecent,openTool,setQrM,setPriceM,setMrM,pname}=ed;
  return React.createElement('div',{className:'hw'},
    React.createElement('nav',{className:'hn'},
      React.createElement('button',{className:'bi',onClick:()=>setDrawer(true)},React.createElement('i',{className:'fas fa-bars'})),
      React.createElement(Brand,{size:26}),
      React.createElement('div',{style:{display:'flex',gap:'6px',alignItems:'center'}},
        React.createElement('button',{className:'bg2',style:{fontSize:'12px'},onClick:()=>{setLcat('');setView('library');}},React.createElement('i',{className:'fas fa-plus'}),' Crear'),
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
      React.createElement('div',{className:'hscroll-row',style:{marginBottom:'16px'}},
        [
          {i:'fa-font',l:'Texto',c:'#00FF88',go:()=>openTool('el')},
          {i:'fa-image',l:'Fotos',c:'#00A3FF',go:()=>openTool('ph')},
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
      recent.length>0&&React.createElement('div',null,
        React.createElement('div',{className:'sl',style:{justifyContent:'space-between'}},
          React.createElement('span',null,'Recientes'),
          React.createElement('button',{style:{fontSize:'10px',color:'var(--mu)',background:'none',border:'none',cursor:'pointer',fontFamily:"'Manrope',sans-serif"},onClick:()=>{if(confirm('¿Limpiar recientes?')){localStorage.removeItem('vr');setRecent([]);}}},
            React.createElement('i',{className:'fas fa-trash'}),' Limpiar'
          )
        ),
        React.createElement('div',{className:'rs'},
          recent.map((r,i)=>{const tpl=TPLS.find(t=>t.id===r.tpl);return React.createElement('div',{key:i,className:'rc',onClick:()=>{if(r.n===pname&&pages.length)return setView('editor');setLcat('');setFilt(r.n);setView('library');}},
            React.createElement('div',{className:'rcth'},r.n===pname&&pages[0]?React.createElement(PageThumb,{pg:pages[0],w:100,h:64}):tpl?React.createElement(TplThumb,{tpl,w:100,h:64}):React.createElement('i',{className:'fas '+(CATS[r.c]?.i||'fa-image')})),
            React.createElement('div',{style:{padding:'4px 6px 6px'}},
              React.createElement('div',{style:{fontSize:'10px',fontWeight:'600',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}},r.n),
              React.createElement('div',{style:{fontSize:'9px',color:'var(--mu)',marginTop:'1px'}},CATS[r.c]?.l||r.c)
            )
          );})
        )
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
