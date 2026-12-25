import {CATS,FMT} from '../data/formats.js';

export const uid=()=>Date.now()+Math.random();

export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

export const fdims=cat=>{const k=(CATS[cat]&&CATS[cat].f)||'square';return FMT[k]||FMT.square;};

// Medidas de una página: propias (PowerPoint importado, tamaño personalizado) o las de su formato.
export const pdims=pg=>pg?.size?.w?pg.size:fdims(pg?.category||'instagram');

export const isLight=bg=>{if(!bg)return false;return /fff|faf|fef|fee|candy|dbeafe/.test(bg)&&!/020B14|0b0e|1a1f/.test(bg);};

export const svgUrl=svg=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(/\sxmlns=/.test(svg)?svg:svg.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'));
