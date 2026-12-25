import {patchRich} from './rich.js';
import {contrast,parseColor,readable,vivid} from './color.js';

const solid=bg=>/#[0-9a-f]{3,8}/i.exec(bg)?.[0]||'#020B14';
const inside=(t,s)=>{const x=t.x+t.width/2,y=t.y+t.height/2;return x>=s.x&&x<=s.x+s.width&&y>=s.y&&y<=s.y+s.height;};

// Cambia los colores de una página y mantiene cada texto legible sobre lo que tiene detrás.
export function applyScheme(pg,s){
  const count={};
  for(const e of pg.elements)if(e.color&&vivid(e.color))count[e.color]=(count[e.color]||0)+1;
  const main=Object.keys(count).sort((a,b)=>count[b]-count[a])[0];
  const accent=c=>c===main?s.ac:s.ac2;
  const done=[];
  for(const e of pg.elements){
    if(e.type==='text'){
      const under=done.findLast(d=>d.type==='shape'&&(d.opacity??1)*parseColor(d.color).a>.6&&inside(e,d));
      const bg=under?under.color:solid(s.bg),want=e.color&&vivid(e.color)?accent(e.color):s.tx;
      done.push({...e,...patchRich(e,{color:want!==s.tx&&contrast(want,bg)>=2.6?want:readable(bg,s.tx)})});
    }else if(e.type==='price')done.push({...e,plan:{...e.plan,color:s.ac}});
    else if(e.type==='table')done.push({...e,color:s.ac,color2:readable(solid(s.bg),s.tx)});
    else if(e.color&&vivid(e.color))done.push({...e,...(e.type==='chart'&&e.plain?{textC:readable(solid(s.bg),s.tx)}:{}),color:accent(e.color),...(e.color2?{color2:s.ac2}:{}),...(e.fillType==='gradient'?{gradStart:s.ac,gradEnd:s.ac2}:{})});
    else done.push(e);
  }
  return{...pg,...(pg.master?{master:{...pg.master,color:readable(solid(s.bg),s.tx)}}:{}),background:s.bg,backgroundType:'solid',elements:done};
}
