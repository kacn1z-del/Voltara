import {deckPages} from './slides.js';

const ERR={SIN_SESION:'Entrá con tu cuenta para usar a Sibö.',LIMITE_DIA:'Ya usaste a Sibö todas las veces de hoy. Mañana tenés más.',LIMITE_MES:'Sibö llegó a su tope de este mes. Vuelve el próximo.',FALTA_CLAVE:'Sibö todavía no está activado.',CLAVE_INVALIDA:'Sibö necesita una clave válida.',SIN_SALDO:'La cuenta de Sibö se quedó sin saldo.',OCUPADO:'Sibö está con mucho trabajo. Probá en un minuto.',NO_PERMITIDO:'Sibö no puede ayudar con ese pedido. Probá con otro.',INCOMPLETO:'La respuesta llegó incompleta. Probá de nuevo; no gastó un uso.',SIN_RESPUESTA:'Sibö no respondió. Probá de nuevo; no gastó un uso.',TEXTO_INVALIDO:'El texto está vacío o es demasiado largo.'};
export const aiError=e=>ERR[Object.keys(ERR).find(k=>(e?.message||'').includes(k))]||'No se pudo usar a Sibö. Revisá tu conexión.';
const net=e=>/fetch|network|load failed|abort/i.test(e?.message||'');
const wait=ms=>new Promise(r=>setTimeout(r,ms));

// El servidor hace el pedido y la app pregunta por el resultado: si se cambia de app o se corta la señal, no se pierde.
export async function askAI(cloud,kind,prompt,context,onLeft){
  const c=await cloud.loadCloud(),{job,left}=await c.aiStart(kind,prompt,context);onLeft(left);
  for(let i=0,cuts=0;;i++){
    await wait(i<10?1500:3000);let r;
    try{r=await c.aiResult(job);cuts=0;}catch(e){if(!net(e)||++cuts>20)throw e;continue;}
    onLeft(r.left);if(r.status==='ok')return r.result;if(r.status!=='wait')throw new Error(r.status);
  }
}

const S='http://www.w3.org/2000/svg',OK=new Set(['svg','g','defs','path','rect','circle','ellipse','line','polyline','polygon','lineargradient','radialgradient','stop','clippath','mask','use','title']);
// Deja solo figuras: nada que ejecute código ni cargue algo de afuera.
export function cleanSvg(code){
  const s=(code||'').trim().replace(/^```\w*|```$/g,'').trim(),doc=new DOMParser().parseFromString(/\sxmlns=/.test(s)?s:s.replace('<svg',`<svg xmlns="${S}"`),'image/svg+xml'),root=doc.documentElement;
  if(root.nodeName.toLowerCase()!=='svg'||doc.querySelector('parsererror'))throw new Error('INCOMPLETO');
  for(const n of [root,...root.querySelectorAll('*')]){
    if(!OK.has(n.nodeName.toLowerCase())){n.remove();continue;}
    for(const a of [...n.attributes])if(/^on|^style$/i.test(a.name)||(/href$/i.test(a.name)&&!a.value.startsWith('#'))||/url\(\s*['"]?(?!#)/i.test(a.value))n.removeAttribute(a.name);
  }
  if(!root.querySelector('path,rect,circle,ellipse,line,polyline,polygon'))throw new Error('INCOMPLETO');
  if(!root.getAttribute('viewBox'))root.setAttribute('viewBox','0 0 400 400');
  root.setAttribute('width','800');root.setAttribute('height','800');
  return new XMLSerializer().serializeToString(root);
}

const cut=(s,n)=>String(s||'').trim().slice(0,n),lines=(l,n)=>(l||[]).map(s=>cut(s,110)).filter(Boolean).slice(0,n).join('\n')||' ';
export function deckFrom(r){
  const slides=(r?.slides||[]).slice(0,15);if(!slides.length)throw new Error('INCOMPLETO');
  let part=0;const dark=r.dark!==false,a=/^#[0-9a-f]{6}$/i.test(r.accent)?r.accent:'#00a3ff';
  const pages=deckPages({a,bg:dark?'linear-gradient(135deg,#141a26,#07090f)':'#ffffff',slides:slides.map(s=>{
    const t=cut(s.title,140)||' ',st=(s.stats||[]).slice(0,3).map(x=>[cut(x.value,12),cut(x.label,60)]);
    const h=(s.headings||[]).map(x=>cut(x,40)),b=lines(s.bullets,5),b2=lines(s.bullets2,5);
    if(s.layout==='datos'&&!st.length)return['contenido',{t,b}];
    if(s.layout==='comparar')return['comparar',{t,h:[h[0]||'A',h[1]||'B'],c:[b,b2]}];
    if(s.layout==='seccion')return['seccion',{t,n:String(++part).padStart(2,'0')}];
    return[s.layout,{t,s:cut(s.subtitle,160)||' ',b,b2,...(st.length?{d:st}:{})}];
  })});
  return{name:cut(r.name,60)||'Presentación',pages:pages.map((p,i)=>({...p,notes:cut(slides[i].notes,1500)||undefined}))};
}
