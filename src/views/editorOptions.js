import sibo from '../assets/sibo.webp';

export const EDITOR_TABS=[{id:'ai',i:'fa-wand-magic-sparkles',l:'Sibö',img:sibo},{id:'el',i:'fa-shapes',l:'Elementos'},{id:'stk',i:'fa-certificate',l:'Stickers'},{id:'ph',i:'fa-image',l:'Fotos'},{id:'bg',i:'fa-droplet',l:'Fondo'},{id:'ly',i:'fa-layer-group',l:'Capas'},{id:'br',i:'fa-palette',l:'Marca'}];

export const exportOptions=({pages,selEl,expPNG,expJPG,expPDF,expSel,cpClip,expPPTX,expNotes})=>[
  {l:'PNG · Alta calidad (2x)',i:'fa-image',fn:()=>expPNG(false,2)},
  {l:'PNG · Liviano (1x)',i:'fa-image',fn:()=>expPNG(false,1)},
  {l:'PNG · Máxima (3x)',i:'fa-image',fn:()=>expPNG(false,3)},
  {l:'JPG',i:'fa-file-image',fn:expJPG},
  {l:'PDF · Página actual',i:'fa-file-pdf',fn:()=>expPDF(false)},
  pages.length>1&&{l:`PDF · ${pages.length} páginas`,i:'fa-file-pdf',fn:()=>expPDF(true)},
  pages.length>1&&{l:`PNG · ${pages.length} páginas`,i:'fa-images',fn:()=>expPNG(true)},
  pages.length>1&&{l:'PDF · 6 por hoja',i:'fa-table-cells',fn:()=>expNotes(6)},
  pages.some(p=>p.notes)&&{l:'PDF · Con notas',i:'fa-note-sticky',fn:()=>expNotes(1)},
  {l:'PowerPoint editable (.pptx)',i:'fa-file-powerpoint',fn:expPPTX},
  {l:'Copiar imagen',i:'fa-copy',fn:cpClip},
  selEl&&{l:'Solo el elemento elegido',i:'fa-crop',fn:expSel},
].filter(Boolean);
