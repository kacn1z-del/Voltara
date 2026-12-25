import React from 'react';
import {CATS} from '../data/formats.js';
import {fdims} from '../lib/helpers.js';

export function LibraryV(ed){
const {lcat,setLcat,setView,filt,setFilt,TPLS,ftpls,openTpl}=ed;
  return React.createElement('div',{className:'lw2'},
    React.createElement('div',{className:'lt'},
      React.createElement('div',{style:{display:'flex',gap:'5px',overflowX:'auto',padding:'5px 14px',borderBottom:'1px solid var(--bo)'},className:'hscroll-row'},
      ['Todos',...Object.keys(CATS).map(k=>CATS[k].l)].slice(0,12).map((l,i)=>React.createElement('span',{key:i,className:'pl'+((!lcat&&i===0)||(lcat&&CATS[Object.keys(CATS)[i-1]]?.l===l)?' on':''),style:{flexShrink:0,fontSize:'10px'},onClick:()=>setLcat(i===0?'':Object.keys(CATS)[i-1])},l))
    ),
    React.createElement('div',{className:'ln'},
        React.createElement('button',{className:'bi',onClick:()=>setView('home')},React.createElement('i',{className:'fas fa-arrow-left'})),
        React.createElement('span',{className:'tb',style:{fontWeight:'700',fontSize:'14px'}},'Plantillas'),
        React.createElement('div',{style:{flex:1,display:'flex',alignItems:'center',gap:'5px',background:'rgba(255,255,255,.05)',border:'1px solid var(--bo)',borderRadius:'7px',padding:'5px 8px',maxWidth:'260px'}},
          React.createElement('i',{className:'fas fa-magnifying-glass',style:{color:'var(--mu)',fontSize:'11px',flexShrink:0}}),
          React.createElement('input',{style:{background:'none',border:'none',color:'var(--tx)',fontSize:'12px',outline:'none',fontFamily:"'Manrope',sans-serif",flex:1},placeholder:'Buscar...',value:filt,onChange:e=>setFilt(e.target.value)})
        ),
        filt&&React.createElement('button',{className:'bi',onClick:()=>setFilt('')},React.createElement('i',{className:'fas fa-xmark'}))
      ),
      React.createElement('div',{className:'hscroll-row lf',style:{padding:'0 14px 10px',gap:'5px'}},
        React.createElement('div',{className:'fc'+(!lcat?' on':''),onClick:()=>setLcat('')},'Todas'),
        Object.keys(CATS).map(c=>{const count=TPLS.filter(t=>t.c===c).length;return React.createElement('div',{key:c,className:'fc'+(lcat===c?' on':''),onClick:()=>setLcat(c)},CATS[c].l+(count>0?` (${count})`:''));})
      )
    ),
    ftpls.length===0
      ?React.createElement('div',{style:{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',flex:1,color:'var(--mu)',textAlign:'center',padding:'50px'}},
          React.createElement('i',{className:'fas fa-search',style:{fontSize:'36px',marginBottom:'12px',opacity:.2}}),
          React.createElement('p',null,`Sin resultados para "${filt}"`)
        )
      :React.createElement('div',{className:'lg'},
          ftpls.map(tpl=>{const d=fdims(tpl.c);const h=Math.round(140*d.h/d.w);return React.createElement('div',{key:tpl.id,className:'tc',onClick:()=>openTpl(tpl)},
            React.createElement('div',{style:{width:'100%',height:h+'px',position:'relative',overflow:'hidden',background:tpl.bgc||'linear-gradient(135deg,#020B14,#051A2A)'}},
            React.createElement('div',{style:{position:'absolute',inset:0,backgroundImage:`url(${tpl.bg})`,backgroundSize:'cover',backgroundPosition:'center',opacity:.18}}),
            React.createElement('div',{style:{position:'absolute',inset:0,display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',padding:'10px',textAlign:'center',gap:'5px'}},
              React.createElement('span',{style:{fontSize:'8px',fontWeight:800,letterSpacing:'.12em',color:tpl.a,textTransform:'uppercase',fontFamily:"'Space Grotesk',sans-serif"}},(CATS[tpl.c]?.l||tpl.c).toUpperCase()),
              React.createElement('span',{style:{fontSize:h>100?'13px':'11px',fontWeight:800,color:'#fff',lineHeight:1.15,fontFamily:"'Space Grotesk',sans-serif",textShadow:'0 2px 10px rgba(0,0,0,.9)'}},tpl.t.replace(/\n/g,' ')),
              tpl.s&&React.createElement('span',{style:{fontSize:'9px',color:'rgba(255,255,255,.5)',fontWeight:600}},tpl.s.slice(0,28)),
              React.createElement('div',{style:{width:'24px',height:'2px',background:tpl.a,borderRadius:'1px',marginTop:'2px'}})
            )
          ),
            React.createElement('div',{className:'ti'},React.createElement('div',{className:'tca'},CATS[tpl.c]?.l),React.createElement('div',{className:'tn'},tpl.t.replace(/\n/g,' '))),
            React.createElement('button',{className:'tu'},'Usar')
          );})
        )
  );
}
