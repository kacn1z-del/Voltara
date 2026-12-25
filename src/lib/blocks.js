import {uid} from './helpers.js';
import {newCells} from './table.js';

const GROTESK="'Space Grotesk',sans-serif",BODY="'Manrope',sans-serif";
const base=()=>({id:uid(),rotation:0,opacity:1,animation:'none',visible:true,locked:false});
const shape=(kind,x,y,width,height,color,o)=>({...base(),type:'shape',shape:kind,x,y,width,height,color,radius:'0px',...o});
const text=(content,x,y,width,height,size,o)=>({...base(),type:'text',content,x,y,width,height,size,color:'#ffffff',fw:'700',fs:'normal',ff:BODY,ta:'center',ts:'none',lh:'1.2',...o});

// Acciones para agregar elementos. Se diseñan sobre un lienzo de ~640 px y se escalan al
// tamaño real, para que un gráfico se vea igual en un post de 640 que en un Reel de 1920.
export function makeBlocks(dims,addAll,toast){
  const k=Math.max(.6,Math.min(dims.w,dims.h)/640),W=dims.w/k,H=dims.h/k,cx=W/2,cy=H/2;
  const put=(list,msg)=>{
    const grp=list.length>1?'grp_'+uid():undefined;
    addAll(list.map(e=>{
      const o={...e,...(grp?{group:grp}:{})};
      for(const p of ['x','y','width','height'])o[p]=Math.round(o[p]*k);
      for(const p of ['size','barH','arrowW','arcR'])if(o[p])o[p]=Math.max(1,Math.round(o[p]*k));
      return o;
    }));
    if(msg)toast(msg+' ✓');
  };
  const one=(type,width,height,o,msg)=>put([{...base(),type,x:cx-width/2,y:cy-height/2,width,height,...o}],msg);
  return{
    // size llega en píxeles reales del lienzo
    addTxt:(content='Tocá para editar',o={})=>{const s=(o.size||30*k)/k,w=W*.8;put([text(content,cx-w/2,cy-s,w,s*2.2,s,{ff:GROTESK,...o,size:s})]);},
    addArcTxt:()=>one('text',300,220,{content:'TEXTO EN ARCO',size:30,color:'#ffffff',fw:'700',ff:GROTESK,arc:true,arcR:100,arcSpan:2.6}),
    addSh:kind=>kind==='line'?put([shape('rect',cx-W*.3,cy,W*.6,4,'#00A3FF',{radius:'2px'})]):put([shape(kind,cx-70,cy-70,140,kind==='parallelogram'?80:140,'#00A3FF',kind==='rect'?{radius:'8px'}:kind==='circle'?{radius:undefined}:{})]),
    addIco:emoji=>one('icon',90,90,{emoji}),
    addArrow:()=>one('arrow',220,24,{color:'#00A3FF',arrowW:4}),
    addProgress:()=>one('progress',W*.7,56,{color:'#00FF88',pct:75,label:'Progreso',barH:12}),
    addTimer:()=>one('timer',300,110,{size:40,color:'#00FF88',label:'La oferta termina en',targetMs:Date.now()+48*3600000}),
    addQR:(src,qrText)=>one('qr',170,170,{src,qrText}),
    addChart:(chartType='bar')=>one('chart',W*.72,Math.min(H*.42,300),{chartType,color:'#00A3FF',color2:'#00FF88',title:'Ventas 2026',chartData:[40,75,55,90,65,80],chartLabels:['Ene','Feb','Mar','Abr','May','Jun']},'Gráfico agregado'),
    addPrice:plans=>{const w=Math.min(170,(W*.9-(plans.length-1)*12)/plans.length),x0=cx-(w*plans.length+12*(plans.length-1))/2;put(plans.map((plan,i)=>({...base(),type:'price',plan,x:x0+i*(w+12),y:cy-140,width:w,height:280,radius:'12px'})));},
    addRibbon:()=>put([shape('parallelogram',cx-130,cy-28,260,56,'#00FF88'),text('NUEVO',cx-120,cy-28,240,56,26,{color:'#020B14',fw:'800',ff:GROTESK})],'Cinta agregada'),
    addBadge:()=>put([shape('burst',cx-80,cy-80,160,160,'#ef4444',{rotation:-8}),text('OFERTA\n-50%',cx-70,cy-50,140,100,26,{fw:'800',ff:GROTESK,rotation:-8,lh:'1.1'})],'Insignia agregada'),
    addDivider:()=>put([shape('rect',W*.12,cy-1,W*.33,2,'#ffffff',{opacity:.35}),shape('diamond',cx-8,cy-8,16,16,'#00A3FF'),shape('rect',W*.55,cy-1,W*.33,2,'#ffffff',{opacity:.35})],'Divisor agregado'),
    addCornerAccent:()=>{const s=Math.min(W,H)*.16,t=5,m=Math.min(W,H)*.05,L=[];for(const r of [0,1])for(const b of [0,1]){L.push(shape('rect',r?W-m-s:m,b?H-m-t:m,s,t,'#00A3FF'),shape('rect',r?W-m-t:m,b?H-m-s:m,t,s,'#00A3FF'));}put(L,'Esquinas agregadas');},
    addTable:(rows=4,cols=3)=>one('table',W*.82,rows*48,{cells:newCells(rows,cols),header:true,color:'#0070cc',color2:'#ffffff',size:17},'Tabla agregada'),
    addProcess:()=>{const n=4,w=W*.86/n;put(['Idea','Plan','Acción','Meta'].flatMap((t,i)=>[shape(i?'chevronR':'tag5',W*.07+i*w,cy-38,w*.98,76,i%2?'#0070cc':'#00A3FF'),text(t,W*.07+i*w+w*.14,cy-38,w*.72,76,17)]),'Proceso agregado');},
    addCycle:()=>{const r=Math.min(W,H)*.27,s=Math.min(W,H)*.2;put(['Planear','Hacer','Revisar','Mejorar'].flatMap((t,i)=>{const a=i*Math.PI/2-Math.PI/2,x=cx+r*Math.cos(a),y=cy+r*Math.sin(a),b=a+Math.PI/4;return[shape('circle',x-s/2,y-s/2,s,s,['#00A3FF','#00FF88','#facc15','#ec4899'][i],{radius:undefined}),text(t,x-s/2,y-s/2,s,s,17,{color:i===0||i===3?'#ffffff':'#020B14'}),shape('arrow',cx+r*Math.cos(b)-15,cy+r*Math.sin(b)-13,30,26,'#94a3b8',{rotation:Math.round(b*180/Math.PI+90)})];}),'Ciclo agregado');},
    addPyramid:()=>{const w=Math.min(W*.8,H*.9),h=w*.2,c=['#ec4899','#8b5cf6','#0070cc','#00A3FF'];put(['Visión','Estrategia','Tácticas','Acciones'].flatMap((t,i)=>{const bw=w*(i+1.4)/4.4,y=cy-h*2+i*h;return[shape('rect',cx-bw/2,y,bw,h-5,c[i],{radius:'8px'}),text(t,cx-bw/2,y,bw,h-5,17)];}),'Pirámide agregada');},
    addOrg:()=>{const bw=W*.25,bh=54,y2=cy+30,L=[shape('rect',cx-1.5,cy-36,3,34,'#94a3b8'),shape('rect',W*.19,cy-3,W*.62,3,'#94a3b8')];for(const i of [0,1,2])L.push(shape('rect',W*.19+i*W*.31-1.5,cy-3,3,34,'#94a3b8'));
      const box=(t,x,y,c)=>[shape('rect',x-bw/2,y,bw,bh,c,{radius:'10px'}),text(t,x-bw/2,y,bw,bh,16)];put([...L,...box('Dirección',cx,cy-90,'#0070cc'),...['Ventas','Operación','Finanzas'].flatMap((t,i)=>box(t,W*.19+i*W*.31,y2,'#00A3FF'))],'Organigrama agregado');},
    addFoda:()=>{const w=W*.42,h=Math.min(H*.36,210),c=['#16a34a','#0070cc','#d97706','#dc2626'];put(['Fortalezas','Oportunidades','Debilidades','Amenazas'].flatMap((t,i)=>{const x=cx+(i%2?5:-w-5),y=cy+(i>1?5:-h-5);return[shape('rect',x,y,w,h,c[i],{radius:'14px'}),text(t,x+14,y+10,w-28,30,19,{ta:'left',ff:GROTESK}),text('Punto 1\nPunto 2',x+14,y+46,w-28,h-58,15,{ta:'left',va:'top',fw:'500',list:'bullet',lh:'1.5'})];}),'FODA agregado');},
    addTimeline:()=>{const items=['Inicio','Etapa 1','Etapa 2','Meta'],x0=W*.12,st=W*.76/(items.length-1);
      put([shape('rect',x0,cy-2,W*.76,4,'#00A3FF',{radius:'2px',opacity:.6}),...items.flatMap((l,i)=>[shape('circle',x0+i*st-11,cy-11,22,22,'#00A3FF',{radius:undefined}),text(l,x0+i*st-W*.12,i%2?cy+20:cy-50,W*.24,30,16)])],'Línea de tiempo agregada');},
    addSocialCard:()=>{const x=cx-170,y=cy-60;put([shape('rect',x,y,340,120,'#0d1526',{radius:'20px'}),shape('circle',x+20,y+28,64,64,'#00A3FF',{radius:undefined}),text('👤',x+20,y+28,64,64,30),
      text('@tumarca',x+98,y+32,130,28,19,{ta:'left',ff:GROTESK}),text('Costa Rica',x+98,y+62,130,24,13,{ta:'left',fw:'500',color:'#b0bac8'}),shape('rect',x+236,y+42,86,36,'#00FF88',{radius:'18px'}),text('Seguir',x+236,y+42,86,36,14,{color:'#020B14'})],'Tarjeta agregada');},
    addStatCard:()=>{const x=cx-120,y=cy-75;put([shape('rect',x,y,240,150,'#0d1526',{radius:'20px'}),text('10 240',x+10,y+20,220,60,48,{color:'#00FF88',ff:GROTESK}),text('clientes felices',x+10,y+80,220,26,16,{fw:'600'}),text('↑ 24 % este mes',x+10,y+108,220,24,13,{fw:'600',color:'#6fc4ff'})],'Estadística agregada');},
    addPoll:()=>{const w=W*.8,x=W*.1,y=cy-90,b=(w-60)/2;put([shape('rect',x,y,w,180,'#0d1526',{radius:'20px'}),text('¿Cuál preferís?',x+20,y+22,w-40,44,26,{ff:GROTESK}),
      shape('rect',x+20,y+94,b,58,'#00FF88',{radius:'29px'}),text('Opción A',x+20,y+94,b,58,18,{color:'#020B14'}),shape('rect',x+40+b,y+94,b,58,'#00A3FF',{radius:'29px'}),text('Opción B',x+40+b,y+94,b,58,18)],'Encuesta agregada');},
  };
}
