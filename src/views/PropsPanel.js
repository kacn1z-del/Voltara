import {setCell,addRow,delRow,addCol,delCol} from '../lib/table.js';
import React from 'react';
import {GRADS,FONTS,BCOLS,CLIPS,CLIP_FRAMES,ANIM_GROUPS} from '../data/styles.js';

export function PropsPanel(ed){
const {selEl,updP,updE,sel,showToast,bcols,setBcols,saveBcols,alignEl,els,mvZ,togLock,dupE,delE,ungroup,pickImages,setCropM}=ed;
  if(!selEl)return React.createElement('div',{className:'ns'},
    React.createElement('i',{className:'fas fa-hand-pointer'}),
    React.createElement('p',null,'Seleccioná un elemento para ver sus propiedades'),
    React.createElement('div',{style:{marginTop:'10px',width:'100%'}},
      React.createElement('div',{className:'sl',style:{margin:'0 0 5px'}},'Fondo rápido'),
      React.createElement('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'4px'}},
        GRADS.slice(0,6).map(g=>React.createElement('div',{key:g.l,title:g.l,className:'gs',style:{height:'28px',background:g.v},onClick:()=>updP(p=>({...p,background:g.v,backgroundType:'solid'}))}))
      )
    )
  );
  const fi=selEl.fi||{brightness:100,contrast:100,saturation:100,blur:0};
  const uF=(k,v)=>updE(sel,{fi:{...fi,[k]:v}});
  return React.createElement('div',null,
    // Pos & size
    React.createElement('div',{className:'rs2'},
      React.createElement('div',{className:'rl'},'Posición y tamaño'),
      React.createElement('div',{className:'rr'},
        React.createElement('span',{style:{fontSize:'8px',color:'var(--mu)',width:'10px'}},React.createElement('i',{className:'fas fa-left-right',style:{fontSize:'8px'}})),
        React.createElement('input',{className:'ri',type:'number',value:selEl.x,onChange:e=>updE(sel,{x:+e.target.value})}),
        React.createElement('span',{style:{fontSize:'8px',color:'var(--mu)',width:'10px'}},React.createElement('i',{className:'fas fa-up-down',style:{fontSize:'8px'}})),
        React.createElement('input',{className:'ri',type:'number',value:selEl.y,onChange:e=>updE(sel,{y:+e.target.value})})
      ),
      React.createElement('div',{className:'rr'},
        React.createElement('span',{style:{fontSize:'8px',color:'var(--mu)',width:'10px'}},React.createElement('i',{className:'fas fa-arrows-left-right',style:{fontSize:'8px'}})),
        React.createElement('input',{className:'ri',type:'number',value:selEl.width,onChange:e=>updE(sel,{width:Math.max(4,+e.target.value)})}),
        React.createElement('span',{style:{fontSize:'8px',color:'var(--mu)',width:'10px'}},React.createElement('i',{className:'fas fa-arrows-up-down',style:{fontSize:'8px'}})),
        React.createElement('input',{className:'ri',type:'number',value:selEl.height,onChange:e=>updE(sel,{height:Math.max(4,+e.target.value)})})
      ),
      React.createElement('div',{className:'rr'},
        React.createElement('span',{style:{fontSize:'8px',color:'var(--mu)',width:'10px'}},React.createElement('i',{className:'fas fa-rotate',style:{fontSize:'8px'}})),
        React.createElement('input',{className:'ri',type:'number',value:selEl.rotation||0,onChange:e=>updE(sel,{rotation:+e.target.value})}),
        React.createElement('button',{className:'bi',style:{width:'26px',height:'26px',fontSize:'10px'},onClick:()=>updE(sel,{rotation:0})},React.createElement('i',{className:'fas fa-undo'}))
      )
    ),
    // Opacity
    React.createElement('div',{className:'rs2'},
      React.createElement('div',{className:'rl'},'Opacidad'),
      React.createElement('div',{className:'rr'},
        React.createElement('input',{type:'range',min:.05,max:1,step:.05,value:String(selEl.opacity!==undefined?selEl.opacity:1),onChange:e=>updE(sel,{opacity:parseFloat(e.target.value)})}),
        React.createElement('span',{style:{fontSize:'10px',color:'var(--mu)',minWidth:'26px',textAlign:'right'}},Math.round((selEl.opacity!==undefined?selEl.opacity:1)*100)+'%')
      )
    ),
    // Text
    selEl.type==='text'&&React.createElement(React.Fragment,null,
      React.createElement('div',{className:'rs2'},
        React.createElement('div',{className:'rl'},'Tipografía'),
        !selEl.arc&&React.createElement('div',{className:'tbtn'},
          [['bullet','fa-list-ul','Viñetas'],['number','fa-list-ol','Numeración']].map(([k,i,t])=>React.createElement('button',{key:k,className:'bi'+(selEl.list===k?' on':''),title:t,'aria-label':t,onClick:()=>updE(sel,{list:selEl.list===k?undefined:k})},React.createElement('i',{className:'fas '+i}))),
          [['top','fa-arrow-up','Texto arriba'],['middle','fa-grip-lines','Texto al medio'],['bottom','fa-arrow-down','Texto abajo']].map(([k,i,t])=>React.createElement('button',{key:k,className:'bi'+((selEl.va||'middle')===k?' on':''),title:t,'aria-label':t,onClick:()=>updE(sel,{va:k})},React.createElement('i',{className:'fas '+i})))),
        React.createElement('select',{className:'rsel',value:selEl.ff||FONTS[0].v,onChange:e=>updE(sel,{ff:e.target.value}),style:{marginBottom:'4px'}},FONTS.map(f=>React.createElement('option',{key:f.v,value:f.v},f.l))),
        React.createElement('div',{className:'rr'},
          React.createElement('input',{className:'ri',type:'number',min:6,max:400,value:selEl.size||24,onChange:e=>updE(sel,{size:+e.target.value})}),
          React.createElement('button',{className:'bi'+(selEl.fw==='700'?' on':''),style:{fontWeight:'700',width:'26px',height:'26px'},onClick:()=>updE(sel,{fw:selEl.fw==='700'?'400':'700'})},'B'),
          React.createElement('button',{className:'bi'+(selEl.fs==='italic'?' on':''),style:{fontStyle:'italic',width:'26px',height:'26px'},onClick:()=>updE(sel,{fs:selEl.fs==='italic'?'normal':'italic'})},'I'),
          React.createElement('button',{className:'bi'+(selEl.td==='underline'?' on':''),style:{width:'26px',height:'26px'},onClick:()=>updE(sel,{td:selEl.td==='underline'?'none':'underline'})},React.createElement('i',{className:'fas fa-underline'}))
        ),
        React.createElement('div',{className:'rr'},['left','center','right'].map(a=>React.createElement('button',{key:a,className:'bi'+(selEl.ta===a?' on':''),style:{flex:1},onClick:()=>updE(sel,{ta:a})},React.createElement('i',{className:`fas fa-align-${a}`})))),
        React.createElement('div',{className:'rr'},
          React.createElement('button',{className:'bi'+(selEl.autoSize?' on':''),style:{flex:1,fontSize:'9px',fontWeight:700},title:'Autoajustar tamaño',onClick:()=>updE(sel,{autoSize:!selEl.autoSize})},'Auto'),
        React.createElement('button',{className:'bi'+(selEl.tt==='uppercase'?' on':''),style:{flex:1,fontSize:'9px',fontWeight:700},title:'Mayúsculas',onClick:()=>updE(sel,{tt:selEl.tt==='uppercase'?'none':'uppercase'})},'AA'),
          React.createElement('button',{className:'bi'+(selEl.tt==='lowercase'?' on':''),style:{flex:1,fontSize:'9px',fontWeight:700},title:'Minúsculas',onClick:()=>updE(sel,{tt:selEl.tt==='lowercase'?'none':'lowercase'})},'aa'),
          React.createElement('button',{className:'bi'+(selEl.tt==='capitalize'?' on':''),style:{flex:1,fontSize:'9px',fontWeight:700},title:'Capitalizar',onClick:()=>updE(sel,{tt:selEl.tt==='capitalize'?'none':'capitalize'})},'Aa'),
          React.createElement('button',{className:'bi'+(selEl.deco==='line-through'?' on':''),style:{flex:1,fontSize:'10px'},title:'Tachado',onClick:()=>updE(sel,{deco:selEl.deco==='line-through'?'none':'line-through'})},React.createElement('i',{className:'fas fa-strikethrough'}))
        ),
        React.createElement('div',{className:'rr'},
          React.createElement('span',{style:{fontSize:'9px',color:'var(--mu)',width:'36px'}},'Interl.'),
          React.createElement('input',{type:'range',min:.8,max:3,step:.1,value:parseFloat(selEl.lh)||1.2,onChange:e=>updE(sel,{lh:e.target.value})}),
          React.createElement('span',{style:{fontSize:'10px',color:'var(--mu)',minWidth:'22px',textAlign:'right'}},parseFloat(selEl.lh||1.2).toFixed(1))
        ),
        React.createElement('div',{className:'rr'},
          React.createElement('span',{style:{fontSize:'9px',color:'var(--mu)',width:'36px'}},'Borde'),
          React.createElement('input',{type:'range',min:0,max:8,step:.5,value:parseFloat(selEl.stroke||'0')||0,onChange:e=>updE(sel,{stroke:`${e.target.value}px ${selEl.strokeC||'#000'}`})}),
          React.createElement('input',{type:'color',value:selEl.strokeC||'#000000',onChange:e=>updE(sel,{strokeC:e.target.value,stroke:`${parseFloat(selEl.stroke||'0')||1}px ${e.target.value}`})})
        )
      ),
      React.createElement('div',{className:'rs2'},
        React.createElement('div',{className:'rl',style:{justifyContent:'space-between'}},
          'Color de texto',
          React.createElement('button',{style:{fontSize:'9px',padding:'2px 7px',borderRadius:'5px',border:'1px solid var(--bo)',background:'transparent',color:'var(--mu)',cursor:'pointer'},
            onClick:()=>{const gOpts=['linear-gradient(135deg,#00A3FF,#00FF88)','linear-gradient(135deg,#8b5cf6,#ec4899)','linear-gradient(135deg,#f59e0b,#ef4444)','linear-gradient(135deg,#00FF88,#facc15)'];const g=gOpts[Math.floor(Math.random()*gOpts.length)];updE(sel,{colorGrad:g,useGrad:true});showToast('Degradado de texto ✓');}},'✨ Degradado')
        ),
        React.createElement('div',{className:'cr',style:{marginBottom:'4px'}},BCOLS.map(c=>React.createElement('div',{key:c,className:'cd'+(selEl.color===c?' on':''),style:{background:c,border:c==='#ffffff'?'1px solid rgba(255,255,255,.3)':undefined},onClick:()=>updE(sel,{color:c})}))),
        React.createElement('div',{className:'cr',style:{marginBottom:'4px'}},bcols.map((c,i)=>React.createElement('div',{key:i,className:'cd'+(selEl.color===c?' on':''),style:{background:c},onClick:()=>{updE(sel,{color:c});setBcols(p=>[...new Set([c,...p])].slice(0,12));}})),),
        React.createElement('div',{className:'rr'},
          React.createElement('input',{type:'color',value:selEl.color||'#ffffff',onChange:e=>{updE(sel,{color:e.target.value});saveBcols([...new Set([e.target.value,...bcols])].slice(0,12));}}),
          React.createElement('input',{className:'ri',value:selEl.color||'#ffffff',onChange:e=>updE(sel,{color:e.target.value}),style:{fontFamily:'monospace',fontSize:'11px'}}),
          window.EyeDropper&&React.createElement('button',{className:'bi',style:{width:'27px',height:'27px',fontSize:'10px'},title:'Cuentagotas',onClick:async()=>{try{const ed=new window.EyeDropper();const r=await ed.open();updE(sel,{color:r.sRGBHex});saveBcols([...new Set([r.sRGBHex,...bcols])].slice(0,12));showToast('Color capturado ✓');}catch{}}},React.createElement('i',{className:'fas fa-eye-dropper'})),
          React.createElement('button',{className:'bi',style:{width:'27px',height:'27px',fontSize:'10px'},title:'Aplicar a todos los textos',onClick:()=>{updP(p=>({...p,elements:p.elements.map(e=>e.type==='text'?{...e,color:selEl.color}:e)}));showToast('Color aplicado a todos ✓');}},React.createElement('i',{className:'fas fa-paint-roller'}))
        )
      )
    ),
    // Shape
    selEl.type==='shape'&&React.createElement(React.Fragment,null,
      React.createElement('div',{className:'rs2'},
        React.createElement('div',{className:'rl',style:{justifyContent:'space-between'}},
          'Color',
          React.createElement('div',{style:{display:'flex',gap:'3px'}},
            React.createElement('button',{className:'pl'+(selEl.fillType!=='gradient'?' on':''),style:{margin:0,fontSize:'9px'},onClick:()=>updE(sel,{fillType:'solid'})},'Sólido'),
            React.createElement('button',{className:'pl'+(selEl.fillType==='gradient'?' on':''),style:{margin:0,fontSize:'9px'},onClick:()=>updE(sel,{fillType:'gradient',gradStart:selEl.gradStart||selEl.color||'#00A3FF',gradEnd:selEl.gradEnd||'#00FF88'})},'Degradado')
          )
        ),
        selEl.fillType==='gradient'?React.createElement('div',{style:{marginBottom:'6px'}},
          React.createElement('div',{style:{height:'28px',borderRadius:'7px',background:`linear-gradient(135deg,${selEl.gradStart||'#00A3FF'},${selEl.gradEnd||'#00FF88'})`,marginBottom:'5px',border:'1px solid var(--bo)'}}),
          React.createElement('div',{className:'rr'},
            React.createElement('span',{style:{fontSize:'9px',color:'var(--mu)',width:'36px'}},'Color 1'),
            React.createElement('input',{type:'color',value:selEl.gradStart||'#00A3FF',onChange:e=>updE(sel,{gradStart:e.target.value})}),
            React.createElement('span',{style:{fontSize:'9px',color:'var(--mu)',width:'36px',marginLeft:'6px'}},'Color 2'),
            React.createElement('input',{type:'color',value:selEl.gradEnd||'#00FF88',onChange:e=>updE(sel,{gradEnd:e.target.value})})
          )
        ):React.createElement('div',{className:'cr',style:{marginBottom:'4px'}},BCOLS.map(c=>React.createElement('div',{key:c,className:'cd'+(selEl.color===c?' on':''),style:{background:c},onClick:()=>updE(sel,{color:c})}))),
        React.createElement('div',{className:'cr',style:{marginBottom:'4px'}},bcols.map((c,i)=>React.createElement('div',{key:i,className:'cd'+(selEl.color===c?' on':''),style:{background:c},onClick:()=>updE(sel,{color:c})}))),
        React.createElement('div',{className:'rr'},React.createElement('input',{type:'color',value:selEl.color||'#00A3FF',onChange:e=>updE(sel,{color:e.target.value})}),React.createElement('input',{className:'ri',value:selEl.color||'#00A3FF',onChange:e=>updE(sel,{color:e.target.value}),style:{fontFamily:'monospace',fontSize:'11px'}}))
      ),
      React.createElement('div',{className:'rs2'},
        React.createElement('div',{className:'rl'},'Borde'),
        React.createElement('div',{className:'rr'},
          React.createElement('span',{style:{fontSize:'9px',color:'var(--mu)',width:'42px'}},'Grosor'),
          React.createElement('input',{type:'range',min:0,max:20,step:1,value:selEl.borderW||0,onChange:e=>updE(sel,{borderW:+e.target.value})}),
          React.createElement('span',{style:{fontSize:'10px',color:'var(--mu)',minWidth:'20px'}},(selEl.borderW||0)+'px'),
          (selEl.borderW||0)>0&&React.createElement('input',{type:'color',value:selEl.borderC||'#ffffff',onChange:e=>updE(sel,{borderC:e.target.value})})
        )
      ),
      !CLIPS[selEl.shape]&&React.createElement('div',{className:'rs2'},
        React.createElement('div',{className:'rl'},'Radio de borde'),
        React.createElement('div',{className:'rr'},
          React.createElement('input',{type:'range',min:0,max:999,step:1,value:parseInt(selEl.radius)||0,onChange:e=>updE(sel,{radius:e.target.value+'px'})}),
          React.createElement('span',{style:{fontSize:'10px',color:'var(--mu)',minWidth:'28px',textAlign:'right'}},(parseInt(selEl.radius)||0)+'px')
        )
      )
    ),
    // Image
    selEl.type==='image'&&React.createElement('div',{className:'rs2'},
      React.createElement('div',{className:'rl'},'Imagen'),
      React.createElement('div',{className:'rr'},
        React.createElement('label',{className:'upl'},React.createElement('i',{className:'fas fa-arrows-rotate'}),'Reemplazar',React.createElement('input',{type:'file',accept:'image/*',onChange:pickImages(l=>{updE(sel,{src:l[0].src,cw:undefined});showToast('Imagen reemplazada ✓');})})),
        React.createElement('button',{className:'upl',onClick:()=>{if(selEl.cw)updE(sel,{cw:undefined});setCropM(true);}},React.createElement('i',{className:'fas fa-crop'}),'Recortar')),
      React.createElement('div',{className:'msk'},[['','Sin marco'],['circle','Círculo'],['roundRectLg','Redondeado'],['arch','Arco'],['hexagon','Hexágono'],['diamond','Rombo'],['star','Estrella'],['slash','Diagonal']].map(([k,t])=>React.createElement('button',{key:k,title:t,'aria-label':'Marco: '+t,className:(selEl.mask||'')===k?'on':'',onClick:()=>updE(sel,{mask:k||undefined})},React.createElement('span',{style:{clipPath:CLIP_FRAMES[k]||'none'}})))),
      React.createElement('select',{className:'rsel',value:selEl.of||'cover',onChange:e=>updE(sel,{of:e.target.value}),style:{marginBottom:'4px'}},
        React.createElement('option',{value:'cover'},'Llenar'),React.createElement('option',{value:'contain'},'Ajustar'),React.createElement('option',{value:'fill'},'Estirar')
      ),
      React.createElement('div',{className:'rr',style:{marginTop:'4px'}},
        React.createElement('span',{style:{fontSize:'9px',color:'var(--mu)',width:'46px'}},'Viñeta'),
        React.createElement('input',{type:'range',min:0,max:100,step:5,value:selEl.vignette||0,onChange:e=>updE(sel,{vignette:+e.target.value})}),
        React.createElement('span',{style:{fontSize:'10px',color:'var(--mu)',minWidth:'24px'}},(selEl.vignette||0)+'%')
      ),
      React.createElement('div',{className:'rr'},
        React.createElement('span',{style:{fontSize:'9px',color:'var(--mu)',width:'34px'}},'Radio'),
        React.createElement('input',{type:'range',min:0,max:100,step:2,value:parseInt(selEl.radius)||0,onChange:e=>updE(sel,{radius:e.target.value+'px'})}),
        React.createElement('span',{style:{fontSize:'10px',color:'var(--mu)',minWidth:'24px'}},(parseInt(selEl.radius)||0)+'px')
      )
    ),
    // Tabla
    selEl.type==='table'&&React.createElement('div',{className:'rs2'},
      React.createElement('div',{className:'rl'},'Tabla'),
      React.createElement('div',{className:'tcells',style:{gridTemplateColumns:`repeat(${Math.max(...selEl.cells.map(r=>r.length))},minmax(76px,1fr))`}},selEl.cells.flatMap((r,i)=>r.map((c,j)=>React.createElement('input',{key:i+'-'+j,className:'ri','aria-label':`Fila ${i+1}, columna ${j+1}`,value:c,onChange:e=>updE(sel,{cells:setCell(selEl.cells,i,j,e.target.value)})})))),
      React.createElement('div',{className:'tbtn'},[['+ Fila',addRow],['− Fila',delRow],['+ Columna',addCol],['− Columna',delCol]].map(([t,fn])=>React.createElement('button',{key:t,className:'pl',onClick:()=>updE(sel,{cells:fn(selEl.cells)})},t))),
      React.createElement('div',{className:'rr'},React.createElement('label',{style:{display:'flex',gap:'6px',alignItems:'center',fontSize:'11px',color:'var(--tx2)',flex:1}},React.createElement('input',{type:'checkbox',checked:!!selEl.header,onChange:e=>updE(sel,{header:e.target.checked})}),'Encabezado'),
        React.createElement('input',{type:'color','aria-label':'Color del encabezado',value:/^#[0-9a-f]{6}$/i.test(selEl.color)?selEl.color:'#0070cc',onChange:e=>updE(sel,{color:e.target.value})}),React.createElement('input',{type:'color','aria-label':'Color del texto',value:/^#[0-9a-f]{6}$/i.test(selEl.color2)?selEl.color2:'#ffffff',onChange:e=>updE(sel,{color2:e.target.value})})),
      React.createElement('div',{className:'rr'},React.createElement('span',{style:{fontSize:'10px',color:'var(--mu)',width:'52px'}},'Letra'),React.createElement('input',{type:'range',min:8,max:80,value:selEl.size||16,onChange:e=>updE(sel,{size:+e.target.value})}))
    ),
    // Gráfico
    selEl.type==='chart'&&React.createElement('div',{className:'rs2'},
      React.createElement('div',{className:'rl'},'Gráfico'),
      React.createElement('div',{className:'tbtn'},[['bar','Columnas'],['hbar','Barras'],['line','Líneas'],['area','Área'],['pie','Pastel'],['donut','Dona']].map(([k,l])=>React.createElement('button',{key:k,className:'pl'+((selEl.chartType||'bar')===k?' on':''),onClick:()=>updE(sel,{chartType:k})},l))),
      React.createElement('div',{className:'rr'},React.createElement('input',{className:'ri',value:selEl.title||'',placeholder:'Título',onChange:e=>updE(sel,{title:e.target.value})}),React.createElement('select',{className:'rsel','aria-label':'Unidad',style:{width:'70px',flex:'none'},value:selEl.unit||'',onChange:e=>updE(sel,{unit:e.target.value})},[['','Sin unidad'],['₡','₡'],['$','$'],['%','%']].map(([k,l])=>React.createElement('option',{key:k,value:k},l)))),
      React.createElement('div',{className:'rr'},React.createElement('label',{style:{display:'flex',gap:'6px',alignItems:'center',fontSize:'11px',color:'var(--tx2)',flex:1}},React.createElement('input',{type:'checkbox',checked:!selEl.plain,onChange:e=>updE(sel,{plain:!e.target.checked})}),'Fondo oscuro'),React.createElement('input',{type:'color','aria-label':'Color del texto del gráfico',value:/^#[0-9a-f]{6}$/i.test(selEl.textC)?selEl.textC:'#ffffff',onChange:e=>updE(sel,{textC:e.target.value})})),
      (selEl.chartData||[]).map((v,i)=>React.createElement('div',{key:i,className:'rr'},
        React.createElement('input',{className:'ri','aria-label':'Etiqueta '+(i+1),value:selEl.chartLabels?.[i]||'',onChange:e=>updE(sel,{chartLabels:selEl.chartData.map((_,j)=>j===i?e.target.value:selEl.chartLabels?.[j]||'')})}),
        React.createElement('input',{className:'ri','aria-label':'Valor '+(i+1),type:'number',min:0,value:v,onChange:e=>updE(sel,{chartData:selEl.chartData.map((x,j)=>j===i?Math.max(0,+e.target.value):x)})}),
        selEl.chartData.length>2&&React.createElement('button',{className:'bi','aria-label':'Quitar dato',style:{width:'26px',height:'26px'},onClick:()=>updE(sel,{chartData:selEl.chartData.filter((_,j)=>j!==i),chartLabels:(selEl.chartLabels||[]).filter((_,j)=>j!==i)})},React.createElement('i',{className:'fas fa-xmark'}))
      )),
      selEl.chartSeries?.map((s,k)=>React.createElement('div',{key:'s'+k,className:'rr'},React.createElement('input',{type:'color','aria-label':'Color de '+s.name,value:/^#[0-9a-f]{6}$/i.test(s.color)?s.color:'#888888',onChange:e=>updE(sel,{chartSeries:selEl.chartSeries.map((x,j)=>j===k?{...x,color:e.target.value}:x)})}),React.createElement('input',{className:'ri','aria-label':'Nombre de la serie',value:s.name,onChange:e=>updE(sel,{chartSeries:selEl.chartSeries.map((x,j)=>j===k?{...x,name:e.target.value}:x)})}),React.createElement('input',{className:'ri','aria-label':'Valores de '+s.name,title:'Valores separados por punto y coma',defaultValue:s.data.join('; '),onBlur:e=>updE(sel,{chartSeries:selEl.chartSeries.map((x,j)=>j===k?{...x,data:e.target.value.split(';').map(v=>+v.trim().replace(',','.')||0)}:x)})}),React.createElement('button',{className:'bi','aria-label':'Quitar serie',style:{width:'26px',height:'26px'},onClick:()=>{const l=selEl.chartSeries.filter((_,j)=>j!==k);updE(sel,{chartSeries:l.length?l:undefined});}},React.createElement('i',{className:'fas fa-xmark'})))),
      !['pie','donut'].includes(selEl.chartType)&&(selEl.chartSeries?.length||0)<5&&React.createElement('button',{className:'bg2',style:{width:'100%',justifyContent:'center',fontSize:'11px',margin:'3px 0'},onClick:()=>{const n=(selEl.chartSeries||[]).length;updE(sel,{chartSeries:[...(selEl.chartSeries||[]),{name:'Serie '+(n+2),color:['#00FF88','#facc15','#ec4899','#8b5cf6','#f97316'][n],data:selEl.chartData.map(v=>Math.round(v*.8))}]});}},React.createElement('i',{className:'fas fa-layer-group'}),' Agregar serie'),
      selEl.chartData?.length<12&&React.createElement('button',{className:'bg2',style:{width:'100%',justifyContent:'center',fontSize:'11px',margin:'3px 0 6px'},onClick:()=>updE(sel,{chartData:[...selEl.chartData,50],chartLabels:[...(selEl.chartLabels||[]),'Nuevo']})},React.createElement('i',{className:'fas fa-plus'}),' Agregar dato'),
      React.createElement('div',{className:'cr'},BCOLS.map(c=>React.createElement('div',{key:c,className:'cd'+(selEl.color===c?' on':''),style:{background:c},onClick:()=>updE(sel,{color:c})})))
    ),
    selEl.arc&&React.createElement('div',{className:'rs2'},
      React.createElement('div',{className:'rl'},'Arco'),
      [['arcR','Radio',40,Math.max(400,selEl.arcR||0),5],['arcSpan','Apertura',.5,6.2,.1]].map(([k,l,min,max,step])=>React.createElement('div',{key:k,className:'rr'},React.createElement('span',{style:{fontSize:'9px',color:'var(--mu)',width:'50px'}},l),React.createElement('input',{type:'range',min,max,step,value:selEl[k],onChange:e=>updE(sel,{[k]:+e.target.value})})))
    ),
    selEl.group&&React.createElement('div',{className:'rs2'},React.createElement('button',{className:'bg2',style:{width:'100%',justifyContent:'center',fontSize:'11px'},onClick:()=>ungroup(selEl.group)},React.createElement('i',{className:'fas fa-object-ungroup'}),' Separar grupo')),
    // Timer props
    selEl.type==='timer'&&React.createElement('div',{className:'rs2'},
      React.createElement('div',{className:'rl'},'Countdown'),
      React.createElement('div',{className:'rr'},
        React.createElement('span',{style:{fontSize:'9px',color:'var(--mu)',width:'44px'}},'Horas'),
        React.createElement('input',{className:'ri',type:'number',min:0,max:999,value:Math.floor(Math.max(0,((selEl.targetMs||Date.now())-Date.now())/3600000)),onChange:e=>updE(sel,{targetMs:Date.now()+(+e.target.value*3600000+(Math.floor(Math.max(0,((selEl.targetMs||Date.now())-Date.now())%3600000/60000)))*60000)})})
      ),
      React.createElement('div',{className:'rr'},
        React.createElement('span',{style:{fontSize:'9px',color:'var(--mu)',width:'44px'}},'Etiqueta'),
        React.createElement('input',{className:'ri',value:selEl.label||'',onChange:e=>updE(sel,{label:e.target.value}),placeholder:'OFERTA TERMINA EN'})
      ),
      React.createElement('div',{className:'cr'},BCOLS.map(c=>React.createElement('div',{key:c,className:'cd'+(selEl.color===c?' on':''),style:{background:c},onClick:()=>updE(sel,{color:c})})))
    ),
    // Progress bar props
    selEl.type==='progress'&&React.createElement('div',{className:'rs2'},
      React.createElement('div',{className:'rl'},'Barra de progreso'),
      React.createElement('div',{className:'rr'},
        React.createElement('span',{style:{fontSize:'9px',color:'var(--mu)',width:'44px'}},'%'),
        React.createElement('input',{type:'range',min:0,max:100,step:1,value:selEl.pct||75,onChange:e=>updE(sel,{pct:+e.target.value})}),
        React.createElement('span',{style:{fontSize:'11px',fontWeight:700,color:'var(--ac)',minWidth:'28px'}},(selEl.pct||75)+'%')
      ),
      React.createElement('div',{className:'rr'},
        React.createElement('span',{style:{fontSize:'9px',color:'var(--mu)',width:'44px'}},'Etiqueta'),
        React.createElement('input',{className:'ri',value:selEl.label||'',onChange:e=>updE(sel,{label:e.target.value}),placeholder:'Progreso'})
      ),
      React.createElement('div',{className:'rr'},
        React.createElement('span',{style:{fontSize:'9px',color:'var(--mu)',width:'44px'}},'Grosor'),
        React.createElement('input',{type:'range',min:4,max:40,step:2,value:selEl.barH||10,onChange:e=>updE(sel,{barH:+e.target.value})}),
        React.createElement('span',{style:{fontSize:'10px',color:'var(--mu)',minWidth:'24px'}},(selEl.barH||10)+'px')
      ),
      React.createElement('div',{className:'cr'},BCOLS.map(c=>React.createElement('div',{key:c,className:'cd'+(selEl.color===c?' on':''),style:{background:c},onClick:()=>updE(sel,{color:c})})))
    ),
    // Filters

    (selEl.type==='image'||selEl.type==='shape')&&React.createElement('div',{className:'rs2'},
      React.createElement('div',{className:'rl'},'Filtros'),
      [{k:'brightness',l:'Brillo',mn:0,mx:200},{k:'contrast',l:'Contraste',mn:0,mx:200},{k:'saturation',l:'Saturac.',mn:0,mx:200},{k:'blur',l:'Desenfoque',mn:0,mx:20,st:.5}]
      .map(({k,l,mn,mx,st})=>React.createElement('div',{key:k,style:{display:'flex',alignItems:'center',gap:'4px',marginBottom:'4px'}},
        React.createElement('span',{style:{fontSize:'9px',color:'var(--mu)',width:'50px',flexShrink:0}},l),
        React.createElement('input',{type:'range',min:mn,max:mx,step:st||5,value:fi[k]!==undefined?fi[k]:(k==='blur'?0:100),onChange:e=>uF(k,+e.target.value)}),
        React.createElement('span',{style:{fontSize:'10px',color:'var(--mu)',minWidth:'24px',textAlign:'right'}},fi[k]!==undefined?fi[k]:(k==='blur'?0:100))
      )),
      React.createElement('button',{className:'bg2',style:{fontSize:'11px',width:'100%',justifyContent:'center',marginTop:'2px',display:'flex',alignItems:'center',gap:'4px'},onClick:()=>updE(sel,{fi:{brightness:100,contrast:100,saturation:100,blur:0}})},React.createElement('i',{className:'fas fa-undo'}),' Reiniciar')
    ),
    // Shadow
    React.createElement('div',{className:'rs2'},
      React.createElement('div',{className:'rl'},'Sombra'),
      React.createElement('div',{className:'rr'},
        React.createElement('button',{className:'bi'+(selEl.shOn?' on':''),style:{width:'27px',height:'27px',fontSize:'11px'},
          onClick:()=>updE(sel,{shOn:!selEl.shOn,shX:selEl.shX||2,shY:selEl.shY||2,shB:selEl.shB||8,shC:selEl.shC||'rgba(0,0,0,.7)'})},
          React.createElement('i',{className:`fas ${selEl.shOn?'fa-toggle-on':'fa-toggle-off'}`})),
        React.createElement('span',{style:{fontSize:'11px',color:'var(--mu)',flex:1}},selEl.shOn?'Activa':'Inactiva'),
        selEl.shOn&&React.createElement('input',{type:'color',value:(selEl.shC||'#000000').replace(/rgba\?\([^)]+\)/,'#000000'),onChange:e=>updE(sel,{shC:e.target.value})})
      ),
      selEl.shOn&&React.createElement(React.Fragment,null,
        React.createElement('div',{className:'rr'},
          React.createElement('span',{style:{fontSize:'9px',color:'var(--mu)',width:'36px'}},'Offset X'),
          React.createElement('input',{type:'range',min:-30,max:30,step:1,value:selEl.shX||2,onChange:e=>updE(sel,{shX:+e.target.value})}),
          React.createElement('span',{style:{fontSize:'10px',color:'var(--mu)',minWidth:'22px'}},(selEl.shX||2)+'px')
        ),
        React.createElement('div',{className:'rr'},
          React.createElement('span',{style:{fontSize:'9px',color:'var(--mu)',width:'36px'}},'Offset Y'),
          React.createElement('input',{type:'range',min:-30,max:30,step:1,value:selEl.shY||2,onChange:e=>updE(sel,{shY:+e.target.value})}),
          React.createElement('span',{style:{fontSize:'10px',color:'var(--mu)',minWidth:'22px'}},(selEl.shY||2)+'px')
        ),
        React.createElement('div',{className:'rr'},
          React.createElement('span',{style:{fontSize:'9px',color:'var(--mu)',width:'36px'}},'Blur'),
          React.createElement('input',{type:'range',min:0,max:60,step:1,value:selEl.shB||8,onChange:e=>updE(sel,{shB:+e.target.value})}),
          React.createElement('span',{style:{fontSize:'10px',color:'var(--mu)',minWidth:'22px'}},(selEl.shB||8)+'px')
        ),
        React.createElement('button',{className:'bg2',style:{fontSize:'10px',width:'100%',justifyContent:'center',marginTop:'3px',display:'flex',gap:'4px'},
          onClick:()=>{
            const x=selEl.shX||2,y=selEl.shY||2,b=selEl.shB||8,c=selEl.shC||'rgba(0,0,0,.7)';
            if(selEl.type==='text')updE(sel,{ts:`${x}px ${y}px ${b}px ${c}`});
            else updE(sel,{bs:`${x}px ${y}px ${b}px ${c}`});
            showToast('Sombra aplicada ✓');
          }
        },React.createElement('i',{className:'fas fa-check'}),' Aplicar sombra')
      )
    ),
    // Flip
    React.createElement('div',{className:'rs2'},
      React.createElement('div',{className:'rl'},'Voltear'),
      React.createElement('div',{className:'rr'},
        React.createElement('button',{className:'bg2',style:{flex:1,justifyContent:'center',fontSize:'11px',display:'flex',alignItems:'center',gap:'4px'},onClick:()=>updE(sel,{flipX:!selEl.flipX})},React.createElement('i',{className:'fas fa-left-right'}),' Horizontal'),
        React.createElement('button',{className:'bg2',style:{flex:1,justifyContent:'center',fontSize:'11px',display:'flex',alignItems:'center',gap:'4px'},onClick:()=>updE(sel,{flipY:!selEl.flipY})},React.createElement('i',{className:'fas fa-up-down'}),' Vertical')
      )
    ),
    // Align
    React.createElement('div',{className:'rs2'},
      React.createElement('div',{className:'rl'},'Alinear'),
      React.createElement('div',{style:{display:'flex',flexWrap:'wrap',gap:'3px'}},
        [{i:'fa-arrow-left',t:'Izq.',a:'l'},{i:'fa-arrows-left-right',t:'Centro H',a:'ch'},{i:'fa-arrow-right',t:'Der.',a:'r'},
         {i:'fa-arrow-up',t:'Arriba',a:'t'},{i:'fa-arrows-up-down',t:'Centro V',a:'cv'},{i:'fa-arrow-down',t:'Abajo',a:'b'},{i:'fa-crosshairs',t:'Centrar',a:'c'}]
        .map(({i,t,a})=>React.createElement('button',{key:a,className:'bi',title:t,style:{width:'27px',height:'27px',fontSize:'10px'},onClick:()=>alignEl(a)},React.createElement('i',{className:'fas '+i})))
      ),
      React.createElement('div',{style:{display:'flex',gap:'3px',marginTop:'4px'}},
        React.createElement('button',{className:'bi',title:'Distribuir H',style:{flex:1,fontSize:'9px'},onClick:()=>{
          const sorted=[...els].sort((a,b)=>a.x-b.x);if(sorted.length<3)return;
          const first=sorted[0],last=sorted[sorted.length-1];
          const totalSpace=last.x-first.x-first.width;
          const gap=totalSpace/(sorted.length-1);
          sorted.slice(1,-1).forEach((el,i)=>updE(el.id,{x:Math.round(first.x+first.width+gap*(i+1)+sorted.slice(0,i+1).reduce((a,e)=>a+e.width,0)-first.width)}));
          showToast('Distribuido H ✓');
        }},React.createElement('i',{className:'fas fa-arrows-left-right'}),' Dist. H'),
        React.createElement('button',{className:'bi',title:'Distribuir V',style:{flex:1,fontSize:'9px'},onClick:()=>{
          const sorted=[...els].sort((a,b)=>a.y-b.y);if(sorted.length<3)return;
          const first=sorted[0],last=sorted[sorted.length-1];
          const gap=(last.y-first.y-first.height)/(sorted.length-1);
          sorted.slice(1,-1).forEach((el,i)=>updE(el.id,{y:Math.round(first.y+first.height+gap*(i+1)+sorted.slice(0,i+1).reduce((a,e)=>a+e.height,0)-first.height)}));
          showToast('Distribuido V ✓');
        }},React.createElement('i',{className:'fas fa-arrows-up-down'}),' Dist. V')
      )
    ),
    // Animación
    React.createElement('div',{className:'rs2'},
      React.createElement('div',{className:'rl'},'Animación al presentar'),
      React.createElement('select',{className:'rsel','aria-label':'Animación',value:selEl.animation||'none',onChange:e=>updE(sel,{animation:e.target.value})},
        React.createElement('option',{value:'none'},'Sin animación'),
        [['Entrada','entrance'],['Llamar la atención','attention']].map(([t,g])=>React.createElement('optgroup',{key:g,label:t},ANIM_GROUPS[g].map(x=>React.createElement('option',{key:x.i,value:x.i},x.l))))),
      React.createElement('select',{className:'rsel','aria-label':'Cuándo aparece',style:{marginTop:'6px'},value:selEl.animStart||'auto',onChange:e=>updE(sel,{animStart:e.target.value==='click'?'click':undefined})},React.createElement('option',{value:'auto'},'Aparece con la diapositiva'),React.createElement('option',{value:'click'},'Aparece al hacer clic')),
      selEl.animation&&selEl.animation!=='none'&&React.createElement('div',{style:{marginTop:'6px'}},
        [['animDur','Duración',200,3000,600],['animDelay','Espera',0,4000,0]].map(([k,t,min,max,def])=>React.createElement('div',{key:k,className:'rr'},React.createElement('span',{style:{fontSize:'10px',color:'var(--mu)',width:'52px'}},t),React.createElement('input',{type:'range',min,max,step:100,value:selEl[k]??def,onChange:e=>updE(sel,{[k]:+e.target.value})}),React.createElement('span',{style:{fontSize:'10px',color:'var(--mu)'}},((selEl[k]??def)/1000).toFixed(1)+' s'))),
        React.createElement('label',{className:'rr',style:{fontSize:'11px',color:'var(--tx2)'}},React.createElement('input',{type:'checkbox',checked:selEl.animIter==='infinite',onChange:e=>updE(sel,{animIter:e.target.checked?'infinite':undefined})}),'Repetir'))
    ),
    // Order
    React.createElement('div',{className:'rs2'},
      React.createElement('div',{className:'rl'},'Orden de capa'),
      React.createElement('div',{className:'rr'},
        [{i:'fa-angles-up',t:'Al frente',d:'top'},{i:'fa-angle-up',t:'Subir',d:'up'},{i:'fa-angle-down',t:'Bajar',d:'dn'},{i:'fa-angles-down',t:'Al fondo',d:'bot'}]
        .map(({i,t,d})=>React.createElement('button',{key:d,className:'bi',title:t,style:{flex:1},onClick:()=>mvZ(sel,d)},React.createElement('i',{className:'fas '+i})))
      )
    ),
    // Actions
    React.createElement('div',{className:'rs2'},
      React.createElement('div',{style:{display:'flex',gap:'4px'}},
        React.createElement('button',{className:'bg2'+(selEl.locked?' on':''),style:{flex:1,justifyContent:'center',fontSize:'11px',display:'flex',alignItems:'center',gap:'4px',borderColor:selEl.locked?'var(--ac)':'var(--bo)'},onClick:()=>togLock(sel)},React.createElement('i',{className:`fas ${selEl.locked?'fa-lock':'fa-unlock'}`,style:{color:selEl.locked?'var(--ac)':undefined}}),selEl.locked?' Bloq.':' Bloq.'),
        React.createElement('button',{className:'bg2',style:{flex:1,justifyContent:'center',fontSize:'11px',display:'flex',alignItems:'center',gap:'4px'},onClick:()=>dupE(sel)},React.createElement('i',{className:'fas fa-clone'}),' Dup.'),
        React.createElement('button',{className:'bg2'+(selEl.url?' on':''),style:{flex:1,justifyContent:'center',fontSize:'11px',display:'flex',alignItems:'center',gap:'4px'},title:'Hipervínculo',onClick:()=>{const u=prompt('URL:',selEl.url||'https://');if(u!==null)updE(sel,{url:u.trim()||undefined});showToast(u?'Link ✓':'Link removido');}},React.createElement('i',{className:'fas fa-link'})),
        React.createElement('button',{style:{display:'flex',alignItems:'center',justifyContent:'center',gap:'3px',padding:'6px 7px',borderRadius:'7px',border:'1px solid rgba(239,68,68,.3)',background:'rgba(239,68,68,.06)',color:'#ef4444',cursor:'pointer',fontSize:'11px',fontWeight:'600',fontFamily:"'Manrope',sans-serif"},onClick:()=>delE(sel)},React.createElement('i',{className:'fas fa-trash'}))
      )
    )
  );
}
