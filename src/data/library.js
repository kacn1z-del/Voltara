export const PRICE_PLANS=[{title:'Básico',price:'$9',period:'/mes',features:['5 usuarios','10 GB','Soporte email'],color:'#00A3FF'},{title:'Pro',price:'$29',period:'/mes',features:['50 usuarios','100 GB','Soporte 24/7','API'],color:'#00FF88',highlight:true},{title:'Enterprise',price:'$99',period:'/mes',features:['Ilimitado','1 TB','Dedicado','SLA'],color:'#8b5cf6'}];
const ICON_PACKS={
  popular:['⭐','❤️','🔥','✅','⚡','🎯','💡','🚀','💎','🌟','🎉','✨','🎊','🎈','💫','🌈'],
  business:['💼','📊','📈','💰','🤝','🏆','📌','🔗','🖊️','📋','💳','🧾','📦','🏪','🔧','⚙️','🛠️','🔑','📣','📢','💬','📱','💻','🖥️'],
  social:['📸','🎨','🎬','🎥','📹','🎙️','🎤','💬','💭','🗣️','👥','🌐','📡','📲','🔔','❤️','👍','🔄','💌'],
  nature:['🌿','🌱','🍀','🌺','🌸','🌼','🌻','🌹','🌴','🌵','🍃','🍂','🍁','☘️','🌊','🏔️','⛰️','🏖️','🌋','🌄','☀️','🌙','🌈','❄️','⭐'],
  food:['🍕','🍔','🌮','🍣','🍜','🍰','🎂','🍩','🧁','☕','🍵','🥤','🍷','🥂','🍻','🥗','🌯','🥑','🍇','🍓','🥞','🧇'],
  travel:['✈️','🚀','🚂','🚢','🏎️','🚗','🛵','🚲','⛵','🗺️','🧭','🏨','🗼','🗽','🌏','🧳','📍','🎡','🏕️'],
  music:['🎵','🎶','🎸','🥁','🎹','🎺','🎻','🎤','🎧','🎼','🎙️','📻','🎷'],
  gestures:['👍','👎','👏','🙌','🤜','🤛','✌️','🤞','🖐️','☝️','👇','💪','🫶','🤗','🤝','✋','🙏','💅'],
  symbols:['♥️','★','◆','▲','●','■','✦','✧','⚡','🔮','💫','🌀','☯️','⚜️','🔱','♾️','🆕','🆓','✅','❌','⭕','🔴','🟢','🔵'],
  numbers:['0️⃣','1️⃣','2️⃣','3️⃣','4️⃣','5️⃣','6️⃣','7️⃣','8️⃣','9️⃣','🔟','💯','#️⃣','*️⃣'],
  weather:['☀️','🌤','⛅','🌧','⛈','❄️','🌈','🌊','🌪','🌙','⭐','🌟','💧','🔥','🌬'],
  sport:['⚽','🏀','🏈','⚾','🎾','🏐','🏉','🎱','🏓','🥊','🏆','🥇','🥈','🥉','🎯','🎮'],
  flags:['🏁','🚩','🏳','🏴','🇨🇷','🇺🇸','🇪🇸','🇲🇽','🇦🇷','🇨🇴','🇧🇷','🇨🇱','🇵🇪','🇻🇪','🇵🇦'],
};
const ICONS_ALL=[...new Set([...Object.values(ICON_PACKS).flat()])];
export const ICONS=[
  // Populares
  '⭐','❤️','🔥','✅','⚡','🎯','💡','🚀','💎','🌟','🎉','✨','🎊','🎈',
  // Negocios
  '💼','📊','📈','📉','💰','🤝','🏆','🥇','🥈','🥉','📌','📎','🔗','🖊️',
  '📋','📂','📁','🗂️','💳','🧾','📦','🏪','🏬','🏭','🔧','⚙️','🛠️','🔑',
  // Tech & Digital
  '💻','📱','🖥️','⌨️','🖱️','📡','🛰️','🤖','👾','🎮','🕹️','📲','🔋','💾',
  // Social & Marketing
  '📸','🎨','🎬','🎥','📹','🎙️','🎤','📣','📢','💬','💭','🗣️','👥','🌐',
  // Naturaleza
  '🌿','🌱','🍀','🌺','🌸','🌼','🌻','🌹','🌴','🌵','🍃','🍂','🍁','☘️',
  '🌊','🏔️','⛰️','🏖️','🌋','🌄','🌅','🌇','🌃','🌌','☀️','🌙','⭐','🌈',
  // Comida
  '🍕','🍔','🌮','🍣','🍜','🍰','🎂','🍩','🧁','☕','🍵','🥤','🍷','🥂',
  // Animales
  '🦁','🐯','🦊','🐺','🦅','🦋','🐬','🐳','🦄','🐲','🦜','🐧','🦁','🐸',
  // Viajes
  '✈️','🚀','🚂','🚢','🏎️','🚗','🛵','🚲','⛵','🗺️','🧭','🏨','🗼','🗽',
  // Celebración
  '🎁','🎀','🎗️','🎟️','🎠','🎡','🎢','🎪','🎭','🎨','🎬','🎵','🎸','🥁',
  // Gestos
  '👍','👎','👏','🙌','🤜','🤛','✌️','🤞','🖐️','☝️','👇','💪','🫶','🤗',
  // Símbolos
  '♥️','★','◆','▲','●','■','✦','✧','⚡','🔮','💫','🌀','☯️','⚜️','🔱',
];
export const STICKERS=[
  // Badges & Labels
  {id:'s1',svg:'<svg viewBox="0 0 100 100"><polygon points="50,5 61,35 95,35 68,57 79,91 50,70 21,91 32,57 5,35 39,35" fill="__COLOR__"/></svg>',l:'Estrella',c:'#facc15'},
  {id:'s2',svg:'<svg viewBox="0 0 100 40"><rect width="100" height="40" rx="20" fill="__COLOR__"/><text x="50" y="27" text-anchor="middle" fill="#020B14" font-family="Manrope,sans-serif" font-weight="800" font-size="14">NUEVO</text></svg>',l:'Nuevo',c:'#00FF88'},
  {id:'s3',svg:'<svg viewBox="0 0 100 40"><rect width="100" height="40" rx="20" fill="__COLOR__"/><text x="50" y="27" text-anchor="middle" fill="#fff" font-family="Manrope,sans-serif" font-weight="800" font-size="14">HOT 🔥</text></svg>',l:'Hot',c:'#ef4444'},
  {id:'s4',svg:'<svg viewBox="0 0 100 40"><rect width="100" height="40" rx="20" fill="__COLOR__"/><text x="50" y="27" text-anchor="middle" fill="#020B14" font-family="Manrope,sans-serif" font-weight="800" font-size="13">SALE -50%</text></svg>',l:'Sale',c:'#facc15'},
  {id:'s5',svg:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="48" fill="__COLOR__"/><text x="50" y="42" text-anchor="middle" fill="#fff" font-family="Manrope,sans-serif" font-weight="800" font-size="11">BEST</text><text x="50" y="60" text-anchor="middle" fill="#fff" font-family="Manrope,sans-serif" font-weight="800" font-size="11">SELLER</text></svg>',l:'Best Seller',c:'#00A3FF'},
  {id:'s6',svg:'<svg viewBox="0 0 120 40"><rect width="120" height="40" rx="4" fill="__COLOR__"/><text x="60" y="27" text-anchor="middle" fill="#fff" font-family="Manrope,sans-serif" font-weight="800" font-size="13">✓ VERIFICADO</text></svg>',l:'Verificado',c:'#3b82f6'},
  {id:'s7',svg:'<svg viewBox="0 0 100 100"><polygon points="50,2 63,38 98,38 71,60 82,96 50,74 18,96 29,60 2,38 37,38" fill="none" stroke="__COLOR__" stroke-width="3"/><text x="50" y="58" text-anchor="middle" fill="__COLOR__" font-family="Manrope,sans-serif" font-weight="800" font-size="12">TOP</text></svg>',l:'Top Award',c:'#facc15'},
  {id:'s8',svg:'<svg viewBox="0 0 100 40"><rect width="100" height="40" rx="0" fill="__COLOR__"/><text x="50" y="27" text-anchor="middle" fill="#fff" font-family="Manrope,sans-serif" font-weight="800" font-size="14">EXCLUSIVO</text></svg>',l:'Exclusivo',c:'#8b5cf6'},
  // Arrows & Pointers
  {id:'s9',svg:'<svg viewBox="0 0 60 100"><path d="M30,5 L55,50 L40,50 L40,95 L20,95 L20,50 L5,50 Z" fill="__COLOR__"/></svg>',l:'Flecha abajo',c:'#00FF88'},
  {id:'s10',svg:'<svg viewBox="0 0 100 60"><path d="M5,30 L50,5 L50,20 L95,20 L95,40 L50,40 L50,55 Z" fill="__COLOR__"/></svg>',l:'Flecha der.',c:'#00A3FF'},
  // Decorativos
  {id:'s11',svg:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="none" stroke="__COLOR__" stroke-width="3" stroke-dasharray="8,4"/></svg>',l:'Círculo punteado',c:'#fff'},
  {id:'s12',svg:'<svg viewBox="0 0 100 100"><rect x="5" y="5" width="90" height="90" rx="10" fill="none" stroke="__COLOR__" stroke-width="3" stroke-dasharray="8,4"/></svg>',l:'Marco punteado',c:'#00A3FF'},
  {id:'s13',svg:'<svg viewBox="0 0 200 40"><line x1="0" y1="20" x2="200" y2="20" stroke="__COLOR__" stroke-width="2"/><line x1="0" y1="10" x2="200" y2="10" stroke="__COLOR__" stroke-width="0.5" opacity="0.5"/><line x1="0" y1="30" x2="200" y2="30" stroke="__COLOR__" stroke-width="0.5" opacity="0.5"/></svg>',l:'Triple línea',c:'#00A3FF'},
  {id:'s14',svg:'<svg viewBox="0 0 100 100"><path d="M10,10 Q50,0 90,10 Q100,50 90,90 Q50,100 10,90 Q0,50 10,10 Z" fill="none" stroke="__COLOR__" stroke-width="3"/></svg>',l:'Blob',c:'#8b5cf6'},
  {id:'s15',svg:'<svg viewBox="0 0 120 50"><rect width="120" height="50" rx="25" fill="none" stroke="__COLOR__" stroke-width="3"/><text x="60" y="33" text-anchor="middle" fill="__COLOR__" font-family="Manrope,sans-serif" font-weight="800" font-size="16">FOLLOW</text></svg>',l:'Follow',c:'#00A3FF'},
  {id:'s16',svg:'<svg viewBox="0 0 100 100"><polygon points="50,5 95,50 50,95 5,50" fill="__COLOR__"/><text x="50" y="58" text-anchor="middle" fill="#020B14" font-family="Manrope,sans-serif" font-weight="800" font-size="18">NEW</text></svg>',l:'New Diamond',c:'#00FF88'},
  {id:'s17',svg:'<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="none" stroke="__COLOR__" stroke-width="2"/><circle cx="50" cy="50" r="38" fill="none" stroke="__COLOR__" stroke-width="1" opacity="0.5"/><text x="50" y="57" text-anchor="middle" fill="__COLOR__" font-family="Manrope,sans-serif" font-weight="800" font-size="14">LIVE</text></svg>',l:'Live',c:'#ef4444'},
  {id:'s18',svg:'<svg viewBox="0 0 140 50"><rect width="140" height="50" rx="10" fill="__COLOR__" opacity="0.15"/><rect width="140" height="50" rx="10" fill="none" stroke="__COLOR__" stroke-width="2"/><text x="70" y="32" text-anchor="middle" fill="__COLOR__" font-family="Manrope,sans-serif" font-weight="800" font-size="14">SWIPE UP ↑</text></svg>',l:'Swipe Up',c:'#fff'},
  {id:'s19',svg:'<svg viewBox="0 0 100 40"><rect width="100" height="40" rx="20" fill="__COLOR__"/><text x="50" y="27" text-anchor="middle" fill="#020B14" font-family="Manrope,sans-serif" font-weight="800" font-size="13">LIMITED</text></svg>',l:'Limited',c:'#ef4444'},
  {id:'s20',svg:'<svg viewBox="0 0 80 80"><polygon points="40,5 52,29 78,33 58,52 63,78 40,66 17,78 22,52 2,33 28,29" fill="none" stroke="__COLOR__" stroke-width="3"/><text x="40" y="46" text-anchor="middle" fill="__COLOR__" font-family="Manrope,sans-serif" font-weight="800" font-size="12">5★</text></svg>',l:'5 Stars',c:'#facc15'},

];
