import React from 'react';
import {fdims} from '../lib/helpers.js';
import {PageStatic} from './PageStatic.js';
import {templatePage} from '../lib/layouts.js';
import {loadDesign} from '../lib/storage.js';

// Miniatura real de una página, ajustada a la caja indicada.
export const PageThumb=React.memo(function PageThumb({pg,w,h}){
  const d=fdims(pg.category||'instagram'),z=h?Math.min(w/d.w,h/d.h):w/d.w;
  return React.createElement('div',{className:'thumb',style:{width:Math.round(d.w*z)+'px',height:Math.round(d.h*z)+'px'}},
    React.createElement('div',{style:{width:d.w+'px',height:d.h+'px',transformOrigin:'0 0',transform:`scale(${z})`}},React.createElement(PageStatic,{pg}))
  );
});

export const TplThumb=React.memo(function TplThumb({tpl,w,h}){
  const pg=React.useMemo(()=>templatePage(tpl),[tpl]);
  return React.createElement(PageThumb,{pg,w,h});
});

export const DesignThumb=React.memo(function DesignThumb({id,ts,w,h}){
  const [pg,setPg]=React.useState(null);
  React.useEffect(()=>{let on=true;loadDesign(id).then(d=>{if(on)setPg(d?.pages?.[0]||null);});return()=>{on=false;};},[id,ts]);
  return pg&&React.createElement(PageThumb,{pg,w,h});
});
