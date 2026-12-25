import React from 'react';
import {CLIPS,CLIP_FRAMES} from '../data/styles.js';
import {PRICE_PLANS} from '../data/library.js';

function renderArcText(el,z){
  const txt=el.content||'';const W=el.width*z,H=el.height*z;
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const ctx=cv.getContext('2d');
  ctx.font=`${el.fw||700} ${el.size*z}px ${(el.ff||"'Space Grotesk',sans-serif").replace(/'/g,'')}`;
  ctx.fillStyle=el.color||'#fff';ctx.textAlign='center';ctx.textBaseline='middle';
  const chars=txt.split('');const total=Math.max(chars.length,1);
  const rad=(el.arcR||100)*z;const arcSpan=el.arcSpan||4.4;
  const startA=-(arcSpan/2+Math.PI/2);const angleStep=arcSpan/Math.max(total-1,1);
  const cx=W/2,cy=H/2+(arcSpan<Math.PI?rad*.6:0);
  chars.forEach((ch,i)=>{const a=startA+i*angleStep;const x=cx+rad*Math.cos(a);const y=cy+rad*Math.sin(a);ctx.save();ctx.translate(x,y);ctx.rotate(a+Math.PI/2);ctx.fillText(ch,0,0);ctx.restore();});
  return cv.toDataURL();
}

function renderChart(el,z){
  const W=el.width*z,H=el.height*z;
  const data=el.chartData||[40,75,55,90,65,80];
  const labels=el.chartLabels||['Ene','Feb','Mar','Abr','May','Jun'];
  const color=el.color||'#00A3FF';
  const color2=el.color2||'#00FF88';
  const type=el.chartType||'bar';
  const pad=20*z,bw=(W-pad*2)/data.length-4*z,maxV=Math.max(...data);

  if(type==='bar'){
    return React.createElement('svg',{width:W,height:H,viewBox:`0 0 ${W} ${H}`},
      data.map((v,i)=>{
        const bh=((v/maxV)*(H-pad*2));
        const x=pad+i*(bw+4*z);const y=H-pad-bh;
        return React.createElement('g',{key:i},
          React.createElement('rect',{x,y,width:bw,height:bh,fill:color,rx:3*z,opacity:.9}),
          React.createElement('text',{x:x+bw/2,y:H-4,textAnchor:'middle',fill:'rgba(255,255,255,.5)',fontSize:8*z,fontFamily:'Manrope,sans-serif'},labels[i]),
          React.createElement('text',{x:x+bw/2,y:y-4,textAnchor:'middle',fill:color,fontSize:9*z,fontWeight:'bold',fontFamily:'Manrope,sans-serif'},v+'%')
        );
      })
    );
  }
  if(type==='line'){
    const pts=data.map((v,i)=>`${pad+i*(W-pad*2)/(data.length-1)},${H-pad-(v/maxV)*(H-pad*2)}`).join(' ');
    const fillPts=`${pad},${H-pad} ${pts} ${pad+(data.length-1)*(W-pad*2)/(data.length-1)},${H-pad}`;
    return React.createElement('svg',{width:W,height:H,viewBox:`0 0 ${W} ${H}`},
      React.createElement('defs',null,React.createElement('linearGradient',{id:'lg'+el.id,x1:'0',y1:'0',x2:'0',y2:'1'},React.createElement('stop',{offset:'0%',stopColor:color,stopOpacity:.4}),React.createElement('stop',{offset:'100%',stopColor:color,stopOpacity:.02}))),
      React.createElement('polygon',{points:fillPts,fill:`url(#lg${el.id})`}),
      React.createElement('polyline',{points:pts,fill:'none',stroke:color,strokeWidth:2*z,strokeLinejoin:'round',strokeLinecap:'round'}),
      data.map((v,i)=>{const x=pad+i*(W-pad*2)/(data.length-1);const y=H-pad-(v/maxV)*(H-pad*2);return React.createElement('g',{key:i},React.createElement('circle',{cx:x,cy:y,r:4*z,fill:color}),React.createElement('text',{x,y:y-8*z,textAnchor:'middle',fill:'rgba(255,255,255,.6)',fontSize:8*z,fontFamily:'Manrope,sans-serif'},labels[i]));})
    );
  }
  if(type==='pie'){
    const total=data.reduce((a,b)=>a+b,0);
    const colors=[color,color2,'#8b5cf6','#facc15','#ef4444','#22c55e'];
    let start=0;const cx=W/2,cy=H/2,r=Math.min(W,H)/2-pad/2;
    return React.createElement('svg',{width:W,height:H,viewBox:`0 0 ${W} ${H}`},
      data.map((v,i)=>{
        const pct=v/total;const end=start+pct*2*Math.PI;
        const x1=cx+r*Math.cos(start-Math.PI/2);const y1=cy+r*Math.sin(start-Math.PI/2);
        const x2=cx+r*Math.cos(end-Math.PI/2);const y2=cy+r*Math.sin(end-Math.PI/2);
        const large=pct>.5?1:0;
        const d=`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z`;
        const mid=start+pct*Math.PI;const lx=cx+(r*.65)*Math.cos(mid-Math.PI/2);const ly=cy+(r*.65)*Math.sin(mid-Math.PI/2);
        start=end;
        return React.createElement('g',{key:i},
          React.createElement('path',{d,fill:colors[i%colors.length],stroke:'rgba(6,9,15,.5)',strokeWidth:2*z,opacity:.9}),
          pct>.08&&React.createElement('text',{x:lx,y:ly+3,textAnchor:'middle',fill:'#fff',fontSize:9*z,fontWeight:'bold',fontFamily:'Manrope,sans-serif'},Math.round(pct*100)+'%')
        );
      })
    );
  }
  return null;
}

const HPS=[{id:'nw',xp:0,yp:0,cur:'nwse-resize'},{id:'n',xp:.5,yp:0,cur:'ns-resize'},{id:'ne',xp:1,yp:0,cur:'nesw-resize'},{id:'e',xp:1,yp:.5,cur:'ew-resize'},{id:'se',xp:1,yp:1,cur:'nwse-resize'},{id:'s',xp:.5,yp:1,cur:'ns-resize'},{id:'sw',xp:0,yp:1,cur:'nesw-resize'},{id:'w',xp:0,yp:.5,cur:'ew-resize'}];

export function ElFrame({el,zoom:z,isSel,isMulti,isHov,onPD,onRS,onRot,onDbl}){
  const f=el.fi||{};
  const fs=`brightness(${f.brightness||100}%) contrast(${f.contrast||100}%) saturate(${f.saturation||100}%) blur(${f.blur||0}px)`;
  const animDur=el.animDur||600;const animDelay=el.animDelay||0;
  const animStyle=(el.animation&&el.animation!=='none')?{
    animation:`${el.animation} ${animDur}ms cubic-bezier(.25,.46,.45,.94) ${animDelay}ms ${el.animIter||1} ${el.animDir||'normal'} both`,
  }:{};
  const s={position:'absolute',left:el.x*z+'px',top:el.y*z+'px',width:el.width*z+'px',height:el.height*z+'px',transform:`rotate(${el.rotation||0}deg) scaleX(${el.flipX?-1:1}) scaleY(${el.flipY?-1:1})`,transformOrigin:'center center',visibility:el.visible===false?'hidden':'visible',opacity:el.opacity!==undefined?el.opacity:1,mixBlendMode:el.blend||'normal'};
  let inner=null;
  if(el.type==='text'&&el.arc){
    inner=React.createElement('img',{src:renderArcText(el,Math.max(z*3,2)),alt:el.content,draggable:false,style:{width:'100%',height:'100%',display:'block'}});
  }else if(el.type==='text'){
    const jc=el.ta==='left'?'flex-start':el.ta==='right'?'flex-end':'center';
    inner=React.createElement('div',{style:{width:'100%',height:'100%',display:'flex',alignItems:'center',justifyContent:jc,whiteSpace:'pre-wrap',wordBreak:'break-word',color:el.color,fontSize:(el.autoSize?`clamp(8px,${el.size*z}px,${el.size*z*2}px)`:el.size*z+'px'),fontWeight:el.fw||'400',fontStyle:el.fs||'normal',fontFamily:el.ff||"'Manrope',sans-serif",textAlign:el.ta||'center',lineHeight:el.lh||'normal',textShadow:el.ts||'none',textDecoration:el.td||'none',textDecorationLine:(el.deco||'none'),textTransform:el.tt||'none',WebkitTextStroke:el.stroke||'0px transparent',letterSpacing:el.ls||'normal',backgroundColor:el.highlight&&el.hlColor?el.hlColor:'transparent',padding:`0 ${(el.highlight?4:5)*z}px`}},el.content);
  }else if(el.type==='shape'){
    const gradBg=el.fillType==='gradient'?`linear-gradient(135deg,${el.gradStart||'#00A3FF'},${el.gradEnd||'#00FF88'})`:undefined;const ss={background:gradBg||el.color||'#00A3FF',width:'100%',height:'100%',boxShadow:el.bs||'none',filter:fs};
    if(CLIPS[el.shape]){ss.clipPath=CLIPS[el.shape];ss.WebkitClipPath=CLIPS[el.shape];}
    else ss.borderRadius=el.radius!=null?el.radius:(el.shape==='circle'?'50%':'8px');
    if(el.borderW&&el.borderW>0)ss.outline=`${el.borderW}px solid ${el.borderC||'#fff'}`;if(el.shOn)ss.boxShadow=`${el.shX||2}px ${el.shY||2}px ${el.shB||8}px ${el.shC||'rgba(0,0,0,.7)'}`;if(el.glowColor)ss.boxShadow=(ss.boxShadow||'')+` 0 0 20px ${el.glowColor}`;if(el.bgBlur)ss.backdropFilter=`blur(${el.bgBlur}px)`;
    inner=React.createElement('div',{style:ss});
  }else if(el.type==='image'&&CLIP_FRAMES[el.mask]){
    const c=CLIP_FRAMES[el.mask];
    inner=React.createElement('div',{style:{width:'100%',height:'100%',clipPath:c,WebkitClipPath:c}},React.createElement('img',{src:el.src,draggable:false,style:{width:'100%',height:'100%',objectFit:el.of||'cover',filter:fs,display:'block'}}));
  }else if(el.type==='image'){
    const img=React.createElement('img',{src:el.src,draggable:false,style:{width:'100%',height:'100%',objectFit:el.of||'cover',borderRadius:el.radius||'0px',filter:fs,display:'block'}});
    inner=el.vignette?React.createElement('div',{style:{position:'relative',width:'100%',height:'100%',overflow:'hidden',borderRadius:el.radius||'0px'}},img,React.createElement('div',{style:{position:'absolute',inset:0,background:`radial-gradient(ellipse at center,transparent 45%,rgba(0,0,0,${el.vignette/100}) 100%)`}})):img;
  }else if(el.type==='video'){
    inner=React.createElement('div',{style:{width:'100%',height:'100%',background:'#000',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:8*z+'px',color:'rgba(255,255,255,.5)',fontFamily:"'Manrope',sans-serif",position:'relative',overflow:'hidden'}},
      el.poster&&React.createElement('img',{src:el.poster,style:{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',opacity:.5}}),
      React.createElement('div',{style:{position:'relative',zIndex:1,textAlign:'center'}},
        React.createElement('div',{style:{width:Math.round(44*z)+'px',height:Math.round(44*z)+'px',borderRadius:'50%',background:'rgba(255,255,255,.15)',border:'2px solid rgba(255,255,255,.4)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto',marginBottom:6*z+'px'}}),
        React.createElement('div',{style:{fontSize:10*z+'px',fontWeight:700,letterSpacing:'.08em',textTransform:'uppercase'}},el.label||'VIDEO'),
        el.dur&&React.createElement('div',{style:{fontSize:9*z+'px',opacity:.6}},el.dur)
      )
    );
  }else if(el.type==='chart'){
    inner=React.createElement('div',{style:{width:'100%',height:'100%',background:'rgba(13,21,38,.6)',borderRadius:'8px',padding:'6px',border:'1px solid rgba(255,255,255,.08)'}},
      React.createElement('div',{style:{fontSize:9*z+'px',fontWeight:700,color:'var(--mu)',marginBottom:4*z+'px',fontFamily:"'Manrope',sans-serif",textTransform:'uppercase',letterSpacing:'.08em'}},el.title||'Gráfico'),
      renderChart(el,z)
    );
  }else if(el.type==='icon'){
    inner=React.createElement('div',{style:{width:'100%',height:'100%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:Math.round(Math.min(el.width,el.height)*z*.7)+'px',lineHeight:1,userSelect:'none'}},el.emoji||'⭐');
  }else if(el.type==='qr'){
    inner=React.createElement('img',{src:el.src,style:{width:'100%',height:'100%',imageRendering:'pixelated'},draggable:false});
  }else if(el.type==='collage'){
    const photos=el.photos||[];const cols=el.cols||2;const gp=(el.gap||4)*z;
    inner=React.createElement('div',{style:{width:'100%',height:'100%',display:'grid',gridTemplateColumns:`repeat(${cols},1fr)`,gap:gp+'px'}},photos.map((url,i)=>React.createElement('img',{key:i,src:url,style:{width:'100%',height:'100%',objectFit:'cover',display:'block',borderRadius:(el.radius||'4px')}})));
  }else if(el.type==='arrow'){
    const W=el.width*z,H=el.height*z;
    inner=React.createElement('svg',{viewBox:`0 0 ${W} ${H}`,width:W,height:H,style:{overflow:'visible'}},React.createElement('defs',null,React.createElement('marker',{id:'arr'+el.id,markerWidth:'10',markerHeight:'7',refX:'10',refY:'3.5',orient:'auto'},React.createElement('polygon',{points:'0 0, 10 3.5, 0 7',fill:el.color||'#00A3FF'}))),React.createElement('line',{x1:'0',y1:H/2,x2:W,y2:H/2,stroke:el.color||'#00A3FF',strokeWidth:(el.arrowW||3)*z,markerEnd:`url(#arr${el.id})`}));
  }else if(el.type==='price'){
    const plan=el.plan||PRICE_PLANS[0];
    inner=React.createElement('div',{style:{width:'100%',height:'100%',background:plan.highlight?`linear-gradient(135deg,${plan.color}22,${plan.color}11)`:'rgba(255,255,255,.04)',border:`2px solid ${plan.highlight?plan.color:'rgba(255,255,255,.12)'}`,borderRadius:el.radius||'12px',padding:`${10*z}px`,display:'flex',flexDirection:'column',gap:`${6*z}px`,fontFamily:"'Manrope',sans-serif",overflow:'hidden',boxShadow:plan.highlight?`0 0 ${24*z}px ${plan.color}44`:'none'}},
      plan.highlight&&React.createElement('div',{style:{background:plan.color,color:'#020B14',fontSize:9*z+'px',fontWeight:800,padding:`${2*z}px ${8*z}px`,borderRadius:'999px',alignSelf:'flex-start',letterSpacing:'.06em',textTransform:'uppercase'}},'⭐ Popular'),
      React.createElement('div',{style:{fontSize:13*z+'px',fontWeight:700,color:'#fff'}},plan.title),
      React.createElement('div',{style:{display:'flex',alignItems:'baseline',gap:3*z+'px'}},React.createElement('span',{style:{fontSize:26*z+'px',fontWeight:800,color:plan.color}},plan.price),React.createElement('span',{style:{fontSize:10*z+'px',color:'rgba(255,255,255,.5)'}},plan.period)),
      React.createElement('div',{style:{flex:1,display:'flex',flexDirection:'column',gap:4*z+'px'}},(plan.features||[]).map((f,i)=>React.createElement('div',{key:i,style:{display:'flex',alignItems:'center',gap:5*z+'px',fontSize:10*z+'px',color:'rgba(255,255,255,.75)'}},React.createElement('span',{style:{color:plan.color}},'✓'),f)))
    );
  }else if(el.type==='timer'){
    const now=Date.now();const diff=Math.max(0,Math.floor(((el.targetMs||now+3600000)-now)/1000));
    const h=Math.floor(diff/3600);const m=Math.floor((diff%3600)/60);const s=diff%60;
    const fmt=n=>String(n).padStart(2,'0');
    inner=React.createElement('div',{style:{width:'100%',height:'100%',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:4*z+'px',fontFamily:"'Space Grotesk',sans-serif"}},
      React.createElement('div',{style:{display:'flex',alignItems:'center',gap:8*z+'px'}},
        React.createElement('div',{style:{textAlign:'center'}},React.createElement('div',{style:{fontSize:el.size*z+'px',fontWeight:800,color:el.color||'#00FF88',lineHeight:1}},fmt(h)),React.createElement('div',{style:{fontSize:8*z+'px',color:'rgba(255,255,255,.5)',fontWeight:600,letterSpacing:'.1em'}},'HRS')),
        React.createElement('div',{style:{fontSize:el.size*z+'px',fontWeight:800,color:el.color||'#00FF88',opacity:.5}},':'),
        React.createElement('div',{style:{textAlign:'center'}},React.createElement('div',{style:{fontSize:el.size*z+'px',fontWeight:800,color:el.color||'#00FF88',lineHeight:1}},fmt(m)),React.createElement('div',{style:{fontSize:8*z+'px',color:'rgba(255,255,255,.5)',fontWeight:600,letterSpacing:'.1em'}},'MIN')),
        React.createElement('div',{style:{fontSize:el.size*z+'px',fontWeight:800,color:el.color||'#00FF88',opacity:.5}},':'),
        React.createElement('div',{style:{textAlign:'center'}},React.createElement('div',{style:{fontSize:el.size*z+'px',fontWeight:800,color:el.color||'#00FF88',lineHeight:1}},fmt(s)),React.createElement('div',{style:{fontSize:8*z+'px',color:'rgba(255,255,255,.5)',fontWeight:600,letterSpacing:'.1em'}},'SEG'))
      ),
      el.label&&React.createElement('div',{style:{fontSize:10*z+'px',color:'rgba(255,255,255,.6)',fontWeight:600,letterSpacing:'.08em',textTransform:'uppercase'}},el.label)
    );  }else if(el.type==='progress'){
    const pct=Math.min(100,Math.max(0,el.pct||75));
    inner=React.createElement('div',{style:{width:'100%',height:'100%',display:'flex',flexDirection:'column',justifyContent:'center',gap:6*z+'px',padding:`0 ${4*z}px`}},
      el.label&&React.createElement('div',{style:{display:'flex',justifyContent:'space-between',alignItems:'center'}},
        React.createElement('span',{style:{fontSize:11*z+'px',fontWeight:700,color:'#fff',fontFamily:"'Manrope',sans-serif"}},el.label),
        React.createElement('span',{style:{fontSize:11*z+'px',fontWeight:800,color:el.color||'#00FF88',fontFamily:"'Space Grotesk',sans-serif"}},pct+'%')
      ),
      React.createElement('div',{style:{width:'100%',height:Math.max(6,el.barH||10)*z+'px',background:'rgba(255,255,255,.1)',borderRadius:'999px',overflow:'hidden'}},
        React.createElement('div',{style:{height:'100%',width:pct+'%',background:el.color||'#00FF88',borderRadius:'999px',transition:'width .4s',boxShadow:`0 0 ${8*z}px ${el.color||'#00FF88'}66`}})
      )
    );
  }  
  return React.createElement('div',{className:'el'+(isSel||isMulti?' sel':'')+(!isSel&&!isMulti&&isHov?' hov':'')+(el.locked?' lk':''),style:s,onPointerDown:el.locked?undefined:onPD,onDoubleClick:el.type==='text'?onDbl:undefined},
    el.animation&&el.animation!=='none'?React.createElement('div',{className:'anim',style:{width:'100%',height:'100%',...animStyle}},inner):inner,
    el.locked&&isSel&&React.createElement('div',{style:{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-50%)',color:'rgba(255,255,255,.6)',fontSize:'18px',pointerEvents:'none'}},React.createElement('i',{className:'fas fa-lock'})),
    !el.locked&&isSel&&HPS.map(h=>React.createElement('div',{key:h.id,className:'rh',style:{left:(h.xp*100)+'%',top:(h.yp*100)+'%',transform:'translate(-50%,-50%)',cursor:h.cur,position:'absolute'},onPointerDown:e=>{e.stopPropagation();onRS(e,h.id);}})),
    !el.locked&&isSel&&React.createElement('div',{className:'rth',onPointerDown:e=>{e.stopPropagation();onRot(e);}},React.createElement('i',{className:'fas fa-rotate-right',style:{fontSize:'9px',color:'var(--ac)'}}))
  );
}
