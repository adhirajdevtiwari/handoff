/* Illustrations are drawn here, not photographed. One per object type. */
const G = {
  books: `<g stroke="#14171c" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" fill="#fff"><rect x="27" y="64" width="66" height="16" rx="4"/><rect x="31" y="46" width="58" height="16" rx="4" fill="#f4501e"/><rect x="27" y="28" width="62" height="16" rx="4"/><path d="M38 36h9M38 54h9M36 72h8" stroke-width="3"/></g>`,
  notes: `<g stroke="#14171c" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"><rect x="26" y="26" width="50" height="72" rx="6" fill="#fff" transform="rotate(-7 51 62)"/><rect x="42" y="24" width="50" height="74" rx="6" fill="#fff" transform="rotate(6 67 61)"/><path d="M54 46h26M54 58h26M54 70h16" stroke-width="3"/><circle cx="88" cy="88" r="9" fill="#f4501e"/></g>`,
  calculator: `<g stroke="#14171c" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"><rect x="33" y="18" width="54" height="84" rx="10" fill="#fff"/><rect x="42" y="27" width="36" height="15" rx="4" fill="#f4501e" stroke="none"/><g fill="#14171c" stroke="none"><circle cx="46" cy="56" r="4"/><circle cx="60" cy="56" r="4"/><circle cx="74" cy="56" r="4"/><circle cx="46" cy="70" r="4"/><circle cx="60" cy="70" r="4"/><circle cx="74" cy="70" r="4"/><circle cx="46" cy="84" r="4"/><circle cx="60" cy="84" r="4"/><circle cx="74" cy="84" r="4"/></g></g>`,
  monitor: `<g stroke="#14171c" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"><rect x="18" y="26" width="84" height="56" rx="7" fill="#fff"/><rect x="27" y="35" width="34" height="38" rx="4" fill="#f4501e" stroke="none"/><path d="M67 45h26M67 55h18M67 65h22" stroke-width="3"/><path d="M50 82h20l5 12H45l5-12Z" fill="#fff"/><path d="M40 96h40" stroke-width="5"/></g>`,
  fridge: `<g stroke="#14171c" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"><rect x="33" y="14" width="54" height="92" rx="9" fill="#fff"/><path d="M33 52h54"/><path d="M44 28v12M44 64v16" stroke-width="4.5"/><circle cx="74" cy="34" r="3.2" fill="#f4501e" stroke="none"/><path d="M33 94h54" stroke-width="3"/></g>`,
  cycle: `<g stroke="#14171c" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" fill="none"><circle cx="33" cy="82" r="18"/><circle cx="87" cy="82" r="18"/><path d="M33 82 55 50h17l15 32M55 50 47 82M72 50l15 32"/><path d="M67 44h15" stroke-width="5"/><path d="M47 82h22" stroke-width="4"/><circle cx="33" cy="82" r="3.4" fill="#f4501e" stroke="none"/></g>`,
  drafting: `<g stroke="#14171c" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"><path d="M24 92 94 92 94 30Z" fill="#fff"/><path d="M72 92V74h18" fill="none"/><path d="M34 84 84 40" stroke="#f4501e" stroke-width="4"/><circle cx="88" cy="36" r="7" fill="#fff"/><path d="M88 29v-8" stroke-width="4"/></g>`,
  labcoat: `<g stroke="#14171c" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"><path d="M47 20 60 29l13-9 15 9 9 27-12 5v31H35V61l-12-5 9-27Z" fill="#fff"/><path d="M60 29v63"/><path d="M50 46h9M62 46h8" stroke-width="3"/><rect x="52" y="60" width="16" height="14" rx="3" fill="#f4501e" stroke="none"/></g>`,
  kettle: `<g stroke="#14171c" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"><path d="M34 50h44v28a14 14 0 0 1-14 14H48a14 14 0 0 1-14-14V50Z" fill="#fff"/><path d="M78 58h7a9 9 0 0 1 0 18h-7" fill="none"/><path d="M38 50c0-11 9-18 21-18s21 7 21 18" fill="none"/><path d="M42 92h30" stroke-width="4"/><circle cx="56" cy="76" r="3.4" fill="#f4501e" stroke="none"/></g>`,
  lamp: `<g stroke="#14171c" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"><path d="M32 94h42" stroke-width="5"/><path d="M53 94V64"/><path d="M26 34h50L62 64H38Z" fill="#f4501e"/><circle cx="50" cy="46" r="5" fill="#fff" stroke="none"/><path d="M53 64v10" stroke-width="4"/></g>`,
  headphones: `<g stroke="#14171c" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"><path d="M26 72V58a34 34 0 0 1 68 0v14" fill="none"/><rect x="18" y="66" width="17" height="28" rx="8" fill="#f4501e"/><rect x="85" y="66" width="17" height="28" rx="8" fill="#f4501e"/><path d="M26 82h6M88 82h6" stroke-width="3"/></g>`,
  fan: `<g stroke="#14171c" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"><circle cx="60" cy="52" r="34" fill="#fff"/><circle cx="60" cy="52" r="6" fill="#f4501e" stroke="none"/><path d="M60 52c0-14-6-22-16-22s-14 10-8 18 16 4 24 4Z" fill="#fff"/><path d="M60 52c12 8 22 8 26 0s-2-18-12-18" fill="#fff"/><path d="M60 52c-8 12-6 22 4 26s18-2 14-12" fill="#fff"/><path d="M52 88h16l4 10H48l4-10Z" fill="#fff"/><path d="M42 98h36" stroke-width="5"/></g>`,
  racket: `<g stroke="#14171c" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"><ellipse cx="56" cy="44" rx="26" ry="30" fill="#fff"/><path d="M44 30 70 56M44 50 66 24M40 42h34M56 20v48" stroke-width="2.2" opacity=".5"/><path d="m70 66 14 16a8 8 0 0 1-12 10L58 76" fill="#f4501e"/></g>`,
  pen: `<g stroke="#14171c" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"><rect x="46" y="22" width="18" height="56" rx="4" fill="#f4501e"/><path d="M46 78h18l-9 16-9-16Z" fill="#fff"/><path d="M64 30v10" stroke-width="4"/><circle cx="55" cy="34" r="3" fill="#fff" stroke="none"/></g>`,
  chair: `<g stroke="#14171c" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"><rect x="34" y="20" width="52" height="40" rx="7" fill="#f4501e"/><rect x="28" y="58" width="64" height="14" rx="6" fill="#fff"/><path d="M38 72v22M82 72v22M34 92h96" stroke-width="4"/><path d="M60 20v40" stroke-width="2.4" opacity=".45"/></g>`
};

const CATS = [
  { id:'all', label:'All', icon:'<path d="M4 5.5h6.5V12H4zM13.5 5.5H20V12h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>' },
  { id:'books', label:'Books', icon:'<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H10a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4V5.5ZM20 5.5A1.5 1.5 0 0 0 18.5 4H14a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6V5.5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>' },
  { id:'electronics', label:'Electronics', icon:'<rect x="6" y="3" width="12" height="18" rx="2.5" stroke="currentColor" stroke-width="1.7"/><path d="M10.5 18h3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>' },
  { id:'lab', label:'Lab &amp; drawing', icon:'<path d="M9.5 3h5M10.5 3v6.2L5.6 18a2 2 0 0 0 1.7 3h9.4a2 2 0 0 0 1.7-3l-4.9-8.8V3" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>' },
  { id:'hostel', label:'Hostel', icon:'<path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 18h18M3 14h18M7 9V6.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 13 6.5V9" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>' },
  { id:'cycles', label:'Cycles', icon:'<circle cx="6" cy="16.5" r="3.5" stroke="currentColor" stroke-width="1.7"/><circle cx="18" cy="16.5" r="3.5" stroke="currentColor" stroke-width="1.7"/><path d="M6 16.5 10 9h5l3 7.5M10 9 8 16.5M15 9l-2 7.5" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>' },
  { id:'stationery', label:'Stationery', icon:'<path d="m4 20 1.2-4.2L16.4 4.6a2 2 0 0 1 2.8 0l.2.2a2 2 0 0 1 0 2.8L8.2 18.8 4 20Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>' }
];

const TINTS = ['t-peach','t-mint','t-sky','t-lilac','t-sand','t-rose','t-stone'];

/* Seeded so the prototype always opens with a believable campus. */
const SEED = [
  { title:'Engineering Mathematics III (GGSIPU)', price:320, cond:'Good', cat:'books', glyph:'books', tint:'t-sand',
    seller:{name:'Aarav', branch:'CSE', year:'3rd yr'}, daysLeft:6, asked:4,
    desc:'Semester 3 textbook, the one on the IPU reading list. A few pencil notes in chapter 4 and 5, rest is clean. Spine is intact.' },
  { title:'DSA Made Easy — Karumanchi', price:280, cond:'Like new', cat:'books', glyph:'books', tint:'t-mint',
    seller:{name:'Ishita', branch:'IT', year:'2nd yr'}, daysLeft:9, asked:2,
    desc:'Bought last sem, barely opened it because I studied from Striver. No marks, no torn pages.' },
  { title:'Casio FX-991EX scientific calculator', price:850, cond:'Good', cat:'electronics', glyph:'calculator', tint:'t-sky',
    seller:{name:'Rohan', branch:'ECE', year:'4th yr'}, daysLeft:3, asked:7,
    desc:'Working perfectly, all keys responsive. Has my roll number written on the back with a marker, can be rubbed off. Original box included.' },
  { title:'Dell 22" monitor, HDMI', price:4200, cond:'Good', cat:'electronics', glyph:'monitor', tint:'t-stone',
    seller:{name:'Kabir', branch:'CSE', year:'4th yr'}, daysLeft:11, asked:9,
    desc:'Used for two years in the hostel for coding. No dead pixels, no scratches on the panel. Selling because I am moving out. HDMI cable included.' },
  { title:'Mini fridge, 45L', price:3800, cond:'Good', cat:'hostel', glyph:'fridge', tint:'t-sky',
    seller:{name:'Simran', branch:'BBA', year:'3rd yr'}, daysLeft:13, asked:5,
    desc:'Kept my milk and leftovers alive through four semesters. Cools well, makes a soft hum at night. Needs a normal plug point, that is all.' },
  { title:'Drawing board + drafting kit', price:550, cond:'Good', cat:'lab', glyph:'drafting', tint:'t-lilac',
    seller:{name:'Ananya', branch:'ME', year:'1st yr'}, daysLeft:8, asked:3,
    desc:'Full kit: board, T-square, set squares, French curve and the little box of instruments. First year ED is done for me.' },
  { title:'Lab coat, white, size M', price:180, cond:'Like new', cat:'lab', glyph:'labcoat', tint:'t-mint',
    seller:{name:'Vivaan', branch:'B.Pharm', year:'2nd yr'}, daysLeft:12, asked:1,
    desc:'Worn for one semester of chem labs, washed. Slightly loose on me at 5 foot 8, which is why I am selling.' },
  { title:'Hero Sprint cycle', price:3500, cond:'Fair', cat:'cycles', glyph:'cycle', tint:'t-peach',
    seller:{name:'Aditya', branch:'CSE', year:'2nd yr'}, daysLeft:5, asked:6,
    desc:'Two years old, tyres changed in August. Some rust on the chain guard, brakes are fine. Rode it from Rohini sector 5 to campus daily.' },
  { title:'Electric kettle, 1.5L', price:600, cond:'Good', cat:'hostel', glyph:'kettle', tint:'t-rose',
    seller:{name:'Nisha', branch:'BBA', year:'1st yr'}, daysLeft:7, asked:2,
    desc:'Boils in about four minutes. Auto cut-off works. Small brown mark near the base from one Maggi night.' },
  { title:'Clip-on study lamp', price:350, cond:'Good', cat:'hostel', glyph:'lamp', tint:'t-sand',
    seller:{name:'Harsh', branch:'ECE', year:'3rd yr'}, daysLeft:10, asked:0,
    desc:'Clips onto the bed frame or a table edge, three brightness levels, USB powered. Used it for night study without waking my roommate.' },
  { title:'Sony wired headphones', price:700, cond:'Good', cat:'electronics', glyph:'headphones', tint:'t-lilac',
    seller:{name:'Meera', branch:'IT', year:'4th yr'}, daysLeft:4, asked:3,
    desc:'Over-ear, folds flat, cable is intact. No crackle on either side. Bought wireless ones so these are spare.' },
  { title:'HC Verma Vol 1 + Vol 2', price:400, cond:'Good', cat:'books', glyph:'books', tint:'t-peach',
    seller:{name:'Pranav', branch:'ME', year:'2nd yr'}, daysLeft:13, asked:4,
    desc:'Both volumes, second hand when I bought them and still solid. Some solved exercises in pencil in volume 1.' },
  { title:'Handwritten notes: DBMS + OS', price:250, cond:'Good', cat:'books', glyph:'notes', tint:'t-mint',
    seller:{name:'Riya', branch:'CSE', year:'3rd yr'}, daysLeft:2, asked:8,
    desc:'Two full registers, unit-wise, with the questions that came in the mid-sems marked. Genuinely how I passed both.' },
  { title:'Badminton racket + 3 shuttles', price:900, cond:'Good', cat:'cycles', glyph:'racket', tint:'t-rose',
    seller:{name:'Tanmay', branch:'MAE', year:'4th yr'}, daysLeft:9, asked:2,
    desc:'Yonex copy, strung tight. Three plastic shuttles, one is new. Played in the sports block mostly.' },
  { title:'Pedestal fan, 400mm', price:1400, cond:'Good', cat:'hostel', glyph:'fan', tint:'t-stone',
    seller:{name:'Sneha', branch:'B.Pharm', year:'3rd yr'}, daysLeft:11, asked:1,
    desc:'Three speeds, oscillates, no noise. Survived two Delhi summers in a hostel room. Selling because I am shifting to a PG with AC.' },
  { title:'Study chair, folding', price:750, cond:'Fair', cat:'hostel', glyph:'chair', tint:'t-sand',
    seller:{name:'Dev', branch:'CSE', year:'1st yr'}, daysLeft:6, asked:0,
    desc:'Metal frame, folds flat, cushion has a little wear. Much better than sitting on the bed for three hours.' }
];

/* The account you are browsing as. Two listings already posted. */
const MINE = [
  { title:'Semester 5 CSE textbook bundle', price:600, cond:'Good', cat:'books', glyph:'books', tint:'t-lilac',
    daysLeft:8, asked:2, desc:'Four books: Compiler Design, Computer Networks, Software Engineering and Web Tech. All from the IPU list.' },
  { title:'Wireless mouse, Logitech M235', price:450, cond:'Good', cat:'electronics', glyph:'monitor', tint:'t-sky',
    daysLeft:5, asked:1, desc:'Works on any surface, USB receiver included, battery changed last month.' }
];
