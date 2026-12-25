import {cleanRich,richText} from './rich.js';
import {uid} from './helpers.js';
import {makeQR} from './qr.js';

export const MAX_LINK=16000;

const pipe=async(bytes,t)=>new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(t)).arrayBuffer());

const isUpload=u=>typeof u==='string'&&u.startsWith('data:')&&!u.startsWith('data:image/svg');

export async function buildLink(pname,pages){
  let omitted=0;
  const ps=pages.map(p=>{
    const photo=isUpload(p.background);if(photo)omitted++;
    const logo=isUpload(p.master?.logo);if(logo&&!omitted)omitted++;
    return{...p,notes:undefined,...(logo?{master:{...p.master,logo:undefined}}:{}),...(photo?{background:'#1a1f26',backgroundType:'solid'}:{}),elements:p.elements.filter(e=>{
      if(e.type==='qr'||!(isUpload(e.src)||e.photos?.some(isUpload)))return true;omitted++;return false;
    }).map(e=>e.type==='qr'?{...e,src:undefined}:e)};
  });
  const z=await pipe(new TextEncoder().encode(JSON.stringify({pname,pages:ps})),new CompressionStream('deflate-raw'));
  let s='';for(const b of z)s+=String.fromCharCode(b);
  return{link:location.origin+location.pathname+'#d='+btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),omitted};
}

// Un enlace lo puede escribir cualquiera: solo pasan datos simples con la forma esperada.
const prims=o=>Object.fromEntries(Object.entries(o||{}).filter(([,v])=>['string','number','boolean'].includes(typeof v)));

const strs=a=>Array.isArray(a)?a.filter(x=>typeof x==='string'):[];

function cleanEl(e){
  const o={...prims(e),id:uid()};
  if(o.type==='text')o.content=String(o.content??'');
  if(e.fi)o.fi=prims(e.fi);
  if(e.plan)o.plan={...prims(e.plan),features:strs(e.plan.features)};
  if(e.photos)o.photos=strs(e.photos);
  if(e.rich){o.rich=cleanRich(e.rich);o.content=richText(o.rich);}
  if(e.chartSeries)o.chartSeries=[].concat(e.chartSeries).slice(0,8).map(x=>({name:String(x?.name??''),color:String(x?.color||'#888888'),data:[].concat(x?.data||[]).map(v=>+v||0)}));
  if(e.cells)o.cells=[].concat(e.cells).slice(0,60).map(r=>[].concat(r).slice(0,20).map(c=>String(c??'')));
  if(e.chartData){o.chartData=[].concat(e.chartData).map(Number).filter(Number.isFinite);o.chartLabels=strs(e.chartLabels);}
  if(o.type==='qr')o.src=makeQR(String(o.qrText||''),600);
  return o;
}

export const cleanPages=pages=>pages.map(p=>({...prims(p),id:uid(),background:String(p.background||'#1a1f26'),...(p.pattern?{pattern:prims(p.pattern)}:{}),...(p.master?{master:prims(p.master)}:{}),...(p.size?.w>0&&p.size.h>0?{size:{w:Math.min(6000,+p.size.w),h:Math.min(6000,+p.size.h)}}:{}),elements:p.elements.map(cleanEl)}));

export async function readLink(hash){
  const s=atob(hash.slice(3).replace(/-/g,'+').replace(/_/g,'/'));
  const d=JSON.parse(new TextDecoder().decode(await pipe(Uint8Array.from(s,c=>c.charCodeAt(0)),new DecompressionStream('deflate-raw'))));
  const pages=cleanPages(d.pages);
  if(!pages.length)throw new Error('Enlace sin páginas');
  return{pname:String(d.pname||'Diseño compartido'),pages};
}
