import qrcode from 'qrcode-generator';

qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];

// Devuelve null si el texto no cabe en un QR.
export function makeQR(text,size){
  const qr=qrcode(0,'M');
  try{qr.addData(text);qr.make();}catch(e){return null;}
  const n=qr.getModuleCount(),q=4,cs=Math.max(1,Math.ceil(size/(n+q*2)));
  const cv=document.createElement('canvas');cv.width=cv.height=cs*(n+q*2);
  const ctx=cv.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,cv.width,cv.height);ctx.fillStyle='#000';
  for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(qr.isDark(r,c))ctx.fillRect((c+q)*cs,(r+q)*cs,cs,cs);
  return cv.toDataURL('image/png');
}
