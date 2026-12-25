import {CATS} from '../data/formats.js';
import {fdims,uid} from './helpers.js';

const DARK='#020B14';
const lum=hex=>{const h=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex)?.[1];if(!h)return 0;const f=h.length===3?[...h].map(c=>c+c).join(''):h;const [r,g,b]=[0,2,4].map(i=>parseInt(f.slice(i,i+2),16));return(r*.299+g*.587+b*.114)/255;};
const onAccent=a=>lum(a)>.5?DARK:'#ffffff';

const GROTESK="'Space Grotesk',sans-serif",OSWALD="'Oswald',sans-serif",SERIF="'Playfair Display',serif",BODY="'Manrope',sans-serif";
const base=()=>({id:uid(),rotation:0,opacity:1,animation:'none',visible:true,locked:false});
const rect=(x,y,w,h,color,o)=>({...base(),type:'shape',shape:'rect',x,y,width:w,height:h,color,radius:'0px',...o});
const circle=(x,y,s,color,o)=>({...base(),type:'shape',shape:'circle',x,y,width:s,height:s,color,...o});
const text=(content,x,y,w,h,size,o)=>({...base(),type:'text',content,x,y,width:w,height:h,size,color:'#ffffff',fw:'700',fs:'normal',ff:GROTESK,ta:'left',ts:'none',lh:'1.05',...o});

// Tamaño de letra para que ninguna línea del título se parta ni se salga de su caja.
const fit=(s,w,h,k)=>{const ls=s.split('\n'),n=Math.max(...ls.map(l=>l.length),4);return Math.min(w/(n*k),h/(ls.length*1.08));};

const LAYOUTS=[
  // Centrado con etiqueta
  ({W,H,m,title,sub,a,label})=>[
    circle(-m*.18,H-m*.32,m*.5,a,{opacity:.14}),circle(W-m*.3,-m*.16,m*.46,a,{opacity:.1}),
    rect(W/2-m*.17,H*.14,m*.34,m*.058,a,{radius:'999px'}),
    text(label,W/2-m*.17,H*.14,m*.34,m*.058,m*.026,{ff:BODY,fw:'800',ta:'center',color:onAccent(a),ls:'.08em',lh:'1'}),
    text(title,W*.08,H*.27,W*.84,H*.36,Math.min(fit(title,W*.8,H*.36,.74),m*.17),{ta:'center'}),
    rect(W/2-m*.06,H*.67,m*.12,m*.01,a,{radius:'999px'}),
    text(sub,W*.1,H*.71,W*.8,H*.12,m*.036,{ff:BODY,fw:'500',ta:'center',lh:'1.4',color:'rgba(255,255,255,.8)'}),
  ],
  // Alineado a la izquierda con barra
  ({W,H,m,title,sub,a,label})=>[
    circle(W-m*.42,H-m*.5,m*.7,a,{opacity:.16}),circle(W-m*.24,H-m*.32,m*.34,a,{opacity:.9}),
    rect(W*.08,H*.12,m*.014,H*.5,a),
    text(label,W*.08+m*.05,H*.11,W*.6,m*.05,m*.028,{ff:BODY,fw:'800',color:a,ls:'.14em',lh:'1'}),
    text(title,W*.08+m*.045,H*.2,W*.8-m*.045,H*.42,Math.min(fit(title,W*.76-m*.05,H*.42,.74),m*.18)),
    text(sub,W*.08+m*.045,H*.68,W*.56,H*.16,m*.036,{ff:BODY,fw:'500',lh:'1.4',color:'rgba(255,255,255,.8)'}),
  ],
  // Título al pie
  ({W,H,m,title,sub,a,label})=>[
    circle(W-m*.62,-m*.2,m*.82,a,{opacity:.95}),circle(W-m*.5,-m*.08,m*.58,DARK,{opacity:.55}),
    text(label,W*.08,H*.08,W*.5,m*.05,m*.028,{ff:BODY,fw:'800',ls:'.14em',lh:'1'}),
    rect(W*.08,H*.45,m*.12,m*.012,a,{radius:'999px'}),
    text(title,W*.07,H*.48,W*.86,H*.32,Math.min(fit(title,W*.82,H*.32,.76),m*.2),{ff:OSWALD}),
    text(sub,W*.07,H*.82,W*.8,H*.1,m*.036,{ff:BODY,fw:'500',lh:'1.4',color:'rgba(255,255,255,.8)'}),
  ],
  // Marco elegante
  ({W,H,m,title,sub,a,label})=>{const g=m*.05,t=Math.max(2,m*.005);return[
    rect(g,g,W-g*2,t,a),rect(g,H-g-t,W-g*2,t,a),rect(g,g,t,H-g*2,a),rect(W-g-t,g,t,H-g*2,a),
    text(label,W*.2,H*.14,W*.6,m*.05,m*.026,{ff:BODY,fw:'700',ta:'center',color:a,ls:'.24em',lh:'1'}),
    text(title,W*.12,H*.26,W*.76,H*.36,Math.min(fit(title,W*.72,H*.36,.82),m*.15),{ff:SERIF,ta:'center',lh:'1.08'}),
    {...rect(W/2-m*.015,H*.665,m*.03,m*.03,a),shape:'diamond'},
    text(sub,W*.14,H*.73,W*.72,H*.12,m*.034,{ff:BODY,fw:'500',ta:'center',lh:'1.5',color:'rgba(255,255,255,.78)'}),
  ];},
  // Bloque de color
  ({W,H,m,title,sub,a,label})=>{const wide=W>H*1.25,bw=wide?W*.58:W,bh=wide?H:H*.6,ink=onAccent(a);return[
    rect(0,0,bw,bh,a),
    text(label,W*.07,H*.09,bw*.8,m*.05,m*.028,{ff:BODY,fw:'800',color:ink,ls:'.14em',lh:'1',opacity:.75}),
    text(title,W*.065,H*.18,bw-W*.13,bh-H*.24,Math.min(fit(title,bw-W*.16,bh-H*.24,.76),m*.2),{ff:OSWALD,color:ink}),
    wide?text(sub,W*.63,H*.34,W*.32,H*.32,m*.044,{ff:BODY,fw:'600',lh:'1.4'}):text(sub,W*.07,H*.66,W*.72,H*.14,m*.042,{ff:BODY,fw:'600',lh:'1.4'}),
    circle(W-m*.17,H-m*.17,m*.1,a),
  ];},
  // Diagonal
  ({W,H,m,title,sub,a,label})=>[
    rect(-W*.25,H*.56,W*1.5,m*.3,a,{rotation:-8,opacity:.18}),rect(-W*.25,H*.74,W*1.5,m*.045,a,{rotation:-8}),
    text(label,W*.08,H*.1,W*.6,m*.05,m*.028,{ff:BODY,fw:'800',color:a,ls:'.14em',lh:'1'}),
    text(title,W*.075,H*.17,W*.85,H*.38,Math.min(fit(title,W*.8,H*.38,.74),m*.17)),
    text(sub,W*.08,H*.86,W*.84,H*.09,m*.036,{ff:BODY,fw:'600',lh:'1.3'}),
  ],
];

// Plantillas de negocio: cada tipo usa los datos propios de la plantilla.
const foot=(txt,{W,H,m,a})=>[rect(0,H-m*.13,W,m*.13,a),text(txt,W*.05,H-m*.13,W*.9,m*.13,m*.04,{ff:BODY,fw:'800',ta:'center',color:onAccent(a),lh:'1'})];
const KINDS={
  precio:(c)=>{const {W,H,m,a,t}=c;return[
    circle(W-m*.5,-m*.18,m*.72,a,{opacity:.16}),
    text('TU NEGOCIO',W*.08,H*.06,W*.84,m*.05,m*.03,{ff:BODY,fw:'800',color:a,ls:'.14em',lh:'1'}),
    text(t.t,W*.08,H*.13,W*.84,H*.27,Math.min(fit(t.t,W*.8,H*.27,.76),m*.16),{ff:OSWALD}),
    text(t.s,W*.08,H*.41,W*.84,H*.09,m*.038,{ff:BODY,fw:'500',lh:'1.35',color:'rgba(255,255,255,.82)'}),
    text(t.old,W*.08,H*.53,W*.84,m*.07,m*.05,{ff:BODY,fw:'600',color:'rgba(255,255,255,.6)',deco:'line-through',lh:'1'}),
    text(t.price,W*.08,H*.53+m*.07,W*.84,m*.2,Math.min(m*.18,W*.8/(t.price.length*.62)),{fw:'700',color:a,lh:'1'}),
    ...foot(t.cta,c)];},
  lista:(c)=>{const {W,H,m,a,t}=c,y0=H*.3,rh=(H-m*.13-y0-H*.03)/t.items.length,fs=Math.min(m*.045,rh*.42);return[
    text('TU NEGOCIO',W*.08,H*.05,W*.84,m*.05,m*.028,{ff:BODY,fw:'800',ta:'center',color:a,ls:'.2em',lh:'1'}),
    text(t.t,W*.06,H*.1,W*.88,H*.16,Math.min(fit(t.t,W*.84,H*.16,.8),m*.13),{ff:SERIF,ta:'center'}),
    ...t.items.flatMap(([n,p],i)=>[text(n,W*.08,y0+i*rh,W*.56,rh,fs,{ff:BODY,fw:'600',lh:'1.2'}),text(p,W*.64,y0+i*rh,W*.28,rh,fs,{ff:BODY,fw:'800',ta:'right',color:a,lh:'1.2'}),i<t.items.length-1&&rect(W*.08,y0+(i+1)*rh,W*.84,Math.max(1,m*.002),'#ffffff',{opacity:.16})]).filter(Boolean),
    ...foot(t.cta,c)];},
  sinpe:(c)=>{const {W,H,m,a,t}=c,k=m*.62,x=(W-m*.84)/2,y=H/2-k/2+m*.06;return[
    text(t.t,W*.06,y-m*.27,W*.88,m*.24,Math.min(fit(t.t,W*.84,m*.24,.74),m*.12),{ta:'center'}),
    rect(x,y,m*.84,k,'#ffffff',{radius:Math.round(m*.05)+'px'}),
    text('SINPE Móvil',x,y+k*.09,m*.84,k*.14,m*.05,{ff:BODY,fw:'800',ta:'center',color:'#0b1220',lh:'1'}),
    text('8888-8888',x,y+k*.27,m*.84,k*.26,m*.125,{ta:'center',color:a,lh:'1'}),
    text('A nombre de:\nTu nombre o negocio',x,y+k*.58,m*.84,k*.24,m*.042,{ff:BODY,fw:'600',ta:'center',color:'#334155',lh:'1.35'}),
    text(t.s,W*.06,y+k+m*.02,W*.88,m*.09,m*.034,{ff:BODY,fw:'500',ta:'center',color:'rgba(255,255,255,.8)',lh:'1.3'})];},
  aviso:(c)=>{const {W,H,m,a,t}=c;return[
    rect(0,0,W,H*.44,a),
    text('TU NEGOCIO',W*.08,H*.06,W*.84,m*.05,m*.03,{ff:BODY,fw:'800',color:onAccent(a),ls:'.14em',lh:'1'}),
    text(t.t,W*.08,H*.13,W*.84,H*.27,Math.min(fit(t.t,W*.8,H*.27,.76),m*.16),{ff:OSWALD,color:onAccent(a)}),
    text(t.s,W*.08,H*.48,W*.84,H*.32,Math.min(m*.05,H*.32/(t.s.split('\n').length*1.6)),{ff:BODY,fw:'600',lh:'1.55'}),
    text(t.cta,W*.08,H*.85,W*.84,m*.08,m*.045,{ff:BODY,fw:'800',color:a,lh:'1'})];},
};

const cap=n=>Math.round(n);
export function templatePage(tpl){
  const {w:W,h:H}=fdims(tpl.c),m=Math.min(W,H*1.15,Math.max(W,H)*.75);
  const els=(tpl.k?KINDS[tpl.k]({W,H,m,a:tpl.a,t:tpl}):LAYOUTS[tpl.n%LAYOUTS.length]({W,H,m,title:tpl.t,sub:tpl.s||'',a:tpl.a,label:'TU MARCA'}))
    .filter(e=>e.type!=='text'||e.content)
    .map(e=>({...e,x:cap(e.x),y:cap(e.y),width:Math.max(1,cap(e.width)),height:Math.max(1,cap(e.height)),...(e.size?{size:cap(e.size)}:{})}));
  return{id:uid(),category:CATS[tpl.c]?tpl.c:'instagram',background:tpl.bgc||'linear-gradient(135deg,#020B14,#051A2A)',backgroundType:'solid',name:'Página 1',elements:els};
}
