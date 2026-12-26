import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {LANGS,saveLang,savedLang,suggest} from '../lib/dict.js';

const h=React.createElement,ico=i=>h('i',{className:'fas '+i});
const ROWS=['qwertyuiop','asdfghjkl','zxcvbnm'],NUMS=['1234567890','-/:;()₡$&@','.,?!¿¡%+'];
const KEY='voltara-teclado';
const isField=el=>!!el&&el.matches?.('textarea[data-ind],input[data-ind]');
export const isOn=()=>{try{return localStorage.getItem(KEY)==='1';}catch{return false;}};
const touch=()=>matchMedia('(pointer: coarse)').matches&&innerWidth<900;

// Enciende o apaga el teclado. En el celular reemplaza al del teléfono.
export function setKeyboard(on){
  try{localStorage.setItem(KEY,on?'1':'0');}catch{/* sin almacenamiento */}
  const el=document.activeElement;dispatchEvent(new CustomEvent('voltara-teclado',{detail:on}));
  if(!isField(el)||!touch())return;
  // El iPhone solo cambia de teclado si el campo pierde el cursor y lo recupera. Para esconder el
  // suyo hace falta una pausa; para volver a mostrarlo tiene que ser en el mismo toque.
  const a=el.selectionStart,b=el.selectionEnd,back=()=>{if(!el.isConnected)return;el.focus({preventScroll:true});try{el.setSelectionRange(a,b);}catch{/* campo sin selección */}};
  el.inputMode=on?'none':'text';el.blur();if(on)setTimeout(back,90);else back();
}
export function KeyboardButton(){
  const [on,setOn]=useState(isOn),last=useRef(0),start=useRef(null);
  // En el iPhone el "click" puede no llegar: se atiende al levantar el dedo.
  const flip=()=>{if(Date.now()-last.current<600)return;last.current=Date.now();setKeyboard(!isOn());};
  useEffect(()=>{const f=e=>setOn(e.detail);addEventListener('voltara-teclado',f);return()=>removeEventListener('voltara-teclado',f);},[]);
  // Sin quitarle el cursor al texto que se está escribiendo.
  return h('button',{type:'button',className:'bg2 kbt'+(on?' on':''),'aria-pressed':on,onPointerDown:e=>{e.preventDefault();start.current=[e.clientX,e.clientY];},onPointerUp:e=>{const s=start.current;start.current=null;if(s&&Math.hypot(e.clientX-s[0],e.clientY-s[1])<14)flip();},onMouseDown:e=>e.preventDefault(),onClick:flip},ico('fa-globe'),on?'Usar teclado normal':'Teclado indígena');
}

// React solo se entera del cambio si llega como un evento de escritura.
const put=(el,s,from=el.selectionStart,to=el.selectionEnd)=>{el.setRangeText(s,from,to,'end');el.dispatchEvent(new Event('input',{bubbles:true}));};
const before=el=>el.value.slice(0,el.selectionStart);
const current=el=>/[\p{L}\p{M}’'ᵛ]+$/u.exec(before(el))?.[0]||'';
const upper=(s,like)=>like[0]!==like[0].toLowerCase()?s[0].toUpperCase()+s.slice(1):s;

export function IndKeyboard({showToast}){
  const [on,setOn]=useState(isOn),[el,setEl]=useState(null),[lang,setLang]=useState(savedLang),[shift,setShift]=useState(false),[nums,setNums]=useState(false),[pick,setPick]=useState(false),[word,setWord]=useState(''),[items,setItems]=useState([]);
  const box=useRef(null),down=useRef(null),last=useRef(0),mobile=touch(),show=on&&!!el;
  useEffect(()=>{
    const inn=e=>{if(isField(e.target)){if(isOn()&&touch())e.target.inputMode='none';setEl(e.target);setWord(current(e.target));}else out();};
    const out=()=>setTimeout(()=>{if(!isField(document.activeElement))setEl(null);},260); // se espera a que termine el toque: si la pantalla se mueve antes, el toque se pierde
    const sw=e=>{setOn(e.detail);if(isField(document.activeElement))setEl(document.activeElement);};
    const mv=()=>{const a=document.activeElement;if(isField(a))setWord(current(a));};
    addEventListener('voltara-teclado',sw);document.addEventListener('focusin',inn);document.addEventListener('focusout',out);document.addEventListener('selectionchange',mv);document.addEventListener('input',mv);
    return()=>{removeEventListener('voltara-teclado',sw);document.removeEventListener('focusin',inn);document.removeEventListener('focusout',out);document.removeEventListener('selectionchange',mv);document.removeEventListener('input',mv);};
  },[]);
  useEffect(()=>{let live=true;if(!show||!word){setItems([]);return;}suggest(lang.id,word).then(l=>live&&setItems(l)).catch(()=>live&&setItems([]));return()=>{live=false;};},[show,word,lang]);
  useLayoutEffect(()=>{const r=document.documentElement;if(show){r.style.setProperty('--kb',box.current.offsetHeight+'px');r.classList.add('kbon');}else r.classList.remove('kbon');return()=>r.classList.remove('kbon');},[show,lang,nums,mobile]);
  const choose=l=>{saveLang(l.id);setLang(l);setPick(false);};
  const mark=m=>{if(/\p{L}[\u0300-\u036f]*$/u.test(before(el)))put(el,m);else showToast('Esa marca va después de una letra');};
  const type=ch=>{put(el,shift?ch.toUpperCase():ch);setShift(false);};
  const back=()=>{
    if(el.selectionStart!==el.selectionEnd)return put(el,'');
    const t=before(el);if(t)put(el,'',t.length-([...t].at(-1).length),t.length); // quita la última marca o letra
  };
  const use=x=>{put(el,upper(x.w,word)+' ',el.selectionStart-word.length,el.selectionEnd);};
  const own=[...lang.own.map(c=>({l:shift?c.toUpperCase():c,a:c,fn:()=>type(c)})),...lang.marks.map(([m,n])=>({l:'◌'+m,a:n,mk:true,fn:()=>mark(m)}))];
  const keys=useRef();keys.current={own,choose,lang};
  // En computadora: Alt+1, Alt+2… escriben las letras y Alt+0 cambia de lengua.
  useEffect(()=>{
    if(!show)return;
    const k=e=>{const d=e.altKey&&!e.ctrlKey&&!e.metaKey&&/^Digit(\d)$/.exec(e.code);if(!d)return;e.preventDefault();e.stopPropagation();const c=keys.current;if(d[1]==='0')return c.choose(LANGS[(LANGS.indexOf(c.lang)+1)%LANGS.length]);c.own[d[1]-1]?.fn();};
    addEventListener('keydown',k,true);return()=>removeEventListener('keydown',k,true);
  },[show]);
  if(!show)return null;
  // En el iPhone el toque cancelado no llega como "click": la tecla se aprieta al levantar el dedo.
  const press=(fn,p={})=>({type:'button',tabIndex:-1,...p,
    onPointerDown:e=>{e.preventDefault();down.current={x:e.clientX,y:e.clientY,b:e.currentTarget};},
    onPointerUp:e=>{const d=down.current;down.current=null;if(!d||d.b!==e.currentTarget||Math.hypot(e.clientX-d.x,e.clientY-d.y)>22)return;last.current=Date.now();fn();},
    onClick:()=>{if(Date.now()-last.current>800)fn();}});
  const K=(l,fn,cls='',p)=>h('button',{key:p?.['aria-label']||l,...press(fn,p),className:cls},l);
  const hold=e=>e.preventDefault();
  const langs=pick&&h('div',{className:'klg',role:'menu'},LANGS.map(l=>h('button',{key:l.id,...press(()=>choose(l)),role:'menuitemradio','aria-checked':l===lang},h('b',null,l.n),h('span',null,[...l.own.slice(0,4),...l.marks.slice(0,2).map(m=>'◌'+m[0])].join(' ')))));
  const sug=h('div',{className:'ksg','aria-live':'polite'},items.length&&word?items.map(x=>h('button',{key:x.w,...press(()=>use(x))},h('b',null,upper(x.w,word)),x.es&&h('small',null,x.es))):h('span',null,word?`Sin sugerencias para «${word}»`:`Sugerencias del diccionario de ${lang.n}`));
  const root={ref:box,'data-kb':'',onPointerDown:hold,onMouseDown:hold,role:'group','aria-label':'Teclado indígena'};
  if(!mobile)return h('div',{...root,className:'kbar'},langs,sug,h('div',{className:'krow'},
    h('button',{...press(()=>setPick(!pick)),className:'kl','aria-label':'Cambiar de lengua'},ico('fa-globe'),lang.n,h('kbd',null,'Alt 0')),
    own.map((o,i)=>h('button',{key:o.a,...press(o.fn),'aria-label':o.a,title:o.a,className:o.mk?'mk':''},o.l,h('kbd',null,'Alt '+(i+1)))),K(ico('fa-xmark'),()=>setKeyboard(false),'kx',{'aria-label':'Cerrar teclado indígena'})));
  const row=nums?NUMS:ROWS,letter=c=>K(shift&&!nums?c.toUpperCase():c,()=>nums?put(el,c):type(c));
  return h('div',{...root,className:'kbd'},langs,sug,
    h('div',{className:'krow own'},own.map(o=>K(o.l,o.fn,o.mk?'mk':'',{'aria-label':o.a}))),
    h('div',{className:'krow'},[...row[0]].map(letter)),
    h('div',{className:'krow'+(nums?'':' in')},[...row[1]].map(letter)),
    h('div',{className:'krow'},!nums&&K(ico('fa-arrow-up'),()=>setShift(!shift),'op wide'+(shift?' on':''),{'aria-label':'Mayúscula'}),[...row[2]].map(letter),K(ico('fa-delete-left'),back,'op wide',{'aria-label':'Borrar'})),
    h('div',{className:'krow'},K(nums?'ABC':'123',()=>setNums(!nums),'op wide',{'aria-label':nums?'Letras':'Números'}),K(ico('fa-globe'),()=>setPick(!pick),'op'+(pick?' on':''),{'aria-label':'Cambiar de lengua'}),K(lang.n,()=>put(el,' '),'sp',{'aria-label':'Espacio'}),K(',',()=>put(el,',')),K('.',()=>put(el,'.')),K(ico('fa-arrow-turn-down fa-rotate-90'),()=>el.tagName==='TEXTAREA'?put(el,'\n'):el.blur(),'go wide',{'aria-label':'Nueva línea'})));
}
