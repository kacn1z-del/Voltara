import React,{useEffect,useMemo,useState} from 'react';
import {findWords,forms,LANGS,loadWords,saveLang,savedLang,TOTAL} from '../lib/dict.js';
import {KeyboardButton} from './IndKeyboard.js';

const h=React.createElement,num=n=>n.toLocaleString('es-CR'),name=id=>LANGS.find(l=>l.id===id).n;

export function DictModal({onAdd,onClose}){
  const [lang,setLang]=useState(()=>savedLang().id),[q,setQ]=useState(''),[list,setList]=useState(null),[err,setErr]=useState(false),[max,setMax]=useState(60),[again,setAgain]=useState(0);
  useEffect(()=>{let on=true;setList(null);setErr(false);loadWords(lang).then(l=>on&&setList(l)).catch(()=>on&&setErr(true));return()=>{on=false;};},[lang,again]);
  useEffect(()=>setMax(60),[lang,q]);
  const res=useMemo(()=>list?findWords(list,q):[],[list,q]);
  const pick=id=>{setLang(id);if(id!=='todos')saveLang(id);};
  return h('div',{className:'mo',onClick:onClose},h('div',{className:'mb dic',role:'dialog','aria-label':'Diccionario indígena',onClick:e=>e.stopPropagation()},
    h('div',{className:'dich'},h('div',null,h('b',null,'Diccionario indígena'),h('span',null,num(TOTAL)+' palabras de Costa Rica')),h('button',{className:'bi','aria-label':'Cerrar',onClick:onClose},h('i',{className:'fas fa-xmark'}))),
    h('div',{className:'dicl',role:'group','aria-label':'Lengua'},[{id:'todos',n:'Todas',c:TOTAL},...LANGS].map(l=>h('button',{key:l.id,'aria-pressed':lang===l.id,className:lang===l.id?'on':'',onClick:()=>pick(l.id)},l.n,h('small',null,num(l.c))))),
    h('input',{className:'ri',type:'search','data-ind':'',value:q,placeholder:'Buscar en español o en la lengua','aria-label':'Buscar palabra',autoComplete:'off',autoCapitalize:'none',spellCheck:false,onChange:e=>setQ(e.target.value)}),
    h(KeyboardButton),
    h('div',{className:'dics'},
      err?h('p',{className:'note'},'No se pudo cargar el diccionario. ',h('button',{className:'bg2',onClick:()=>setAgain(again+1)},'Reintentar')):!list?h('p',{className:'note'},'Cargando palabras…'):!res.length?h('p',{className:'note'},'No encontré esa palabra. Probá con otra o cambiá de lengua.'):
      res.slice(0,max).map((w,i)=>{const f=forms(w.w);return h('div',{key:i,className:'dici'},h('p',null,h('b',null,w.w),h('span',null,w.es)),h('small',null,[lang==='todos'&&name(w.lang),w.note].filter(Boolean).join(' · ')),h('div',null,f.map((x,j)=>h('button',{key:j,className:'pl','aria-label':'Agregar '+x+' al diseño',onClick:()=>onAdd(x)},'+ ',x)),h('button',{className:'pl',onClick:()=>onAdd(f[0]+'\n'+w.es)},'+ Con significado')));}),
      res.length>max&&h('button',{className:'bg2 more',onClick:()=>setMax(max+100)},`Ver más (${num(res.length-max)})`))));
}
