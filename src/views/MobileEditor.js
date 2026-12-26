import React from 'react';
import {EDITOR_TABS,exportOptions} from './editorOptions.js';
import {setKeyboard} from '../components/IndKeyboard.js';
import {LeftContent} from './LeftPanel.js';
import {PropsPanel} from './PropsPanel.js';

const h=React.createElement;
const ico=i=>h('i',{className:'fas '+i});
const btn=(i,label,onClick,o={})=>h('button',{key:label,'aria-label':label,className:'mbtn'+(o.on?' on':'')+(o.danger?' dn':''),disabled:o.disabled,onClick},o.img?h('img',{src:o.img,alt:'',className:'mface'}):ico(i),o.text&&h('span',null,label));

export function MobileTop(ed){
  const {setView,undo,redo,hist,fut,sheet,setSheet}=ed;
  return h('div',{className:'mtop'},
    btn('fa-chevron-left','Inicio',()=>setView('home')),
    h('div',{style:{flex:1}}),
    btn('fa-rotate-left','Deshacer',undo,{disabled:!hist.length}),
    btn('fa-rotate-right','Rehacer',redo,{disabled:!fut.length}),
    btn('fa-ellipsis','Más opciones',()=>setSheet(sheet==='more'?null:'more'),{on:sheet==='more'}),
    h('button',{className:'bp',style:{padding:'9px 14px'},onClick:()=>setSheet(sheet==='export'?null:'export')},ico('fa-arrow-up-from-bracket'),'Exportar')
  );
}

const list=(items,close)=>h('div',{className:'mlist'},items.filter(Boolean).map(it=>h('button',{key:it.l,className:it.dn?'dn':'',onClick:()=>{close();it.fn();}},ico(it.i),it.l)));

function moreOptions(ed){
  const {pname,setPname,save,saveProject,setShareM,setMockupM,setView,setCanvasResizeM,setMrM,setVersionM,grid,setGrid,snapGrid,setSnapGrid,setSheet,pages,pIdx,dupPg,delPg,setSlideM,pasteE,page,updP}=ed;
  return h(React.Fragment,null,
    h('label',{className:'mname'},'Nombre del diseño',h('input',{className:'ri',value:pname,onChange:e=>setPname(e.target.value),onBlur:()=>save('✓ Nombre guardado')})),
    list([
      {i:'fa-floppy-disk',l:'Guardar',fn:saveProject},{i:'fa-share-nodes',l:'Compartir',fn:()=>setShareM(true)},
      {i:'fa-display',l:'Presentar',fn:()=>setView('present')},{i:'fa-mobile-screen',l:'Vista previa',fn:()=>setMockupM(true)},
      {i:'fa-crop',l:'Cambiar tamaño',fn:()=>setCanvasResizeM(true)},{i:'fa-wand-magic-sparkles',l:'Magic Resize',fn:()=>setMrM(true)},
      {i:'fa-table-cells-large',l:'Ordenar páginas',fn:()=>setSlideM('sort')},{i:'fa-list-ol',l:'Logo, pie y número',fn:()=>setSlideM('master')},{i:'fa-note-sticky',l:'Notas',fn:()=>{const t=prompt('Notas de esta página (solo las ves vos):',page.notes||'');if(t!==null)updP(p=>({...p,notes:t}));}},{i:'fa-paste',l:'Pegar elemento',fn:pasteE},
      {i:'fa-clone',l:'Duplicar página',fn:()=>dupPg(pIdx)},pages.length>1&&{i:'fa-trash',l:'Eliminar página',dn:true,fn:()=>delPg(pIdx)},
      {i:'fa-clock-rotate-left',l:'Versiones',fn:()=>setVersionM(true)},{i:'fa-layer-group',l:'Plantillas',fn:()=>setView('library')},
      {i:'fa-hashtag',l:grid?'Ocultar grilla':'Ver grilla',fn:()=>setGrid(g=>!g)},{i:'fa-magnet',l:snapGrid?'Soltar de grilla':'Ajustar a grilla',fn:()=>setSnapGrid(s=>!s)},
    ],()=>setSheet(null)));
}

export function MobileBottom(ed){
  const {sheet,setSheet,ltab,setLtab,sel,setSel,selEl,setEtxt,setEtxtV,dupE,delE,mvZ,togLock,ungroup,copyE}=ed;
  const titles={tool:EDITOR_TABS.find(t=>t.id===ltab)?.l,props:'Estilo',more:'Opciones',export:'Exportar'};
  const open=sheet&&(sheet!=='props'||selEl);
  return h(React.Fragment,null,
    open&&h('div',{className:'sheet'+(sheet==='more'||sheet==='export'?' auto':'')},
      h('div',{className:'sheeth'},h('span',null,titles[sheet]),btn('fa-xmark','Cerrar panel',()=>setSheet(null))),
      h('div',{className:'sheetb',key:sheet+ltab+(sheet==='props'?sel:'')},
        sheet==='tool'?LeftContent(ed):sheet==='props'?PropsPanel(ed):sheet==='export'?list(exportOptions(ed),()=>setSheet(null)):moreOptions(ed))
    ),
    selEl?h('div',{className:'mbar',key:'sel'},
        btn('fa-check','Listo',()=>{setSel(null);setSheet(null);},{text:true}),
        selEl.type==='text'&&!selEl.locked&&btn('fa-pen','Editar',()=>{setEtxt(sel);setEtxtV(selEl.content);},{text:true}),
        selEl.type==='text'&&!selEl.locked&&btn('fa-wand-magic-sparkles','Sibö',()=>{setLtab('ai');setSheet(sheet==='tool'?null:'tool');},{text:true,on:sheet==='tool',img:EDITOR_TABS[0].img}),
        selEl.type==='text'&&!selEl.locked&&btn('fa-globe','Indígena',()=>{setKeyboard(true);setEtxt(sel);setEtxtV(selEl.content);},{text:true}),
        btn('fa-sliders','Estilo',()=>setSheet(sheet==='props'?null:'props'),{text:true,on:sheet==='props'}),
        btn('fa-clone','Duplicar',()=>dupE(sel),{text:true}),
        btn('fa-copy','Copiar',copyE,{text:true}),
        btn('fa-trash','Eliminar',()=>delE(sel),{text:true,danger:true}),
        selEl.group&&btn('fa-object-ungroup','Separar',()=>ungroup(selEl.group),{text:true}),
        btn('fa-angle-up','Subir',()=>mvZ(sel,'up'),{text:true}),
        btn('fa-angle-down','Bajar',()=>mvZ(sel,'dn'),{text:true}),
        btn(selEl.locked?'fa-unlock':'fa-lock',selEl.locked?'Liberar':'Bloquear',()=>togLock(sel),{text:true}))
      :h('div',{className:'mbar',key:'tabs'},EDITOR_TABS.map(t=>{const on=sheet==='tool'&&ltab===t.id;return btn(t.i,t.l,()=>{setLtab(t.id);setSheet(on?null:'tool');},{text:true,on,img:t.img});}))
  );
}
