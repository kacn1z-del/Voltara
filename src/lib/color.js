let ctx;
// Cualquier color CSS → {r,g,b,a}
export function parseColor(c){
  ctx??=Object.assign(document.createElement('canvas'),{width:1,height:1}).getContext('2d',{willReadFrequently:true});
  ctx.clearRect(0,0,1,1);ctx.fillStyle='#000';ctx.fillStyle=c||'#000';ctx.fillRect(0,0,1,1);
  const [r,g,b,a]=ctx.getImageData(0,0,1,1).data;return{r,g,b,a:a/255};
}
export const hex=({r,g,b})=>[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase();
const lin=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4;};
const lum=c=>.2126*lin(c.r)+.7152*lin(c.g)+.0722*lin(c.b);
export const contrast=(a,b)=>{const [x,y]=[lum(parseColor(a)),lum(parseColor(b))].sort((p,q)=>q-p);return(x+.05)/(y+.05);};
export const vivid=c=>{const {r,g,b}=parseColor(c),mx=Math.max(r,g,b),mn=Math.min(r,g,b);return mx>70&&(mx-mn)/mx>.35;};
export const readable=(bg,...options)=>options.find(c=>contrast(c,bg)>=4)||(contrast('#ffffff',bg)>contrast('#0b1220',bg)?'#ffffff':'#0b1220');
