// Plantillas para negocios de Costa Rica. "k" elige la composición en lib/layouts.js.
const NOCHE='linear-gradient(150deg,#101826,#05080f)',CAFE='linear-gradient(150deg,#2a1710,#0f0805)',VERDE='linear-gradient(150deg,#0c2a1c,#04100a)',VINO='linear-gradient(150deg,#2c0f1c,#10050a)',AZUL='linear-gradient(150deg,#0b2344,#050d1a)';
const WA='Pedidos por WhatsApp: 8888-8888';
const casados=[['Casado con pollo','₡3 500'],['Casado con carne','₡3 800'],['Casado con pescado','₡4 200'],['Olla de carne','₡4 000'],['Arroz con pollo','₡3 200'],['Fresco natural','₡1 000']];
const cafe=[['Café negro','₡1 000'],['Café con leche','₡1 300'],['Capuchino','₡1 800'],['Gallo pinto completo','₡3 200'],['Empanada','₡1 200'],['Tres leches','₡2 000']];
const belleza=[['Corte de cabello','₡5 000'],['Corte y barba','₡8 000'],['Tinte completo','₡25 000'],['Manicure','₡7 000'],['Pedicure','₡9 000']];

export const CR_TPLS=[
  {c:'instagram',k:'precio',t:'CASADO\nDEL DÍA',s:'Incluye fresco natural',old:'₡4 200',price:'₡3 500',cta:WA,a:'#facc15',bgc:CAFE},
  {c:'menu',k:'lista',t:'Menú del día',items:casados,cta:WA,a:'#f59e0b',bgc:CAFE},
  {c:'instagram',k:'sinpe',t:'Pagá con SINPE',s:'Enviá el comprobante por WhatsApp',a:'#0070cc',bgc:AZUL},
  {c:'historia',k:'precio',t:'PROMO\nDE HOY',s:'Válida hasta agotar existencias',old:'₡12 000',price:'₡8 900',cta:'Escribinos al 8888-8888',a:'#00ff88',bgc:VERDE},
  {c:'instagram',k:'aviso',t:'NUESTRO\nHORARIO',s:'Lunes a viernes: 8 a. m. – 6 p. m.\nSábado: 9 a. m. – 4 p. m.\nDomingo: cerrado',cta:'Te esperamos',a:'#00a3ff',bgc:NOCHE},
  {c:'instagram',k:'lista',t:'Servicios',items:belleza,cta:'Reservá tu cita: 8888-8888',a:'#f472b6',bgc:VINO},
  {c:'instagram',k:'aviso',t:'ESTAMOS\nCONTRATANDO',s:'Buscamos personal con ganas de aprender.\nEnviá tu currículum por WhatsApp.',cta:'8888-8888',a:'#facc15',bgc:NOCHE},
  {c:'historia',k:'sinpe',t:'Pagá con SINPE',s:'Enviá el comprobante por WhatsApp',a:'#0070cc',bgc:AZUL},
  {c:'menu',k:'lista',t:'Cafetería',items:cafe,cta:'Abierto desde las 6 a. m.',a:'#e8b07a',bgc:CAFE},
  {c:'flyer',k:'precio',t:'GRAN\nOFERTA',s:'Todos los sábados de este mes',old:'₡25 000',price:'₡17 500',cta:WA,a:'#ef4444',bgc:NOCHE},
  {c:'instagram',k:'aviso',t:'ENVÍOS A\nTODO EL PAÍS',s:'Enviamos por Correos de Costa Rica.\nEntregas en el GAM en 24 a 48 horas.',cta:WA,a:'#00ff88',bgc:VERDE},
  {c:'historia',k:'lista',t:'Lista de precios',items:belleza,cta:'Reservá: 8888-8888',a:'#a78bfa',bgc:NOCHE},
  {c:'flyer',k:'aviso',t:'FERIA DEL\nAGRICULTOR',s:'Sábado de 5 a. m. a 12 m. d.\nFrutas, verduras y productos frescos\nParqueo disponible',cta:'¡Vení temprano!',a:'#22c55e',bgc:VERDE},
  {c:'historia',k:'aviso',t:'CERRADO\nPOR FERIADO',s:'Volvemos a atender mañana\nen horario normal.',cta:'Gracias por tu comprensión',a:'#ef4444',bgc:NOCHE},
  {c:'fb',k:'precio',t:'2x1 HOY',s:'En productos seleccionados',old:'₡6 000',price:'₡3 000',cta:WA,a:'#f97316',bgc:NOCHE},
  {c:'poster',k:'lista',t:'Soda y comidas',items:casados,cta:'Servicio a domicilio: 8888-8888',a:'#00ff88',bgc:VERDE},
].map((t,i)=>({...t,id:'cr'+i,n:i}));
