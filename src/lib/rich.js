// Al editar el texto, cada línea conserva su estilo; las que cambian toman el de su primer tramo.
function relines(rich,content){
  const old=rich.map(l=>l.r.map(r=>r.t).join('')),next=content.split('\n');let a=0,b=0;
  while(a<next.length&&a<old.length&&next[a]===old[a])a++;
  while(b<next.length-a&&b<old.length-a&&next[next.length-1-b]===old[old.length-1-b])b++;
  return next.map((t,i)=>{if(i<a)return rich[i];if(i>=next.length-b)return rich[old.length-(next.length-i)];const src=rich[Math.min(i,Math.max(a,old.length-b-1),rich.length-1)];return{...src,r:[{...(src.r.find(r=>r.t.trim())||src.r[0]||{}),t}]};});
}
// Al cambiar una propiedad de todo el texto, se quita de los tramos para que se note.
export function patchRich(el,u){
  if(!el.rich)return u;
  if('content' in u&&u.content!==el.content)return{...u,rich:relines(el.rich,u.content)};
  const drop=[['color','c'],['fw','b'],['fs','i'],['td','u']].filter(([k])=>k in u).map(x=>x[1]),line=[['ta','al'],['list','li']].filter(([k])=>k in u);
  if(!drop.length&&!line.length)return u;
  return{...u,rich:el.rich.map(l=>{const o={...l};for(const [k,p] of line)o[p]=k==='list'?u.list:undefined;o.r=l.r.map(r=>{const q={...r};drop.forEach(d=>delete q[d]);return q;});return o;})};
}
export const replaceRich=(rich,a,b)=>rich?.map(l=>({...l,r:l.r.map(r=>({...r,t:r.t.replaceAll(a,b)}))}));
export const richText=rich=>rich.map(l=>l.r.map(r=>r.t).join('')).join('\n');
export const cleanRich=v=>[].concat(v).slice(0,400).map(l=>({...(['left','center','right'].includes(l?.al)?{al:l.al}:{}),...(['bullet','number'].includes(l?.li)?{li:l.li}:{}),lv:Math.min(8,Math.max(0,+l?.lv||0)),...(+l?.g>0?{g:Math.min(5,+l.g)}:{}),r:[].concat(l?.r||[]).slice(0,200).map(r=>({t:String(r?.t??''),...(typeof r?.c==='string'?{c:r.c}:{}),...(typeof r?.b==='boolean'?{b:r.b}:{}),...(typeof r?.i==='boolean'?{i:r.i}:{}),...(r?.u?{u:true}:{}),...(+r?.s>0?{s:+r.s}:{})}))}));
