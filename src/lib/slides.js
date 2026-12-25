import {readable,vivid} from './color.js';
import {fdims,pdims,uid} from './helpers.js';
import {newCells} from './table.js';

const HEAD="'Space Grotesk',sans-serif",BODY="'Manrope',sans-serif";
const base=()=>({id:uid(),rotation:0,opacity:1,animation:'none',visible:true,locked:false});
const T=(content,x,y,width,height,size,o)=>({...base(),type:'text',content,x,y,width,height,size,fw:'500',fs:'normal',ff:BODY,ta:'left',va:'top',ts:'none',lh:'1.3',...o});
const R=(x,y,width,height,color,o)=>({...base(),type:'shape',shape:'rect',x,y,width,height,color,radius:'0px',...o});

export const SLIDE_LAYOUTS=[['titulo','Portada'],['contenido','Título y contenido'],['dos','Dos columnas'],['comparar','Comparación'],['imagen','Imagen y texto'],['seccion','Sección'],['cita','Cita'],['datos','Cifras clave'],['grafico','Gráfico'],['tabla','Tabla'],['equipo','Equipo'],['cierre','Cierre']];

const solidOf=bg=>/#[0-9a-f]{3,8}/i.exec(bg||'')?.[0]||'#0b0e13';
export function themeOf(pg){
  const bg=pg?.backgroundType==='photo'?'#0b0e13':solidOf(pg?.background);
  const a=pg?.elements?.find(e=>e.color&&e.type!=='text'&&vivid(e.color))?.color||pg?.elements?.find(e=>e.color&&vivid(e.color))?.color||'#00A3FF';
  return{bg,a,tx:readable(bg,'#ffffff')};
}

export function slideElements(kind,{w:W,h:H},{a,tx},c={}){
  const m=Math.min(W,H*1.35),x=W*.07,on=readable(a,'#ffffff'),B='Escribí aquí la primera idea\nLa segunda idea\nLa tercera idea';
  const head=t=>[R(x,H*.095,m*.012,H*.1,a),T(t,x+m*.035,H*.08,W*.72,H*.13,m*.062,{fw:'700',ff:HEAD,color:tx,va:'middle',lh:'1.05'})];
  const body=(t,X,Y,w,h,o)=>T(t,X,Y,w,h,m*.034,{color:tx,list:'bullet',lh:'1.55',...o});
  switch(kind){
    case 'titulo':return[R(0,0,W*.035,H,a),T(c.t||'Título de la presentación',W*.09,H*.24,W*.8,H*.34,m*.105,{fw:'700',ff:HEAD,color:tx,va:'bottom',lh:'1.05'}),T(c.s||'Subtítulo · Nombre · Fecha',W*.09,H*.62,W*.8,H*.14,m*.038,{color:tx,opacity:.8})];
    case 'dos':return[...head(c.t||'Dos columnas'),body(c.b||B,x,H*.29,W*.41,H*.58),body(c.b2||B,W*.52,H*.29,W*.41,H*.58)];
    case 'comparar':return[...head(c.t||'Comparación'),...[0,1].flatMap(i=>{const X=x+i*W*.445;return[R(X,H*.28,W*.415,H*.1,i?'#64748b':a),T((c.h||['Opción A','Opción B'])[i],X,H*.28,W*.415,H*.1,m*.036,{fw:'700',ta:'center',va:'middle',color:i?'#ffffff':on}),body((c.c||[B,B])[i],X+W*.01,H*.42,W*.395,H*.45)];})];
    case 'imagen':return[R(W*.54,0,W*.46,H,a,{opacity:.22}),T('Agregá tu foto aquí',W*.54,H*.42,W*.46,H*.16,m*.03,{ta:'center',va:'middle',color:tx,opacity:.75}),T(c.t||'Imagen y texto',x,H*.12,W*.42,H*.22,m*.062,{fw:'700',ff:HEAD,color:tx,lh:'1.08'}),body(c.b||B,x,H*.4,W*.42,H*.46)];
    case 'seccion':return[R(0,0,W,H,a),T(c.n||'01',x,H*.16,W*.5,H*.22,m*.14,{fw:'700',ff:HEAD,color:on,opacity:.45,va:'middle',lh:'1'}),T(c.t||'Nombre de la sección',x,H*.42,W*.84,H*.32,m*.095,{fw:'700',ff:HEAD,color:on,lh:'1.05'})];
    case 'cita':return[T('“',x,H*.06,W*.2,H*.3,m*.3,{fw:'700',ff:"'Playfair Display',serif",color:a,lh:'1'}),T(c.t||'Una frase que resuma la idea más importante.',W*.12,H*.28,W*.76,H*.38,m*.058,{ff:"'Playfair Display',serif",fw:'700',color:tx,va:'middle',lh:'1.25'}),T(c.s||'— Nombre, cargo',W*.12,H*.72,W*.7,H*.1,m*.032,{color:a,fw:'700'})];
    case 'datos':return[...head(c.t||'Cifras clave'),...(c.d||[['85 %','clientes satisfechos'],['₡2,4 M','ventas del mes'],['+120','pedidos nuevos']]).flatMap(([n,l],i)=>{const w=W*.27,X=x+i*W*.295;return[R(X,H*.33,w,H*.42,a,{opacity:.16,radius:Math.round(m*.03)+'px'}),T(n,X,H*.38,w,H*.18,m*.078,{fw:'700',ff:HEAD,ta:'center',va:'middle',color:tx,lh:'1'}),T(l,X+w*.06,H*.58,w*.88,H*.13,m*.028,{ta:'center',color:tx,opacity:.85})];})];
    case 'grafico':return[...head(c.t||'Resultados'),{...base(),type:'chart',chartType:c.k||'bar',x:x,y:H*.27,width:W*.54,height:H*.6,color:a,color2:'#94a3b8',plain:true,textC:tx,title:'Ventas',chartData:[40,55,48,70,82,95],chartLabels:['Ene','Feb','Mar','Abr','May','Jun']},body(c.b||'Qué muestran los datos\nPor qué pasó\nQué sigue',W*.65,H*.3,W*.29,H*.54)];
    case 'tabla':return[...head(c.t||'Detalle'),{...base(),type:'table',x,y:H*.28,width:W*.86,height:H*.56,cells:c.cells||newCells(5,3),header:true,color:a,color2:tx,size:m*.03}];
    case 'equipo':return[...head(c.t||'Nuestro equipo'),...[0,1,2].flatMap(i=>{const w=W*.27,X=x+i*W*.295,s=Math.min(w*.62,H*.3);return[{...base(),type:'shape',shape:'circle',x:X+(w-s)/2,y:H*.3,width:s,height:s,color:a,opacity:.35},T('👤',X+(w-s)/2,H*.3,s,s,s*.45,{ta:'center',va:'middle',color:tx}),T('Nombre',X,H*.64,w,H*.08,m*.036,{fw:'700',ta:'center',color:tx}),T('Cargo',X,H*.725,w,H*.07,m*.027,{ta:'center',color:tx,opacity:.8})];})];
    case 'cierre':return[R(0,H*.94,W,H*.06,a),T(c.t||'¡Gracias!',W*.08,H*.26,W*.84,H*.26,m*.13,{fw:'700',ff:HEAD,ta:'center',va:'middle',color:tx,lh:'1'}),T(c.s||'8888-8888 · correo@tunegocio.cr',W*.08,H*.56,W*.84,H*.14,m*.036,{ta:'center',color:tx,opacity:.85})];
    default:return[...head(c.t||'Título'),body(c.b||B,x,H*.29,W*.84,H*.58)];
  }
}
const tidy=l=>l.map(e=>({...e,x:Math.round(e.x),y:Math.round(e.y),width:Math.round(e.width),height:Math.round(e.height),...(e.size?{size:Math.round(e.size)}:{})}));

// Diapositiva nueva con el fondo, colores y pie de la página actual.
export const newSlide=(kind,from)=>({id:uid(),category:from?.category||'pres',size:from?.size,background:from?.background||'linear-gradient(135deg,#1a1f26,#0b0e13)',backgroundType:from?.backgroundType||'solid',pattern:from?.pattern,overlay:from?.overlay,overlayColor:from?.overlayColor,overlayBlend:from?.overlayBlend,master:from?.master,
  name:SLIDE_LAYOUTS.find(l=>l[0]===kind)?.[1]||'Página',elements:kind==='blanco'?[]:tidy(slideElements(kind,from?pdims(from):fdims('pres'),themeOf(from)))});

const DECKS=[
  {t:'Propuesta comercial',bg:'linear-gradient(135deg,#0b1a33,#050b18)',a:'#00a3ff',s:[['titulo',{t:'Propuesta comercial',s:'Para: nombre del cliente · Fecha'}],['contenido',{t:'El problema',b:'Qué necesita resolver el cliente\nCuánto le cuesta hoy\nPor qué es buen momento para actuar'}],['imagen',{t:'Nuestra solución',b:'Qué vamos a hacer\nCómo lo vamos a hacer\nQué recibe el cliente'}],['datos',{t:'Resultados esperados'}],['tabla',{t:'Inversión',cells:[['Servicio','Plazo','Precio'],['Diseño','2 semanas','₡250 000'],['Desarrollo','4 semanas','₡600 000'],['Soporte','Mensual','₡45 000']]}],['equipo',{}],['cierre',{t:'¿Empezamos?'}]]},
  {t:'Informe mensual',bg:'#ffffff',a:'#0070cc',s:[['titulo',{t:'Informe mensual',s:'Mes y año · Departamento'}],['datos',{t:'Resumen del mes'}],['grafico',{t:'Ventas por mes'}],['comparar',{t:'Logros y pendientes',h:['Logros','Pendientes']}],['tabla',{t:'Detalle por producto'}],['contenido',{t:'Próximos pasos',b:'Acción 1: responsable y fecha\nAcción 2: responsable y fecha\nAcción 3: responsable y fecha'}]]},
  {t:'Clase o exposición',bg:'linear-gradient(135deg,#0c2a1c,#04100a)',a:'#22c55e',s:[['titulo',{t:'Tema de la clase',s:'Materia · Docente o estudiante'}],['contenido',{t:'Objetivos',b:'Comprender el tema\nReconocer ejemplos\nAplicar lo aprendido'}],['seccion',{t:'Desarrollo del tema'}],['imagen',{t:'Concepto principal'}],['dos',{t:'Ejemplos'}],['cita',{}],['contenido',{t:'Actividad',b:'Instrucción 1\nInstrucción 2\nInstrucción 3'}],['cierre',{t:'¿Preguntas?',s:'Bibliografía o contacto'}]]},
  {t:'Presentar mi negocio',bg:'linear-gradient(135deg,#2a1710,#0f0805)',a:'#f59e0b',s:[['titulo',{t:'Nombre del negocio',s:'Lo que hacemos en una frase'}],['contenido',{t:'Quiénes somos',b:'Cuándo empezamos\nQué nos hace diferentes\nDónde estamos'}],['imagen',{t:'Qué ofrecemos'}],['datos',{t:'Nos respaldan'}],['cita',{t:'“Excelente servicio, los recomiendo.”',s:'— Cliente satisfecho'}],['cierre',{t:'Visitanos',s:'8888-8888 · Horario · Dirección'}]]},
  {t:'Pitch para inversión',bg:'linear-gradient(135deg,#170f2e,#07040f)',a:'#8b5cf6',s:[['titulo',{t:'Tu startup',s:'El futuro de tu industria'}],['seccion',{n:'01',t:'El problema'}],['contenido',{t:'La oportunidad'}],['imagen',{t:'El producto'}],['grafico',{t:'Tracción',k:'line'}],['tabla',{t:'Modelo de negocio',cells:[['Plan','Precio','Clientes'],['Básico','$9','120'],['Pro','$29','45'],['Empresa','$99','8']]}],['equipo',{}],['cierre',{t:'Hablemos'}]]},
];
export const DECK_TPLS=DECKS.map((d,i)=>({...d,id:'deck'+i,c:'pres',deck:true,bgc:d.bg,s:undefined,slides:d.s,n:i}));
export const deckPages=t=>{const bg={background:t.bg,backgroundType:'solid'},th={bg:solidOf(t.bg),a:t.a,tx:readable(solidOf(t.bg),'#ffffff')},master={num:true,skipFirst:true,color:th.tx};
  return t.slides.map(([k,c])=>({id:uid(),category:'pres',...bg,master,name:c.t||SLIDE_LAYOUTS.find(l=>l[0]===k)?.[1]||'Página',elements:tidy(slideElements(k,fdims('pres'),th,c))}));};
