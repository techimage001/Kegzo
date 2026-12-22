try{localStorage.setItem("kegzo.welcomed","1")}catch(e){}
/* ================= STORE (versioned, portable to a future native app) ================= */
const KEY='kegzo.v1';
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const wkOf=d=>{const x=new Date(d);x.setHours(12);return dk(addD(x,-((x.getDay()+6)%7)))};
const dOf=s=>new Date(s+'T12:00');
const fresh=()=>({v:1,created:dk(new Date()),ob:{done:false,track:'strength',flags:[]},sessions:[],tests:[],xp:0,badges:[],settings:{voice:true,snd:true,count:true,vib:true,discreet:false},gate:{dismissed:false,email:'',state:''}});
let mem=null;
function load(){try{const r=localStorage.getItem(KEY);if(r){const o=JSON.parse(r);return Object.assign(fresh(),o,{settings:Object.assign(fresh().settings,o.settings||{}),gate:Object.assign(fresh().gate,o.gate||{})})}}catch(e){}return mem||fresh()}
function save(){mem=S;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
let S=load();if(!S.ob||!S.ob.done){S.ob=Object.assign({track:'strength',flags:[]},S.ob||{},{done:true});S.prof=S.prof||{};try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}S.settings=Object.assign({voice:true,intro:true,snd:true,count:true,vib:true,discreet:false},S.settings||{});
function ping(e){try{const b=JSON.stringify({e});if(navigator.sendBeacon)navigator.sendBeacon('/api/hit.php',new Blob([b],{type:'application/json'}));else fetch('/api/hit.php',{method:'POST',body:b,keepalive:true}).catch(()=>{})}catch(_){}}

/* ================= GAME ================= */
const TITLES=['Rookie','Base Builder','Steady Hand','Floor Captain','Iron Core','Control Pro','Elevator Ace','Calm Commander','Grandmaster','Legend'];
const lvlOf=xp=>Math.min(50,Math.floor((1+Math.sqrt(1+xp/5))/2)),xpFor=l=>20*l*(l-1),title=l=>TITLES[Math.min(9,Math.floor((l-1)/5))];
function streak(){const days=new Set(S.sessions.map(s=>s.d)),today=new Date();today.setHours(12);if(!days.size)return{n:0,shield:true};
 const first=[...days].sort()[0],used={};let n=0,d=days.has(dk(today))?today:addD(today,-1);
 for(let i=0;i<600;i++){const k=dk(d);if(k<first)break;if(days.has(k))n++;else{const w=wkOf(d);if(used[w])break;used[w]=1}d=addD(d,-1)}return{n,shield:!used[wkOf(today)]}}
const bestHold=()=>S.tests.reduce((m,t)=>Math.max(m,t.hold),0),totalMin=()=>Math.round(S.sessions.reduce((a,s)=>a+s.min,0));
const totalSq=()=>S.sessions.reduce((a,s)=>a+(s.sq||0),0);
const BADGES=[['first','First session',()=>S.sessions.length>=1],['found','Muscle found',()=>S.ob.done],['s3','3-day streak',()=>streak().n>=3],['s7','7-day streak',()=>streak().n>=7],
 ['test','Self-tester',()=>S.tests.length>=1],['w1','Week 1 done',()=>progDays()>=7],['sq500','500 squeezes',()=>totalSq()>=500],['l5','Level 5',()=>lvlOf(S.xp)>=5],['l10','Level 10',()=>lvlOf(S.xp)>=10],['d28','28 days',()=>progDays()>=28]];
function newBadges(){const got=[];for(const[b,n,f]of BADGES)if(!S.badges.includes(b)&&f()){S.badges.push(b);got.push(n)}return got}
const hex=(on,lab)=>`<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 3l18 10v22L24 45 6 35V13z" fill="${on?'#FF6B4A':'none'}" stroke="${on?'#FF6B4A':'currentColor'}" stroke-width="2"/><text x="24" y="29" text-anchor="middle" font-family="Outfit,sans-serif" font-weight="700" font-size="13" fill="${on?'#2A0E07':'currentColor'}">${lab}</text></svg>`;
/* programme: one programme day per calendar day with a completed daily session */
const dayDates=()=>[...new Set(S.sessions.filter(s=>s.kind==='day').map(s=>s.d))].sort();
const progDays=()=>dayDates().length;
const fD=(d,l)=>d.toLocaleDateString(undefined,l?{weekday:'long',day:'numeric',month:'long',year:'numeric'}:{weekday:'short',day:'numeric',month:'short'});
function sched(){const dd=dayDates(),tk=dk(new Date()),dt=dd.includes(tk);return Array.from({length:28},(_,i)=>i<dd.length?{d:dOf(dd[i]),done:1}:{d:addD(dOf(tk),i-dd.length+(dt?1:0)),done:0})}
function todayInfo(){const done=dayDates().includes(dk(new Date())),n=progDays(),day=Math.min(28,done?n:n+1),week=Math.min(4,Math.ceil(day/7)),track=S.ob.track==='relax'?'relax':'strength';
 const full=track==='relax'?DAYPLAN.relax[week-1]:PLAN30[day-1].list,m=(S.prof||{}).mins;return{day,week,done,pos:PORDER[week-1],list:m==='3'?full.slice(0,3):full}}
const lvl=()=>lvlOf(S.xp);
const stepsOf=id=>EX[id].steps(lvl());
const secOfL=id=>stepsOf(id).reduce((a,s)=>a+s.d,0);

/* ================= UI HELPERS ================= */
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}
let onClose=null;
function sheet(h,cb){$('#sheet').innerHTML=h;$('#sw').classList.add('on');onClose=cb||null;const f=$('#sheet').querySelector('button,input');f&&f.focus()}
function closeSheet(){$('#sw').classList.remove('on');const c=onClose;onClose=null;c&&c()}
$('#sw').addEventListener('click',e=>{if(e.target.id==='sw'||e.target.closest('[data-close]'))closeSheet()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#sw').classList.contains('on'))closeSheet()});
const ico=(k,cls='')=>`<span class="ico ${cls}">${icon(k)}</span>`;
const svgI=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const NOTE=svgI('<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/>');

/* ================= ACCOUNT / SOFT GATE ================= */
function acctSheet(){sheet(`<h2>Account</h2><p class="mut">${esc(S.gate.email)}</p><p class="small">Progress saving is on.</p><button class="btn ghost wide" id="soB">Sign out on this device</button><button class="btn hot wide" data-close>Close</button>`);$('#soB').onclick=()=>{S.gate={dismissed:true,email:'',state:''};save();closeSheet();render()}}
function acct(){const a=$('#acct');if(S.gate.email&&S.gate.state==='verified'){a.innerHTML=`<button class="avatar" id="avB" aria-label="Account">${esc(S.gate.email[0].toUpperCase())}</button>`;$('#avB').onclick=()=>{go('me');setTimeout(()=>{const h=[...document.querySelectorAll('#v-me h3')].find(x=>x.textContent==='Account');if(h)h.scrollIntoView({behavior:'smooth',block:'center'})},60)}}
 else{a.innerHTML=`<button class="acct" id="siB">${S.gate.state==='pending'?'Check email':'Sign in'}</button>`;$('#siB').onclick=()=>gate(false)}}
function maybeGate(){if(S.sessions.filter(s=>s.kind!=='test').length>=1&&!S.gate.email&&!S.gate.dismissed)gate(true)}
function gate(auto){sheet(`<h2>${auto?'Nice work. Keep your progress safe':'Sign up or sign in'}</h2>
 <p class="mut">Save your level, streak and charts so they follow you to any device. Training stays open either way.</p>
 <form id="gF" class="grid" novalidate><label class="small" for="gE">Email address</label><input class="field" id="gE" type="email" autocomplete="email" required placeholder="you@example.com" value="${esc(S.gate.email||'')}">
 <input type="text" name="website" id="gH" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
 <p class="small"><b>Sign up is 100% free. No payment or card details.</b></p>
 <button class="btn hot wide" id="gB">Send my link</button><p class="tiny mut" id="gM" aria-live="polite"></p></form>
 <p class="tiny mut">Already signed up? Enter the same email and tap the link we send to unlock this device.</p>
 <button class="btn ghost wide" data-close>${auto?'Not now':'Close'}</button>`,()=>{if(auto&&!S.gate.email){S.gate.dismissed=true;save()}});
 const t0=Date.now();
 $('#gF').addEventListener('submit',async e=>{e.preventDefault();const v=$('#gE').value.trim();if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)){$('#gM').textContent='Please enter a valid email address.';return}
  $('#gB').disabled=true;$('#gM').textContent='Sending…';
  try{const fd=new FormData();fd.append('email',v);fd.append('website',$('#gH').value);fd.append('t',String(Date.now()-t0));fd.append('src','app');
   const r=await fetch('/api/subscribe.php',{method:'POST',body:fd});const j=await r.json().catch(()=>({}));
   if(!r.ok||!j.ok)throw new Error(j.error||'Something went wrong. Please try again.');
   S.gate.email=v;S.gate.state=j.state||'pending';save();render();
   $('#sheet').innerHTML=j.state==='verified'?`<h2>You're signed in</h2><p class="mut">Progress saving is on for <b>${esc(v)}</b>.</p><button class="btn hot wide" data-close>Done</button>`:`<h2>Check your inbox</h2><p class="mut">We sent a one-click link to <b>${esc(v)}</b>. Tap it to confirm. If it's not there in a few minutes, check your spam folder.</p><button class="btn hot wide" data-close>Done</button>`;ping('signup')}
  catch(err){$('#gB').disabled=false;$('#gM').textContent=err.message||'Could not send. Check your connection and try again.'}})}
/* verified link lands on /app.html#verified */
function checkVerified(){const m=location.hash.match(/^#verified(?:=([a-f0-9]{48}|[A-Za-z0-9_-]+))?$/);if(!m)return;try{history.replaceState(null,'','#today')}catch(e){}
 const done=()=>{S.gate.state='verified';S.gate.dismissed=true;save();render();toast(S.gate.email?'You\'re signed in as '+S.gate.email:'Email confirmed. Progress saving is on')};
 if(m[1]&&/^[a-f0-9]{48}$/.test(m[1])){fetch('/api/whoami.php?t='+m[1],{cache:'no-store'}).then(r=>r.json()).then(j=>{if(j&&j.ok&&j.email)S.gate.email=j.email;done()}).catch(done)}else done()}

/* ================= SELF-TEST (weekly boss) ================= */
function selfTest(){const T={hold:0,flicks:0,relax:0};ping('test_start');
 const s1=()=>{sheet(`<div class="row between"><h2>Boss test 1 of 3</h2><span class="tag">Max hold</span></div>
 <p class="mut">Press and hold the button while you squeeze. Let go of the button the moment your squeeze fades. Keep breathing.</p>
 <div class="big" id="tv">0.0s</div><button class="holdbtn" id="hb">Hold</button><button class="btn hot wide" id="n1" disabled>Next</button>`);
  let t0=0,iv;const hb=$('#hb');
  const dn=e=>{e.preventDefault();t0=performance.now();hb.classList.add('on');buzz([30]);iv=setInterval(()=>$('#tv').textContent=((performance.now()-t0)/1000).toFixed(1)+'s',100)};
  const up=()=>{if(!t0)return;clearInterval(iv);hb.classList.remove('on');T.hold=Math.min(120,Math.round((performance.now()-t0)/100)/10);t0=0;$('#tv').textContent=T.hold.toFixed(1)+'s';$('#n1').disabled=T.hold<1};
  hb.addEventListener('pointerdown',dn);['pointerup','pointerleave','pointercancel'].forEach(ev=>hb.addEventListener(ev,up));$('#n1').onclick=s2};
 const s2=()=>{sheet(`<div class="row between"><h2>Boss test 2 of 3</h2><span class="tag">Quick flicks</span></div>
 <p class="mut">You get 10 seconds. Tap once for every full squeeze and release.</p><div class="big" id="fv">0</div><p class="small mut" id="fl" style="text-align:center">Press Start</p>
 <button class="holdbtn" id="fb">Start</button><button class="btn hot wide" id="n2" disabled>Next</button>`);
  let n=0,on=false,left=10;const fb=$('#fb');
  fb.addEventListener('click',()=>{if(!on&&left===10){on=true;fb.textContent='Tap';$('#fl').textContent='10s left';const iv=setInterval(()=>{left--;$('#fl').textContent=left+'s left';if(left<=0){clearInterval(iv);on=false;fb.textContent='Done';fb.disabled=true;T.flicks=n;$('#n2').disabled=false;buzz([60,40,60])}},1000);return}if(on){n++;$('#fv').textContent=n;buzz([12])}});$('#n2').onclick=s3};
 const s3=()=>{sheet(`<div class="row between"><h2>Boss test 3 of 3</h2><span class="tag">Relax score</span></div>
 <p class="mut">After a squeeze, how fully could you let go? 1 means it stayed tight, 5 means completely loose.</p>
 <div class="rate" id="rt">${[1,2,3,4,5].map(i=>`<button aria-pressed="false" data-r="${i}">${i}</button>`).join('')}</div><button class="btn hot wide" id="n3" disabled>Save results</button>`);
  $('#rt').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;T.relax=+b.dataset.r;$$('#rt button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#n3').disabled=false});
  $('#n3').onclick=()=>{const prev=bestHold();S.tests.push({d:dk(new Date()),hold:T.hold,flicks:T.flicks,relax:T.relax});S.xp+=30;const nb=newBadges();save();ping('test_done');
   sheet(`<h2>${T.hold>prev&&prev?'New best hold!':'Results saved'}</h2><div class="kpis4"><div class="k"><b>${T.hold.toFixed(1)}s</b><span>Max hold</span></div><div class="k"><b>${T.flicks}</b><span>Flicks in 10s</span></div><div class="k"><b>${T.relax}/5</b><span>Relax score</span></div><div class="k"><b>+30</b><span>XP</span></div></div>${nb.length?`<div class="note">${NOTE}<p>New badge: <b>${nb.map(esc).join(', ')}</b></p></div>`:''}<button class="btn hot wide" data-close>See my progress</button>`,()=>go('progress'));render()}};
 s1()}

/* ================= ONBOARDING + SAFETY CHECK ================= */
const QS=[['Do you feel pain or aching in your pelvis, groin, lower back or when sitting?','pain'],['Is it hard to fully relax down there, or do you often feel you need to pee urgently?','tight'],['Do you feel tense or sore after tightening those muscles?','sore'],['Have you had surgery in the pelvic area in the last few months?','surg']];
const QZ=[
 ['goal',"What's your main goal?",[['control','🎯','Better control'],['stamina','⚡','More stamina'],['core','🧱','Stronger core'],['confidence','😎','Feel more confident'],['curious','👀','Just curious']]],
 ['exp','Have you tried kegels before?',[['never','🌱','Never'],['few','🔁','A few times'],['regular','🏆','I do them already']]],
 ['mins','How much time can you give a day?',[['3','⏱️','About 3 minutes'],['5','⏳','About 5 minutes'],['10','🔥','10 minutes or more']]],
 ['when','When do you want to train?',[['morning','🌅','Morning'],['lunch','☀️','Lunchtime'],['evening','🌙','Evening']]],
 ['style','Pick your coach style',[['calm','🧘','Calm and chilled'],['upbeat','📣','Upbeat and motivating']]]];
const PLANN={control:'Control Builder',stamina:'Stamina Builder',core:'Core Builder',confidence:'Confidence Builder',curious:'Starter Path'};
let OB={step:0,ans:{},checks:[false,false,false],track:'strength',prof:{}};
const obFig=Fig('gbridge');
function ob(){const o=$('#ob');o.classList.add('on');const s=OB.step,dots=n=>`<div class="obbar" role="progressbar" aria-valuemin="0" aria-valuemax="12" aria-valuenow="${s}"><i style="width:${Math.round(s/12*100)}%"></i></div>`;let h='';
 if(s===0)h=`<h1>Welcome to Kegzo</h1><p class="lead2">Your pelvic floor coach. A few minutes a day, with a voice that talks you through every step.</p>
 <div class="ben"><div><b>Better control</b><span>Train the muscles that support your bladder</span></div><div><b>Stronger core</b><span>Your pelvic floor is the base of your core</span></div><div><b>More confidence</b><span>Feel stronger and more in control</span></div><div><b>Learn to relax</b><span>Letting go matters as much as squeezing</span></div></div>
 <h2 class="h3">How to use Kegzo</h2><ol class="steps3"><li><b>1</b><span>Press <strong>Start</strong> once a day</span></li><li><b>2</b><span>Follow the coach's voice and the video</span></li><li><b>3</b><span>Watch your progress grow</span></li></ol>
 <button class="btn hot wide" data-ob="next">Let's begin</button><p class="tiny mut" style="text-align:center">General fitness information, not medical advice.</p>`;
 else if(s>=1&&s<=5){const[k,q,opts]=QZ[s-1];h=`${dots()}<p class="tiny mut">Question ${s} of 9</p><h2>${q}</h2><div class="qopts">${opts.map(([v,e,t])=>`<button class="opt qo" data-q="${k}" data-val="${v}" aria-pressed="${OB.prof[k]===v}"><span class="qe" aria-hidden="true">${e}</span>${t}</button>`).join('')}</div><button class="btn ghost" data-ob="back">Back</button>`}
 else if(s>=6&&s<=9){const[q,k]=QS[s-6];h=`${dots()}<p class="tiny mut">Comfort check ${s-5} of 4 · Question ${s} of 9</p><h2>${q}</h2><div class="yn"><button class="opt" data-a="yes" aria-pressed="${OB.ans[k]===true}"><span class="dot"></span>Yes</button><button class="opt" data-a="no" aria-pressed="${OB.ans[k]===false}"><span class="dot"></span>No</button></div><p class="tiny mut">This picks your starting track. It is not a diagnosis.</p><button class="btn ghost" data-ob="back">Back</button>`}
 else if(s===10){const flag=OB.ans.pain||OB.ans.tight||OB.ans.sore;OB.track=flag?'relax':'strength';const P=OB.prof||{},nm=OB.track==='relax'?'Relax & Reset':(PLANN[P.goal]||'Starter Path'),mn=P.mins==='3'?'3 min':P.mins==='10'?'10 min':'5–7 min',wh={morning:'Mornings',lunch:'Lunchtimes',evening:'Evenings'}[P.when]||'Any time',st=P.style==='calm'?'Calm':'Upbeat';
  h=`${dots()}<p class="tiny mut" style="text-align:center">Your plan is ready</p><div class="pcard"><div class="pglow" aria-hidden="true"></div><span class="tag">${OB.track==='relax'?'Relax path':'Strength path'}</span><h2>${nm}</h2><p class="mut">28-day path · Level 1</p>
  <div class="pstats"><div><b>${mn}</b><span>a day</span></div><div><b>${wh}</b><span>training time</span></div><div><b>${st}</b><span>coach style</span></div></div>
  <div class="pbadge"><span aria-hidden="true">🏅</span><div><b>First badge waiting</b><span>Finish Day 1 to unlock it</span></div></div></div>
  <p class="mut small">${OB.track==='relax'?"We'll start with letting go: slow breathing releases and gentle holds, then build up.":'Each week adds a new position and harder holds, from lying down to walking.'}</p>
  ${flag?`<div class="note">${NOTE}<p>If you have pain or ongoing symptoms, a GP or pelvic floor physiotherapist can check what's going on.</p></div>`:''}${OB.ans.surg?`<div class="note">${NOTE}<p>After recent surgery, check with your doctor before starting pelvic floor training.</p></div>`:''}
  <button class="btn hot wide" data-ob="next">Next: find the muscle</button><button class="btn ghost" data-ob="back">Back</button>`}
 else if(s===11)h=`${dots()}<h2>Find the right muscle</h2><ol class="steps2"><li><p><b>Relax</b> your belly, bum and thighs.</p></li><li><p><b>Draw up and in</b>, as if stopping wind and the flow of urine at the same time. Just imagine it.</p></li><li><p><b>Feel for it:</b> the base of the penis pulls in slightly and the testicles lift. That's the right muscle.</p></li><li><p><b>Let go completely</b> before the next one.</p></li></ol>
  <div class="wrong">${[['Glutes clench','Your bum stays soft'],['Belly pushes','Your stomach stays relaxed'],['Breath held','Keep breathing'],['Thighs squeeze','Your legs stay loose']].map(([a,b])=>`<div><b>✕ ${a}</b><br><span class="mut">${b}</span></div>`).join('')}</div>
  <button class="btn hot wide" data-ob="next">Try it, then check yourself</button><button class="btn ghost" data-ob="back">Back</button>`;
 else if(s===12){const ok=OB.checks.every(Boolean);h=`${dots()}<h2>Quick self-check</h2><p class="mut">Do one gentle squeeze for 3 seconds, then let go. Tick what was true.</p><div class="grid">${["My bum stayed soft","I kept breathing","My belly didn't push out"].map((t,i)=>`<button class="opt" data-ck="${i}" aria-pressed="${OB.checks[i]}"><span class="dot"></span>${t}</button>`).join('')}</div>
  <p class="small mut">${ok?"That's the right muscle. Day 1 unlocked.":'All three need to be true. Try again slowly, most people need a few goes.'}</p><button class="btn hot wide" data-ob="finish" ${ok?'':'disabled'}>Unlock Day 1</button><button class="btn ghost" data-ob="back">Back</button>`}
 o.innerHTML=`<div class="ob">${h}</div>`;o.scrollTop=0;}
$('#ob').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.q){OB.prof[b.dataset.q]=b.dataset.val;OB.step++;ob();return}if(b.dataset.a){OB.ans[QS[OB.step-6][1]]=b.dataset.a==='yes';OB.step++;ob();return}
 if(b.dataset.ck){OB.checks[+b.dataset.ck]=!OB.checks[+b.dataset.ck];ob();return}
 const a=b.dataset.ob;if(a==='next'&&OB.replay&&OB.step===0){OB.replay=0;$('#ob').classList.remove('on');return}if(a==='next'){OB.step++;ob()}else if(a==='back'){OB.step=Math.max(0,OB.step-1);ob()}
 else if(a==='finish'){const first=!S.ob.done;S.ob={done:true,track:OB.track,flags:Object.keys(OB.ans).filter(k=>OB.ans[k])};S.prof=Object.assign({},OB.prof);if(first)S.xp+=20;newBadges();save();$('#ob').classList.remove('on');ping('onboarded');toast(first?'Day 1 unlocked. +20 XP':'Track updated');render();if(PENDING){const id=PENDING;PENDING=null;if(/^day-/.test(id)){const P=PLAN30[(+id.slice(4))-1];W.planNext=P.day;startSession(P.list,'day')}else startSession([id],'single')}}});

/* ================= VIEWS ================= */
function today(){const T=todayInfo(),l=lvl(),lo=xpFor(l),hi=xpFor(l+1),pc=l>=50?100:Math.round((S.xp-lo)/(hi-lo)*100),st=streak();
 const thisW=wkOf(new Date()),daysW=new Set(S.sessions.filter(s=>wkOf(dOf(s.d))===thisW).map(s=>s.d)).size;
 const prevBest=S.tests.filter(t=>wkOf(dOf(t.d))!==thisW).reduce((m,t)=>Math.max(m,t.hold),0),target=prevBest?Math.ceil(prevBest+1):0,beat=target&&S.tests.some(t=>wkOf(dOf(t.d))===thisW&&t.hold>=target),testedW=S.tests.some(t=>wkOf(dOf(t.d))===thisW);
 const mins=Math.round((T.list.reduce((a,id)=>a+secOfL(id)+READY,0)+REST*(T.list.length-1))/60);
 return`<div class="grid tgrid">
 <div class="grid">
  ${backNote()}<div class="today"><p class="tiny" style="font-weight:700">Week ${T.week} · Day ${T.day} of 28 · ${POS[T.pos].n}</p>${(()=>{const sc=sched();return progDays()?`<p class="tiny kzdates">Started ${fD(sc[0].d)} · Finish ${fD(sc[27].d)}</p>`:`<p class="tiny kzdates">Start today · Finish ${fD(sc[27].d)}</p>`})()}<h2>${T.done?"Today's session is done":'Your session for today'}</h2><p>${T.done?'Nice work. Come back tomorrow for the next day, or train again for extra XP.':`${T.list.length} kegel exercises, about ${mins} minutes.`}</p><button class="btn wide" id="goDay">${T.done?'Train again':'Start Day '+T.day}</button></div>
  <div class="hero2"><canvas id="heroCv" aria-label="Animated preview of this week's position"></canvas><div class="lab"><span>${POS[T.pos].n}</span><span class="chip" style="background:#2A2450">Week ${T.week}</span></div></div>
  <div class="weeks">${PORDER.map((p,i)=>`<div class="wk ${i===T.week-1?'on':''}">Week ${i+1}<b>${POS[p].n.replace(' down','')}</b></div>`).join('')}</div>
  <div>${T.list.map((id,i)=>`<button class="item" data-try="${id}">${ico(EX[id].ic,EX[id].rel?'c':'')}<span><b>${String(i+1).padStart(2,'0')}  ${EX[id].n}</b><small>${EXMETA[id].sets}</small></span><em class="num">${Math.max(1,Math.round(secOfL(id)/60))} min</em></button>`).join('')}</div>
 </div>
 <div class="grid">
  <div class="card"><div class="lvl">${hex(true,l)}<div style="flex:1"><p class="tiny mut">Level ${l}</p><h2>${title(l)}</h2></div><div style="text-align:right"><b class="num" style="font:700 22px Outfit,sans-serif">${st.n}</b><p class="tiny mut">day streak</p></div></div>
   <div style="margin-top:12px"><div class="row between tiny mut"><span class="num">${S.xp-lo} / ${hi-lo} XP</span><span>${st.shield?'Rest-day shield ready':'Shield used this week'}</span></div><div class="bar" style="margin-top:6px"><i style="width:${pc}%"></i></div></div></div>
  <div class="card quest"><div class="qhead">${ico('hold')}<div style="flex:1"><p class="tiny mut">Weekly boss</p><h3>${target?`Hold for ${target} seconds`:'Take your first max-hold test'}</h3><p class="small mut">${target?(beat?'Beaten. Boss down!':"Beat your best hold in this week's test."):'It sets the target for your weekly boss challenges.'}</p></div></div><button class="btn ${beat||testedW?'ghost':'cool'} wide" id="testB">${testedW?'Retake the test':'Take the test'}</button></div>
  <div class="card quest"><div class="qhead">${ico('endure','c')}<div style="flex:1"><p class="tiny mut">Weekly quest</p><h3>Train on 4 days this week</h3></div><b class="num">${Math.min(daysW,4)}/4</b></div><div class="bar c"><i style="width:${Math.min(100,daysW/4*100)}%"></i></div></div>
  ${remCard()}
  <div class="sechead" style="margin:6px 0 0"><h2>All exercises</h2><span class="tiny mut">Tap to try one</span></div>
  <div>${Object.keys(EX).map(id=>`<button class="item" data-try="${id}">${ico(EX[id].ic,EX[id].rel?'c':'')}<span><b>${EX[id].n}</b><small>${EX[id].type} · ${EXMETA[id].sets}</small></span><span class="lock">${EX[id].wk?'Week '+EX[id].wk:'Bonus'}</span></button>`).join('')}</div>
 </div></div>`}
function progress(){const st=streak(),t=S.tests,last=t[t.length-1],today_=dk(new Date());
 const start=addD(dOf(wkOf(new Date())),-77),cnt={};S.sessions.forEach(s=>cnt[s.d]=(cnt[s.d]||0)+1);
 let heat='';['M','','W','','F','','S'].forEach((lab,r)=>{heat+=`<span>${lab}</span>`;for(let c=0;c<12;c++){const d=dk(addD(start,c*7+r)),n=cnt[d]||0;heat+=`<i class="${d>today_?'fut':n>1?'l2':n?'l1':''}" title="${d}: ${n}"></i>`}});
 const thisW=wkOf(new Date()),lastW=dk(addD(dOf(thisW),-7)),sum=w=>S.sessions.filter(s=>wkOf(dOf(s.d))===w).reduce((a,s)=>({n:a.n+1,m:a.m+s.min,q:a.q+(s.sq||0)}),{n:0,m:0,q:0}),a=sum(thisW),b=sum(lastW);
 const diff=(x,y)=>y?`<span class="tiny mut">${x>=y?'+':'−'}${Math.abs(Math.round(x-y))} vs last week</span>`:'<span class="tiny mut">First week</span>';
 return`<div class="row between" style="margin-bottom:14px"><h1>Progress</h1><button class="btn cool sm" id="testB2">Max-hold test</button></div>
 <div class="kpis4"><div class="k"><b>${lvl()}</b><span>Level</span></div><div class="k"><b>${st.n}</b><span>Day streak</span></div><div class="k"><b>${totalSq()}</b><span>Squeezes</span></div><div class="k"><b>${bestHold()?bestHold().toFixed(1)+'s':'–'}</b><span>Best hold</span></div></div>
 ${(()=>{const sc=sched(),td=todayInfo().day;return`<div class="card" style="margin-top:14px"><div class="sechead" style="margin-top:0"><h3>Your 28-day plan</h3><span class="tiny mut">${progDays()?`Started ${fD(sc[0].d)} · Finish ${fD(sc[27].d)}`:`Start today · Finish ${fD(sc[27].d)}`}</span></div><div class="kzcal">${sc.map((x,i)=>`<div class="${x.done?'done':''} ${i+1===td&&!todayInfo().done?'now':''}"><b>Day ${i+1}</b><span>${x.done?'✓ ':''}${fD(x.d)}</span></div>`).join('')}</div></div>`})()}
 <div class="grid two" style="margin-top:14px">
  <div class="card"><div class="sechead" style="margin-top:0"><h3>Max hold trend</h3><span class="tiny mut">${t.length} test${t.length===1?'':'s'}</span></div>${t.length>1?'<div class="chart" id="hc"><svg></svg></div>':`<div class="empty">Take the weekly max-hold test ${t.length?'once more':'twice'} to see your trend.</div>`}</div>
  <div class="card"><div class="sechead" style="margin-top:0"><h3>Consistency</h3><span class="tiny mut">Last 12 weeks</span></div><div class="heat">${heat}</div></div>
  <div class="card"><div class="sechead" style="margin-top:0"><h3>Quick flicks in 10 seconds</h3></div>${t.length?t.slice(-6).map(x=>`<div class="hrow"><span class="mut">${x.d.slice(5).replace('-','/')}</span><div class="bar"><i style="width:${Math.min(100,x.flicks/20*100)}%"></i></div><b class="num">${x.flicks}</b></div>`).join(''):'<div class="empty">Your flick counts from each test appear here.</div>'}</div>
  <div class="card"><div class="sechead" style="margin-top:0"><h3>Relax score</h3><span class="tiny mut">Out of 5</span></div>${t.length?t.slice(-6).map(x=>`<div class="hrow"><span class="mut">${x.d.slice(5).replace('-','/')}</span><div class="bar c"><i style="width:${x.relax/5*100}%"></i></div><b class="num">${x.relax}</b></div>`).join(''):'<div class="empty">Letting go matters as much as squeezing.</div>'}</div>
 </div>
 <div class="sechead"><h2>This week</h2></div>
 <div class="kpis4"><div class="k"><b>${a.n}</b><span>Sessions</span><br>${diff(a.n,b.n)}</div><div class="k"><b>${Math.round(a.m)}</b><span>Minutes</span><br>${diff(a.m,b.m)}</div><div class="k"><b>${a.q}</b><span>Squeezes</span><br>${diff(a.q,b.q)}</div><div class="k"><b>${last?last.relax+'/5':'–'}</b><span>Latest relax score</span></div></div>
 <div class="sechead"><h2>Badges</h2><span class="tiny mut">${S.badges.length} of ${BADGES.length}</span></div>
 <div class="badges">${BADGES.map(([k,n])=>{const on=S.badges.includes(k),m=n.match(/\d+/);return`<div class="bdg ${on?'':'off'}">${hex(on,m?m[0]:n[0])}${n}</div>`}).join('')}</div>`}
function learn(){const G=[['kegel-exercises-for-men','Kegel exercises for men','The complete beginner guide'],['how-to-find-your-pelvic-floor-muscle','How to find the right muscle','The cues that work for men'],['what-is-a-reverse-kegel','What is a reverse kegel?','Why letting go matters'],['how-long-do-kegels-take-to-work','How long do kegels take?','Realistic timelines'],['kegel-mistakes','Common kegel mistakes','And how to fix them'],['tight-pelvic-floor-men','Signs of a tight pelvic floor','When not to squeeze harder'],['kegel-positions','Lying, seated, standing, walking','Why the position changes']];
 return`<h1>Learn</h1><p class="mut" style="margin:8px 0 16px">Short, plain guides.</p>
 <div class="grid two"><div class="links">${G.map(([s,t,d])=>`<a class="lk" href="/guides/${s}.html"><span>${t}<small>${d}</small></span><span aria-hidden="true">›</span></a>`).join('')}</div>
 <div class="grid"><div class="card grid"><h3>When to stop</h3><p class="small">Stop if anything hurts, and don't push through soreness. If you have pain, tension or symptoms that don't settle, see a GP or a pelvic floor physiotherapist.</p><div class="note">${NOTE}<p>Kegzo is an exercise app for general fitness. It is not a medical service.</p></div></div>
 <div class="card grid"><h3>Exercise guides</h3><div class="links">${Object.keys(EX).map(id=>`<a class="lk" href="/exercises/${EXMETA[id].slug}.html"><span>${EX[id].n}<small>${EXMETA[id].sets}</small></span><span aria-hidden="true">›</span></a>`).join('')}</div></div></div></div>`}
function me(){const s=S.settings,sw=(k,t,d)=>`<div class="switch"><div><b>${t}</b><p class="tiny mut">${d}</p></div><button class="tg" role="switch" aria-checked="${!!s[k]}" data-set="${k}" aria-label="${t}"></button></div>`;
 return`<h1>Me</h1><div class="grid two" style="margin-top:16px">
 <div class="card"><h3>Training</h3><div class="switch"><div><b>Track</b><p class="tiny mut">${S.ob.track==='relax'?'Relax: letting go first':'Strength: lift and release'}</p></div><div class="seg2" id="trk"><button data-t="strength" aria-pressed="${S.ob.track!=='relax'}">Strength</button><button data-t="relax" aria-pressed="${S.ob.track==='relax'}">Relax</button></div></div>
  <a class="btn ghost wide" href="/welcome.html" style="margin-bottom:10px">Meet your coach (Welcome page)</a>${sw('voice','Voice coach','A friendly voice talks you through every step')}${sw('intro','Explain each exercise','Before each exercise, hear how to do it and why it helps')}${sw('snd','Sound cues','A rising beep to squeeze, a falling beep to let go')}${sw('count','Count out loud','The coach counts down every hold and rest, so you never need to look')}<button class="btn ghost" id="testSnd" type="button" style="margin-top:10px">Test sound</button><p class="tiny mut" id="sndNote">On iPhone, turn the volume up and check the silent switch on the side is off.</p>${sw('vib','Vibration cues','Buzzes on each squeeze and drop (Android)')}${sw('discreet','Discreet mode','Silent, no voice, vibration only')}</div>
 <div class="card grid"><h3>Daily reminder</h3><p class="small mut">${remSummary()}</p><button class="btn ghost" id="meR" type="button">Set up reminders</button>
 <h3 style="margin-top:6px">Account</h3>${S.gate.email?`<p class="small">${S.gate.state==='verified'?'Signed in as':'Waiting for you to confirm'} <b>${esc(S.gate.email)}</b>.</p>`:`<p class="small mut">Sign up to keep your progress across devices. <b>100% free, no payment or card details.</b></p>`}<button class="btn ${S.gate.email?'ghost':'hot'}" id="meG">${S.gate.email?'Manage':'Sign up or sign in'}</button>
  <h3 style="margin-top:6px">Your data</h3><p class="small mut">Your training is stored in this browser on this device. Nothing about your sessions is sent anywhere. Only your email is stored on our server if you sign up. If you switch on phone reminders, we keep only your reminder time, timezone, programme day and the date you last trained, so we never nudge you on a day you've already trained.</p>
  <div class="row"><button class="btn ghost danger" id="delB">Delete everything</button></div><p class="tiny mut" id="delM"></p></div>
 </div>
 <div class="foot"><a href="/about.html">About</a><a href="/how-we-write.html">How we write</a><a href="/privacy.html">Privacy</a><a href="/terms.html">Terms</a><a href="/contact.html">Contact</a></div>`}

/* ================= REMINDERS (v64): calendar + phone notifications. No email reminders. ================= */
S.rem=Object.assign({time:'08:00',push:false,cal:'',pause:'',hide:false},S.rem||{});
const IOS_=/iphone|ipad|ipod/i.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1),STANDALONE_=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const lastDay=()=>{const d=dayDates();return d.length?d[d.length-1]:null};
const remLeft=()=>{const n=28-progDays();return n>0?n:28};
const remTz=()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC'}catch(e){return'UTC'}};
const remPaused=()=>!!S.rem.pause&&S.rem.pause>=dk(new Date());
const pushCan=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const fT=t=>{const[h,m]=t.split(':').map(Number);return new Date(2000,0,1,h,m).toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'})};
function remStart(){const now=new Date(),[h,m]=S.rem.time.split(':').map(Number),late=now.getHours()*60+now.getMinutes()>=h*60+m;return late||dayDates().includes(dk(now))?addD(now,1):now}
function calLinks(){const n=remLeft(),d=remStart(),[h,m]=S.rem.time.split(':').map(Number),a=new Date(d.getFullYear(),d.getMonth(),d.getDate(),h,m),b=new Date(a.getTime()+6e5),p=x=>String(x).padStart(2,'0'),f=x=>dk(x).replace(/-/g,'')+'T'+p(x.getHours())+p(x.getMinutes())+'00',e=encodeURIComponent;
 return{ics:`/api/calendar.php?t=${e(S.rem.time)}&n=${n}&s=${dk(d)}`,g:`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${e("Kegzo: today's training (about 7 min)")}&details=${e('Open Kegzo and press Start: https://kegzo.com/app.html')}&dates=${f(a)}/${f(b)}&recur=${e('RRULE:FREQ=DAILY;COUNT='+n)}`}}
const b64u=s=>{const b=atob((s+'='.repeat((4-s.length%4)%4)).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(b,c=>c.charCodeAt(0))};
const pushPost=o=>fetch('/api/push.php',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)}).then(r=>r.json());
async function pushSub(){if(!pushCan())return null;const r=await navigator.serviceWorker.getRegistration('/');return r?r.pushManager.getSubscription():null}
const pushData=s=>({a:'save',endpoint:s.endpoint,tz:remTz(),time:S.rem.time,day:progDays(),last:lastDay(),pause:remPaused()?S.rem.pause:null});
async function pushSync(){if(!S.rem.push)return;try{const s=await pushSub();if(!s){S.rem.push=false;save();return}await pushPost(pushData(s))}catch(e){}}
async function pushEnable(){
 if(!pushCan()){toast("This browser can't show notifications. Use the calendar instead.");return false}
 let p=Notification.permission;if(p==='default'){try{p=await Notification.requestPermission()}catch(e){p='denied'}}
 if(p!=='granted'){toast('Notifications are blocked. Allow them for Kegzo in your phone settings, or use the calendar.');return false}
 try{const reg=await navigator.serviceWorker.register('/sw.js');await navigator.serviceWorker.ready;const k=await fetch('/api/push.php?a=key',{cache:'no-store'}).then(r=>r.json());if(!k.ok)throw 0;
  let s=await reg.pushManager.getSubscription();if(!s)s=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(k.key)});
  const j=await pushPost(pushData(s));if(!j.ok)throw 0;S.rem.push=true;save();ping('push_on');return true}
 catch(e){toast('Could not switch on notifications. Please try again.');return false}}
async function pushDisable(){try{const s=await pushSub();if(s){await pushPost({a:'del',endpoint:s.endpoint}).catch(()=>{});await s.unsubscribe()}}catch(e){}S.rem.push=false;save();ping('push_off')}
function remSummary(){const r=S.rem;if(r.push)return remPaused()?`Phone reminders paused until ${fD(dOf(r.pause))}.`:`Phone reminder every day at ${fT(r.time)}.`;if(r.cal)return `Added to your calendar at ${fT(r.time)}.`;return 'Off. Get one nudge a day at a time you choose.'}
function remSheet(){const r=S.rem,cl=calLinks(),home=IOS_&&!STANDALONE_,can=pushCan()&&!home,pz=remPaused();
 sheet(`<h2>Daily reminder</h2><p class="mut">Pick a time and get one nudge a day. Never more, and none on days you've already trained.</p>
 <label class="small" for="rT">Reminder time</label><input class="field" id="rT" type="time" step="900" value="${r.time}">
 <h3 style="margin-top:6px">Add to my calendar</h3><p class="tiny mut">Your own calendar reminds you every day for the next ${remLeft()} days. Works on every phone.</p>
 <div class="row"><a class="btn ${IOS_?'hot':'ghost'}" id="rIcs" href="${cl.ics}">Apple Calendar</a><a class="btn ${IOS_?'ghost':'hot'}" id="rG" href="${cl.g}" target="_blank" rel="noopener">Google Calendar</a></div>
 ${r.cal?`<p class="tiny mut">Already added. Changed your time? Add it again and delete the old event in your calendar.</p>`:''}
 <h3 style="margin-top:6px">Phone notifications</h3>
 ${can?`<div class="switch"><div><b>Remind me on this phone</b><p class="tiny mut">One a day at your time. If you miss 3 days, one friendly nudge, then we stay quiet until you're back.</p></div><button class="tg" role="switch" aria-checked="${!!r.push}" id="rP" aria-label="Phone notifications"></button></div>
  ${r.push?`<button class="btn ghost wide" id="rPause" type="button">${pz?'Resume reminders':'Pause for a week'}</button>${pz?`<p class="tiny mut">Paused until ${fD(dOf(r.pause))}.</p>`:''}`:''}`
 :home?`<p class="tiny mut">On iPhone, notifications work once Kegzo is on your Home Screen. Add it, open Kegzo from the new icon, then switch them on here.</p><button class="btn ghost wide" type="button" id="rHome">Show me how</button>`
 :`<p class="tiny mut">This browser can't show notifications. The calendar option above works everywhere.</p>`}
 <button class="btn wide" id="rDone" type="button" style="margin-top:6px">Done</button>`,()=>render());
 const t=$('#rT');t.onchange=()=>{if(/^\d{2}:\d{2}$/.test(t.value)){S.rem.time=t.value;save();pushSync();const c=calLinks();$('#rIcs').href=c.ics;$('#rG').href=c.g;toast('Reminder time set to '+fT(t.value))}};
 const mark=()=>{S.rem.cal=dk(new Date());save();ping('cal_add')};$('#rIcs').onclick=mark;$('#rG').onclick=mark;
 const P=$('#rP');if(P)P.onclick=async()=>{P.disabled=true;if(S.rem.push){await pushDisable();toast('Phone reminders off')}else if(await pushEnable())toast('Phone reminders on at '+fT(S.rem.time));remSheet()};
 const Z=$('#rPause');if(Z)Z.onclick=()=>{S.rem.pause=remPaused()?'':dk(addD(new Date(),7));save();pushSync();toast(S.rem.pause?'Reminders paused for a week':'Reminders back on');remSheet()};
 const H=$('#rHome');if(H)H.onclick=()=>{closeSheet();window.kzA2HS&&window.kzA2HS()};
 $('#rDone').onclick=closeSheet}
function remCard(){if(S.rem.cal||S.rem.push||S.rem.hide||progDays()<1)return'';return`<div class="card quest" id="remC"><div class="qhead">${ico('endure','c')}<div style="flex:1"><p class="tiny mut">Never miss a day</p><h3>Set a daily reminder</h3><p class="small mut">Add it to your calendar or get one phone notification a day.</p></div></div><div class="row"><button class="btn cool" id="remB" type="button">Set a reminder</button><button class="btn ghost" id="remX" type="button">Not now</button></div></div>`}
function backNote(){const L=lastDay(),td=dk(new Date());if(!L||dayDates().includes(td))return'';const gap=Math.round((dOf(td)-dOf(L))/864e5);if(gap<2)return'';const st=streak(),T=todayInfo();
 return`<div class="note kzback">${NOTE}<p>${gap===2&&st.n>0?`<b>Your ${st.n}-day streak is safe.</b> Your rest-day shield covered yesterday. Train today to keep it going.`:`<b>Welcome back.</b> Day ${T.day} is waiting, about 7 minutes. Pick up right where you left off.`}</p></div>`}
setTimeout(pushSync,1500);

/* ================= CHART ================= */
function chart(){const el=$('#hc');if(!el)return;const s=el.querySelector('svg'),t=S.tests.slice(-8);
 const draw=()=>{const W=el.clientWidth,H=el.clientHeight,pl=34,pr=12,pt=14,pb=24,mx=Math.ceil(Math.max(...t.map(x=>x.hold))/5)*5||5,X=i=>pl+(W-pl-pr)*(i/(t.length-1)),Y=v=>pt+(H-pt-pb)*(1-v/mx),pts=t.map((x,i)=>[X(i),Y(x.hold)]);
  let g='';[0,mx/2,mx].forEach(v=>g+=`<line x1="${pl}" x2="${W-pr}" y1="${Y(v)}" y2="${Y(v)}" style="stroke:var(--line)"/><text x="${pl-8}" y="${Y(v)+4}" text-anchor="end" font-size="12" style="fill:var(--mut)">${v}s</text>`);
  t.forEach((x,i)=>{if(W>420||i===0||i===t.length-1)g+=`<text x="${X(i)}" y="${H-5}" text-anchor="middle" font-size="12" style="fill:var(--mut)">${x.d.slice(5).replace('-','/')}</text>`});
  const ln=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('');g+=`<path d="${ln}L${pts[pts.length-1][0]} ${Y(0)}L${pts[0][0]} ${Y(0)}Z" fill="#FF6B4A" opacity=".12"/><path d="${ln}" fill="none" stroke="#FF6B4A" stroke-width="3" stroke-linejoin="round"/>`;
  pts.forEach((p,i)=>g+=`<circle cx="${p[0]}" cy="${p[1]}" r="${i===pts.length-1?6:4}" fill="${i===pts.length-1?'#FF6B4A':'#1F1A3D'}" stroke="#FF6B4A" stroke-width="2.5"/>`);s.innerHTML=g};
 new ResizeObserver(draw).observe(el)}

/* ================= ROUTER / RENDER ================= */
const VIEWS=['today','progress','learn','me'];let cur='today',PENDING=null;
function go(v){if(!VIEWS.includes(v))v='today';cur=v;VIEWS.forEach(x=>$('#v-'+x).classList.toggle('on',x===v));$$('.tabs button').forEach(b=>b.dataset.v===v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 if(location.hash.slice(1)!==v)try{history.replaceState(null,'','#'+v)}catch(e){}render();window.scrollTo(0,0)}
function render(){$('#topLv').textContent='Lv '+lvl();const st=streak().n;$('#topSt').textContent=st+' day'+(st===1?'':'s');acct();
 if(cur==='today'){$('#v-today').innerHTML=today();$('#goDay').onclick=()=>{const T=todayInfo();W.planNext=T.day;startSession(T.list,'day')};$('#testB').onclick=selfTest;{const rb=$('#remB');if(rb)rb.onclick=remSheet;const rx=$('#remX');if(rx)rx.onclick=()=>{S.rem.hide=true;save();render()}}{const hp=todayInfo().pos;heroF=Fig(hp==='lying'?'gbridge':hp)}}
 if(cur==='progress'){$('#v-progress').innerHTML=progress();$('#testB2').onclick=selfTest;chart()}
 if(cur==='learn'){$('#v-learn').innerHTML=learn();}
 if(cur==='me'){$('#v-me').innerHTML=me();bindMe()}}
function bindMe(){const v=$('#v-me');
 v.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{const k=b.dataset.set;S.settings[k]=!S.settings[k];save();render()});{const tb=v.querySelector('#testSnd');if(tb)tb.onclick=()=>{unlockAudio();const was=S.settings.discreet;if(was){toast('Discreet mode is on, so sound is off');return}SFX.done();setTimeout(()=>{cnt(3);setTimeout(()=>cnt(2),900);setTimeout(()=>cnt(1),1800);setTimeout(()=>say(voiceOn()?'Sound is working. You will hear the coach and the countdown.':''),2700)},700);if(!('speechSynthesis' in window))toast('This browser has no voice. You will still hear the beeps.')}}
 v.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{S.ob.track=b.dataset.t;save();render();toast(b.dataset.t==='relax'?'Relax track on':'Strength track on')});
 $('#meR').onclick=remSheet;$('#meG').onclick=()=>{if(S.gate.email&&S.gate.state==='verified')acctSheet();else gate(false)};
 let armed=false;$('#delB').onclick=()=>{if(!armed){armed=true;$('#delB').textContent='Tap again to delete';$('#delM').textContent='This removes every session, test and setting from this device.';return}
  try{localStorage.removeItem(KEY)}catch(e){}S=fresh();mem=null;OB={step:0,ans:{},checks:[false,false,false],track:'strength',prof:{}};render();ob()}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-try]');if(b){if(!S.ob.done){PENDING=b.dataset.try;OB.step=0;ob();return}startSession([b.dataset.try],'single')}});
$('.tabs').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;if($('#pl').classList.contains('on')){vstop();closePl();try{history.replaceState(null,'')}catch(x){}}if($('#fin').classList.contains('on'))$('#fin').classList.remove('on');go(b.dataset.v);render()});

/* ================= PLAYER ================= */
const W={list:[],kind:'day',i:0,ph:'ready',t:0,si:0,st:0,rep:0,L:0,from:0,lift:0,liftFrom:0,paused:false,fig:null,pos:'lying',cueI:0,sq:0};
let STEPS=[],CUM=[];
const WORD={exlift:'Breathe out, lift',pillowsq:'Squeeze',hipshift:'Hips forward',hipback:'Ease back',dbreach:'Reach',dbback:'Back',bdreach:'Reach',bdback:'Back',slideout:'Slide out',slidein:'Slide in',clamopen:'Open',clamclose:'Close',march:'March',wallsit:'Wall sit',fig4:'Stretch',bfly:'Knees drop',catup:'Round up',cowdown:'Arch',carry:'Walk tall',stairup:'Step up',stepup:'Step up',stepdown:'Step down',oneleg:'Balance',reachup:'Reach up',armsdown:'Arms down',heelup:'Up on toes',heeldown:'Lower',squeeze:'Squeeze',sweepback:'Arms back',sweepfwd:'Arms forward',hold:'Hold',relax:'Relax',rest:'Rest',drop:'Drop',out:'Return',up:'Up a floor',down:'Down a floor',bridge:'Lift hips',lower:'Lower hips',plankup:'Lift knees',kneel:'Knees down',kneein:'Knee in, squeeze',kneesopen:'Open your knees',squatdown:'Squat down',squatup:'Stand up',standup:'Stand up',sitdown:'Sit down',cough:'Cough',liftdown:'Bend and grip',liftup:'Lift',setdown:'Set it down',lungedown:'Lunge',lungeup:'Push back up',tilt:'Tilt',untilt:'Roll back',inhale:'Breathe in',exhale:'Breathe out',kneesclose:'Knees together',legback:'Leg back, let go'};
const CUES={exlift:'Breathe out and gently draw up',pillowsq:'Squeeze the cushion and lift inside',hipshift:'Shift your hips gently forward',hipback:'Ease your hips back',dbreach:'Lower opposite arm and leg, back stays flat',dbback:'Bring them back to the middle',bdreach:'Reach your arm forward and opposite leg back',bdback:'Back to all fours',slideout:'Slide one heel along the floor',slidein:'Slide it back slowly',clamopen:'Open your top knee, feet together',clamclose:'Close slowly',march:'Lift one foot, then the other, hips level',wallsit:'Slide down the wall',fig4:'Draw your legs in gently',bfly:'Let your knees drop gently',catup:'Breathe out, round your back and lift',cowdown:'Breathe in, soft arch, let go',carry:'Walk tall, squeeze stays on',stairup:'Step up and lift',stepup:'Step up, keep squeezing',stepdown:'Step down and let go',oneleg:'Lift one foot and balance',reachup:'Reach up tall, keep squeezing',armsdown:'Lower your arms and let go',heelup:'Rise onto your toes and lift',heeldown:'Lower your heels slowly',squeeze:'Draw up and in',sweepback:'Sweep your arms back, chest up',sweepfwd:'Sweep your arms to the front',hold:['Keep breathing','Bum stays soft','Belly relaxed','Thighs loose'],relax:'Let go completely',rest:'Rest. Nothing to do',drop:'Breathe in, let it soften and drop',out:'Breathe out, back to neutral',up:'Lift a little more',down:'Lower slowly, stay in control',bridge:'Press through your heels, hips up',lower:'Lower slowly and let everything go',plankup:'Tuck your toes and lift your knees',kneesopen:'Slowly open your knees wide',squatdown:'Keep squeezing as you bend your knees',standup:'Keep squeezing as you rise',cough:'A small cough, squeeze stays on',liftdown:'Bend your knees, back straight',liftup:'Stand and lift, still squeezing',setdown:'Lower the box, squeeze still on',lungedown:'Step forward and lower',lungeup:'Push back up to standing',sitdown:'Lower slowly, still squeezing',squatup:'Keep squeezing as you stand tall',tilt:'Flatten your lower back to the floor',untilt:'Roll your pelvis back to neutral',inhale:'Belly rises, pelvic floor softens and drops',exhale:'Let everything settle, no squeezing',kneesclose:'Bring your knees back together',kneel:'Lower your knees gently',kneein:'Draw the knee in slowly and squeeze',legback:'Take the leg back and release fully'};
function voiceOn(){return S.settings.voice&&!S.settings.discreet}
let AC=null,AU=false,UTT=null,VOICE=null;
function sndOn(){return S.settings.snd!==false&&!S.settings.discreet}
function pickVoice(){try{const vs=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)),F=/female|woman|samantha|serena|kate|stephanie|martha|karen|moira|tessa|fiona|victoria|libby|sonia|maisie|hazel|susan|zira|aria|jenny|emma|amy|ava|allison/i,M=/\bmale\b|daniel|arthur|oliver|ryan|george|thomas|fred|alex|aaron|rishi|guy|david|mark/i;const sc=v=>(F.test(v.name)?10:0)-(M.test(v.name)?10:0)+(/en-GB/i.test(v.lang)?3:0)+(/natural|neural|online|enhanced|premium/i.test(v.name)?4:0)+(v.localService?1:0);VOICE=vs.sort((a,b)=>sc(b)-sc(a))[0]||null}catch(e){}}
if('speechSynthesis' in window){pickVoice();try{speechSynthesis.addEventListener('voiceschanged',pickVoice)}catch(e){}}
function unlockAudio(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
 try{if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(C)AC=new C()}if(AC){if(AC.state!=='running')AC.resume();const b=AC.createBuffer(1,1,22050),src=AC.createBufferSource();src.buffer=b;src.connect(AC.destination);src.start(0)}}catch(e){}
 if(!AU&&'speechSynthesis' in window){try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u);pickVoice()}catch(e){}}AU=true}
['pointerdown','touchend','keydown','click'].forEach(ev=>document.addEventListener(ev,unlockAudio,{passive:true,capture:true}));
function tone(f1,f2,d,vol){if(!sndOn()||!AC)return;try{if(AC.state!=='running')AC.resume();const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||.35,t+.02);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.05)}catch(e){}}
const SFX={up:()=>tone(520,880,.22),down:()=>tone(620,330,.28,.3),tick:()=>tone(900,900,.08,.25),done:()=>{tone(660,660,.15);setTimeout(()=>tone(880,880,.15),160);setTimeout(()=>tone(1320,1320,.35),320)}};
function countOn(){return S.settings.count!==false&&!S.settings.discreet}
function cnt(n,hi){if(!countOn())return;hi?tone(1180,1180,.09,.3):tone(880,880,.06,.18);if(voiceOn())say(String(n))}
const VH=t=>{let x=0x811c9dc5;for(let i=0;i<t.length;i++){x^=t.charCodeAt(i);x=Math.imul(x,0x01000193)>>>0}return x.toString(16).padStart(8,'0')};
const VBUF={};let VSRC=null,VTOK=0;
function vload(t){const h=VH(t);if(!VDUR[h]||!AC)return Promise.resolve(null);if(!VBUF[h])VBUF[h]=fetch(VBASE+h+'.mp3').then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>AC.decodeAudioData(b,ok,no))).catch(()=>{delete VBUF[h];return null});return VBUF[h]}
function vstop(){VTOK++;try{VSRC&&VSRC.stop()}catch(e){}VSRC=null;try{speechSynthesis.cancel()}catch(e){}}
function vdur(t){const h=VDUR[VH(t)];return h||t.split(' ').length/2.6}
function vprep(list){if(!AC)return;list.forEach(t=>vload(t))}
function tts(t){if(!('speechSynthesis' in window))return;try{const go=()=>{UTT=new SpeechSynthesisUtterance(t);if(VOICE){UTT.voice=VOICE;UTT.lang=VOICE.lang}else UTT.lang='en-GB';UTT.rate=1;UTT.pitch=1.05;UTT.volume=1;speechSynthesis.speak(UTT)};if(speechSynthesis.speaking||speechSynthesis.pending){speechSynthesis.cancel();setTimeout(go,90)}else go();speechSynthesis.resume()}catch(e){}}
function say(t){if(window.__kzlog)window.__kzlog.push(((performance.now()-window.__kzt)/1000).toFixed(1)+" "+t);if(!voiceOn()||!t)return;const tok=++VTOK;try{VSRC&&VSRC.stop()}catch(e){}VSRC=null;try{speechSynthesis.cancel()}catch(e){}
 if(AC&&VDUR[VH(t)]){if(AC.state!=='running')AC.resume();vload(t).then(b=>{if(tok!==VTOK)return;if(!b){tts(t);return}const src=AC.createBufferSource(),g=AC.createGain();g.gain.value=1;src.buffer=b;src.connect(g);g.connect(AC.destination);src.start(0);VSRC=src}).catch(()=>tts(t))}else tts(t)}
function buzz(p){if(p&&S.settings.vib&&navigator.vibrate)try{navigator.vibrate(p)}catch(e){}}
const RC=276.5;function ring(left,tot,lab,col){$('#ringT').textContent=Math.max(0,Math.ceil(left));$('#ringL').textContent=lab;const p=$('#ringP');p.setAttribute('stroke',col);p.setAttribute('stroke-dashoffset',RC*(1-Math.max(0,left)/tot))}
function howHTML(id,i){const e=EX[id],m=EXMETA[id],p=POS[W.pos];return`<div><p class="tiny mut" style="font-weight:600">${String(i+1).padStart(2,'0')} · ${e.type} · ${m.sets}</p><h2>${e.n}</h2></div><ol>${e.how.map(s=>`<li>${s}</li>`).join('')}</ol>
 <div class="cols"><div class="box"><h3>Feel it</h3><p>${e.feel}</p></div><div class="box"><h3>Avoid</h3><ul>${e.avoid.map(a=>`<li>${a}</li>`).join('')}</ul></div><div class="box"><h3>Coach tip</h3><p>${e.tip}</p></div></div>
 <div class="note">${NOTE}<p><b>Position: ${e.pn||p.n}.</b> ${e.pn?e.how[0]:p.how}</p></div>`}
/* v66: moves with their own video play it in the stage instead of the drawn figure */
function stageVid(e){let sv=document.getElementById('stv');if(e&&e.vid){if(!sv){sv=document.createElement('video');sv.id='stv';sv.muted=true;sv.loop=true;sv.playsInline=true;sv.setAttribute('playsinline','');sv.setAttribute('muted','');sv.setAttribute('aria-hidden','true');sv.preload='auto';const cv=$('#cv');cv.parentNode.insertBefore(sv,cv.nextSibling)}if(sv.dataset.v!==e.vid){sv.dataset.v=e.vid;sv.poster='/assets/img/'+e.vid+'.webp';sv.src='/assets/video/'+e.vid+'.mp4'}sv.style.display='';const pr=sv.play();if(pr&&pr.catch)pr.catch(()=>{})}else if(sv){try{sv.pause()}catch(x){}sv.style.display='none'}}
function updReps(){const tot=STEPS.filter(s=>s.r).length;$('#reps').innerHTML=`${W.rep}<span style="font-size:.55em;color:#B6AFD8"> / ${tot}</span><small>${W.list[W.i]==='endure'?'Long holds':'Reps'}</small>`}
function loadEx(i){W.i=i;W.ph='ready';W.t=0;W.si=0;W.st=0;W.rep=0;W.lift=0;W.from=W.L;const id=W.list[i],e=EX[id];W.pos=e.pos||W.basePos;W.fig=Fig(W.pos);
 STEPS=stepsOf(id);CUM=[0];STEPS.forEach((s,j)=>CUM.push(CUM[j]+s.d));
 $('#exN').textContent=String(i+1).padStart(2,'0');$('#exT').textContent=e.n;$('#exS').textContent=EXMETA[id].sets;$('#pos').textContent=e.pn||POS[W.pos].n;
 $('#how').innerHTML=howHTML(id,i);$('#stage').classList.remove('rest');updReps();$('#phase').textContent='Get ready';$('#phase').style.color='var(--ink)';$('#cue').textContent=e.vid?e.how[0]:POS[W.pos].how;stageVid(e);
 const nx=W.list[i+1];$('#nextUp').innerHTML=nx?`${ico(EX[nx].ic,EX[nx].rel?'c':'')}<span>Next: <b style="color:var(--ink)">${EX[nx].n}</b></span>`:'<span>Last exercise of the session</span>';
 $$('#bars i').forEach((b,j)=>b.firstChild.style.width=j<i?'100%':'0%');W.ph='await';W.paused=false;$('#skipB').style.display='none';$('#phase').textContent='Ready?';$('#phase').style.color='var(--ink)';$('#playB').textContent='Start';$('#playB').classList.add('go');ring(CUM[CUM.length-1],CUM[CUM.length-1],'Seconds','#6FB7FF')}
function beginEx(){unlockAudio();const id=W.list[W.i],e=EX[id];W.ph='ready';W.t=0;W.paused=false;$('#playB').textContent='Pause';$('#playB').classList.remove('go');$('#phase').textContent='Get ready';W.rdy=voiceOn()&&S.settings.intro!==false?Math.max(READY,vdur(INTRO(id))+4.2):READY;$('#skipB').style.display=W.rdy>READY?'':'none';if(W.rdy>READY)say(INTRO(id));else say(e.n)}
function enterStep(){const s=STEPS[W.si];W.from=W.L;W.liftFrom=W.lift;W.st=0;const ph=$('#phase');ph.textContent=WORD[s.k];
 ph.style.color=s.to<0||s.k==='drop'||s.k==='inhale'?'#6FB7FF':(s.k==='squeeze'||s.k==='up'||s.k==='hold'||s.k==='kneein'||s.k==='squatdown'||s.k==='squatup'||s.k==='standup'||s.k==='sitdown'||s.k==='cough'||s.k==='liftdown'||s.k==='liftup'||s.k==='setdown'||s.k==='lungedown'||s.k==='lungeup')?'#3DDC84':'var(--ink)';
 const c=CUES[s.k];$('#cue').textContent=Array.isArray(c)?c[W.cueI++%c.length]:c;
 W.mid=0;const V={exlift:'Breathe out and lift',pillowsq:'Squeeze the cushion and lift',hipshift:'Shift your hips forward',hipback:'Ease back',dbreach:'Lower your opposite arm and leg',dbback:'Back to the middle',bdreach:'Reach your arm and opposite leg',bdback:'Back to all fours',slideout:'Slide your heel out',slidein:'And slide it back',clamopen:'Open your top knee',clamclose:'Close slowly',march:'March, one foot then the other',wallsit:'Slide down into your wall sit',fig4:'Draw your legs in gently',bfly:'Let your knees drop',catup:'Breathe out, round and lift',cowdown:'Breathe in, arch and let go',carry:'Walk tall, keep it on',stairup:'Step up and lift',stepup:'Step up, keep squeezing',stepdown:'Step down and let go',oneleg:'Lift one foot and balance',reachup:'Reach up tall',armsdown:'Arms down, let go',heelup:'Rise onto your toes',heeldown:'Lower slowly',squeeze:s.d>=1?'Squeeze':'',sweepback:'Sweep your arms back, chest up',sweepfwd:'Arms to the front',up:'Up a floor',down:'Down a floor',drop:'Breathe in and drop',bridge:'Lift your hips',lower:'Lower your hips and let go',plankup:'Lift your knees into the plank',kneesopen:'Slowly open your knees',squatdown:'Keep squeezing, squat down',standup:'Keep squeezing, and stand up',cough:'Now cough',liftdown:'Bend your knees and grip the box',liftup:'Lift, keep squeezing',setdown:'Set it down slowly',lungedown:'Step forward into a lunge',lungeup:'Push back up',sitdown:'Sit back down slowly',squatup:'And stand back up',tilt:'Tilt your pelvis',untilt:'Roll back to neutral',inhale:'Breathe in, belly rises, let it drop',exhale:'Breathe out slowly',kneesclose:'Knees back together',kneel:'Knees down',kneein:'Knee in, and squeeze',legback:'Leg back, let it go',relax:s.d>=1.5?'Relax':'',hold:s.d>=3?'Hold':''};
 if(s.k==='squeeze'||s.k==='up'||s.k==='kneein'){buzz([50]);SFX.up()}else if(s.k==='drop'){buzz([25,40,25]);SFX.down()}else if(s.k==='sweepback'||s.k==='bridge'||s.k==='plankup'||s.k==='kneesopen'||s.k==='tilt'){buzz([40]);SFX.up()}else if(s.k==='inhale'){buzz([25,40,25]);SFX.down()}else if(s.k==='lower'||s.k==='sweepfwd'||s.k==='kneel'||s.k==='kneesclose'||s.k==='untilt'||s.k==='legback'||s.k==='relax'||s.k==='down'){SFX.down()}
 if(W.cheer&&(s.k==='rest'||s.k==='relax'||s.k==='exhale')){say(W.cheer);W.cheer=''}else if(V[s.k])say(V[s.k])}
const easeF=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function startSession(list,kind){unlockAudio();try{history.pushState({kz:'pl'},'')}catch(e){}W.list=list;W.kind=kind;W.plan=W.planNext||0;W.planNext=0;W.basePos=W.plan?PORDER[PLAN30[W.plan-1].week-1]:kind==='day'?todayInfo().pos:(EX[list[0]].pos||PORDER[Math.max(0,Math.min(3,(EX[list[0]].wk||1)-1))]);
 W.paused=false;W.sq=0;W.L=0;W.started=performance.now();$('#playB').textContent='Pause';$('#plLabel').innerHTML=(W.plan?`Day ${W.plan} of 28`:kind==='day'?`Week ${todayInfo().week} · Day ${todayInfo().day}`:'Single exercise')+`<small class="kzld">${new Date().toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short',year:'numeric'})}</small>`;
 $('#bars').innerHTML=list.map(id=>`<i class="${EX[id].rel?'c':''}"><b></b></i>`).join('');$('#pl').classList.add('on');document.body.classList.add('inpl');$('#pl').scrollTop=0;document.body.style.overflow='hidden';
 if('wakeLock' in navigator)navigator.wakeLock.request('screen').then(l=>W.lock=l).catch(()=>{});ping('session_start');vprep([...list.map(id=>INTRO(id)),...list.map(id=>'Nice work. Rest and breathe. Next up, '+EX[id].n),'Squeeze','Hold','Relax','1','2','3','4','5','6','7','8','9','10','Session complete. Great work.']);loadEx(0)}
function nextEx(){if(W.i>=W.list.length-1){finish();return}W.ph='rest';W.t=0;$('#stage').classList.add('rest');$$('#bars i')[W.i].firstChild.style.width='100%';$('#phase').textContent='Rest';$('#phase').style.color='var(--cool)';$('#cue').textContent='Breathe easy. Next up: '+EX[W.list[W.i+1]].n;say('Nice work. Rest and breathe. Next up, '+EX[W.list[W.i+1]].n)}
function tick(dt){const tot=CUM[CUM.length-1];
 if(W.ph==='ready'){const RD=W.rdy||READY;const pv=Math.ceil(RD-W.t);W.t+=dt;const nv=Math.ceil(RD-W.t);if(nv<pv&&nv>=1&&nv<=3){countOn()?cnt(nv,1):SFX.tick()}ring(RD-W.t,RD,'Get ready','#6FB7FF');W.L+=(0-W.L)*Math.min(1,dt*4);W.lift+=(0-W.lift)*Math.min(1,dt*4);mvDraw(W.L,0);if(W.t>=RD){$('#skipB').style.display='none';W.ph='work';W.si=0;enterStep()}}
 else if(W.ph==='work'){const s=STEPS[W.si];W.st+=dt;const ramp=s.k==='hold'||s.k==='rest'?.3:s.d*.8;W.L=W.from+(s.to-W.from)*easeF(Math.min(1,W.st/ramp));if(s.lift!=null)W.lift=W.liftFrom+(s.lift-W.liftFrom)*easeF(Math.min(1,W.st/s.d));
  const e=CUM[W.si]+W.st;ring(tot-e,tot,'Seconds',EX[W.list[W.i]].rel?'#6FB7FF':'#FF6B4A');mvDraw(W.L,Math.min(1,W.st/s.d));$$('#bars i')[W.i].firstChild.style.width=Math.min(100,e/tot*100)+'%';
  {const COUNTK={hold:1,squeeze:1,inhale:1,exhale:1,drop:1,out:1,up:1,down:1},n=Math.floor(W.st);if(countOn()&&COUNTK[s.k]&&s.d>=3&&n>=1&&n<Math.ceil(s.d)&&W.mid!==100+n){W.mid=100+n;cnt(n)}}
  if(W.st>=s.d){if(s.k==='squeeze'||s.k==='up'||s.k==='kneein')W.sq++;if(s.r){W.rep++;updReps();if((S.prof||{}).style!=='calm'){const tot=STEPS.filter(x=>x.r).length;if(tot>=4&&W.rep===Math.floor(tot/2))W.cheer='Halfway there. Great work.';else if(tot>=3&&W.rep===tot-1)W.cheer='Last one. Make it count.'}}W.si++;if(W.si>=STEPS.length)nextEx();else enterStep()}}
 else if(W.ph==='rest'){const pr=Math.ceil(REST-W.t);W.t+=dt;const nr=Math.ceil(REST-W.t);ring(REST-W.t,REST,'Rest','#6FB7FF');W.L+=(0-W.L)*Math.min(1,dt*3);mvDraw(W.L,0);if(W.t>=REST)loadEx(W.i+1)}}
function closePl(){stageVid(null);$('#pl').classList.remove('on');document.body.classList.remove('inpl');document.body.style.overflow='';vstop();try{W.lock&&W.lock.release()}catch(e){}W.ph='off'}
function finish(){if(W.plan){S.planDone=S.planDone||[];if(!S.planDone.includes(W.plan))S.planDone.push(W.plan)}const min=Math.max(.5,Math.round((performance.now()-W.started)/6000)/10),today_=dk(new Date()),firstDay=W.kind==='day'&&!dayDates().includes(today_);
 const before=lvl(),xp=W.sq*2+(W.kind==='day'?30:10)+(firstDay?20:0);S.sessions.push({d:today_,kind:W.kind,ids:W.list,min,sq:W.sq,xp});S.xp+=xp;const nb=newBadges();save();closePl();ping('session_done');pushSync();
 const after=lvl();$('#fMin').textContent=Math.max(1,Math.round(min));$('#fSq').textContent=W.sq;$('#fXp').textContent='+'+xp;
 $('#finT').textContent=W.kind==='day'?`Day ${todayInfo().day} complete`:'Exercise complete';
 const n_=progDays(),dmsg=W.kind==='day'?(n_>=28?`<p class="kzdone">🎉 <b>28-day plan complete, ${fD(new Date(),1)}.</b> Brilliant work.</p>`:`<p class="kzdone">🎉 <b>Day ${n_} complete, ${fD(new Date(),1)}.</b> See you tomorrow, ${fD(addD(new Date(),1),1)}, for Day ${n_+1}.</p>`):'';
 $('#finExtra').innerHTML=dmsg+(after>before?`<div class="note">${NOTE}<p><b>Level ${after}: ${title(after)}.</b> Your holds just got a little longer.</p></div>`:'')+(nb.length?`<div class="note">${NOTE}<p>New badge${nb.length>1?'s':''}: <b>${nb.map(esc).join(', ')}</b></p></div>`:'')+(W.kind==='day'&&!S.rem.cal&&!S.rem.push&&n_<28?`<button class="btn cool wide" id="finRem" type="button">Set a daily reminder</button>`:'')+`<p class="mut small">Streak: <b>${streak().n} day${streak().n===1?'':'s'}</b>. Most programmes take around 3 months of steady practice, so consistency beats intensity.</p>`;
 {const fr=$('#finRem');if(fr)fr.onclick=()=>{$('#fin').classList.remove('on');go('today');remSheet()}}$('#fin').classList.add('on');SFX.done();say('Session complete. Great work.');finF=Fig(W.pos)}
$('#finB').onclick=()=>{$('#fin').classList.remove('on');go('today');maybeGate()};
$('#skipB').onclick=()=>{if(W.ph==='ready'){vstop();W.t=Math.max(W.t,(W.rdy||READY)-3.05);$('#skipB').style.display='none'}};
$('#playB').onclick=()=>{if(W.ph==='await'){beginEx();return}W.paused=!W.paused;$('#playB').textContent=W.paused?'Continue':'Pause';if(W.paused){vstop();$('#phase').textContent='Paused';$('#phase').style.color='var(--ink)'}else{unlockAudio();if(W.ph==='work')enterStep();else if(W.ph==='ready'){const id_=W.list[W.i];$('#phase').textContent='Get ready';if(W.rdy>READY&&$('#skipB').style.display!=='none'){W.t=0;say(INTRO(id_))}else{W.t=Math.max(0,(W.rdy||READY)-3.05);say(EX[id_].n)}}}};
$('#stopB').onclick=()=>{vstop();if(history.state&&history.state.kz==='pl'){history.back()}else{closePl();render()}toast('Session stopped. Finish a session to earn XP')};
$('#nextB').onclick=()=>{if(W.i<W.list.length-1)loadEx(W.i+1);else finish()};
$('#prevB').onclick=()=>loadEx(Math.max(0,W.ph==='ready'&&W.t<2?W.i-1:W.i));
$('#voiceB').onclick=()=>{S.settings.voice=!S.settings.voice;if(S.settings.voice)S.settings.discreet=false;save();$('#voiceB').setAttribute('aria-pressed',voiceOn());if(!voiceOn())try{speechSynthesis.cancel()}catch(e){}toast(voiceOn()?'Voice coach on':'Voice coach off')};
$('#quitB').onclick=()=>{if(history.state&&history.state.kz==='pl'){history.back()}else{closePl();render()}toast('Session ended. Finish a session to earn XP')};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&$('#pl').classList.contains('on')&&!W.paused){W.paused=true;$('#playB').textContent='Continue';$('#phase').textContent='Paused';vstop();}});

/* ================= LOOP ================= */
let heroF=Fig('lying'),finF=Fig('standing'),last=0;
function frame(ts){const dt=Math.min(.1,(ts-(last||ts))/1000);last=ts;const lf=.5-.5*Math.cos(ts/1000*Math.PI*2/3.4),lpf=lf>.72?Math.min(1,(lf-.72)/.2):0;const u=(ts/1000%3)/3,pf=u<.15?u/.15:u<.55?1:u<.7?1-(u-.55)/.15:u<.85?-(u-.7)/.15*.7:-.7+(u-.85)/.15*.7;
 if($('#ob').classList.contains('on')){const c=$('#obCv');if(c){obFig.step(dt);obFig.render(c,lpf,1,lf)}}
 else if($('#pl').classList.contains('on')){if(!W.paused&&W.ph!=='off'){tick(dt);W.fig.step(dt)}W.fig.render($('#cv'),W.L,1,W.lift)}
 else if($('#fin').classList.contains('on')){finF.step(dt);finF.render($('#finCv'),.5+.5*Math.sin(ts/600))}
 else if(cur==='today'){const c=$('#heroCv');if(c){heroF.step(dt);heroF.P.sprite?heroF.render(c,lpf,1,lf):heroF.render(c,pf)}}
 requestAnimationFrame(frame)}

/* ================= BOOT ================= */
mvInit();mvDraw(0,0);$('#voiceB').setAttribute('aria-pressed',voiceOn());
checkVerified();
const h=location.hash.slice(1),dayH=Math.min(28,(h.match(/^day-(\d{1,2})$/)||[])[1]|0),exH=h.startsWith('ex-')?Object.keys(EXMETA).find(k=>'ex-'+EXMETA[k].slug===h):null;
go(VIEWS.includes(h)?h:'today');
const startDay=n=>{const P=PLAN30[Math.min(28,Math.max(1,n))-1];W.planNext=P.day;startSession(P.list,'day')};
if(!S.ob.done){S.seenW=1;save();if(exH)PENDING=exH;if(dayH)PENDING='day-'+dayH;ob()}else if(exH)startSession([exH],'single');else if(dayH)startDay(dayH);
requestAnimationFrame(frame);ping('app_open');
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('/sw.js').catch(()=>{});
window.addEventListener('hashchange',()=>{const x=location.hash.slice(1);if(VIEWS.includes(x)&&x!==cur)go(x)});

/* site menu (TapPill-style) */
{const m=$('#siteMenu'),b=$('#siteMenuB');const close=()=>{m.hidden=true;b.setAttribute('aria-expanded','false');b.focus()};b.onclick=()=>{m.hidden=false;b.setAttribute('aria-expanded','true');m.querySelector('a').focus()};m.addEventListener('click',e=>{if(e.target.closest('[data-close]'))close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden)close()})}
/* phone back button closes the session or finish screen instead of leaving the app */
window.addEventListener('popstate',()=>{if($('#pl').classList.contains('on')){closePl();render()}else if($('#fin').classList.contains('on')){$('#fin').classList.remove('on');render()}});
