import PptxGenJS from 'pptxgenjs';
import {CLIPS} from '../data/styles.js';
import {fdims} from './helpers.js';
import {pageToCanvas} from './export.js';

const IN=1/96; // px → pulgadas
const ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
// Cualquier color CSS → {color:'RRGGBB', alpha}
function parseColor(c){
  ctx.clearRect(0,0,1,1);ctx.fillStyle='#000';ctx.fillStyle=c||'#000';ctx.fillRect(0,0,1,1);
  const [r,g,b,a]=ctx.getImageData(0,0,1,1).data;
  return{color:[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase(),alpha:a/255};
}
const plainFilter=f=>!f||((f.brightness??100)===100&&(f.contrast??100)===100&&(f.saturation??100)===100&&!f.blur);
const noStroke=s=>!s||parseFloat(s)===0;
const flat=el=>!el.flipX&&!el.flipY&&!el.shOn&&!el.glowColor&&!el.bgBlur&&(!el.bs||el.bs==='none');
const nativeText=el=>el.type==='text'&&!el.arc&&flat(el)&&noStroke(el.stroke)&&!el.highlight&&!/gradient/.test(el.color||'');
const nativeShape=el=>el.type==='shape'&&!CLIPS[el.shape]&&el.fillType!=='gradient'&&flat(el)&&plainFilter(el.fi)&&!/gradient/.test(el.color||'')&&['rect','circle'].includes(el.shape);

// Texto, rectángulos y círculos quedan editables; lo demás va como imagen independiente.
export async function pagesToPptx(pages,name,wm){
  const ppt=new PptxGenJS(),D=fdims(pages[0].category||'instagram');
  ppt.defineLayout({name:'VOLTARA',width:D.w*IN,height:D.h*IN});ppt.layout='VOLTARA';ppt.title=name;
  for(const pg of pages){
    const slide=ppt.addSlide(),d=fdims(pg.category||'instagram'),k=Math.min(D.w/d.w,D.h/d.h),ox=(D.w-d.w*k)/2,oy=(D.h-d.h*k)/2;
    const box=(x,y,w,h)=>({x:(ox+x*k)*IN,y:(oy+y*k)*IN,w:w*k*IN,h:h*k*IN});
    const image=async(p,b,o={},opts={})=>slide.addImage({data:(await pageToCanvas(p,{scale:2,...opts})).toDataURL('image/png'),...b,...o});
    const full=box(0,0,d.w,d.h);
    if(pg.notes)slide.addNotes(pg.notes);
    // Un filtro sobre toda la página no existe en PowerPoint: va completa como imagen.
    if(pg.bgBlur||pg.bgDim||pg.bgWarm){await image(pg,full,{},{wm});continue;}
    await image({...pg,elements:[]},full);
    for(const el of pg.elements){
      if(el.visible===false)continue;
      const rotate=(((el.rotation||0)%360)+360)%360,op=el.opacity??1,b=box(el.x,el.y,el.width,el.height);
      if(nativeText(el)){
        const c=parseColor(el.color||'#fff'),s=String(el.content),tt=el.tt;
        slide.addText(tt==='uppercase'?s.toUpperCase():tt==='lowercase'?s.toLowerCase():s,{...b,rotate,color:c.color,transparency:Math.round((1-c.alpha*op)*100),
          fontFace:(el.ff||'Arial').split(',')[0].replace(/'/g,''),fontSize:Math.max(1,Math.round(el.size*k*7.5)/10),bold:+el.fw>=600||el.fw==='bold',italic:el.fs==='italic',
          underline:el.td==='underline'?{style:'sng'}:undefined,strike:el.deco==='line-through'?'sngStrike':undefined,
          align:el.ta||'center',valign:'middle',margin:0,wrap:true,lineSpacingMultiple:Math.max(.7,Math.min(3,(parseFloat(el.lh)||1.2)/1.2))});
      }else if(nativeShape(el)){
        const c=parseColor(el.color||'#00A3FF'),r=Math.min(el.radius==null?8:parseFloat(el.radius)||0,el.width/2,el.height/2),round=el.shape!=='circle'&&r>0;
        slide.addShape(el.shape==='circle'?'ellipse':round?'roundRect':'rect',{...b,rotate,fill:{color:c.color,transparency:Math.round((1-c.alpha*op)*100)},
          ...(round?{rectRadius:r*k*IN}:{}),line:el.borderW>0?{color:parseColor(el.borderC||'#fff').color,width:el.borderW*k*.75}:undefined});
      }else{
        const pad=24;
        await image({size:{w:el.width+pad*2,h:el.height+pad*2},backgroundType:'transparent',elements:[{...el,x:pad,y:pad,rotation:0}]},box(el.x-pad,el.y-pad,el.width+pad*2,el.height+pad*2),{rotate,altText:el.type});
      }
    }
    if(wm)await image({...pg,backgroundType:'transparent',pattern:null,overlay:false,elements:[]},full,{},{wm});
  }
  await ppt.writeFile({fileName:name+'.pptx'});
}
