import JSZip from 'jszip';
import {uid} from './helpers.js';

// Lee un .pptx y lo convierte en páginas editables. Lo que no existe en Voltara (SmartArt, video,
// transiciones, EMF) se cuenta en "skipped".
const PX=9525; // EMU por píxel
const NSR='http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const kids=(n,name)=>n?[...n.children].filter(c=>!name||c.localName===name):[];
const kid=(n,...path)=>path.reduce((x,p)=>x&&kids(x,p)[0],n);
const all=(n,name)=>n?[...n.getElementsByTagNameNS('*',name)]:[];
const num=(n,a,d=0)=>{const v=n?.getAttribute(a);return v==null||v===''?d:+v;};
const base=()=>({id:uid(),rotation:0,opacity:1,animation:'none',visible:true,locked:false});
const GEOM={ellipse:'circle',triangle:'triangle',rtTriangle:'triangle',star5:'star',star4:'star4',hexagon:'hexagon',diamond:'diamond',flowChartDecision:'diamond',pentagon:'pentagon',octagon:'octagon',heart:'heart',plus:'cross',mathPlus:'cross',rightArrow:'arrow',leftArrow:'arrowL',upArrow:'arrowU',downArrow:'arrowD',chevron:'chevronR',homePlate:'tag5',parallelogram:'parallelogram',wedgeRectCallout:'speech',wedgeRoundRectCallout:'speech',star24:'burst',star16:'burst',star12:'burst',irregularSeal1:'burst'};
const PRESET={white:'FFFFFF',black:'000000',red:'FF0000',green:'008000',blue:'0000FF',yellow:'FFFF00',gray:'808080',orange:'FFA500'};
const FALLBACK={dk1:'000000',lt1:'FFFFFF',dk2:'44546A',lt2:'E7E6E6',accent1:'4472C4',accent2:'ED7D31',accent3:'A5A5A5',accent4:'FFC000',accent5:'5B9BD5',accent6:'70AD47',hlink:'0563C1',folHlink:'954F72'};
const ALIAS={bg1:'lt1',tx1:'dk1',bg2:'lt2',tx2:'dk2'};

const toHsl=(r,g,b)=>{r/=255;g/=255;b/=255;const x=Math.max(r,g,b),n=Math.min(r,g,b),l=(x+n)/2,d=x-n;if(!d)return[0,0,l];const s=l>.5?d/(2-x-n):d/(x+n);return[(x===r?(g-b)/d+(g<b?6:0):x===g?(b-r)/d+2:(r-g)/d+4)/6,s,l];};
const fromHsl=(h,s,l)=>{const f=n=>{const k=(n+h*12)%12,a=s*Math.min(l,1-l);return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))));};return[f(0),f(8),f(4)];};
// Devuelve '#rrggbb' o 'rgba()' a partir de un nodo que contiene un color de DrawingML.
function colorOf(node,th,ph){
  const c=kids(node).find(k=>/^(srgbClr|schemeClr|sysClr|prstClr)$/.test(k.localName));if(!c)return null;
  let v=c.getAttribute('val');
  if(c.localName==='sysClr')v=c.getAttribute('lastClr')||'000000';
  else if(c.localName==='prstClr')v=PRESET[v]||'000000';
  else if(c.localName==='schemeClr'){if(v==='phClr'){if(!ph)return null;v=ph.replace('#','');}else{const m=th.map[v]||ALIAS[v]||v;v=th.colors[m]||FALLBACK[m]||'000000';}}
  if(!/^[0-9a-f]{6}$/i.test(v))return null;
  let [r,g,b]=[0,2,4].map(i=>parseInt(v.slice(i,i+2),16)),a=1;
  for(const m of kids(c)){const p=num(m,'val')/1e5;
    if(m.localName==='alpha')a=p;
    else if(/^lum|^sat/.test(m.localName)){const h=toHsl(r,g,b),i=m.localName.startsWith('lum')?2:1;h[i]=Math.min(1,Math.max(0,m.localName.endsWith('Mod')?h[i]*p:h[i]+p));[r,g,b]=fromHsl(...h);}
    else if(m.localName==='shade'){r=Math.round(r*p);g=Math.round(g*p);b=Math.round(b*p);}
    else if(m.localName==='tint'){r=Math.round(255-(255-r)*p);g=Math.round(255-(255-g)*p);b=Math.round(255-(255-b)*p);}
  }
  return a<1?`rgba(${r},${g},${b},${+a.toFixed(2)})`:'#'+[r,g,b].map(x=>x.toString(16).padStart(2,'0')).join('');
}
const gradOf=(g,th,ph)=>{const s=all(g,'gs').sort((a,b)=>num(a,'pos')-num(b,'pos')).map(x=>[colorOf(x,th,ph),num(x,'pos')/1000]).filter(x=>x[0]);const ang=num(kid(g,'lin'),'ang',5400000)/60000;
  return s.length?{css:`linear-gradient(${Math.round(ang+90)}deg,${s.map(([c,p])=>`${c} ${p}%`).join(',')})`,from:s[0][0],to:s[s.length-1][0]}:null;};

export async function readPptx(file){
  const zip=await JSZip.loadAsync(file);
  const parser=new DOMParser(),cache={},media={};let skipped=0;
  const xml=async p=>{if(!(p in cache)){const f=zip.file(p);cache[p]=f?parser.parseFromString(await f.async('string'),'application/xml'):null;}return cache[p];};
  const rels=async p=>{const i=p.lastIndexOf('/'),dir=p.slice(0,i),d=await xml(`${dir}/_rels/${p.slice(i+1)}.rels`),out={};
    for(const r of all(d,'Relationship')){const t=r.getAttribute('Target'),ext=r.getAttribute('TargetMode')==='External';let path=t;if(!ext){const parts=(t.startsWith('/')?t.slice(1):dir+'/'+t).split('/'),o=[];for(const s of parts)s==='..'?o.pop():s!=='.'&&o.push(s);path=o.join('/');}out[r.getAttribute('Id')]={path,ext,type:(r.getAttribute('Type')||'').split('/').pop()};}return out;};
  const byType=(r,t)=>Object.values(r).find(x=>x.type===t)?.path;
  const picture=async path=>{const e=/\.(png|jpe?g|gif|svg|webp|bmp)$/i.exec(path||'');if(!e||!zip.file(path))return null;const x=e[1].toLowerCase();
    return media[path]??=`data:image/${x==='jpg'?'jpeg':x==='svg'?'svg+xml':x};base64,${await zip.file(path).async('base64')}`;};

  const pres=await xml('ppt/presentation.xml');if(!pres)throw new Error('No es un .pptx');
  const pr=await rels('ppt/presentation.xml'),sz=all(pres,'sldSz')[0],W=Math.round(num(sz,'cx',12192000)/PX),H=Math.round(num(sz,'cy',6858000)/PX);
  const slides=all(pres,'sldId').map(s=>pr[s.getAttributeNS(NSR,'id')]?.path).filter(Boolean);

  async function context(path){
    const doc=await xml(path),r=await rels(path),lp=byType(r,'slideLayout'),layout=await xml(lp),lr=lp?await rels(lp):{},mp=byType(lr,'slideMaster'),master=await xml(mp),mr=mp?await rels(mp):{};
    const theme=await xml(byType(mr,'theme')),colors={};
    for(const c of kids(all(theme,'clrScheme')[0])){const v=kids(c)[0];colors[c.localName]=v?.getAttribute('lastClr')||v?.getAttribute('val');}
    const map={},cm=all(master,'clrMap')[0],ov=all(doc,'overrideClrMapping')[0];for(const n of [cm,ov])if(n)for(const at of n.attributes)map[at.name]=at.value;
    const font=k=>kid(all(theme,k)[0],'latin')?.getAttribute('typeface')||'Calibri';
    return{doc,r,layout,lr,master,mr,theme,th:{colors,map,major:font('majorFont'),minor:font('minorFont')}};
  }

  async function background(c){
    for(const [d,r] of [[c.doc,c.r],[c.layout,c.lr],[c.master,c.mr]]){
      const bg=all(d,'bg')[0];if(!bg)continue;const p=kid(bg,'bgPr'),ref=kid(bg,'bgRef');
      if(ref){const ph=colorOf(ref,c.th),i=num(ref,'idx')-1001,fill=kids(all(c.theme,'bgFillStyleLst')[0])[i];
        if(fill?.localName==='gradFill'){const g=gradOf(fill,c.th,ph);if(g)return{background:g.css,backgroundType:'solid'};}
        return{background:ph||'#ffffff',backgroundType:'solid'};}
      const bl=kid(p,'blipFill','blip');if(bl){const src=await picture(r[bl.getAttributeNS(NSR,'embed')]?.path);if(src)return{background:src,backgroundType:'photo'};}
      const g=kid(p,'gradFill');if(g){const x=gradOf(g,c.th);if(x)return{background:x.css,backgroundType:'solid'};}
      const s=kid(p,'solidFill');if(s)return{background:colorOf(s,c.th)||'#ffffff',backgroundType:'solid'};
    }
    return{background:'#ffffff',backgroundType:'solid'};
  }

  const phOf=sp=>all(sp,'ph')[0];
  const same=(a,b)=>{if(!a||!b)return false;const ta=a.getAttribute('type')||'body',tb=b.getAttribute('type')||'body',n=t=>t==='ctrTitle'?'title':t==='subTitle'||t==='obj'?'body':t;return a.getAttribute('idx')&&a.getAttribute('idx')===b.getAttribute('idx')||n(ta)===n(tb)&&!(n(ta)==='body'&&a.getAttribute('idx')&&b.getAttribute('idx')&&a.getAttribute('idx')!==b.getAttribute('idx'));};
  const inherit=(sp,c)=>{const ph=phOf(sp);if(!ph)return[];const find=(d,exact)=>{const l=all(d,'sp').filter(s=>phOf(s));return l.find(s=>same(ph,phOf(s)))||(!exact&&l.find(s=>(phOf(s).getAttribute('type')||'body')==='body'&&!/title/i.test(ph.getAttribute('type')||'')))||null;};return[find(c.layout,true),find(c.master,false)].filter(Boolean);};

  const frame=(xf,g)=>{const o=kid(xf,'off'),e=kid(xf,'ext');if(!o||!e)return null;const x=num(o,'x')*g.sx+g.x,y=num(o,'y')*g.sy+g.y;
    return{x:Math.round(x/PX),y:Math.round(y/PX),width:Math.max(1,Math.round(num(e,'cx')*g.sx/PX)),height:Math.max(1,Math.round(num(e,'cy')*g.sy/PX)),rotation:Math.round(num(xf,'rot')/60000),...(xf.getAttribute('flipH')==='1'?{flipX:true}:{}),...(xf.getAttribute('flipV')==='1'?{flipY:true}:{})};};

  function textOf(sp,parents,c,box,shapeColor){
    const body=kid(sp,'txBody');if(!body)return null;const paras=kids(body,'p'),ph=phOf(sp),type=ph?.getAttribute('type')||(ph?'body':''),title=/title/i.test(type);
    const lines=paras.map(p=>kids(p).map(n=>n.localName==='br'?'\n':/^(r|fld)$/.test(n.localName)?kid(n,'t')?.textContent||'':'').join(''));
    const content=lines.join('\n').replace(/\v/g,'\n').replace(/\s+$/,'');if(!content.trim())return null;
    const main=paras.reduce((m,p,i)=>lines[i].length>(m.n||0)?{p,n:lines[i].length}:m,{}).p,runs=kids(main,'r').concat(kids(main,'fld'));
    const run=runs.reduce((m,r)=>(kid(r,'t')?.textContent.length||0)>(kid(m,'t')?.textContent.length||-1)?r:m,runs[0]),lvl='lvl'+(num(kid(main,'pPr'),'lvl')+1)+'pPr';
    const st=all(c.master,title?'titleStyle':ph?'bodyStyle':'otherStyle')[0];
    const pPrs=[kid(main,'pPr'),kid(body,'lstStyle',lvl),...parents.map(p=>kid(p,'txBody','lstStyle',lvl)),kid(st,lvl)].filter(Boolean);
    const rPrs=[kid(run,'rPr'),...pPrs.map(p=>kid(p,'defRPr'))].filter(Boolean);
    const attr=(l,a)=>l.find(n=>n.hasAttribute(a))?.getAttribute(a);
    const bodies=[body,...parents.map(p=>kid(p,'txBody'))].map(b=>kid(b,'bodyPr')).filter(Boolean);
    const scale=num(kid(bodies[0],'normAutofit'),'fontScale',1e5)/1e5;
    let color=null;const own=[kid(run,'rPr'),kid(kid(body,'lstStyle',lvl),'defRPr')].filter(Boolean);
    for(const r of ph?rPrs:own){const f=kid(r,'solidFill')||all(kid(r,'gradFill'),'gs')[0];if(f&&(color=colorOf(f,c.th)))break;}
    let face=rPrs.map(r=>kid(r,'latin')?.getAttribute('typeface')).find(Boolean)||(title?'+mj-lt':'+mn-lt');face=face.startsWith('+mj')?c.th.major:face.startsWith('+mn')?c.th.minor:face;
    const bu=pPrs.map(p=>kids(p).find(k=>/^bu(None|Char|AutoNum|Blip)$/.test(k.localName))).find(Boolean)?.localName;
    const sp1=pPrs.map(p=>kid(p,'lnSpc','spcPct')).find(Boolean),inset=(a,d)=>+(attr(bodies,a)??d)/PX,l=inset('lIns',91440),r=inset('rIns',91440),t=inset('tIns',45720),b=inset('bIns',45720);
    const anchor=attr(bodies,'anchor')||(type==='ctrTitle'?'b':title?'ctr':'t'),al=attr(pPrs,'algn')||'l',link=all(run,'hlinkClick')[0]?.getAttributeNS(NSR,'id');
    const u=attr(rPrs,'u'),url=link&&c.r[link]?.ext?c.r[link].path:undefined;
    return{...base(),type:'text',content,x:Math.round(box.x+l),y:Math.round(box.y+t),width:Math.max(4,Math.round(box.width-l-r)),height:Math.max(4,Math.round(box.height-t-b)),rotation:box.rotation,
      size:Math.max(6,Math.round((+(attr(rPrs,'sz')||1800)/100)*scale/.75)),color:color||shapeColor||(rPrs.map(r=>kid(r,'solidFill')).filter(Boolean).map(f=>colorOf(f,c.th))[0])||'#'+(c.th.colors[c.th.map.tx1||'dk1']||'000000'),fw:attr(rPrs,'b')==='1'?'700':'400',fs:attr(rPrs,'i')==='1'?'italic':'normal',ff:`'${face.replace(/['"]/g,'')}',Calibri,Arial,sans-serif`,
      td:u&&u!=='none'?'underline':'none',ta:al==='ctr'?'center':al==='r'?'right':'left',va:anchor==='ctr'?'middle':anchor==='b'?'bottom':'top',lh:String(+((num(sp1,'val',1e5)/1e5)*1.2).toFixed(2)),ts:'none',
      ...(bu==='buChar'||bu==='buBlip'?{list:'bullet'}:bu==='buAutoNum'?{list:'number'}:{}),...(url?{url}:{})};
  }

  async function chart(node,c,r,box){
    const id=all(node,'chart')[0]?.getAttributeNS(NSR,'id'),doc=id&&await xml(r[id]?.path);if(!doc)return null;
    const kind=all(doc,'doughnutChart')[0]?'donut':all(doc,'pieChart')[0]?'pie':all(doc,'areaChart')[0]?'area':all(doc,'lineChart')[0]?'line':all(doc,'barChart')[0]?(all(doc,'barDir')[0]?.getAttribute('val')==='bar'?'hbar':'bar'):null,series=all(doc,'ser'),ser=series[0];if(series.length>1)skipped+=series.length-1;if(!kind||!ser)return null;
    const pts=n=>{const o=[];for(const p of all(n,'pt'))o[num(p,'idx')]=kid(p,'v')?.textContent;return Array.from(o,v=>v??'');};
    const data=pts(kid(ser,'val')).map(v=>+v||0);if(!data.length)return null;
    return{...base(),...box,type:'chart',chartType:kind,plain:true,textC:'#'+(c.th.colors[c.th.map.tx1||'dk1']||'000000'),chartData:data.slice(0,24),chartLabels:pts(kid(ser,'cat')).slice(0,24),title:all(kid(doc.documentElement,'chart','title'),'t').map(t=>t.textContent).join('')||pts(kid(ser,'tx'))[0]||'Gráfico',color:colorOf(kid(ser,'spPr','solidFill'),c.th)||'#'+(c.th.colors.accent1||'4472C4'),color2:'#'+(c.th.colors.accent2||'ED7D31')};
  }

  async function tree(node,c,r,g,out,decor){
    for(const n of kids(node)){
      const t=n.localName;if(!/^(sp|pic|graphicFrame|grpSp|cxnSp|AlternateContent)$/.test(t))continue;
      if(all(n,'cNvPr')[0]?.getAttribute('hidden')==='1')continue;
      if(t==='AlternateContent'){const f=kid(n,'Fallback');if(f)await tree(f,c,r,g,out,decor);else skipped++;continue;}
      if(t==='grpSp'){const xf=kid(n,'grpSpPr','xfrm'),o=kid(xf,'off'),e=kid(xf,'ext'),co=kid(xf,'chOff'),ce=kid(xf,'chExt');let gg=g;
        if(o&&ce){const sx=num(e,'cx')/(num(ce,'cx')||1)||1,sy=num(e,'cy')/(num(ce,'cy')||1)||1;gg={sx:g.sx*sx,sy:g.sy*sy,x:g.x+g.sx*(num(o,'x')-num(co,'x')*sx),y:g.y+g.sy*(num(o,'y')-num(co,'y')*sy)};}
        const from=out.length;await tree(n,c,r,gg,out,decor);const group='grp_'+uid();for(let i=from;i<out.length;i++)out[i].group=group;continue;}
      if(decor&&phOf(n))continue;
      const parents=t==='sp'||t==='pic'?inherit(n,c):[],pr2=kid(n,'spPr');
      const box=[kid(pr2,'xfrm')||kid(n,'xfrm'),...parents.map(p=>kid(p,'spPr','xfrm'))].filter(Boolean).map(x=>frame(x,g)).find(Boolean);if(!box)continue;
      if(t==='graphicFrame'){
        const tb=all(n,'tbl')[0];
        if(tb){const cells=kids(tb,'tr').map(tr=>kids(tr,'tc').map(tc=>all(tc,'p').map(p=>all(p,'t').map(x=>x.textContent).join('')).join(' '))),first=kid(kids(tb,'tr')[0],'tc'),f=kid(first,'tcPr','solidFill'),last=kids(tb,'tr').at(-1),tc=all(last,'rPr').map(x=>colorOf(kid(x,'solidFill'),c.th)).find(Boolean),sz2=num(all(tb,'rPr').find(x=>x.hasAttribute('sz')),'sz',1800);
          out.push({...base(),...box,type:'table',cells,header:kid(tb,'tblPr')?.getAttribute('firstRow')==='1'||!!f,color:colorOf(f,c.th)||'#'+(c.th.colors.accent1||'4472C4'),color2:tc||'#'+(c.th.colors[c.th.map.tx1||'dk1']||'000000'),size:Math.round(sz2/75)});}
        else{const ch=await chart(n,c,r,box);if(ch)out.push(ch);else skipped++;}
        continue;}
      const blip=t==='pic'?kid(n,'blipFill','blip'):kid(pr2,'blipFill','blip');
      if(blip){const svg=all(blip,'svgBlip')[0],src=await picture(r[blip.getAttributeNS(NSR,'embed')]?.path)||(svg&&await picture(r[svg.getAttributeNS(NSR,'embed')]?.path));
        if(src){const cr=kid(n,'blipFill','srcRect'),geo=kid(pr2,'prstGeom')?.getAttribute('prst');out.push({...base(),...box,type:'image',src,of:cr&&cr.attributes.length?'cover':'fill',radius:geo==='roundRect'?'16px':'0px',...(geo==='ellipse'?{mask:'circle'}:{})});}else skipped++;
        if(t==='pic')continue;}
      const geo=kid(pr2,'prstGeom')?.getAttribute('prst'),ln=kid(pr2,'ln'),stl=kid(n,'style');
      const refc=(k)=>{const x=kid(stl,k);return x&&num(x,'idx')>0?colorOf(x,c.th):null;};
      const line=ln&&!kid(ln,'noFill')?colorOf(kid(ln,'solidFill'),c.th):null;
      if(t==='cxnSp'||geo==='line'||geo==='straightConnector1'){const col=line||refc('lnRef')||'#000000',w=Math.max(2,Math.round(num(ln,'w',12700)/PX)),len=Math.hypot(box.width,box.height),ang=Math.atan2(box.flipY?-box.height:box.height,box.flipX?-box.width:box.width)*180/Math.PI+box.rotation,cx=box.x+box.width/2,cy=box.y+box.height/2,arrow=['tailEnd','headEnd'].map(k=>kid(ln,k)?.getAttribute('type')).some(v=>v&&v!=='none'),hh=arrow?24:w;
        out.push({...base(),type:arrow?'arrow':'shape',shape:'rect',radius:'0px',arrowW:w,color:col,x:Math.round(cx-len/2),y:Math.round(cy-hh/2),width:Math.round(len),height:hh,rotation:Math.round(ang)});continue;}
      let fill=null,grad=null;
      if(!blip&&!kid(pr2,'noFill')){const s=kid(pr2,'solidFill'),gr=kid(pr2,'gradFill');if(s)fill=colorOf(s,c.th);else if(gr){grad=gradOf(gr,c.th);fill=grad?.from;}else for(const p of parents){const ps=kid(p,'spPr','solidFill');if(ps){fill=colorOf(ps,c.th);break;}}if(!fill&&!grad&&!phOf(n))fill=refc('fillRef');}
      if(kid(pr2,'custGeom')&&fill)skipped++;
      if(fill||line)out.push({...base(),...box,type:'shape',shape:GEOM[geo]||'rect',color:fill||'rgba(0,0,0,0)',radius:GEOM[geo]==='circle'?undefined:geo?.startsWith('round')?Math.round(Math.min(box.width,box.height)*((+(/val (\d+)/.exec(all(pr2,'gd')[0]?.getAttribute('fmla')||'')?.[1]??16667))/1e5))+'px':'0px',...(grad?{fillType:'gradient',gradStart:grad.from,gradEnd:grad.to}:{}),...(line&&!GEOM[geo]?{borderW:Math.max(1,Math.round(num(ln,'w',9525)/PX)),borderC:line}:{})});
      const tx=textOf(n,parents,c,box,refc('fontRef')||colorOf(kid(stl,'fontRef'),c.th));
      if(tx){if(fill){const g2='grp_'+uid();out.at(-1).group=g2;tx.group=g2;}out.push(tx);}
    }
  }

  const pages=[],root={sx:1,sy:1,x:0,y:0};
  for(const [i,path] of slides.entries()){
    const c=await context(path);if(!c.doc)continue;const els=[],sld=c.doc.documentElement;
    const showMaster=sld.getAttribute('showMasterSp')!=='0';
    if(showMaster){if(c.layout?.documentElement.getAttribute('showMasterSp')!=='0')await tree(all(c.master,'spTree')[0],c,c.mr,root,els,true);await tree(all(c.layout,'spTree')[0],c,c.lr,root,els,true);}
    await tree(all(c.doc,'spTree')[0],c,c.r,root,els,false);
    const nd=await xml(byType(c.r,'notesSlide')),ns=all(nd,'sp').find(s=>phOf(s)?.getAttribute('type')==='body'),notes=ns?all(ns,'p').map(p=>all(p,'t').map(t=>t.textContent).join('')).join('\n').trim():'';
    const title=all(c.doc,'sp').find(s=>/title/i.test(phOf(s)?.getAttribute('type')||''));
    pages.push({id:uid(),category:'pres',size:{w:W,h:H},...await background(c),name:(all(title,'t').map(t=>t.textContent).join('')||`Diapositiva ${i+1}`).slice(0,40),elements:els,...(notes?{notes}:{}),...(sld.getAttribute('show')==='0'?{hidden:true}:{})});
  }
  if(!pages.length)throw new Error('Presentación vacía');
  return{pages,skipped};
}
