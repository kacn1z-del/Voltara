import React,{useEffect,useRef} from 'react';

// Lápiz y puntero sobre la diapositiva. Los trazos se guardan por página mientras dura la presentación.
export function Ink({tool,w,h,strokes,onChange}){
  const cv=useRef(null),cur=useRef(null),dot=useRef(null);
  const draw=()=>{
    const c=cv.current;if(!c)return;const x=c.getContext('2d');x.clearRect(0,0,w,h);x.lineCap=x.lineJoin='round';x.strokeStyle='#ff3b30';x.lineWidth=Math.max(3,w/220);
    for(const s of [...strokes,...(cur.current?[cur.current]:[])]){x.beginPath();s.forEach(([a,b],i)=>i?x.lineTo(a*w,b*h):x.moveTo(a*w,b*h));x.stroke();}
  };
  useEffect(draw);
  const at=e=>{const r=cv.current.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];};
  return React.createElement('div',{style:{position:'absolute',inset:0,pointerEvents:tool?'auto':'none',touchAction:'none',cursor:tool==='laser'?'none':'crosshair'},onClick:e=>tool&&e.stopPropagation(),
    onPointerDown:e=>{if(tool==='pen'){e.currentTarget.setPointerCapture(e.pointerId);cur.current=[at(e)];draw();}},
    onPointerMove:e=>{const p=at(e);if(tool==='laser'&&dot.current)dot.current.style.cssText+=`;display:block;left:${p[0]*100}%;top:${p[1]*100}%`;if(cur.current){cur.current.push(p);draw();}},
    onPointerUp:()=>{if(cur.current){const s=cur.current;cur.current=null;onChange([...strokes,s]);}},
    onPointerLeave:()=>{if(dot.current)dot.current.style.display='none';}},
    React.createElement('canvas',{ref:cv,width:Math.round(w),height:Math.round(h),style:{width:'100%',height:'100%',display:'block'}}),
    tool==='laser'&&React.createElement('div',{ref:dot,style:{display:'none',position:'absolute',width:'18px',height:'18px',margin:'-9px 0 0 -9px',borderRadius:'50%',background:'#ff2d20',boxShadow:'0 0 18px 6px rgba(255,45,32,.6)',pointerEvents:'none'}})
  );
}
