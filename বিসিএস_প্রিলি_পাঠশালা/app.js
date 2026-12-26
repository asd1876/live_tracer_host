/* বিসিএস প্রিলি পাঠশালা. State lives in localStorage only: nothing leaves the browser. */
'use strict';
const KEY='bcs-prelim-v3',OLD='bcs-master-v2',THEME='bcs-theme',SCHEMA=1;
const GAP=[1,3,7,14,30],L='কখগঘঙ',DAY=864e5;
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bn=n=>String(n).replace(/\d/g,d=>'০১২৩৪৫৬৭৮৯'[d]);
/* Day number in Asia/Dhaka (UTC+6, no daylight saving). */
let clock=()=>Date.now();
const today=()=>Math.floor((clock()+6*36e5)/DAY);
const MON='জানুয়ারি ফেব্রুয়ারি মার্চ এপ্রিল মে জুন জুলাই আগস্ট সেপ্টেম্বর অক্টোবর নভেম্বর ডিসেম্বর'.split(' ');
const dayName=d=>{const n=d-today();if(n<=0)return 'আজ';if(n===1)return 'আগামীকাল';const x=new Date(d*DAY);return bn(x.getUTCDate())+' '+MON[x.getUTCMonth()]};

const ALL=window.LESSONS,SYL=window.SYL;
const ITEMS={},LES={};
ALL.forEach(l=>[...l.cards,...l.recall,...l.mcq].forEach(i=>{ITEMS[i.id]=i;LES[i.id]=l}));
const slug=l=>l.id.toLowerCase();
/* The first lesson saved its reading marks without a prefix. Keep that, so old progress still counts. */
const rk=(l,k)=>l.id==='B01-A'?k:l.id+'.'+k;

const blank=()=>({schema:SCHEMA,t:0,read:{},items:{},wrong:{},diag:{},ex:{},legacy:null,last:null});
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v);return true}catch(e){return false}}};
let canSave=true;
const load=()=>{try{return Object.assign(blank(),JSON.parse(store.get(KEY))||{})}catch(e){return blank()}};
let S=load();
const save=()=>{S.t=clock();canSave=store.set(KEY,JSON.stringify(S))};

/* Spaced revision. res: ok = without looking, peek = after a look, no = missed. */
function grade(id,res){
  const d=today(),fresh=!S.items[id],x=S.items[id]||{lv:0,due:d,n:0,ok:0,peek:0,retry:0};
  x.n++;x.last=res;x.day=d;
  if(res==='no'){x.lv=0;x.due=d;x.retry=1;const w=S.wrong[id]||{n:0,why:''};w.n++;w.day=d;w.fixed=0;S.wrong[id]=w}
  else if(res==='peek'){x.peek++;x.retry=0;x.due=d+1}
  else{x.ok++;
    if(fresh||x.retry){x.retry=0;x.lv=0;x.due=d+GAP[0]}
    else if(x.due!==null&&x.due<=d){x.lv++;x.due=x.lv>=GAP.length?null:d+GAP[x.lv];if(x.lv>=2&&S.wrong[id])S.wrong[id].fixed=1}
  }
  S.items[id]=x;save();
}
const dueIds=()=>{const d=today();return Object.keys(S.items).filter(i=>ITEMS[i]&&S.items[i].due!==null&&S.items[i].due<=d).sort((a,b)=>(S.items[b].retry-S.items[a].retry)||(!!S.wrong[b]-!!S.wrong[a])||(S.items[a].due-S.items[b].due))};

/* ---------- one item, used in the lesson, the card view and revision ---------- */
const U={};/* what is open on screen now */
const u=(ctx,id)=>U[ctx+'|'+id]=U[ctx+'|'+id]||{};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* A shuffled option keeps its original index, so text and key cannot drift apart. */
const order=n=>shuffle(Array.from({length:n},(_,i)=>i));
const next=id=>{const x=S.items[id];return !x?'':x.due===null?'আর রিভিশন লাগবে না':'আবার আসবে: '+dayName(x.due)};
const btn=(act,ctx,id,txt,cls='',v='')=>`<button type="button" class="${cls}" data-a="${act}" data-c="${ctx}" data-i="${id}" data-v="${v}">${txt}</button>`;
const back=i=>`<a href="#${slug(LES[i.id])}" data-go="${i.sec}">পাঠের এই অংশে ফিরুন</a>`;
function selfItem(i,ctx){
  const z=u(ctx,i.id),rv=i.type==='card'&&z.rev,p=rv?i.rp:i.p,a=rv?i.ra:i.a;
  let h=`<div class="it" id="${ctx}-${i.id}"><p class="tag">${i.type==='card'?(rv?'কার্ড, উল্টো দিক':'কার্ড'):'বই বন্ধ করে বলুন'}</p><p class="q">${esc(p)}</p>`;
  if(z.hint&&!z.open)h+=`<p class="note">সংকেত: ${esc(i.hint)}</p>`;
  if(!z.open)h+=`<div class="row">${btn('open',ctx,i.id,'উত্তর দেখি','pri')}${i.hint&&!rv&&!z.hint?btn('hint',ctx,i.id,'সংকেত'):''}${i.type==='card'?btn('rev',ctx,i.id,'উল্টে দিন'):''}</div>`;
  else{
    h+=`<div class="ans">${esc(a)}${i.hint?`<small>মনে রাখার সংকেত: ${esc(i.hint)}</small>`:''}${i.near?`<small>কাছাকাছি ভুল: ${esc(i.near)}</small>`:''}</div>`;
    h+=z.done?`<p class="note"><span class="${z.done==='no'?'wrong':'good'}">${{ok:'না দেখে পেরেছেন',peek:'দেখে পেরেছেন',no:'ভুল খাতায় গেল'}[z.done]}</span>। ${next(i.id)}। ${back(i)}</p><div class="row">${btn('again',ctx,i.id,'আবার চেষ্টা')}</div>`
      :`<div class="row">${btn('gr',ctx,i.id,'না দেখে পেরেছি','','ok')}${btn('gr',ctx,i.id,'দেখে পেরেছি','','peek')}${btn('gr',ctx,i.id,'পারিনি','','no')}</div>`;
  }
  return h+'</div>';
}
function mcqItem(i,ctx){
  const z=u(ctx,i.id);if(!z.ord)z.ord=order(i.o.length);
  let h=`<div class="it" id="${ctx}-${i.id}"><p class="tag">${esc(i.exam)} · ${esc(i.status)}</p><p class="q">${esc(i.p)}</p>`;
  if(!z.show)return h+`<p class="note">আগে মনে মনে উত্তর ঠিক করুন।</p><div class="row">${btn('show',ctx,i.id,'ভেবেছি, অপশন দেখাও','pri')}</div></div>`;
  const dn=z.pick!==undefined;
  h+=z.ord.map((k,n)=>`<button type="button" class="opt ${dn?(k===i.a?'y':k===z.pick?'n':''):''}" ${dn?'disabled':''} data-a="pick" data-c="${ctx}" data-i="${i.id}" data-v="${k}"><b>${L[n]}.</b><span>${esc(i.o[k])}</span></button>`).join('');
  if(dn){const ok=z.pick===i.a;h+=`<div class="exp"><span class="${ok?'good':'wrong'}">${ok?'ঠিক উত্তর।':'ভুল। ঠিক উত্তর: '+esc(i.o[i.a])+'।'}</span> ${esc(i.e)}<span class="note">${next(i.id)}। ${back(i)}</span><span class="tag">${esc(i.ver)}${i.src?' · মূল প্রশ্ন: '+esc(i.src):''}</span></div><div class="row">${btn('again',ctx,i.id,'আবার চেষ্টা')}</div>`}
  return h+'</div>';
}
const item=(i,ctx)=>i.type==='mcq'?mcqItem(i,ctx):selfItem(i,ctx);

/* ---------- lesson ---------- */
const readBtn=(l,k)=>{const r=S.read[rk(l,k)];return `<div class="row"><button type="button" class="${r?'':'pri'}" data-a="read" data-v="${rk(l,k)}">${r?'পড়া হয়েছে ✓ (চাপলে বাতিল)':'এই অংশ পড়েছি'}</button></div>`};
const readN=l=>l.secs.filter(c=>S.read[rk(l,c.k)]).length;
const meters=l=>{
  const r=readN(l),t=l.secs.length;let n=0,b=0,mn=0,mk=0;
  for(const i of [...l.cards,...l.recall,...l.mcq]){const x=S.items[i.id];if(!x)continue;if(i.type==='mcq'){mn+=x.n;mk+=x.ok}else{n+=x.n;b+=x.ok}}
  const p=(a,c)=>c?bn(Math.round(a/c*100))+'%':'শুরু হয়নি';
  return `<div class="meters"><div><b>${bn(Math.round(r/t*100))}%</b><span>পড়েছি: ${bn(r)}/${bn(t)} অংশ</span></div><div><b>${p(b,n)}</b><span>না দেখে পেরেছি: ${bn(b)}/${bn(n)} চেষ্টা</span></div><div><b>${p(mk,mn)}</b><span>MCQ ঠিক: ${bn(mk)}/${bn(mn)} চেষ্টা</span></div></div>`};
/* full=false hides the answers, so the opening picture does not give away the three warm-up questions. */
const leaf=full=>`<svg class="leaf" viewBox="0 0 960 272" role="img" aria-label="${full?'সময়রেখা: ১৯০৭ সালে আবিষ্কার, ৯ বছর পরে ১৯১৬ সালে প্রকাশ':'তালপাতার পুথি: আবিষ্কার ও প্রকাশের সাল কত?'}"><defs><linearGradient id="lf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efd9a0"/><stop offset="1" stop-color="#d3ad63"/></linearGradient></defs>
<path d="M26 74 Q12 134 30 196 Q480 214 932 194 Q948 132 930 70 Q480 54 26 74Z" fill="#8a6428" opacity=".55" transform="translate(6 14)"/><path d="M26 58 Q12 118 30 180 Q480 198 932 178 Q948 116 930 54 Q480 38 26 58Z" fill="url(#lf)"/>
<g stroke="#a67c36" stroke-width="1.6" fill="none" opacity=".45"><path d="M44 82Q480 64 918 78M42 104Q480 88 922 100M42 132Q480 118 922 126M44 158Q480 172 918 154"/></g>
<circle cx="480" cy="116" r="17" fill="#5b3f16"/><circle cx="480" cy="116" r="9" fill="#2b1c08"/><path d="M480 116C468 60 494 40 480 0" stroke="#b3154f" stroke-width="5" fill="none"/>
<g font-family="Anek,Noto Sans Bengali,sans-serif" text-anchor="middle" fill="#3a2608"><text x="230" y="124" font-size="68" font-weight="700">${full?'১৯০৭':'?'}</text><text x="230" y="163" font-size="30" font-weight="600">পুথি আবিষ্কার${full?', নেপাল':''}</text><text x="726" y="124" font-size="68" font-weight="700">${full?'১৯১৬':'?'}</text><text x="726" y="163" font-size="30" font-weight="600">গ্রন্থ প্রকাশ${full?', কলকাতা':''}</text></g>
<g stroke="currentColor" stroke-width="3" fill="none"><path d="M240 246H380M586 246H720"/><path d="M708 238L722 246L708 254"/></g><text x="483" y="256" text-anchor="middle" font-size="29" font-weight="600" fill="currentColor" font-family="Anek,Noto Sans Bengali,sans-serif">মাঝে ${full?'৯':'কত'} বছর</text></svg>`;
const bars=(d,full)=>`<div class="bars" role="img" aria-label="${full?d.map(x=>x[0]+' '+bn(x[1])+'টি').join(', '):'কোন পদকর্তার কতটি পদ? নামগুলো ঢাকা'}">${d.map(([n,v])=>`<div><span>${full?esc(n):'?'}</span><i style="width:${v/d[0][1]*100}%"></i><b>${bn(v)}</b></div>`).join('')}</div>`;
let hideCmp=false,who='',miss='';const shown={};
/* Lesson text is our own file, so html blocks go in as they are. */
const BLOCK={
  html:b=>b.h,
  leaf:b=>leaf(b.full),
  bars:b=>bars(b.d,b.full),
  sort:b=>{const n=b.items.filter(([k])=>S.ex[k]).length,ok=b.items.filter(([k,,y])=>S.ex[k]===y).length,t=b.items.length;
    return `<div style="margin-top:10px">${b.items.map(([k,x,y])=>`<div class="two ${b.wide?'wide':''}"><span>${esc(x)}</span><div>${b.opts.map(o=>`<button type="button" data-a="sort" data-i="${k}" data-v="${esc(o)}" class="${S.ex[k]===o?(o===y?'y':'n'):''}">${esc(o)}</button>`).join('')}</div></div>`).join('')}</div>${n?`<p class="msg ${ok===t?'good':''}">${bn(ok)}/${bn(t)} ঠিক${ok===t?'। '+b.done:n===t?'। লালগুলো আবার বাছুন।':''}</p>`:''}`},
  table:b=>{const cell=(r,c)=>{const k=(b.k||'')+r+'-'+c;return hideCmp&&!shown[k]?`<button type="button" class="hid" data-a="cell" data-v="${k}">দেখুন</button>`:esc(b.rows[r][c])};
    return `<div class="row"><button type="button" data-a="hide">${hideCmp?'সব উত্তর দেখাও':'উত্তর ঢেকে নিজেকে যাচাই করুন'}</button></div><div class="scroll"><table><thead><tr>${b.head.map(h=>`<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r,n)=>`<tr><th>${esc(r[0])}</th>${r.slice(1).map((_,c)=>`<td>${cell(n,c+1)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`},
  drill:b=>{const f=S.ex[b.fill.k],p=S.ex[b.pair.k];return `<div class="g g2"><div class="it"><p class="q"><label for="fill">${esc(b.fill.q)}</label></p><select id="fill" data-a="fill" data-i="${b.fill.k}" style="margin-top:10px">${['',...b.fill.opts].map(o=>`<option ${f===o?'selected':''} value="${esc(o)}">${esc(o)||'বাছুন'}</option>`).join('')}</select>${f?`<p class="msg ${f===b.fill.a?'good':'wrong'}">${esc(f===b.fill.a?b.fill.ok:b.fill.no)}</p>`:''}</div>
<div class="it"><p class="q">${esc(b.pair.q)}</p>${b.pair.opts.map((x,n)=>`<button type="button" class="opt ${p===n?(n===b.pair.a?'y':'n'):''}" data-a="pair" data-i="${b.pair.k}" data-v="${n}"><span>${esc(x)}</span></button>`).join('')}${p!==undefined?`<p class="msg ${p===b.pair.a?'good':'wrong'}">${esc(p===b.pair.a?b.pair.ok:b.pair.no)}</p>`:''}</div></div>`},
  grid:b=>{const P=b.poets,of={};P.forEach(([n,l])=>l.forEach(x=>of[x]=n));const sel=P.find(x=>x[0]===who);
    return `<div class="row chips" role="group" aria-label="পদকর্তা">${P.map(([n])=>`<button type="button" data-a="who" data-v="${n}" aria-pressed="${who===n}">${n}</button>`).join('')}</div>
<div class="grid">${Array.from({length:50},(_,i)=>{const n=i+1,lost=b.lost.includes(n),half=n===b.half,on=sel&&sel[1].includes(n);return `<span class="${on?'on ':''}${lost?'lost':half?'half':''}" title="${bn(n)} নং পদ${of[n]?', '+of[n]:''}${lost?', পাওয়া যায়নি':half?', অর্ধেক পাওয়া গেছে':''}">${bn(n)}</span>`}).join('')}</div>
<p class="msg" role="status">${sel?`${esc(who)}: ${bn(sel[1].length)}টি পদ। নম্বর ${sel[1].map(bn).join(', ')}।${esc(sel[2]||'')}`:'একজন কবির নাম চাপুন, তাঁর পদগুলো রঙিন হবে।'}</p><p class="note">কাটা ঘর: পুথিতে পাওয়া যায়নি। অর্ধেক রঙের ঘর: ২৩ নং পদ, আংশিক পাওয়া।</p>`},
  /* Tap the names in their real order. S.ex keeps how many are placed. */
  order:b=>{const n=Math.min(+S.ex[b.k]||0,b.items.length),t=b.items.length,left=b.items.map((x,i)=>i).slice(n).sort((x,y)=>(x*37+11)%101-(y*37+11)%101);
    return `<div class="it" style="margin-top:14px"><ol class="seq">${b.items.slice(0,n).map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${n<t?`<div class="row chips" role="group" aria-label="পরেরটি বাছুন">${left.map(i=>`<button type="button" data-a="order" data-i="${b.k}" data-v="${i}">${esc(b.items[i])}</button>`).join('')}</div>`:''}<p class="msg ${n===t?'good':miss===b.k?'wrong':''}" role="status">${n===t?esc(b.done):miss===b.k?'এটি এখন নয়। আবার ভাবুন।':`${bn(n+1)} নম্বরে কোনটি?`}</p>${n?`<div class="row"><button type="button" data-a="reorder" data-i="${b.k}">আবার শুরু</button></div>`:''}</div>`},
  cards:(b,l)=>`<div class="g g2">${l.cards.map(i=>item(i,'l')).join('')}</div>`
};
const cur=()=>{const h=location.hash.slice(1);return ALL.find(l=>slug(l)===h)||ALL.find(l=>l.id===S.last)||ALL[0]};
const isNew=l=>S.last!==l.id&&!readN(l)&&![...l.cards,...l.recall,...l.mcq].some(i=>S.items[i.id]);
function lesson(){
  const l=cur(),n=ALL.indexOf(l),nx=ALL[n+1];
  const D=l.diag.map(q=>{const v=S.diag[q.id],o=u('d',q.id).open;return `<div class="it"><p class="q">${esc(q.p)}</p>${o||v?`<div class="ans">${esc(q.a)}</div>${v?`<p class="note">${v==='y'?'আগে থেকেই জানতেন':'এই পাঠে শিখবেন'}</p>`:`<div class="row"><button type="button" data-a="dg" data-i="${q.id}" data-v="y">জানতাম</button><button type="button" data-a="dg" data-i="${q.id}" data-v="n">জানতাম না</button></div>`}`:`<div class="row">${btn('open','d',q.id,'মনে মনে বলেছি, মেলাই','pri')}</div>`}</div>`}).join('');
  return `<div class="top"><div class="w"><div class="pick" role="navigation" aria-label="পাঠ বাছুন">${ALL.filter(x=>x.seg===l.seg).map(x=>`<a href="#${slug(x)}" ${x===l?'aria-current="page"':''}>${x.id}: ${esc(x.short)}${x!==l&&isNew(x)?' <i>নতুন</i>':''}</a>`).join('')}${ALL.some(x=>x.seg!==l.seg)?`<a href="#syllabus">সব পাঠ${ALL.some(x=>x.seg!==l.seg&&isNew(x))?' <i>নতুন</i>':''}</a>`:''}</div>
<p class="tag">${esc(l.meta)}</p><h1>${esc(l.title)}</h1><p class="sub">${esc(l.goal)}</p>${BLOCK[l.hero.t](l.hero,l)}${meters(l)}</div></div>
<div class="w"><div class="jump" role="navigation" aria-label="পাঠের অংশ">${[['diag','আগে যাচাই'],...l.secs.map(c=>[c.k,c.name]),['recall','না দেখে বলুন'],['mcq','MCQ']].map(([k,m])=>`<a href="#${slug(l)}" data-go="${k}" class="${S.read[rk(l,k)]?'rd':''}">${m}</a>`).join('')}</div>
<section id="diag"><h2>পড়ার আগে তিনটি প্রশ্ন</h2><p class="sub">এখানে ভুল হলে ক্ষতি নেই, হিসাবেও যোগ হবে না।</p><div class="g g2">${D}</div></section>
${l.secs.map(c=>`<section id="${c.k}"><h2>${esc(c.h)}</h2>${c.sub?`<p class="sub">${c.sub}</p>`:''}${c.blocks.map(b=>BLOCK[b.t](b,l)).join('')}${readBtn(l,c.k)}</section>`).join('')}
<section id="recall"><h2>বই বন্ধ করে পাঁচটি</h2><p class="sub">জোরে বলুন বা কাগজে লিখুন, তারপর মেলান।</p><div class="g g2">${l.recall.map(i=>item(i,'l')).join('')}</div></section>
<section id="mcq"><h2>${bn(l.mcq.length)}টি MCQ</h2><p class="sub">${esc(l.mcqNote)}</p><div class="g">${l.mcq.map(i=>item(i,'l')).join('')}</div></section>
${BN[l.seg]?`<section id="more"><h2>আরও পড়তে চাইলে</h2><p class="sub">${l.seg} ভাগে আপনার জমা উপকরণ। এগুলো আলাদা করে যাচাই হয়নি, তাই অগ্রগতির হিসাবে যোগ হয় না।</p><div class="lk">${links(l.seg)}</div></section>`:''}
<section><h2>এরপর</h2><p class="sub">${nx?`<a href="#${slug(nx)}">${nx.id}: ${esc(nx.title)}</a>`:esc(l.after)}</p></section></div>`;
}
/* ---------- other views ---------- */
let memS=(S.last||'B')[0];
function memorize(){return `<div class="top"><div class="w"><h1>শুধু মুখস্থ</h1><p class="sub">তৈরি হওয়া সব পাঠের কার্ড এখানে জমবে। এখন আছে ${bn(ALL.reduce((n,l)=>n+l.cards.length,0))}টি। এখানে যা করবেন, পাঠের অগ্রগতিতেও যোগ হবে।</p></div></div><div class="w"><div class="row chips" role="group" aria-label="বিষয়" style="padding-top:18px">${SYL.subjects.map(([k,n])=>`<button type="button" data-a="ms" data-v="${k}" aria-pressed="${memS===k}">${n}</button>`).join('')}</div>${ALL.filter(l=>l.id[0]===memS).map(l=>`<section><h2>${esc(l.title)}</h2><div class="g g2">${l.cards.map(i=>item(i,'k')).join('')}</div></section>`).join('')}</div>`}
let sess=null;
function revision(){
  if(!sess||sess.day!==today())sess={day:today(),ids:[]};
  dueIds().forEach(i=>{if(!sess.ids.includes(i))sess.ids.push(i)});
  const left=dueIds(),show=sess.ids.filter(i=>left.includes(i)||U['r|'+i]&&(U['r|'+i].done||U['r|'+i].pick!==undefined));
  const up={};Object.keys(S.items).forEach(i=>{const x=S.items[i];if(ITEMS[i]&&x.due>today())up[x.due]=(up[x.due]||0)+1});
  const ks=Object.keys(up).map(Number).sort((a,b)=>a-b);
  return `<div class="top"><div class="w"><h1>${left.length?'আজ '+bn(left.length)+'টি বাকি':'আজকের রিভিশন শেষ'}</h1><p class="sub">ভুলগুলো আগে, তারপর বকেয়া। ঠিক হলে ১, ৩, ৭, ১৪ ও ৩০ দিন পরপর আসে। ভুল হলে আজই আবার, তারপর আগামীকাল।</p></div></div><div class="w"><section>${show.length?`<div class="g">${show.map(i=>item(ITEMS[i],'r')).join('')}</div>`:`<p>${Object.keys(S.items).length?'এখন কিছু বাকি নেই।':'এখনো কোনো প্রশ্ন করেননি। <a href="#lesson">পাঠ শুরু করুন</a>, প্রশ্নগুলো নিজে থেকেই এখানে আসবে।'}</p>`}</section>${ks.length?`<section><h2>সামনে যা আসছে</h2><table style="margin-top:10px"><tbody>${ks.map(k=>`<tr><th>${dayName(k)}</th><td>${bn(up[k])}টি</td></tr>`).join('')}</tbody></table></section>`:''}</div>`}
const WHY=['কারণ বাছুন','সাল গুলিয়েছি','নাম মনে ছিল না','প্রশ্ন ভালো করে পড়িনি','আন্দাজে দিয়েছি'];
function mistakes(){
  const ids=Object.keys(S.wrong).filter(i=>ITEMS[i]).sort((a,b)=>(S.wrong[a].fixed||0)-(S.wrong[b].fixed||0)||S.wrong[b].day-S.wrong[a].day);
  return `<div class="top"><div class="w"><h1>ভুল খাতা</h1><p class="sub">${ids.length?'কারণটি লিখে রাখলে পরের বার একই ভুল কমে।':'এখনো কোনো ভুল জমা নেই। পাঠ বা রিভিশনে ভুল হলে এখানে আসবে।'}</p></div></div><div class="w"><section><div class="g">${ids.map(i=>{const q=ITEMS[i],w=S.wrong[i];return `<div class="it"><p class="tag">${bn(w.n)} বার ভুল · ${w.fixed?'<span class="good">শুধরে গেছে</span>':next(i)}</p><p class="q">${esc(q.p)}</p><div class="ans">${esc(q.type==='mcq'?q.o[q.a]:q.a)}${q.near?`<small>গুলিয়ে যায়: ${esc(q.near)}</small>`:''}</div><div class="row" style="align-items:center"><select aria-label="ভুলের কারণ" data-a="why" data-i="${i}" id="why-${i}" style="flex:1 1 200px">${WHY.map((x,n)=>`<option value="${n?x:''}" ${w.why===x?'selected':''}>${x}</option>`).join('')}</select>${back(q)}</div></div>`}).join('')}</div></section>${dataBox()}</div>`}
let dataMsg='',dump='';
const dataBox=()=>`<section class="noprint" id="data"><h2>অগ্রগতি রাখা ও সরানো</h2><p class="sub">অগ্রগতি শুধু এই ব্রাউজারে থাকে। অন্য ফোন বা ব্রাউজারে নিতে কপি করে সেখানে আনুন। পুরোনো অ্যাপের ব্যাকআপও এখানে আনা যায়, পুরোনো তথ্য মোছা হবে না।</p><div class="row"><button type="button" data-a="exp" class="pri">ব্যাকআপ তৈরি</button><button type="button" data-a="imp">নিচের লেখা থেকে আনুন</button><button type="button" data-a="old">এই ব্রাউজারের পুরোনো অগ্রগতি আনুন</button></div><p style="margin-top:12px"><label for="file">ব্যাকআপ ফাইল</label> <input type="file" id="file" data-a="file" accept=".json,application/json"></p><label for="io">ব্যাকআপের লেখা</label><textarea id="io">${esc(dump)}</textarea><p class="msg" role="status">${esc(dataMsg)}</p></section>`;
const METH={F:'মুখস্থ',T:'সময়রেখা',C:'পার্থক্য',D:'চিত্র ও ধাপ',R:'নিয়ম',P:'অঙ্ক',K:'কেস',U:'সাম্প্রতিক'};
let fm='',fq='';
const norm=s=>s.normalize('NFC').toLowerCase().replace(/[০-৯]/g,d=>'০১২৩৪৫৬৭৮৯'.indexOf(d));
const segList=()=>{const f=SYL.segments.filter(g=>(!fm||g[2].split('+').includes(fm))&&(!fq||norm(g[0]+' '+g[1]).includes(norm(fq))));
  return (SYL.subjects.concat([['U','সাম্প্রতিক',''],['X','মিশ্র প্রশ্ন','']]).map(([k,n,m])=>{const r=f.filter(g=>g[0][0]===k);return r.length?`<section><h2>${n}${m?` <span class="tag">${m} নম্বর</span>`:''}</h2>${r.map(g=>`<div class="seg"><b>${g[0]}</b><span>${esc(g[1])}<em>${g[2].split('+').map(x=>METH[x]).join(', ')} </em></span><span class="lk">${ALL.filter(l=>l.seg===g[0]).map(l=>`<a href="#${slug(l)}" class="on">${l.id}</a>`).join('')}${links(g[0])}</span></div>`).join('')}</section>`:''}).join(''))||'<section><p>এই খোঁজে কিছু মেলেনি।</p></section>'};
function syllabus(){return `<div class="top"><div class="w"><h1>৭৭ ভাগে পুরো সিলেবাস</h1><p class="sub">৭৭ ভাগেরই কাঁচা উপকরণ জমা আছে। গোছানো পাঠ তৈরি হয়েছে ${bn(ALL.length)}টি। "মূল নোট" ও "প্রশ্ন" চাপলে আপনার নিজের উপকরণ খুলবে।</p><p style="margin-top:14px"><label for="find">খুঁজুন</label><input type="search" id="find" value="${esc(fq)}" placeholder="যেমন সমাস, B09, voice"></p><div class="row chips" role="group" aria-label="পড়ার পদ্ধতি">${[['','সব'],...Object.entries(METH)].map(([k,n])=>`<button type="button" data-a="fm" data-v="${k}" aria-pressed="${fm===k}">${n}</button>`).join('')}</div></div></div><div class="w" id="segs">${segList()}</div>`}

/* ---------- question store: one file per segment, loaded when opened, never scored ---------- */
const BN=window.BANKN||{},NN=window.NOTEN||{},BPER=20,BST={},BLOAD={};
const bseg=()=>location.hash.split('-')[1].toUpperCase();
const links=(s,no)=>(NN[s]&&no!=='note'?`<a href="#note-${s.toLowerCase()}">মূল নোট, ${bn(NN[s])}টি টপিক</a>`:'')+(BN[s]&&no!=='bank'?`<a href="#bank-${s.toLowerCase()}">প্রশ্ন ${bn(BN[s])}টি</a>`:'');
const back2=(s,v)=>`<div class="lk"><a href="#syllabus">সিলেবাস</a>${ALL.filter(l=>l.seg===s).map(l=>`<a href="#${slug(l)}" class="on">${l.id}</a>`).join('')}${links(s,v)}</div>`;
const bst=s=>BST[s]=BST[s]||{p:0,a:{}};
function bload(s,d='bank'){const f='own/'+s.toLowerCase();if(BLOAD[f])return;BLOAD[f]=1;const e=document.createElement('script');e.src='data/'+f+'.js';e.onload=()=>{if(view()===d&&bseg()===s)render()};e.onerror=()=>{BLOAD[f]=0;const m=$('#bmsg');if(m)m.textContent='আনা গেল না। পাতাটি আবার খুলে দেখুন।'};document.head.append(e)}
function bank(){
  const s=bseg(),g=SYL.segments.find(x=>x[0]===s),q=window.BANK&&window.BANK[s];
  if(!g||!BN[s])return '<div class="top"><div class="w"><h1>এই ভাগে জমা প্রশ্ন নেই</h1><p class="sub"><a href="#syllabus">সিলেবাসে ফিরুন</a></p></div></div>';
  const top=`<div class="top"><div class="w"><p class="tag">${s} · জমা প্রশ্ন</p><h1>${esc(g[1])}</h1><p class="sub">${bn(BN[s])}টি প্রশ্ন। উত্তর উৎস থেকে নেওয়া, আলাদা করে যাচাই হয়নি। বছরের সঙ্গে বদলায় এমন তথ্য মিলিয়ে নিন। এগুলো অগ্রগতিতে যোগ হয় না।</p>${back2(s,'bank')}</div></div>`;
  if(!q){bload(s);return top+'<div class="w"><section><p id="bmsg" role="status">প্রশ্ন আসছে…</p></section></div>'}
  const y=bst(s),n=Math.ceil(q.length/BPER),from=y.p*BPER;
  const nav=n>1?`<div class="row">${y.p?`<button type="button" data-a="bp" data-v="${y.p-1}">আগের ${bn(BPER)}টি</button>`:''}${y.p<n-1?`<button type="button" class="pri" data-a="bp" data-v="${y.p+1}">পরের ${bn(BPER)}টি</button>`:''}<span class="note">পাতা ${bn(y.p+1)}/${bn(n)}</span></div>`:'';
  return top+`<div class="w"><section>${nav}<div class="g" style="margin:14px 0">${q.slice(from,from+BPER).map(([p,o,a,e],j)=>{const i=from+j,z=y.a[i],dn=z!==undefined;return `<div class="it" id="b-${i}"><p class="tag">${bn(i+1)}</p><p class="q">${esc(p)}</p>${o.map((x,k)=>`<button type="button" class="opt ${dn?(k===a?'y':k===z?'n':''):''}" ${dn?'disabled':''} data-a="bk" data-i="${i}" data-v="${k}"><b>${L[k]||bn(k+1)}.</b><span>${esc(x)}</span></button>`).join('')}${dn?`<div class="exp"><span class="${z===a?'good':'wrong'}">${z===a?'উৎসের উত্তরের সঙ্গে মিলেছে।':'উৎসের উত্তর: '+esc(o[a])+'।'}</span> ${esc(e)}</div>`:''}</div>`}).join('')}</div>${nav}</section></div>`;
}

/* The learner's own notes, tags already filtered by note.py. */
function note(){
  const s=bseg(),g=SYL.segments.find(x=>x[0]===s),t=window.NOTE&&window.NOTE[s];
  if(!g||!NN[s])return '<div class="top"><div class="w"><h1>এই ভাগে মূল নোট নেই</h1><p class="sub"><a href="#syllabus">সিলেবাসে ফিরুন</a></p></div></div>';
  const top=`<div class="top"><div class="w"><p class="tag">${s} · মূল নোট</p><h1>${esc(g[1])}</h1><p class="sub">আপনার দেওয়া নোট, টপিক ধরে। লেখা বদলানো হয়নি, তথ্যও আলাদা করে যাচাই হয়নি। টপিকের নাম চাপলে খুলবে।</p>${back2(s,'note')}</div></div>`;
  if(!t){bload(s,'note');return top+'<div class="w"><section><p id="bmsg" role="status">নোট আসছে…</p></section></div>'}
  return top+`<div class="w nt">${t.map(([n,l,x],i)=>`<details ${i?'':'open'}><summary>${esc(n)}</summary><ul>${l.map(y=>`<li>${y}</li>`).join('')}</ul>${x?`<p class="note"><b>এখানে ভুল হয়:</b> ${x}</p>`:''}</details>`).join('')}</div>`;
}

/* ---------- import, export ---------- */
/* Accepts a backup of this app, or the older app's state. Returns the message to show. */
function importText(txt){
  let d;try{d=JSON.parse(txt)}catch(e){return 'লেখাটি পড়া যায়নি। পুরো ব্যাকআপ কপি হয়েছে কি না দেখুন।'}
  if(!d||typeof d!=='object'||Array.isArray(d))return 'এটি এই অ্যাপের ব্যাকআপ নয়।';
  if(d.app===KEY&&d.state){
    if(d.state.schema>SCHEMA)return 'ব্যাকআপটি নতুন সংস্করণের। আগে অ্যাপ হালনাগাদ করুন।';
    store.set(KEY+'-before-import',JSON.stringify(S));
    const n=blank(),o=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
    ['read','items','wrong','diag','ex'].forEach(k=>n[k]=o(d.state[k]));
    for(const i in n.items){const x=n.items[i];if(!x||!Number.isFinite(x.n)||!Number.isFinite(x.ok)||!(x.due===null||Number.isFinite(x.due))||!(x.lv>=0))delete n.items[i];else x.retry=x.retry?1:0}
    for(const i in n.wrong){const x=n.wrong[i];if(!x||!Number.isFinite(x.n)||!Number.isFinite(x.day))delete n.wrong[i]}
    n.legacy=d.state.legacy||null;n.last=ALL.some(l=>l.id===d.state.last)?d.state.last:null;S=n;save();return 'অগ্রগতি আনা হয়েছে।'}
  if(d.ans&&typeof d.ans==='object'){
    store.set(KEY+'-before-import',JSON.stringify(S));store.set(OLD+'-backup',JSON.stringify(d));
    let n=0;const all=Object.keys(d.ans).length;
    const map=Object.assign({},...ALL.map(l=>l.legacy));
    for(const k in map){const a=d.ans[k],id=map[k];if(!a||S.items[id])continue;n++;grade(id,a.ok?'ok':'no')}
    S.legacy={day:today(),total:all,mapped:n,map};save();
    return `পুরোনো ${bn(all)}টি উত্তরের ব্যাকআপ রাখা হয়েছে। এর ${bn(n)}টি তৈরি পাঠের প্রশ্নের সঙ্গে নতুন করে মিলেছে, বাকিগুলো নিজের পাঠ তৈরি হলে মিলবে।`}
  return 'এটি এই অ্যাপের ব্যাকআপ নয়।';
}
async function exportNow(){
  dump=JSON.stringify({app:KEY,schema:SCHEMA,made:new Date(clock()).toISOString(),state:S});
  const name='bcs-progress.json';dataMsg='ব্যাকআপ নিচের ঘরে আছে। কপি করে নিরাপদ জায়গায় রাখুন।';
  try{
    if(window.claude&&window.claude.use){render();const d=await window.claude.use('downloads');if(d){await d.save({filename:name,data:dump});dataMsg='ব্যাকআপ ফাইল তৈরি হয়েছে, লেখাটিও নিচে আছে।'}}
    else{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([dump],{type:'application/json'}));a.download=name;a.click();dataMsg='ব্যাকআপ ফাইল নামানো হয়েছে, লেখাটিও নিচে আছে।'}
  }catch(e){}
  if(view()==='mistakes')render();
}

/* ---------- wiring ---------- */
const VIEWS={lesson,memorize,revision,mistakes,syllabus,bank,note};
const view=()=>{const h=location.hash.slice(1);return /^(bank|note)-/.test(h)?h.slice(0,4):VIEWS[h]?h:'lesson'};
function render(){
  const v=view(),f=document.activeElement,key=f&&f.dataset?[f.dataset.a,f.dataset.c,f.dataset.i,f.dataset.v].join():'' ,fid=f&&f.id;
  $('#main').innerHTML=VIEWS[v]()+(canSave?'':'<div class="w"><p class="msg wrong">এই ব্রাউজারে অগ্রগতি রাখা যাচ্ছে না। বন্ধ করলে হারিয়ে যাবে।</p></div>');
  document.querySelectorAll('nav a').forEach(a=>a.getAttribute('href')==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  const n=dueIds().length;$('#due').hidden=!n;$('#due').textContent=bn(n);
  if(fid&&$('#'+CSS.escape(fid)))$('#'+CSS.escape(fid)).focus({preventScroll:true});
  else if(key.length>3){const m=[...document.querySelectorAll('[data-a]')].find(b=>[b.dataset.a,b.dataset.c,b.dataset.i,b.dataset.v].join()===key);
    if(m&&!m.disabled)m.focus({preventScroll:true});else if(f&&f.dataset.i){const b=document.getElementById(f.dataset.c+'-'+f.dataset.i),t=b&&b.querySelector('button:not(:disabled)');if(t)t.focus({preventScroll:true})}}
}
const goTo=k=>{const e=document.getElementById(k);if(e)e.scrollIntoView({block:'start'})};
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]');
  if(g){e.preventDefault();const h=g.getAttribute('href');if(view()!=='lesson'||h!=='#'+slug(cur())){pend=g.dataset.go;if(location.hash===h){render();goTo(pend);pend=''}else location.hash=h}else goTo(g.dataset.go);return}
  const b=e.target.closest('button[data-a]');if(!b)return;
  const {a,c,i,v}=b.dataset,z=c?u(c,i):null;
  if(a==='open')z.open=1;
  else if(a==='hint')z.hint=1;
  else if(a==='rev')z.rev=!z.rev;
  else if(a==='gr'){if(z.done)return;z.done=v;grade(i,v)}
  else if(a==='show')z.show=1;
  else if(a==='pick'){if(z.pick!==undefined)return;z.pick=+v;grade(i,+v===ITEMS[i].a?'ok':'no')}
  else if(a==='again')U[c+'|'+i]=ITEMS[i].type==='card'?{rev:z.rev}:{};
  else if(a==='dg'){S.diag[i]=v;save()}
  else if(a==='read'){if(S.read[v])delete S.read[v];else S.read[v]=today();save()}
  else if(a==='sort'){S.ex[i]=v;save()}
  else if(a==='pair'){S.ex[i]=+v;save()}
  else if(a==='order'){const n=+S.ex[i]||0;if(+v===n){S.ex[i]=n+1;miss='';save()}else miss=i}
  else if(a==='reorder'){delete S.ex[i];miss='';save()}
  else if(a==='who')who=who===v?'':v;
  else if(a==='hide'){hideCmp=!hideCmp;for(const k in shown)delete shown[k]}
  else if(a==='cell')shown[v]=1;
  else if(a==='fm')fm=v;
  else if(a==='ms')memS=v;
  else if(a==='bk'){const y=bst(bseg());if(y.a[i]===undefined)y.a[i]=+v}
  else if(a==='bp'){bst(bseg()).p=+v;render();scrollTo(0,0);return}
  else if(a==='exp'){exportNow();return}
  else if(a==='imp'){dump=$('#io').value;dataMsg=importText(dump)}
  else if(a==='old'){const o=store.get(OLD);dataMsg=o?importText(o):'এই ব্রাউজারে পুরোনো অ্যাপের অগ্রগতি পাওয়া যায়নি। পুরোনো অ্যাপ অন্য ঠিকানায় খোলা হলে এমন হয়।'}
  else return;
  render();
});
document.addEventListener('change',e=>{const t=e.target,a=t.dataset.a;
  if(a==='fill'){S.ex[t.dataset.i]=t.value;save();render()}
  else if(a==='why'){S.wrong[t.dataset.i].why=t.value;save()}
  else if(a==='file'&&t.files[0])t.files[0].text().then(x=>{dataMsg=importText(x);render()})});
document.addEventListener('input',e=>{if(e.target.id==='find'){fq=e.target.value;$('#segs').innerHTML=segList()}else if(e.target.id==='io')dump=e.target.value});
let pend='';
/* Opening a lesson by its own address makes it the one the first tab returns to. */
const mark=()=>{const l=ALL.find(x=>'#'+slug(x)===location.hash);if(l&&S.last!==l.id){S.last=l.id;save()}};
addEventListener('hashchange',()=>{hideCmp=false;miss='';for(const k in shown)delete shown[k];mark();render();if(pend){goTo(pend);pend=''}else scrollTo(0,0)});
/* another tab of the app saved: take its state */
addEventListener('storage',e=>{if(e.key===KEY){S=load();render()}});
/* a page left open past midnight in Dhaka */
let seen=today();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&today()!==seen){seen=today();render()}});
const TH={auto:'থিম: স্বয়ংক্রিয়',light:'থিম: আলো',dark:'থিম: অন্ধকার'},NX={auto:'light',light:'dark',dark:'auto'};
let th=store.get(THEME);if(!TH[th])th='auto';
const setTh=()=>{document.documentElement.style.colorScheme=th==='auto'?'':th;$('#theme').textContent=TH[th]};
$('#theme').onclick=()=>{th=NX[th];store.set(THEME,th);setTh()};setTh();
mark();render();
