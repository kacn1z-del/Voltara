import PptxGenJS from 'pptxgenjs';
import {CLIPS} from '../data/styles.js';
import {safeUrl} from '../components/SlideView.js';
import {themeOf} from './slides.js';
import {pdims} from './helpers.js';
import {hex,parseColor,readable} from './color.js';
import {pageToCanvas} from './export.js';

const IN=1/96; // px → pulgadas
const plainFilter=f=>!f||((f.brightness??100)===100&&(f.contrast??100)===100&&(f.saturation??100)===100&&!f.blur);
const SHAPES={triangle:'triangle',star:'star5',star4:'star4',hexagon:'hexagon',diamond:'diamond',pentagon:'pentagon',octagon:'octagon',heart:'heart',cross:'plus',arrow:'rightArrow',arrowL:'leftArrow',arrowU:'upArrow',arrowD:'downArrow',chevronR:'chevron',tag5:'homePlate',parallelogram:'parallelogram'};
const CHARTS={bar:'bar',hbar:'bar',line:'line',area:'area',pie:'pie',donut:'doughnut'};
const noStroke=s=>!s||parseFloat(s)===0;
const flat=el=>!el.flipX&&!el.flipY&&!el.shOn&&!el.glowColor&&!el.bgBlur&&(!el.bs||el.bs==='none');
const nativeText=el=>el.type==='text'&&!el.arc&&flat(el)&&noStroke(el.stroke)&&!el.highlight&&!/gradient/.test(el.color||'');
const nativeShape=el=>el.type==='shape'&&!el.path&&(SHAPES[el.shape]||!CLIPS[el.shape])&&el.fillType!=='gradient'&&flat(el)&&plainFilter(el.fi)&&!/gradient/.test(el.color||'')&&(el.shape==='rect'||el.shape==='circle'||SHAPES[el.shape]);

// Texto, rectángulos y círculos quedan editables; lo demás va como imagen independiente.
export async function pagesToPptx(pages,name,wm){
  const ppt=new PptxGenJS(),D=pdims(pages[0]);
  ppt.defineLayout({name:'VOLTARA',width:D.w*IN,height:D.h*IN});ppt.layout='VOLTARA';ppt.title=name;
  for(const pg of pages){
    const slide=ppt.addSlide(),d=pdims(pg),k=Math.min(D.w/d.w,D.h/d.h),ox=(D.w-d.w*k)/2,oy=(D.h-d.h*k)/2;
    const box=(x,y,w,h)=>({x:(ox+x*k)*IN,y:(oy+y*k)*IN,w:w*k*IN,h:h*k*IN});
    const image=async(p,b,o={},opts={})=>slide.addImage({data:(await pageToCanvas(p,{scale:2,...opts})).toDataURL('image/png'),...b,...o});
    const full=box(0,0,d.w,d.h);
    if(pg.notes)slide.addNotes(pg.notes);
    if(pg.hidden)slide.hidden=true;
    // Un filtro sobre toda la página no existe en PowerPoint: va completa como imagen.
    if(pg.bgBlur||pg.bgDim||pg.bgWarm){await image(pg,full,{},{wm});continue;}
    await image({...pg,elements:[]},full);
    for(const el of pg.elements){
      if(el.visible===false)continue;
      const rotate=(((el.rotation||0)%360)+360)%360,op=el.opacity??1,b=box(el.x,el.y,el.width,el.height);
      if(nativeText(el)){
        const c=parseColor(el.color||'#fff'),tt=el.tt,raw=String(el.content),s=tt==='uppercase'?raw.toUpperCase():tt==='lowercase'?raw.toLowerCase():raw,link=safeUrl(el.url);
        const lines=s.split('\n'),body=el.rich?el.rich.flatMap((l,i)=>{const rr=l.r.length?l.r:[{t:''}],hs=rr.some(r=>r.t.trim());return rr.map((r,j)=>({text:r.t,options:{...(r.c?{color:hex(parseColor(r.c))}:{}),...(r.b!=null?{bold:r.b}:{}),...(r.i!=null?{italic:r.i}:{}),...(r.u?{underline:{style:'sng'}}:{}),...(r.s?{fontSize:Math.round(el.size*r.s*k*7.5)/10}:{}),...(l.al?{align:l.al}:{}),...(l.lv?{indentLevel:l.lv}:{}),...(l.li&&hs?{bullet:l.li==='number'?{type:'number'}:true}:{}),breakLine:j===rr.length-1&&i<el.rich.length-1}}));}):el.list?lines.map((t,i)=>({text:t,options:{...(t.trim()?{bullet:el.list==='number'?{type:'number'}:true}:{}),breakLine:i<lines.length-1}})):link?[{text:s,options:{hyperlink:{url:link}}}]:s;
        slide.addText(body,{...b,rotate,color:hex(c),transparency:Math.round((1-c.a*op)*100),
          fontFace:(el.ff||'Arial').split(',')[0].replace(/'/g,''),fontSize:Math.max(1,Math.round(el.size*k*7.5)/10),bold:+el.fw>=600||el.fw==='bold',italic:el.fs==='italic',
          underline:el.td==='underline'?{style:'sng'}:undefined,strike:el.deco==='line-through'?'sngStrike':undefined,
          align:el.list?'left':el.ta||'center',valign:el.va||'middle',margin:0,wrap:true,lineSpacingMultiple:Math.max(.7,Math.min(3,(parseFloat(el.lh)||1.2)/1.2))});
      }else if(el.type==='table'){
        const head=hex(parseColor(el.color||'#0070cc')),tx=hex(parseColor(el.color2||'#fff')),n=Math.max(...el.cells.map(r=>r.length)),on=hex(parseColor(readable(el.color||'#0070cc','#ffffff')));
        slide.addTable(el.cells.map((r,i)=>Array.from({length:n},(_,c)=>{const hd=el.header&&!i;return{text:r[c]||'',options:{align:c?'center':'left',valign:'middle',bold:hd,color:hd?on:tx,...(hd?{fill:{color:head}}:i%2?{}:{fill:{color:tx,transparency:93}})}};})),
          {x:b.x,y:b.y,w:b.w,colW:Array(n).fill(b.w/n),rowH:Array(el.cells.length).fill(b.h/el.cells.length),fontSize:Math.round((el.size||16)*k*7.5)/10,fontFace:'Arial',border:{type:'solid',pt:.5,color:'94A3B8'}});
      }else if(el.type==='chart'&&op===1&&!rotate){
        const kind=CHARTS[el.chartType]||'bar',labels=(el.chartData||[]).map((_,i)=>el.chartLabels?.[i]||String(i+1)),main=hex(parseColor(el.color||'#00A3FF')),tx=hex(parseColor(el.plain?el.textC||themeOf(pg).tx:'#ffffff')),round=kind==='pie'||kind==='doughnut';
        if(!el.plain)slide.addShape('roundRect',{...b,rectRadius:.1,fill:{color:'0D1526',transparency:25}});
        slide.addChart(kind,[{name:el.seriesName||el.title||'Datos',labels,values:el.chartData||[]},...(round?[]:el.chartSeries||[]).map(s=>({name:s.name,labels,values:s.data}))],{...b,showTitle:!!el.title,title:el.title,titleColor:tx,titleFontSize:14,...(kind==='bar'?{barDir:el.chartType==='hbar'?'bar':'col'}:{}),...(el.unit?{dataLabelFormatCode:el.unit==='%'?'0"%"':`"${el.unit}"#,##0`}:{}),chartColors:round?[main,hex(parseColor(el.color2||'#00FF88')),'8B5CF6','FACC15','EF4444','22C55E']:[main,...(el.chartSeries||[]).map(s=>hex(parseColor(s.color)))],
          catAxisLabelColor:tx,valAxisLabelColor:tx,valGridLine:{color:'94A3B8',size:.5},showLegend:round||!!el.chartSeries?.length,legendColor:tx,legendPos:'r',showValue:!round,showPercent:round,dataLabelColor:round?'FFFFFF':tx,barGapWidthPct:40,altText:el.title||'Gráfico'});
      }else if(el.type==='arrow'){
        slide.addShape('line',{x:b.x,y:b.y+b.h/2,w:b.w,h:0,rotate,line:{color:hex(parseColor(el.color||'#00A3FF')),width:Math.max(1,(el.arrowW||3)*k*.75),endArrowType:'triangle'}});
      }else if(nativeShape(el)){
        const c=parseColor(el.color||'#00A3FF'),r=Math.min(el.radius==null?8:parseFloat(el.radius)||0,el.width/2,el.height/2),round=el.shape==='rect'&&r>0;
        const sh=SHAPES[el.shape];
        slide.addShape(sh||(el.shape==='circle'?'ellipse':round?'roundRect':'rect'),{...b,rotate,...(safeUrl(el.url)?{hyperlink:{url:safeUrl(el.url)}}:{}),fill:{color:hex(c),transparency:Math.round((1-c.a*op)*100)},
          ...(round?{rectRadius:r*k*IN}:{}),line:el.borderW>0?{color:hex(parseColor(el.borderC||'#fff')),width:el.borderW*k*.75}:undefined});
      }else{
        const pad=24;
        await image({size:{w:el.width+pad*2,h:el.height+pad*2},backgroundType:'transparent',elements:[{...el,x:pad,y:pad,rotation:0}]},box(el.x-pad,el.y-pad,el.width+pad*2,el.height+pad*2),{rotate,altText:el.type,...(safeUrl(el.url)?{hyperlink:{url:safeUrl(el.url)}}:{})});
      }
    }
    if(wm)await image({...pg,backgroundType:'transparent',pattern:null,overlay:false,elements:[]},full,{},{wm});
  }
  return await ppt.write({outputType:'blob'});
}
