export const newCells=(rows=4,cols=3)=>Array.from({length:rows},(_,r)=>Array.from({length:cols},(_,c)=>r?(c?'₡0':'Producto '+r):['Detalle','Cantidad','Precio'][c]||'Columna '+(c+1)));
const width=c=>Math.max(1,...c.map(r=>r.length));
export const setCell=(cells,r,c,v)=>cells.map((row,i)=>i===r?row.map((x,j)=>j===c?v:x):row);
export const addRow=c=>[...c,Array(width(c)).fill('')];
export const addCol=c=>c.map((r,i)=>[...r,i?'':'Nueva']);
export const delRow=c=>c.length>1?c.slice(0,-1):c;
export const delCol=c=>width(c)>1?c.map(r=>r.slice(0,-1)):c;
