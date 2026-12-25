import React from 'react';

const h=React.createElement;
const nice=m=>{if(!(m>0))return 1;const p=10**Math.floor(Math.log10(m)),n=[1,1.5,2,2.5,3,4,5,6,8,10].find(x=>x*p>=m);return n*p;};
const fmt=(v,u)=>(u==='₡'||u==='$'?u:'')+(+(+v).toFixed(2)).toLocaleString('es-CR')+(u&&u!=='₡'&&u!=='$'?u:'');
export const chartColors=el=>[el.color||'#00A3FF',el.color2||'#00FF88','#8b5cf6','#facc15','#ef4444','#22c55e','#f97316','#14b8a6'];

export function Chart({el}){
  const W=el.width,H=el.height,data=el.chartData?.length?el.chartData:[0],labels=el.chartLabels||[],type=el.chartType||'bar',tx=el.textC||'#ffffff',u=el.unit||'';
  const f=Math.max(8,Math.min(W/26,H/15)),p=f*1.1,top=(el.title?f*2.9:f*1.4)+(el.chartSeries?.length&&el.chartType!=='pie'&&el.chartType!=='donut'?f*1.7:0),cols=chartColors(el),pieLike=type==='pie'||type==='donut',all=[{name:el.seriesName||'Serie 1',color:cols[0],data},...(pieLike?[]:el.chartSeries||[])],multi=all.length>1,S=all.length,n=Math.max(...all.map(s=>s.data.length)),max=nice(Math.max(...all.flatMap(s=>s.data)));
  const t=(s,x,y,o={})=>h('text',{key:'t'+x+'_'+y+s,x,y,fontSize:f,fill:tx,textAnchor:'middle',fontFamily:"'Manrope',Arial,sans-serif",fontWeight:600,...o},s);
  const cut=(s,w)=>{const k=Math.max(2,Math.floor(w/(f*.56)));return String(s??'').length>k?String(s).slice(0,k-1)+'…':s;};
  let body;
  if(type==='pie'||type==='donut'){
    const sum=data.reduce((a,b)=>a+b,0)||1,wide=W>H*1.15,r=Math.max(4,Math.min((wide?W*.52:W)-p*2,H-top-p-(wide?0:f*3))/2),cx=wide?p+r:W/2,cy=top+r,at=(a,q=r)=>[cx+q*Math.sin(a),cy-q*Math.cos(a)];let a=0;
    body=data.map((v,i)=>{const s=v/sum,b=a+s*2*Math.PI,[x1,y1]=at(a),[x2,y2]=at(b),[lx,ly]=at((a+b)/2,r*(type==='donut'?.78:.64));a=b;
      return h('g',{key:i},s>=.9999?h('circle',{cx,cy,r,fill:cols[i%8]}):h('path',{d:`M${cx} ${cy}L${x1} ${y1}A${r} ${r} 0 ${s>.5?1:0} 1 ${x2} ${y2}Z`,fill:cols[i%8]}),s>.06&&t(Math.round(s*100)+'%',lx,ly+f*.35,{fill:'#fff',fontWeight:800,stroke:'rgba(0,0,0,.35)',strokeWidth:f*.12,paintOrder:'stroke'}),
        wide?h('g',null,h('rect',{x:W*.6,y:top+i*f*1.6,width:f*.8,height:f*.8,rx:f*.2,fill:cols[i%8]}),t(cut(labels[i],W*.34),W*.6+f*1.3,top+i*f*1.6+f*.75,{textAnchor:'start'})):null);});
    if(type==='donut')body.push(h('mask',{key:'m',id:'dm'+el.id},h('rect',{width:W,height:H,fill:'#fff'}),h('circle',{cx,cy,r:r*.56,fill:'#000'})));
    if(type==='donut')body=[body.pop(),h('g',{key:'g',mask:`url(#dm${el.id})`},body)];
    if(!wide)body.push(h('g',{key:'l'},data.slice(0,4).map((_,i)=>{const w=(W-p*2)/Math.min(4,n);return h('g',{key:i},h('rect',{x:p+i*w,y:H-f*1.9,width:f*.8,height:f*.8,rx:f*.2,fill:cols[i%8]}),t(cut(labels[i],w-f*1.6),p+i*w+f*1.1,H-f*1.2,{textAnchor:'start'}));})));
  }else if(type==='hbar'){
    const x0=p+Math.min(W*.28,Math.max(...Array.from({length:n},(_,i)=>String(labels[i]??'').length))*f*.58+f*.6),bw=W-x0-p-f*3.4,rh=(H-top-p)/n,bh=rh*.72/S;
    body=Array.from({length:n},(_,i)=>{const y=top+i*rh;return h('g',{key:i},t(cut(labels[i],x0-p),x0-f*.6,y+rh/2+f*.35,{textAnchor:'end'}),all.map((s,k)=>{const v=s.data[i]||0,w=Math.max(0,v/max*bw),yy=y+rh*.14+k*bh;return h('g',{key:k},h('rect',{x:x0,y:yy,width:w,height:bh*.92,rx:Math.min(f*.3,bh*.2),fill:s.color}),bh>f*.8&&t(fmt(v,u),x0+w+f*.5,yy+bh/2+f*.35,{textAnchor:'start',fontWeight:800}));}));});
  }else{
    const ax=Math.max(...[0,.5,1].map(k=>fmt(max*k,u).length))*f*.55+f*.7,x0=p+ax,x1=W-p,y1=H-f*2.3,hh=y1-top,cw=(x1-x0)/n,X=i=>x0+cw*(i+.5),Y=v=>y1-v/max*hh,bw=cw*.68/S;
    const grid=[0,.25,.5,.75,1].map(k=>h('g',{key:'g'+k},h('line',{x1:x0,x2:x1,y1:y1-k*hh,y2:y1-k*hh,stroke:tx,strokeOpacity:k?.14:.4,strokeWidth:Math.max(1,f*.07)}),k%.5===0&&t(fmt(max*k,u),x0-f*.5,y1-k*hh+f*.35,{textAnchor:'end',opacity:.75})));
    const every=Math.ceil(n*f*2.2/(x1-x0)),lab=Array.from({length:n},(_,i)=>i%every===0&&t(cut(labels[i],cw*every),X(i),H-f*.9,{key:'l'+i,opacity:.85}));
    body=[grid,lab,all.map((s,k)=>{const pts=s.data.map((v,i)=>`${X(i)},${Y(v)}`).join(' ');return h('g',{key:'s'+k},
      type==='bar'?s.data.map((v,i)=>h('rect',{key:i,x:X(i)-cw*.34+k*bw,y:Y(v),width:bw*.94,height:Math.max(0,y1-Y(v)),rx:Math.min(f*.35,bw*.15),fill:s.color})):
      [type==='area'&&h('polygon',{key:'a',points:`${X(0)},${y1} ${pts} ${X(s.data.length-1)},${y1}`,fill:s.color,opacity:.3}),h('polyline',{key:'p',points:pts,fill:'none',stroke:s.color,strokeWidth:f*.28,strokeLinejoin:'round',strokeLinecap:'round'}),n<=30&&s.data.map((v,i)=>h('circle',{key:i,cx:X(i),cy:Y(v),r:f*.32,fill:s.color}))]);}),
      !multi&&cw>f*2&&data.map((v,i)=>t(fmt(v,u),X(i),Y(v)-f*.6,{key:'v'+i,fontWeight:800}))];
  }
  if(multi){let x=p;body=[body,all.map((s,k)=>{const nm=cut(s.name,W*.3),q=x;x+=f*2+String(nm).length*f*.58;return h('g',{key:'n'+k},h('rect',{x:q,y:top-f*1.9,width:f*.8,height:f*.8,rx:f*.2,fill:s.color}),t(nm,q+f*1.15,top-f*1.18,{textAnchor:'start'}));})];}
  return h('svg',{viewBox:`0 0 ${W} ${H}`,width:'100%',height:'100%',style:{display:'block'},role:'img','aria-label':el.title||'Gráfico'},
    !el.plain&&h('rect',{width:W,height:H,rx:f*.8,fill:'#0d1526',fillOpacity:.75}),
    el.title&&h('text',{x:p,y:f*1.9,fontSize:f*1.25,fill:tx,fontWeight:800,fontFamily:"'Space Grotesk',Arial,sans-serif"},cut(el.title,W*.8)),body);
}
