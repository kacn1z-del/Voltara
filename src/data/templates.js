import {CATS,FMT} from './formats.js';

export const TPLS=[
  // ── INSTAGRAM ──
  {c:'instagram',t:'DISEÑO WEB\n& APP',s:'Costa Rica · KCN Studio',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'instagram',t:'SOLUCIONES\nDIGITALES',s:'Transformamos ideas en código',a:'#00FF88',bg_c:'linear-gradient(135deg,#051A2A,#0a1f35)'},
  {c:'instagram',t:'OFERTA\nESPECIAL',s:'Solo por 48 horas',a:'#ea580c',bg_c:'linear-gradient(135deg,#1a0a00,#2d1000)'},
  {c:'instagram',t:'NEW\nDROP',s:'Disponible ahora mismo',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#00A3FF22)'},
  {c:'instagram',t:'10K\nGRACIAS',s:'Gracias a nuestra comunidad',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#051A2A)'},
  {c:'instagram',t:'TIPS\nPRO',s:'5 tips de diseño web',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#1a1040)'},
  {c:'instagram',t:'ANTES\nY DESPUÉS',s:'Rediseño completo 🔥',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#0b0e13)'},
  {c:'instagram',t:'LAUNCH\nDAY',s:'¡Ya disponible!',a:'#00FF88',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'instagram',t:'CLIENTE\nFELIZ',s:'Resultados que hablan',a:'#00A3FF',bg_c:'linear-gradient(135deg,#051A2A,#020B14)'},
  // ── HISTORIAS ──
  {c:'historia',t:'SWIPE UP\n→',s:'Ver proyecto completo',a:'#00A3FF',bg_c:'linear-gradient(180deg,#020B14,#051A2A)'},
  {c:'historia',t:'NUEVA\nAPP',s:'Disponible en App Store',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'historia',t:'¿NECESITÁS\nWEB?',s:'Escribinos hoy',a:'#ea580c',bg_c:'linear-gradient(135deg,#1a0a00,#020B14)'},
  {c:'historia',t:'DETRÁS\nDEL CÓDIGO',s:'Así construimos tu app',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'historia',t:'VOTÁ\n¿A o B?',s:'Ayudanos a decidir',a:'#facc15',bg_c:'linear-gradient(180deg,#1a1200,#020B14)'},
  // ── PRESENTACIONES ──
  {c:'pres',t:'PROPUESTA\nDIGITAL',s:'KCN · Diseño Web & App',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'pres',t:'REPORTE\nQ4 2025',s:'Resultados y proyecciones',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#051A2A)'},
  {c:'pres',t:'PITCH\nDECK',s:'Ronda de inversión 2026',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#051A2A)'},
  {c:'pres',t:'ROADMAP\n2026',s:'Hoja de ruta del producto',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'pres',t:'ESTRATEGIA\nDIGITAL',s:'Plan de marketing 360°',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#0a1525)'},
  // ── PÓSTERS ──
  {c:'poster',t:'FESTIVAL\nTECH CR',s:'15 MAR · San José · 2026',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'poster',t:'EXPO\nDISEÑO',s:'Artistas y desarrolladores',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'poster',t:'HACKATHON\n2026',s:'48h · ¡Inscribite ya!',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'poster',t:'CONCIERTO\nROCK',s:'Sábado 22 · 9 PM',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'poster',t:'GRAN\nAPERTURA',s:'Venite a conocernos',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── TARJETAS ──
  {c:'card',t:'Keny Chinchilla\nNavarro',s:'Diseño Web & App · KCN',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'card',t:'Tu Nombre\nCompleto',s:'CEO · Startup Digital',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'card',t:'Tu Nombre\nCompleto',s:'Diseñador UX/UI Senior',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'card',t:'Dr. Tu Nombre',s:'Médico Especialista · CCSS',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#051A2A)'},
  {c:'card',t:'Lic. Tu Nombre',s:'Abogado · Costa Rica',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── LOGOS ──
  {c:'logo',t:'KCN',s:'',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'logo',t:'AURORA',s:'',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'logo',t:'NIMBUS',s:'',a:'#00A3FF',bg_c:'linear-gradient(135deg,#051A2A,#020B14)'},
  {c:'logo',t:'NOVA\nSTUDIO',s:'',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'logo',t:'APEX\nDIGITAL',s:'',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'logo',t:'PIXEL\nCRAFT',s:'',a:'#ec4899',bg_c:'linear-gradient(135deg,#1a0015,#020B14)'},
  // ── WEB ──
  {c:'web',t:'CREÁ SIN\nLÍMITES',s:'Herramienta de diseño profesional',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'web',t:'TU WEB\nEN 7 DÍAS',s:'Diseño rápido y profesional',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'web',t:'LANDING\nPAGE PRO',s:'Convertí visitantes en clientes',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  // ── MARKETING ──
  {c:'marketing',t:'BLACK\nFRIDAY',s:'Hasta 70% de descuento',a:'#00FF88',bg_c:'linear-gradient(135deg,#020B14,#0a1a0a)'},
  {c:'marketing',t:'GRAN\nAPERTURA',s:'¡Te esperamos!',a:'#ea580c',bg_c:'linear-gradient(135deg,#1a0a00,#020B14)'},
  {c:'marketing',t:'LIQUIDACIÓN\nTOTAL',s:'Precios increíbles',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'marketing',t:'CYBER\nLUNES',s:'Solo 24 horas',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── INVITACIONES ──
  {c:'invit',t:'ESTÁS\nINVITADO',s:'Evento exclusivo · RSVP',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'invit',t:'SAVE THE\nDATE',s:'12 · 04 · 2026',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'invit',t:'BODA\nDREAM',s:'Nos casamos ❤️',a:'#ec4899',bg_c:'linear-gradient(135deg,#1a0015,#020B14)'},
  {c:'invit',t:'CUMPLEAÑOS\n30',s:'Una noche especial',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── CERTIFICADOS ──
  {c:'cert',t:'CERTIFICADO\nDE EXCELENCIA',s:'Otorgado con orgullo a:',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'cert',t:'DIPLOMA\nDE HONOR',s:'Por su dedicación y esfuerzo',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'cert',t:'CERTIFICADO\nDE PARTICIPACIÓN',s:'Con satisfacción se otorga a:',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── CURRÍCULUMS ──
  {c:'resume',t:'Tu Nombre\nCompleto',s:'Desarrollador Full Stack · 5 años',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'resume',t:'Tu Nombre\nCompleto',s:'Diseñador UX/UI · Portfolio',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'resume',t:'Tu Nombre\nCompleto',s:'Marketing Digital · LATAM',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  // ── YOUTUBE ──
  {c:'yt',t:'NUEVO\nVIDEO',s:'No te lo podés perder',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'yt',t:'TUTORIAL\nCOMPLETO',s:'Paso a paso desde cero',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'yt',t:'TOP 10\nHERRAMIENTAS',s:'Las mejores del año',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── FACEBOOK ──
  {c:'fb',t:'EVENTO\nESPECIAL',s:'Reservá tu lugar gratis',a:'#3b82f6',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'fb',t:'CONCURSO\nFACEBOOK',s:'Participá y ganá premios',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── PINTEREST ──
  {c:'pin',t:'INSPIRACIÓN\nDEL DÍA',s:'Guardá este diseño',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'pin',t:'RECETA\nFÁCIL',s:'Lista en 20 minutos',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'pin',t:'OUTFIT\nDEL DÍA',s:'Look minimalista negro',a:'#fff',bg_c:'linear-gradient(135deg,#020B14,#0a0a0a)'},
  // ── LINKEDIN ──
  {c:'linkedin',t:'Logré\n+10K Seguidores',s:'Gracias a toda la comunidad',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'linkedin',t:'ESTAMOS\nCONTRATANDO',s:'Full Stack · UX · Marketing',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'linkedin',t:'LECCIÓN\nAPRENDIDA',s:'Lo que el 2025 me enseñó',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'linkedin',t:'CASO DE\nÉXITO',s:'De 0 a 100K en 6 meses',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── EMAIL ──
  {c:'email',t:'NEWSLETTER\nSEMANAL',s:'Novedades y tips exclusivos',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'email',t:'PROMO\nEXCLUSIVA',s:'Solo para suscriptores VIP',a:'#ea580c',bg_c:'linear-gradient(135deg,#1a0a00,#020B14)'},
  {c:'email',t:'BIENVENIDO\nAL EQUIPO',s:'Nos alegra tenerte con nosotros',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── MENÚS ──
  {c:'menu',t:'MENÚ\nDEL DÍA',s:'Restaurante Digital · KCN',a:'#f97316',bg_c:'linear-gradient(135deg,#1a0800,#020B14)'},
  {c:'menu',t:'ESPECIALES\nDE HOY',s:'Ingredientes frescos y locales',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'menu',t:'COCKTAILS\n& LOUNGE',s:'Bar & Experiencias · Noche',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'menu',t:'DESAYUNO\nPREMIUM',s:'Brunch · Sábados y domingos',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── NAVIDAD ──
  {c:'xmas',t:'FELIZ\nNAVIDAD',s:'Que la magia te rodee siempre',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'xmas',t:'SEASON\nGREETINGS',s:'Felices fiestas y próspero año',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'xmas',t:'PROMO\nNAVIDEÑA',s:'Regalos digitales para tus seres',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── CUMPLEAÑOS ──
  {c:'birthday',t:'¡FELIZ\nCUMPLE!',s:'Que sea un día increíble 🎉',a:'#ec4899',bg_c:'linear-gradient(135deg,#1a0015,#020B14)'},
  {c:'birthday',t:'HAPPY\nBIRTHDAY',s:'Make a wish · Soplá las velas 🎂',a:'#f59e0b',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'birthday',t:'HOY ES\nTU DÍA',s:'Celebralo a lo grande 🎈',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  // ── PLAYERAS ──
  {c:'tshirt',t:'PURA\nVIDA',s:'',a:'#00FF88',bg_c:'linear-gradient(135deg,#020B14,#0b1f12)'},
  {c:'tshirt',t:'NEVER\nSTOP',s:'',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'tshirt',t:'MADE IN\nCOSTA RICA',s:'',a:'#3b82f6',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'tshirt',t:'CODE\n& DESIGN',s:'',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  // ── FLYERS ──
  {c:'flyer',t:'SEMINARIO\nGRATIS',s:'Inscribite ahora · Cupos limitados',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'flyer',t:'CLASES\nDE YOGA',s:'Todos los lunes · 7 AM',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'flyer',t:'CURSO\nDE DISEÑO',s:'Online · Desde $0 · KCN',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#051A2A)'},
  {c:'flyer',t:'TALLER\nDE UX',s:'Presencial · San José · CR',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},

  // ── INSTAGRAM extra ──
  {c:'instagram',t:'PRODUCTO\nDEL MES',s:'⭐ Favorito de la comunidad',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'instagram',t:'DETRÁS\nDE ESCENA',s:'Así creamos tu proyecto',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'instagram',t:'TENDENCIA\n2026',s:'Lo que viene en diseño',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'instagram',t:'COLABORACIÓN\nESPECIAL',s:'x @partner',a:'#ec4899',bg_c:'linear-gradient(135deg,#1a0015,#020B14)'},
  {c:'instagram',t:'RESULTADO\nDEL MES',s:'📊 Métricas reales',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'instagram',t:'HÁBITO\n21 DÍAS',s:'Transforma tu vida',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'instagram',t:'MITO vs\nREALIDAD',s:'Te cuento la verdad',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'instagram',t:'CITA\nINSPIRA',s:'"El diseño es inteligencia" — Paul Rand',a:'#fff',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── HISTORIAS extra ──
  {c:'historia',t:'¿SABÍAS\nQUE...?',s:'Dato curioso del día',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'historia',t:'COUNTDOWN\n3 DÍAS',s:'Algo grande se viene',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'historia',t:'ENCUESTA\nRÁPIDA',s:'¿Qué preferís?',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'historia',t:'LINK\nEN BIO ↓',s:'No te lo pierdas',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'historia',t:'BEHIND\nTHE SCENES',s:'El proceso creativo',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  // ── PÓSTERS extra ──
  {c:'poster',t:'GALA\nDE PREMIOS',s:'Noche de Gala · 2026',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'poster',t:'SOLD OUT\nTOUR',s:'Fechas agotadas',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'poster',t:'CLASE\nMAESTRA',s:'Masterclass online · Gratis',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'poster',t:'EVENTO\nCORPORATIVO',s:'Annual Conference 2026',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'poster',t:'MARCHA\nSOLIDARIA',s:'Unidos por la causa',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── PRESENTACIONES extra ──
  {c:'pres',t:'ANÁLISIS\nDE MERCADO',s:'Insights Q1 2026',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'pres',t:'OKR\n2026',s:'Objetivos y resultados clave',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'pres',t:'CASO\nDE ESTUDIO',s:'KCN · Diseño Web CR',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'pres',t:'PROPUESTA\nCOMERCIAL',s:'Solución a medida',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'pres',t:'INFORME\nANUAL',s:'Resumen ejecutivo 2025',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── TARJETAS extra ──
  {c:'card',t:'Chef\nNombre',s:'Gastronomía Premium',a:'#f97316',bg_c:'linear-gradient(135deg,#1a0800,#020B14)'},
  {c:'card',t:'Arq.\nNombre',s:'Arquitecto · Diseñador',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'card',t:'Foto\nNombre',s:'Fotógrafo Profesional',a:'#fff',bg_c:'linear-gradient(135deg,#020B14,#0a0a0a)'},
  {c:'card',t:'Coach\nNombre',s:'Life & Business Coach',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── LOGOS extra ──
  {c:'logo',t:'KYOTO',s:'',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'logo',t:'DELTA\nSTUDIO',s:'',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'logo',t:'VERDE\nMINT',s:'',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'logo',t:'SOLAR',s:'',a:'#f59e0b',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'logo',t:'ZENITH',s:'',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  // ── MARKETING extra ──
  {c:'marketing',t:'LANZAMIENTO\nDE PRODUCTO',s:'Nuevo · Exclusivo · Ahora',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'marketing',t:'TEMPORADA\nFIN DE AÑO',s:'Ofertas especiales',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'marketing',t:'PACK\nPREMIUM',s:'Todo incluido · Mejor precio',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'marketing',t:'REFERIDO\n+BENEFICIOS',s:'Invitá y ganás',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'marketing',t:'GARANTÍA\n30 DÍAS',s:'Sin preguntas · Sin riesgos',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── INVITACIONES extra ──
  {c:'invit',t:'BABY\nSHOWER',s:'¡Llega un bebé! 🍼',a:'#ec4899',bg_c:'linear-gradient(135deg,#1a0015,#020B14)'},
  {c:'invit',t:'XV\nAÑOS',s:'Una noche mágica',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'invit',t:'REUNIÓN\nDE EMPRESA',s:'Team Building 2026',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'invit',t:'CENA\nDE GALA',s:'Dress code: Formal',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── CERTIFICADOS extra ──
  {c:'cert',t:'CERTIFICADO\nDE FINALIZACIÓN',s:'Curso completado con éxito',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'cert',t:'RECONOCIMIENTO\nESPECIAL',s:'Por su contribución',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'cert',t:'MEMBRESÍA\nVIP',s:'Acceso exclusivo · Premium',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  // ── CURRÍCULUMS extra ──
  {c:'resume',t:'Tu Nombre',s:'Product Manager · Startups',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'resume',t:'Tu Nombre',s:'Artista Digital · Ilustrador',a:'#ec4899',bg_c:'linear-gradient(135deg,#1a0015,#020B14)'},
  {c:'resume',t:'Tu Nombre',s:'Consultor SAP · ERP',a:'#f59e0b',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── YOUTUBE extra ──
  {c:'yt',t:'REACT vs\nVUE 2026',s:'¿Cuál elegir?',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'yt',t:'GANÉ\n$10K',s:'Cómo lo hice 🤑',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'yt',t:'REVIEW\nCOMPLETO',s:'Probé todo por vos',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'yt',t:'MINI DOCUMENTAL',s:'La historia detrás',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  // ── FACEBOOK extra ──
  {c:'fb',t:'SORTEO\nEN VIVO',s:'Participá · Solo aquí',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'fb',t:'TESTIMONIO\nDE CLIENTE',s:'"Superó mis expectativas"',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'fb',t:'PREGUNTA\nA LA COMUNIDAD',s:'¿Qué opinás?',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── PINTEREST extra ──
  {c:'pin',t:'DECORACIÓN\nDE INTERIORES',s:'Ideas minimalistas 2026',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'pin',t:'RUTINA\nMATUTINA',s:'6 hábitos de éxito',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'pin',t:'VIAJE\nDE ENSUEÑO',s:'Destinos imperdibles',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── LINKEDIN extra ──
  {c:'linkedin',t:'MI HISTORIA\nDE ÉXITO',s:'De empleado a CEO',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'linkedin',t:'3 ERRORES\nQUE COMETÍ',s:'Y cómo los evitás',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'linkedin',t:'TIPS\nPARA LIDERAR',s:'Liderazgo moderno',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── EMAIL extra ──
  {c:'email',t:'TU PEDIDO\nCONFIRMADO',s:'Gracias por tu compra',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'email',t:'RECUPERÁ\nTU CARRITO',s:'Te olvidaste algo especial',a:'#f59e0b',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'email',t:'EVENTO\nEN VIVO',s:'Mañana · 7 PM · Gratis',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── MENÚS extra ──
  {c:'menu',t:'MENÚ\nVEGANO',s:'100% plantas · Delicioso',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'menu',t:'PARRILLA\nARGENTINA',s:'Cortes premium · Fuego lento',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'menu',t:'SUSHI\nBAR',s:'Rolls & sashimi · Fresh daily',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── NAVIDAD extra ──
  {c:'xmas',t:'NOCHEBUENA\n24 DIC',s:'Reunión familiar 🕯️',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  // ── CUMPLEAÑOS extra ──
  {c:'birthday',t:'SORPRESA\nFIESTA',s:'Shh... es secreto 🤫',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'birthday',t:'CUMPLE\nDE LA EMPRESA',s:'¡Celebramos X años! 🎂',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── PLAYERAS extra ──
  {c:'tshirt',t:'DISEÑADOR\nEN ACCIÓN',s:'',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'tshirt',t:'NO SLEEP\nTILL LAUNCH',s:'',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  // ── FLYERS extra ──
  {c:'flyer',t:'DESCUENTO\n50% HOY',s:'Solo en tienda · 24h',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'flyer',t:'BÚSQUEDA\nDE EMPLEOS',s:'Enviá tu CV ahora',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'flyer',t:'FESTIVAL\nGASTRONÓMICO',s:'Sábado 25 · Entrada libre',a:'#f97316',bg_c:'linear-gradient(135deg,#1a0800,#020B14)'},

  // ── REELS ──
  {c:'reels',t:'NUEVO\nREEL',s:'¡Miralo completo!',a:'#ef4444',bg_c:'linear-gradient(180deg,#1a0000,#020B14)'},
  {c:'reels',t:'TUTORIAL\nEN 60s',s:'Paso a paso rápido',a:'#00FF88',bg_c:'linear-gradient(180deg,#0b1f12,#020B14)'},
  {c:'reels',t:'TENDENCIA\nVIRAL',s:'¿Ya lo probaste?',a:'#8b5cf6',bg_c:'linear-gradient(180deg,#0d0a1f,#020B14)'},
  {c:'reels',t:'BEFORE\nAFTER',s:'La transformación 😱',a:'#facc15',bg_c:'linear-gradient(180deg,#1a1200,#020B14)'},
  // ── TIKTOK ──
  {c:'tiktok',t:'DUET\nCONMIGO',s:'¡Sumate al challenge!',a:'#00A3FF',bg_c:'linear-gradient(180deg,#020B14,#051A2A)'},
  {c:'tiktok',t:'POV:\nTU DISEÑADOR',s:'Un día en KCN Studio',a:'#ec4899',bg_c:'linear-gradient(180deg,#1a0015,#020B14)'},
  {c:'tiktok',t:'HACK\nDE DISEÑO',s:'Nadie te enseña esto',a:'#00FF88',bg_c:'linear-gradient(180deg,#0b1f12,#020B14)'},
  // ── PODCAST ──
  {c:'podcast',t:'EPISODIO\n#42',s:'El futuro del diseño web',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'podcast',t:'PODCAST\nKCN',s:'Diseño · Tech · Negocios',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'podcast',t:'ENTREVISTA\nESPECIAL',s:'Con el CEO de @empresa',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── EVENTOS ──
  {c:'event',t:'NETWORKING\nDIGITAL',s:'Jueves 20 · 7 PM · Online',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'event',t:'WEBINAR\nGRATIS',s:'Inscribite · Cupos limitados',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'event',t:'BOOTCAMP\n5 DÍAS',s:'Diseño UI/UX desde cero',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'event',t:'MEETUP\nCR TECH',s:'San José · Entrada libre',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── MODA ──
  {c:'moda',t:'NUEVA\nCOLECCIÓN',s:'Otoño · Invierno 2026',a:'#fff',bg_c:'linear-gradient(135deg,#020B14,#0a0a0a)'},
  {c:'moda',t:'LOOKBOOK\n2026',s:'Estilos que hablan',a:'#ec4899',bg_c:'linear-gradient(135deg,#1a0015,#020B14)'},
  {c:'moda',t:'STREET\nSTYLE',s:'Tendencias urbanas',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},

  // ── REELS extra ──
  {c:'reels',t:'WORKOUT\nCHALLENGE',s:'7 días · Únete ya',a:'#22c55e',bg_c:'linear-gradient(180deg,#0b1f12,#020B14)'},
  {c:'reels',t:'RECETA\nVIRAL',s:'Lista en 3 minutos 🍳',a:'#f97316',bg_c:'linear-gradient(180deg,#1a0800,#020B14)'},
  {c:'reels',t:'UNBOXING\nEXCLUSIVO',s:'¿Qué hay adentro? 📦',a:'#00A3FF',bg_c:'linear-gradient(180deg,#020B14,#051A2A)'},
  // ── TIKTOK extra ──
  {c:'tiktok',t:'STITCH\nCONMIGO',s:'Mi respuesta 💬',a:'#00FF88',bg_c:'linear-gradient(180deg,#0b1f12,#020B14)'},
  {c:'tiktok',t:'TREND\nALERT 🚨',s:'Esto es tendencia ahora',a:'#ef4444',bg_c:'linear-gradient(180deg,#1a0000,#020B14)'},
  // ── PODCAST extra ──
  {c:'podcast',t:'TEMPORADA 2\nYA LLEGÓ',s:'Más contenido · Más valor',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'podcast',t:'TOP 3\nLECCIONES',s:'Lo que aprendí este año',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── EVENTOS extra ──
  {c:'event',t:'OPEN HOUSE\nDIGITAL',s:'Visitá nuestro espacio virtual',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'event',t:'LANZAMIENTO\nOFICIAL',s:'Fecha: próximamente',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── MODA extra ──
  {c:'moda',t:'EDITORIAL\nFOTO',s:'Sesión exclusiva 2026',a:'#ec4899',bg_c:'linear-gradient(135deg,#1a0015,#020B14)'},
  {c:'moda',t:'CAPSULE\nCOLLECTION',s:'Piezas únicas · Edición limitada',a:'#fff',bg_c:'linear-gradient(135deg,#0a0a0a,#020B14)'},
  // ── INSTAGRAM Stories format ──
  {c:'historia',t:'NUEVA\nCOLECCIÓN',s:'Deslizá para ver más →',a:'#00FF88',bg_c:'linear-gradient(180deg,#0b1f12,#020B14)'},
  {c:'historia',t:'Q&A\nEN VIVO',s:'Preguntame lo que quieras',a:'#00A3FF',bg_c:'linear-gradient(180deg,#020B14,#051A2A)'},
  {c:'historia',t:'TOP 5\nFAVORITOS',s:'Esta semana 📌',a:'#facc15',bg_c:'linear-gradient(180deg,#1a1200,#020B14)'},
  // ── MORE INSTAGRAM ──
  {c:'instagram',t:'PASO A PASO\nEN 4 FOTOS',s:'Guarda este post 📌',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'instagram',t:'¿SABÍAS QUE\nEXISTE?',s:'Te cambió la vida ahora',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'instagram',t:'COMPARACIÓN\nHONESTA',s:'Probé los dos y te cuento',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'instagram',t:'MI SETUP\nDE TRABAJO',s:'Todo lo que uso a diario',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── MORE MARKETING ──
  {c:'marketing',t:'PRECIO\nESPECIAL',s:'Solo hasta el domingo',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'marketing',t:'BUNDLE\nOFERTA',s:'3x2 en todos los planes',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'marketing',t:'RESEÑA\n5 ESTRELLAS',s:'"Superó todas mis expectativas"',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── MORE WEB ──
  {c:'web',t:'HERO\nSECTION',s:'Above the fold perfecto',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'web',t:'404\nPAGE',s:'Ups, algo salió mal 🙃',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  // ── CREATIVE FORMATS ──
  {c:'poster',t:'SOLD OUT\nAGAIN',s:'Gracias por el apoyo 🙏',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'poster',t:'COMING\nSOON',s:'Algo grande se viene...',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'poster',t:'JOIN THE\nMOVEMENT',s:'Sé parte del cambio',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  // ── MORE MENUS ──
  {c:'menu',t:'HAPPY\nHOUR',s:'4PM - 7PM · 2x1 en tragos',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'menu',t:'MENÚ\nDEGUSTACIÓN',s:'7 tiempos · Experiencia única',a:'#ec4899',bg_c:'linear-gradient(135deg,#1a0015,#020B14)'},
  // ── MORE CERTS ──
  {c:'cert',t:'CERTIFICADO\nDE ASISTENCIA',s:'Con satisfacción certificamos',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── MORE FLYERS ──
  {c:'flyer',t:'VENTA\nDE GARAGE',s:'Sábado 8AM - 2PM',a:'#f97316',bg_c:'linear-gradient(135deg,#1a0800,#020B14)'},
  {c:'flyer',t:'CLASES\nDE COCINA',s:'Martes y jueves · 6PM',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── MORE LINKEDIN ──
  {c:'linkedin',t:'REFLEXIÓN\nDEL VIERNES',s:'Lo que aprendí esta semana',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'linkedin',t:'BUSCO\nMENTOR',s:'¿Quién me puede guiar?',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── MORE BIRTHDAY ──
  {c:'birthday',t:'CUMPLE\n50 🎊',s:'Medio siglo de vida increíble',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'birthday',t:'QUINCEAÑERA\nSOÑADA',s:'Una noche para recordar',a:'#ec4899',bg_c:'linear-gradient(135deg,#1a0015,#020B14)'},

  // ── Extra Instagram ──
  {c:'instagram',t:'DÍA\n1 DE 30',s:'El reto que lo cambia todo',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'instagram',t:'DETRÁS\nDEL ÉXITO',s:'Lo que nadie te cuenta',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'instagram',t:'3 RAZONES\nPOR LAS QUE',s:'Te va a encantar esto',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'instagram',t:'ERROR\nCOMÚN',s:'¿Vos lo cometés?',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'instagram',t:'HERRAMIENTA\nGRATIS',s:'La uso todos los días',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  // ── Extra Pres ──
  {c:'pres',t:'RESULTADOS\nQ1 2026',s:'Mejor trimestre del año',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'pres',t:'BIENVENIDA\nAL EQUIPO',s:'Onboarding · Día 1',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'pres',t:'REVISIÓN\nDE PROYECTO',s:'Status update semanal',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── Extra Marketing ──
  {c:'marketing',t:'WEBINAR\nGRATIS',s:'Inscribite · 200 cupos',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'marketing',t:'KIT\nPREMIUM',s:'Todo lo que necesitás',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'marketing',t:'TEMPORADA\nDE REBAJAS',s:'Precios que no creés',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  // ── Extra Poster ──
  {c:'poster',t:'NOCHE\nDE GALA',s:'Dress code · Black tie',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'poster',t:'EXPOSICIÓN\nDE ARTE',s:'Artistas locales · Gratis',a:'#ec4899',bg_c:'linear-gradient(135deg,#1a0015,#020B14)'},
  {c:'poster',t:'CARRERA\n5K',s:'Domingo 8AM · Parque Central',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── Extra Email ──
  {c:'email',t:'TU CUENTA\nFUE CREADA',s:'¡Bienvenido a bordo! 🎉',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'email',t:'RESUMEN\nSEMANAL',s:'Lo más importante de la semana',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'email',t:'RECORDATORIO\nIMPORTANTE',s:'No te olvides de esto',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── Extra Podcast ──
  {c:'podcast',t:'EP. ESPECIAL\n100',s:'Un hito histórico 🎙️',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'podcast',t:'INVITADO\nESPECIAL',s:'Conversación sin filtros',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── Extra LinkedIn ──
  {c:'linkedin',t:'APRENDÍ\nHACIENDO',s:'No hay mejor escuela',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'linkedin',t:'5 AÑOS\nDESPUÉS',s:'Lo que cambió todo',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── Extra Flyer ──
  {c:'flyer',t:'NOCHE DE\nTALENTOS',s:'Viernes 7PM · Entrada libre',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'flyer',t:'MARATÓN\nDE LECTURA',s:'24h · Todo el género',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── Extra Birthday ──
  {c:'birthday',t:'DÍA DEL\nPROFE',s:'Con cariño y gratitud 🍎',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'birthday',t:'RETIRO\nDE LA EMPRESA',s:'Team building · 2026',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── Extra Cert ──
  {c:'cert',t:'CERTIFICADO\nDIGITAL',s:'Emitido electrónicamente',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'cert',t:'BADGE\nDE LOGRO',s:'Has completado el nivel',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},

  // ── BUSINESS CARD ──
  {c:'bizcard',t:'Keny Chinchilla\nNavarro',s:'Diseño Web & App · KCN Studio',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'bizcard',t:'Tu Nombre\nCompleto',s:'CEO · Startup · Ciudad',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'bizcard',t:'Tu Nombre\nCompleto',s:'Fotógrafo Profesional',a:'#fff',bg_c:'linear-gradient(135deg,#0a0a0a,#020B14)'},
  {c:'bizcard',t:'Tu Nombre\nCompleto',s:'Abogado · Derecho Corporativo',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── BANNER WEB ──
  {c:'banner',t:'BLACK FRIDAY\n70% OFF',s:'Solo hoy · Oferta limitada',a:'#00FF88',bg_c:'linear-gradient(135deg,#020B14,#0b1f12)'},
  {c:'banner',t:'NUEVO PRODUCTO\nDISPONIBLE',s:'Conocé más →',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'banner',t:'WEBINAR GRATIS\n¡INSCRIBITE!',s:'Cupos limitados',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── TICKET ──
  {c:'ticket',t:'ENTRADA GENERAL\nFESTIVAL TECH CR',s:'Sábado 22 Marzo · Parque Central · San José',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'ticket',t:'VIP\nCONCIERTO',s:'Fila 1 · Asiento A-12 · 9PM',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── LABEL ──
  {c:'label',t:'PRODUCTO\nPREMIUM',s:'100% Natural · Hecho en Costa Rica',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'label',t:'EDICIÓN\nLIMITADA',s:'Lote: #001 · 2026',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── CV A4 ──
  {c:'resume2',t:'Tu Nombre\nCompleto',s:'Senior Full Stack Developer',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'resume2',t:'Tu Nombre\nCompleto',s:'Diseñadora UX/UI · Portfolio 2026',a:'#ec4899',bg_c:'linear-gradient(135deg,#1a0015,#020B14)'},

  // ── More Instagram ──
  {c:'instagram',t:'TENDENCIA\nDEL AÑO',s:'Esto lo cambia todo en 2026',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'instagram',t:'GANÉ\nUSANDO IA',s:'Te cuento cómo lo hice',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'instagram',t:'MI RUTINA\nDE 5AM',s:'Hábitos que me cambiaron',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── More Reels ──
  {c:'reels',t:'VLOG\nDEL DÍA',s:'¿Qué hago en un día normal?',a:'#00A3FF',bg_c:'linear-gradient(180deg,#020B14,#051A2A)'},
  {c:'reels',t:'GET\nREADY',s:'Rutina de mañana ✨',a:'#ec4899',bg_c:'linear-gradient(180deg,#1a0015,#020B14)'},
  // ── More Podcast ──
  {c:'podcast',t:'DEBATE\nEN VIVO',s:'Dos perspectivas · Vos decidís',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'podcast',t:'MINI\nEPISODIO',s:'5 minutos de valor puro',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── More LinkedIn ──
  {c:'linkedin',t:'PASÉ DE\n$500 A $5K',s:'La historia real sin filtros',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'linkedin',t:'HERRAMIENTA\nQUE USO',s:'La usamos todo el equipo',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── More Cert ──
  {c:'cert',t:'RECONOCIMIENTO\nDEL MES',s:'Empleado destacado · Diciembre 2026',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── More TikTok ──
  {c:'tiktok',t:'VIRAL\nCHALLENGE',s:'¿Lo podés hacer vos?',a:'#00FF88',bg_c:'linear-gradient(180deg,#0b1f12,#020B14)'},
  {c:'tiktok',t:'RED FLAG\nO GREEN FLAG',s:'Decidís en 5 segundos',a:'#22c55e',bg_c:'linear-gradient(180deg,#0b1f12,#020B14)'},
  // ── More Birthday ──
  {c:'birthday',t:'PRIMER\nAÑO DE VIDA',s:'Un año de amor y aventuras 🍼',a:'#ec4899',bg_c:'linear-gradient(135deg,#1a0015,#020B14)'},
  // ── More Email ──
  {c:'email',t:'CONFIRMACIÓN\nDE REUNIÓN',s:'Mañana · 10AM · Zoom',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'email',t:'NUEVA\nFUNCIONALIDAD',s:'Acabamos de lanzar algo épico',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},

  // ── Business Card ──
  {c:'bizcard',t:'Chef\nNombre',s:'Gastronomía & Catering Premium',a:'#f97316',bg_c:'linear-gradient(135deg,#1a0800,#020B14)'},
  {c:'bizcard',t:'Dr. Tu\nNombre',s:'Médico General · CAJA · CR',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── Banner ──
  {c:'banner',t:'CYBER MONDAY\nHASTA 60% OFF',s:'Solo hoy · Oferta limitada 24h',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'banner',t:'DESCARGÁ\nLA APP GRATIS',s:'Disponible en iOS y Android',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── More poster ──
  {c:'poster',t:'MERCADO\nARTESANAL',s:'Domingos 9AM · Barrio Escalante',a:'#f97316',bg_c:'linear-gradient(135deg,#1a0800,#020B14)'},
  {c:'poster',t:'NOCHE DE\nJAZZ',s:'Viernes 8PM · Entrada libre',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'poster',t:'TALLER DE\nFOTOGRAFÍA',s:'Sábado 10AM · Parque Central',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── More event ──
  {c:'event',t:'CUMBRE\nTECH CR 2026',s:'15-16 Mayo · CENAC · San José',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'event',t:'HACKATHON\nCOSTA RICA',s:'48 horas · Premio $5000',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── More cert ──
  {c:'cert',t:'CERTIFICADO\nPROFESIONAL',s:'Ha completado con éxito el programa',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── More flyer ──
  {c:'flyer',t:'MEGA REMATE\nDE ROPA',s:'Domingo 8AM · Todo a ₡1000',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'flyer',t:'GRUPO DE\nESTUDIO',s:'Matemáticas · Física · Química',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── More resume ──
  {c:'resume',t:'Tu Nombre',s:'Data Scientist · Python · ML',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'resume2',t:'Tu Nombre\nCompleto',s:'Gerente de Proyectos · PMP',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── More invit ──
  {c:'invit',t:'BIENVENIDA\nBEBÉ',s:'¡Llega Sofía! · 15 Febrero 2026',a:'#ec4899',bg_c:'linear-gradient(135deg,#1a0015,#020B14)'},
  {c:'invit',t:'REUNIÓN\nDE EGRESADOS',s:'10 años después · ¡Te esperamos!',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── More xmas ──
  {c:'xmas',t:'AÑO NUEVO\n2027',s:'¡Que sea increíble! 🥂',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── More menu ──
  {c:'menu',t:'FOOD TRUCK\nMENÚ',s:'Abierto L-S · 11AM - 10PM',a:'#f97316',bg_c:'linear-gradient(135deg,#1a0800,#020B14)'},
  {c:'menu',t:'CARTA DE\nCÓCTELES',s:'Creaciones del bartender',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  // ── Label ──
  {c:'label',t:'CAFÉ\nARTESANAL',s:'Tostado en San José · 250g',a:'#f97316',bg_c:'linear-gradient(135deg,#1a0800,#020B14)'},
  {c:'label',t:'MIEL\nPURA',s:'Colmenas de Monteverde · CR',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── Ticket ──
  {c:'ticket',t:'CINE\nPREMIUM',s:'Sala VIP · Fila C · Asiento 8 · 8:30PM',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'ticket',t:'TRANSPORTE\nAEROPUERTO',s:'SJO → Tamarindo · 7:00AM',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},

  // ── More Instagram ──
  {c:'instagram',t:'LECCIÓN\nNÚMERO 1',s:'La que más me costó aprender',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'instagram',t:'GRACIAS\n50K 🙏',s:'No lo hubiese logrado sin vos',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'instagram',t:'PRECIO\nJUSTO',s:'Esto es lo que vale mi trabajo',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'instagram',t:'CHECKLIST\nSEMANAL',s:'¿Qué tenés que hacer hoy?',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  // ── More Historia ──
  {c:'historia',t:'REACT\nO IGNORA',s:'Decisión importante 👆',a:'#ef4444',bg_c:'linear-gradient(180deg,#1a0000,#020B14)'},
  {c:'historia',t:'TIPS\nRÁPIDOS',s:'1 minuto de valor 💡',a:'#facc15',bg_c:'linear-gradient(180deg,#1a1200,#020B14)'},
  // ── More Reels ──
  {c:'reels',t:'MINI\nCURSO',s:'Lección 1 de 5 🎓',a:'#8b5cf6',bg_c:'linear-gradient(180deg,#0d0a1f,#020B14)'},
  {c:'reels',t:'ERROR\nQUE TODOS\nCOMETEN',s:'No hagas esto nunca más',a:'#ef4444',bg_c:'linear-gradient(180deg,#1a0000,#020B14)'},
  // ── More YouTube ──
  {c:'yt',t:'GANÉ UNA\nAPUESTA',s:'Lo que nadie esperaba 😱',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'yt',t:'TEST DE\n$1000',s:'¿Vale la pena? Te cuento',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── More TikTok ──
  {c:'tiktok',t:'MINI\nHACK',s:'Guardá esto para siempre',a:'#00FF88',bg_c:'linear-gradient(180deg,#0b1f12,#020B14)'},
  // ── More Pres ──
  {c:'pres',t:'RETROSPECTIVA\n2025',s:'Aprendizajes del año',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'pres',t:'VISIÓN\n2030',s:'Hacia dónde vamos',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'pres',t:'PRESS KIT\nKCN STUDIO',s:'Media Kit · 2026',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── More Marketing ──
  {c:'marketing',t:'FLASH SALE\n2 HORAS',s:'¡Solo hasta las 12PM!',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'marketing',t:'NUEVO\nPARTNER',s:'Nos aliamos con @marca',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── More Facebook ──
  {c:'fb',t:'RIFA\nSOLIDARIA',s:'Comprá tu número · Solo $500',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'fb',t:'BUSCO\nTRABAJO',s:'Diseñador web · 5 años exp.',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── More Pinterest ──
  {c:'pin',t:'RECETA\nSALUDABLE',s:'Solo 5 ingredientes 🥗',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'pin',t:'MINIMALISMO\nEN CASA',s:'Menos es más · Ideas 2026',a:'#fff',bg_c:'linear-gradient(135deg,#1a1a1a,#020B14)'},
  // ── More Email ──
  {c:'email',t:'FELICITACIONES\nPOR TU COMPRA',s:'Tu pedido está en camino 🚚',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'email',t:'ACCESO\nVIP',s:'Tu cuenta premium está lista',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── More Xmas ──
  {c:'xmas',t:'DÍAS DE\nREYES',s:'6 de Enero · ¡Sorpresa! 👑',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── More Birthday ──
  {c:'birthday',t:'¡FIESTAS\nDE EMPRESA!',s:'Fin de año · Celebramos juntos 🎊',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},

  // ── More Instagram ──
  {c:'instagram',t:'SEMANA\nDE CONTENIDO',s:'7 días · 7 posts · 1 tema',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'instagram',t:'DETRÁS\nDE CÁMARA',s:'Así trabajo yo a diario',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'instagram',t:'RANKING\nTOP 5',s:'Los mejores del año',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  {c:'instagram',t:'NUEVA\nFUNCIÓN',s:'Ya podés usarla 🚀',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'instagram',t:'PREGUNTA\nRÁPIDA',s:'¿Cuál elegirías vos?',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  // ── Más LinkedIn ──
  {c:'linkedin',t:'NADIE\nTE LO DICE',s:'Pero todos lo necesitan saber',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'linkedin',t:'CONTRATÉ\nMAL',s:'Y aprendí esto',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'linkedin',t:'CRECÍ\n10X EN 6M',s:'Esto fue lo que hice',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── Más Reels ──
  {c:'reels',t:'MINI\nDOCU',s:'Una historia que tenés que ver',a:'#8b5cf6',bg_c:'linear-gradient(180deg,#0d0a1f,#020B14)'},
  {c:'reels',t:'BEHIND\nTHE BRAND',s:'Cómo creé mi marca',a:'#00A3FF',bg_c:'linear-gradient(180deg,#020B14,#051A2A)'},
  {c:'reels',t:'DAY IN\nMY LIFE',s:'Día como diseñador CR',a:'#00FF88',bg_c:'linear-gradient(180deg,#0b1f12,#020B14)'},
  // ── Más Poster ──
  {c:'poster',t:'EXHIBICIÓN\nFOTOGRÁFICA',s:'Viernes 7PM · Entrada libre',a:'#fff',bg_c:'linear-gradient(135deg,#0a0a0a,#020B14)'},
  {c:'poster',t:'FERIA\nDEL LIBRO',s:'3-5 de Agosto · CENAC · SJO',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'poster',t:'COLECTA\nSOLIDARIA',s:'Tu ayuda hace la diferencia',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  // ── Más Pres ──
  {c:'pres',t:'ANÁLISIS\nCOMPETITIVO',s:'vs. los mejores del mercado',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'pres',t:'PLAN DE\nNEGOCIOS',s:'Business Plan 2026-2028',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'pres',t:'CAPACITACIÓN\nINTERNA',s:'Módulo 1 · Onboarding',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  // ── Más Marketing ──
  {c:'marketing',t:'TIEMPO\nLIMITADO',s:'La oferta termina hoy 🔔',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'marketing',t:'PLAN\nPRO',s:'Todo lo que necesitás incluido',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'marketing',t:'TESTIMONIOS\nREALES',s:'Lo que dicen nuestros clientes',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── Más Historia ──
  {c:'historia',t:'ANTES\nY DESPUÉS',s:'La transformación 👀',a:'#00FF88',bg_c:'linear-gradient(180deg,#0b1f12,#020B14)'},
  {c:'historia',t:'3 ERRORES\nQUE COMETÍ',s:'Para que vos no los cometas',a:'#ef4444',bg_c:'linear-gradient(180deg,#1a0000,#020B14)'},
  {c:'historia',t:'RESULTADOS\nDEL MES',s:'Números reales 📊',a:'#00A3FF',bg_c:'linear-gradient(180deg,#020B14,#051A2A)'},
  // ── Más Facebook ──
  {c:'fb',t:'GRUPO\nPRIVADO',s:'Únete y accede al contenido exclusivo',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  {c:'fb',t:'EVENTO\nGRATIS',s:'Sábado 10AM · Se registra aquí',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── Más YouTube ──
  {c:'yt',t:'PROBÉ\nCHATGPT',s:'Esto es lo que pasó 😱',a:'#ef4444',bg_c:'linear-gradient(135deg,#1a0000,#020B14)'},
  {c:'yt',t:'SIN\nEDITAR',s:'Conversación real sin cortes',a:'#00A3FF',bg_c:'linear-gradient(135deg,#020B14,#051A2A)'},
  // ── Más Menu ──
  {c:'menu',t:'BRUNCH\nDOMINICAL',s:'9AM - 2PM · Todos los domingos',a:'#f97316',bg_c:'linear-gradient(135deg,#1a0800,#020B14)'},
  {c:'menu',t:'MENÚ\nDEL CHEF',s:'Creaciones de temporada',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── Más Cert ──
  {c:'cert',t:'CERTIFICADO\nDE VOLUNTARIADO',s:'Por su dedicación al servicio',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── Más Flyer ──
  {c:'flyer',t:'TORNEO\nDE FÚTBOL',s:'Sábado 8AM · La Sabana · SJO',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'flyer',t:'BINGO\nSOLIDARIO',s:'Viernes 7PM · Entrada ₡2000',a:'#facc15',bg_c:'linear-gradient(135deg,#1a1200,#020B14)'},
  // ── Más TikTok ──
  {c:'tiktok',t:'¿LO\nSABÍAS?',s:'Este dato te sorprende 🤯',a:'#00FF88',bg_c:'linear-gradient(180deg,#0b1f12,#020B14)'},
  {c:'tiktok',t:'RESPONDO\nCOMMENTS',s:'Tus preguntas respondidas',a:'#00A3FF',bg_c:'linear-gradient(180deg,#020B14,#051A2A)'},
  // ── Bizcard extra ──
  {c:'bizcard',t:'Mkt\nNombre',s:'Marketing Digital · LATAM',a:'#8b5cf6',bg_c:'linear-gradient(135deg,#0d0a1f,#020B14)'},
  {c:'bizcard',t:'Diseñ.\nNombre',s:'Diseñador UX/UI · Freelance',a:'#00FF88',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  // ── Banner extra ──
  {c:'banner',t:'ENVÍO\nGRATIS',s:'En todos los pedidos hoy',a:'#22c55e',bg_c:'linear-gradient(135deg,#0b1f12,#020B14)'},
  {c:'banner',t:'NUEVA\nCOLECCIÓN',s:'Disponible ahora en tienda',a:'#ec4899',bg_c:'linear-gradient(135deg,#1a0015,#020B14)'},
].map((t,i)=>{const f=(CATS[t.c]&&FMT[CATS[t.c].f])||FMT.square;return{id:'t'+i,c:t.c,t:t.t,s:t.s,a:t.a,bg:`https://picsum.photos/seed/v${i}/${Math.round(f.w/2)}/${Math.round(f.h/2)}`,bfull:`https://picsum.photos/seed/v${i}/${f.w}/${f.h}`};});
