import {CATS,FMT} from '../data/formats.js';

export const uid=()=>Date.now()+Math.random();

export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

export const fdims=cat=>{const k=(CATS[cat]&&CATS[cat].f)||'square';return FMT[k]||FMT.square;};

export const isLight=bg=>{if(!bg)return false;return /fff|faf|fef|fee|candy|dbeafe/.test(bg)&&!/020B14|0b0e|1a1f/.test(bg);};

export const svgUrl=svg=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(/\sxmlns=/.test(svg)?svg:svg.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'));

export function buildEls(cat,title,sub,accent,tc,bt){
  const d=fdims(cat),sh='2px 2px 10px rgba(0,0,0,.95)';
  const ts=Math.max(24,Math.round(d.w*.07)),ss=Math.max(13,Math.round(d.w*.028));
  const tw=Math.round(d.w*.78),tx=Math.round((d.w-tw)/2),ty=Math.round(d.h*.26),th=Math.max(Math.round(d.h*.2),ts*2.6);
  const base={rotation:0,opacity:1,animation:'none',visible:true,locked:false,fi:{brightness:100,contrast:100,saturation:100,blur:0}};
  // Badge pill (accent top)
  const bw=Math.round(d.w*.28),bh=Math.max(16,Math.round(d.h*.04));
  const els=[
    // Top accent badge
    {id:uid(),type:'shape',shape:'rect',x:Math.round((d.w-bw)/2),y:Math.round(d.h*.14),width:bw,height:bh,color:accent,radius:'999px',opacity:.9,...base},
    // Category label inside badge
    {id:uid(),type:'text',content:(cat==='instagram'?'INSTAGRAM':cat==='pres'?'PRESENTACIÓN':cat==='card'?'TARJETA':cat==='web'?'WEB DESIGN':cat==='linkedin'?'LINKEDIN':cat.toUpperCase()),x:Math.round((d.w-bw)/2),y:Math.round(d.h*.14),width:bw,height:bh,size:Math.max(9,Math.round(d.w*.016)),color:'#020B14',fw:'800',fs:'normal',ff:"'Manrope',sans-serif",ta:'center',ts:'none',lh:'1',opacity:1,...base},
    // Main title
    {id:uid(),type:'text',content:title,x:tx,y:ty,width:tw,height:th,size:ts,color:'#ffffff',fw:'700',fs:'normal',ff:"'Space Grotesk',sans-serif",ta:'center',ts:sh,lh:'1.05',...base},
    // Accent divider
    {id:uid(),type:'shape',shape:'rect',x:Math.round((d.w-Math.round(d.w*.12))/2),y:ty+th+Math.round(d.h*.015),width:Math.round(d.w*.12),height:Math.max(2,Math.round(d.h*.005)),color:accent,radius:'2px',opacity:.8,...base}
  ];
  if(sub)els.push({id:uid(),type:'text',content:sub,x:tx,y:ty+th+Math.round(d.h*.05),width:tw,height:Math.max(40,ss*3),size:ss,color:'rgba(255,255,255,.75)',fw:'400',fs:'normal',ff:"'Manrope',sans-serif",ta:'center',ts:'none',lh:'1.6',opacity:1,...base});
  // Corner accent dot
  els.push({id:uid(),type:'shape',shape:'circle',x:Math.round(d.w*.05),y:Math.round(d.h*.78),width:Math.round(d.w*.06),height:Math.round(d.w*.06),color:accent,opacity:.25,...base});
  els.push({id:uid(),type:'shape',shape:'circle',x:Math.round(d.w*.84),y:Math.round(d.h*.12),width:Math.round(d.w*.04),height:Math.round(d.w*.04),color:accent,opacity:.15,...base});
  return els;
}
