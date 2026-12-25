import React from 'react';
import {CATS} from '../data/formats.js';
import {TplThumb} from '../components/PageThumb.js';

export function LibraryV(ed){
const {lcat,setLcat,setView,filt,setFilt,TPLS,ftpls,openTpl,tplMax,setTplMax}=ed;
  return React.createElement('div',{className:'lw2'},
    React.createElement('div',{className:'lt'},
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
        React.createElement('div',{className:'fc'+(lcat==='cr'?' on':''),onClick:()=>setLcat('cr')},'Negocios CR ('+TPLS.filter(t=>t.k).length+')'),
        Object.keys(CATS).map(c=>{const count=TPLS.filter(t=>t.c===c).length;return React.createElement('div',{key:c,className:'fc'+(lcat===c?' on':''),onClick:()=>setLcat(c)},CATS[c].l+(count>0?` (${count})`:''));})
      )
    ),
    ftpls.length===0
      ?React.createElement('div',{style:{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',flex:1,color:'var(--mu)',textAlign:'center',padding:'50px'}},
          React.createElement('i',{className:'fas fa-search',style:{fontSize:'36px',marginBottom:'12px',opacity:.2}}),
          React.createElement('p',null,`Sin resultados para "${filt}"`)
        )
      :React.createElement('div',{className:'lg'},
          ftpls.slice(0,tplMax).map(tpl=>{return React.createElement('div',{key:tpl.id,className:'tc',onClick:()=>openTpl(tpl)},
            React.createElement('div',{className:'tcth'},React.createElement(TplThumb,{tpl,w:148,h:185})),
            React.createElement('div',{className:'ti'},React.createElement('div',{className:'tca'},CATS[tpl.c]?.l),React.createElement('div',{className:'tn'},tpl.t.replace(/\n/g,' '))),
            React.createElement('button',{className:'tu'},'Usar')
          );}),
          ftpls.length>tplMax&&React.createElement('button',{className:'bg2 more',onClick:()=>setTplMax(n=>n+48)},`Ver más plantillas (${ftpls.length-tplMax})`)
        )
  );
}
