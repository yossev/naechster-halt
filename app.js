{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const anim=(el,k,o)=>calm||!el?null:el.animate(k,{easing:'cubic-bezier(.2,.9,.25,1)',...o});
const SPRING='cubic-bezier(.2,1.6,.4,1)',DAY=864e5;
const key=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const midnight=n=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+n);return +d};
const store={get(k,d){try{return JSON.parse(localStorage.getItem('halt.'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('halt.'+k,JSON.stringify(v))}catch(e){}}};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const HUE={alltag:75,markt:145,bahnhof:262,weg:95,cafe:55,amt:290,uni:250,wohnung:35,arzt:190,job:225,reden:330,kind:15};

// ---------- cards ----------
const hash=s=>{let a=5381,b=52711;for(const c of s){const n=c.codePointAt(0);a=(a*33^n)>>>0;b=(b*31^n)>>>0}return 'c'+a.toString(36)+b.toString(36)};
const plain=s=>s.replace(/\*/g,'');
const isWord=de=>/^(der|die|das|sich)\s\S+$/i.test(de)||!/\s/.test(de);
const base=[];
for(const [s] of SCENES){
  for(const l of SENTENCES[s].trim().split('\n')){const d=l[0]==='>',[emo,de,en,tag,why,q,qen]=(d?l.slice(1):l).split(' | ').map(x=>x.trim());base.push({id:hash(plain(de)),kind:'s',scene:s,emo,de,en,tag,why,q,qen,talk:d})}
  for(const l of WORDS[s].trim().split('\n')){const [emo,de,en,why]=l.split('|');base.push({id:hash(de),kind:'w',scene:s,emo,de,en,why:why||''})}
}
let mine=[],all=base,byId={};
const reindex=()=>{const seen=new Set(mine.map(c=>c.id));all=[...mine,...base.filter(c=>!seen.has(c.id))];byId=Object.fromEntries(all.map(c=>[c.id,c]))};
const fromDoc=(id,d)=>{const de=String(d.de||'').trim(),scene=SENTENCES[d.scene]?d.scene:'reden';return{id,own:1,kind:d.kind==='w'||d.kind==='s'?d.kind:isWord(plain(de))?'w':'s',scene,emo:String(d.emo||'📝'),de,en:String(d.en||''),tag:String(d.tag||''),why:String(d.why||''),q:d.q?String(d.q):'',qen:String(d.qen||''),at:+d.at||0}};
reindex();
const sceneOf=Object.fromEntries(SCENES.map(s=>[s[0],s])),tagOf=Object.fromEntries(GRAMMAR.map(g=>[g[0],g]));


// ---------- progress: card = [stage, interval days, ease, due, reviews, lapses, keys, wrong keys, last] ----------
let P=store.get('p',{});P.cards??={};P.days??={};
const C=id=>P.cards[id],known=c=>(C(c.id)?.[1]||0)>=3,due=c=>{const p=C(c.id);return p&&p[3]<=Date.now()};
const strength=c=>{const p=C(c.id);return!p?0:p[1]>=21?5:p[1]>=7?4:p[1]>=3?3:p[1]>=1?2:1};
const loadMine=()=>{mine=store.get('mine',[]).map(d=>fromDoc(d.id,d)).filter(c=>c.de&&c.en);reindex()};loadMine();
const streaks=()=>{const has=n=>P.days[key(new Date(midnight(n)+432e5))]?.c>0;let cur=0,i=has(0)?0:-1;while(has(i)){cur++;i--}let best=0,run=0,prev=null;for(const k of Object.keys(P.days).filter(k=>P.days[k].c).sort()){const t=new Date(k+'T12:00').getTime();run=prev&&Math.round((t-prev)/DAY)===1?run+1:1;best=Math.max(best,run);prev=t}return[cur,best]};

const O={help:'auto',len:'12',goal:'40',speed:'1',voice:true,snd:true,auto:true,uml:true,caps:false,...store.get('prefs',{})};
const saveO=()=>store.set('prefs',O);

// ---------- sound and voice ----------
let ac;
const tone=(f,t=.05,v=.05,at=0,type='sine')=>{if(!O.snd)return;try{ac??=new(window.AudioContext||webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+at;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+t);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+t)}catch(e){}};
const player=new Audio(),clips=new Map();let turn=0,device=null;player.preservesPitch=true;
// Every built-in line is a recording in /audio. Your own cards use the device's German voice until they get one.
const REC=new Set(window.AUDIO||[]),file=(t,w)=>w+'-'+hash(t).slice(1),has=(t,w)=>REC.has(file(t,w));
const findDevice=()=>{try{const v=speechSynthesis.getVoices().filter(v=>/^de/i.test(v.lang));device=v.find(x=>/natural|premium|enhanced|google/i.test(x.name))||v[0]||null}catch(e){}};
try{speechSynthesis.addEventListener('voiceschanged',findDevice)}catch(e){}findDevice();
const clip=(text,who)=>{const k=file(text,who);if(!clips.has(k)){if(clips.size>60){const[a,u]=clips.entries().next().value;clips.delete(a);u.then(URL.revokeObjectURL).catch(()=>{})}const p=fetch(`audio/${k}.mp3?2`).then(async r=>{if(!r.ok)throw Error(r.status);return URL.createObjectURL(await r.blob())});p.catch(()=>clips.delete(k));clips.set(k,p)}return clips.get(k)};
const hush=()=>{turn++;player.pause();try{speechSynthesis.cancel()}catch(e){}};
const deviceSay=t=>new Promise((ok,no)=>{if(!device)return no();const u=new SpeechSynthesisUtterance(t);u.voice=device;u.lang=device.lang;u.rate=.95*O.speed;u.onend=ok;u.onerror=no;speechSynthesis.speak(u)});
// Plays lines in order. Resolves true when they were heard, false when anything stopped or failed.
async function speak(lines,onLine,force){
  if(!(O.voice||force))return false;hush();const me=turn;lines.forEach(l=>has(l.text,l.who)&&clip(l.text,l.who).catch(()=>{}));
  for(let i=0;i<lines.length;i++){
    try{if(!has(lines[i].text,lines[i].who)){onLine?.(i);await deviceSay(lines[i].text)}else{const u=await clip(lines[i].text,lines[i].who);if(me!==turn)return false;player.src=u;player.playbackRate=+O.speed;
      await new Promise((ok,no)=>{player.onended=ok;player.onerror=no;player.onpause=()=>{if(!player.ended)no()};player.play().then(()=>onLine?.(i),no)})}}catch(e){return false}
    if(me!==turn)return false;if(i<lines.length-1)await new Promise(r=>setTimeout(r,260));if(me!==turn)return false}
  return true;
}
const parts=c=>[...(c.q?[{text:c.q,who:'them'}]:[]),{text:plain(c.de),who:'you'}];
const warm=c=>{if(O.voice&&c)parts(c).forEach(l=>has(l.text,l.who)&&clip(l.text,l.who).catch(()=>{}))};

// ---------- modes ----------
const MODES=[['Mix',{}],['Words',{kind:'w'}],['Sentences',{kind:'s'}],['Dialogue',{talk:1}],['Listening',{listen:1}],['Places','places'],['Grammar','grammar'],['Day to day',{scene:'alltag'}]];
let mode=0;
function modes(){
  if(!$('ink'))$('modes').innerHTML=MODES.map((m,i)=>`<button data-m="${i}">${m[0]}</button>`).join('')+'<span id="ink"></span>';
  const bs=[...$('modes').querySelectorAll('button')];bs.forEach((b,i)=>b.setAttribute('aria-pressed',i===mode));
  bs[5].textContent=S?.f.scene&&mode===5?sceneOf[S.f.scene][1]:'Places';bs[6].textContent=S?.f.tag&&mode===6?tagOf[S.f.tag][1]:'Grammar';
  const b=bs[mode];$('ink').style.transform=`translateX(${b.offsetLeft+b.offsetWidth/2-10}px)`;
}
$('modes').onclick=e=>{const i=e.target.closest('[data-m]')?.dataset.m;if(i===undefined)return;const f=MODES[i][1];if(f==='places')return places();if(f==='grammar')return grammar();
  mode=+i;start(f.talk?{talk:1,scene:nextTalk()}:f)};
const nextTalk=()=>{const r=SCENES.map(([s])=>[s,Math.max(0,...all.filter(c=>c.scene===s&&c.talk).map(c=>C(c.id)?.[8]||0))]);shuffle(r).sort((a,b)=>a[1]-b[1]);return r[0][0]};

// ---------- round ----------
let S=null,K=null,phase='play';
function pickCards(f){
  if(f.ids)return f.ids.map(i=>byId[i]).filter(Boolean);
  let p=all.filter(c=>(!f.scene||c.scene===f.scene)&&(!f.kind||c.kind===f.kind)&&(!f.tag||c.tag===f.tag)&&(!f.talk||c.talk));
  if(f.talk)return p;
  if(f.due)p=p.filter(due);
  const n=+O.len,d=shuffle(p.filter(due)).sort((a,b)=>C(a.id)[3]-C(b.id)[3]),own=shuffle(p.filter(c=>!C(c.id)&&c.own)),fresh=shuffle(p.filter(c=>!C(c.id)&&!c.own)),rest=p.filter(c=>C(c.id)&&!due(c)).sort((a,b)=>C(a.id)[3]-C(b.id)[3]);
  if(f.listen){p=p.filter(c=>device||has(plain(c.de),'you'));const seen=[...d,...rest].filter(c=>c.kind==='s');return shuffle([...seen,...own,...fresh].slice(0,n))}
  return shuffle([...d,...own,...fresh,...rest].slice(0,n));
}

const view=p=>{phase=p;for(const x of['play','duo','end'])$(x).hidden=x!==p;$('hint').hidden=p!=='play';$('uml').hidden=p!=='play';$('skip').hidden=p!=='duo';$('hear').hidden=p==='end'};
const typing=b=>document.body.classList.toggle('typing',b);
const focusKb=()=>$('kb')?.focus({preventScroll:true});
let lit=0;const glow=h=>{const a=$('glow').children;if(a[lit].style.getPropertyValue('--g')===String(h))return;lit^=1;a[lit].style.setProperty('--g',h);a[lit].className='on';a[lit^1].className='';document.documentElement.style.setProperty('--h',h)};
function start(f){const q=pickCards(f);if(!q.length)return false;clearTimeout(K?.to);hush();S={f,q:q.map(c=>({id:c.id})),done:0,log:[],combo:0,best:0,k:0,x:0,ms:0};K=null;modes();next();return true}
const rail=()=>$('run').style.setProperty('--p',S.q.length||S.done?S.done/(S.done+S.q.length):0);
function next(){
  clearTimeout(K?.to);hush();if(!S.q.length)return finishRound();
  const it=S.q[0],c=byId[it.id];if(!c){S.q.shift();return next()}
  const p=C(c.id),st=p?p[0]:0,listen=!!S.f.listen;
  const lv=listen?3:O.help==='all'?0:O.help==='first'?2:O.help==='none'?3:c.kind==='w'?(st===0?0:st===1?2:3):Math.min(3,st);
  K={c,it,lv,listen,i:0,err:0,hint:0,art:0,tries:0,t0:0,last:0,ms:0,done:false,tiles:[],easy:false};
  view('play');typing(false);rail();glow(HUE[c.scene]);
  let on=false,h='',wi=0,longest=1;const words=c.de.split(/\s+/);
  for(const wd of words){h+='<span class="w">';let n=0,first=true;for(const ch of wd){if(ch==='*'){on=!on;continue}if(/[\p{L}\p{N}]/u.test(ch)){const g=lv===0||(lv===1&&!on)||(lv===2&&first&&!(c.kind==='w'&&words.length>1&&!wi));K.tiles.push({ch,w:wi,g});h+=`<span class="t${on?' f':''}">${g?esc(ch):''}</span>`;n++;first=false}else{h+=`<span class="p">${esc(ch)}</span>`;n+=.45}}longest=Math.max(longest,n);h+='</span>';wi++}
  const sl=$('slots');sl.className='slots';sl.style.removeProperty('--gen');sl.innerHTML=h+'<span id="caret"></span><input id="kb" aria-label="Type the German" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" lang="de">';
  sl.querySelectorAll('.t').forEach((e,i)=>K.tiles[i].el=e);K.longest=longest;bindKb();size();
  $('q').innerHTML=c.q&&!listen?`<b lang="de">${esc(c.q)}</b>${esc(c.qen)}`:'';
  $('emo').innerHTML=graphemes(c.emo).slice(0,5).map(x=>`<span>${esc(x)}</span>`).join('');
  [...$('emo').children].forEach((e,i)=>anim(e,[{opacity:0,transform:'translateY(30px) scale(.4) rotate(-12deg)'},{opacity:1,transform:'none'}],{duration:440,delay:60+i*90,easing:SPRING,fill:'backwards'}));
  $('en').textContent=listen?'Type what you hear':c.en;
  for(const[i,e]of[$('q'),$('en'),sl].entries())anim(e,[{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'none'}],{duration:320,delay:i*50,fill:'backwards'});
  $('chip').textContent=c.kind==='w'?'':tagOf[c.tag]?.[1]||'';
  if(listen)speak([{text:plain(c.de),who:'you'}],null,1);else if(c.q)speak([{text:c.q,who:'them'}]);
  warm(c);warm(byId[S.q[1]?.id]);live();focusKb();
}
const graphemes=s=>[...new Intl.Segmenter('en',{granularity:'grapheme'}).segment(s)].map(x=>x.segment).filter(x=>x.trim());
function size(){if(!K||phase!=='play')return;const sl=$('slots'),n=K.tiles.length;sl.style.setProperty('--s',Math.max(12,Math.min(innerWidth<640?26:n>34?30:n>18?36:46,(sl.clientWidth-4)/K.longest))+'px');caret()}
function caret(){const c=$('caret'),t=K.tiles[K.i]?.el;if(!c)return;if(!t){c.style.opacity=0;return}c.style.transform=`translate(${t.offsetLeft}px,${t.offsetTop+t.offsetHeight*.1}px)`}
new ResizeObserver(size).observe($('stage'));document.fonts?.ready.then(()=>{size();modes()});addEventListener('resize',()=>modes());
function live(){const on=K&&!K.done,ms=S.ms+(on?K.ms:0),k=S.k+(on?K.i:0),x=S.x+(on?K.err:0);$('lw').textContent=ms>1500?Math.round(k/5/(ms/6e4)):0;$('la').textContent=k+x?Math.round(k/(k+x)*100):100;$('lc').textContent=S.combo}
const EASY={'ä':'a','ö':'o','ü':'u','ß':'s'};
function type(ch,hint){
  if(!K||K.done)return;const t=K.tiles[K.i];if(!t||!/[\p{L}\p{N}]/u.test(ch))return;
  const now=performance.now();if(!K.t0){K.t0=K.last=now;typing(true)}K.ms+=Math.min(6000,now-K.last);K.last=now;
  const lo=t.ch.toLowerCase(),cl=ch.toLowerCase();let ok=O.caps?ch===t.ch:cl===lo,easy=false;
  if(!ok&&O.uml&&EASY[lo]===cl&&(!O.caps||(ch===cl)===(t.ch===lo)))ok=easy=true;
  if(!ok&&K.easy&&cl===K.easy){K.easy=false;return} // "ae" typed for ä, "ss" for ß
  if(ok){
    K.easy=easy?(lo==='ß'?'s':'e'):false;clearTimeout(t.to);t.el.classList.remove('bad');t.el.textContent=t.ch;t.el.classList.add('ok');if(easy)t.el.classList.add('uml');if(hint||K.tries)t.el.classList.add('miss');
    anim(t.el,[{transform:'translateY(5px)',opacity:.4},{transform:'none',opacity:1}],{duration:160});
    K.i++;K.tries=0;if(!hint){S.combo++;S.best=Math.max(S.best,S.combo);tone(480+Math.min(S.combo,40)*6,.05,.025)}
    caret();if(K.i===K.tiles.length)finish();
  }else{
    K.err++;K.tries++;S.combo=0;if(K.c.kind==='w'&&t.w===0&&/^(der|die|das) /.test(K.c.de))K.art++;
    tone(150,.12,.05);const old=t.g||K.tries>2?t.ch:'';t.el.textContent=ch;t.el.classList.add('bad');
    anim(t.el,[{transform:'none'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'translateX(-3px)'},{transform:'none'}],{duration:220,easing:'linear'});
    clearTimeout(t.to);t.to=setTimeout(()=>{t.el.classList.remove('bad');if(!t.el.classList.contains('ok'))t.el.textContent=old},260);
  }
  live();
}
const giveHint=()=>{if(!K||K.done)return;const t=K.tiles[K.i];K.hint++;S.combo=0;type(t.ch,true);if(!K.done)focusKb()};
function grade(){
  const {c,it,lv,err,hint,art,tiles,ms,listen}=K,now=Date.now(),old=C(c.id)||[0,0,2.3,0,0,0,0,0,0];
  let [s,i,e,d,n,l,k,x]=old,again=false,bad=false;k+=tiles.length;x+=err+hint;n++;
  if(lv===0){ // copied with the letters visible: learning, not knowing
    if(O.help==='all'){s=Math.max(s,1);if(!i){i=1;d=midnight(1)}}else{s=1;d=now;again=true}
  }else if(hint||art||err>=Math.max(2,Math.ceil(tiles.length*.12))){
    bad=true;again=true;l++;i=0;e=Math.max(1.3,e-.2);s=Math.max(1,s-1);d=now+6e5;it.f=1;
  }else if(old[3]>now&&!it.f&&!it.r&&i>=1){ // not due yet: extra practice leaves the schedule alone
  }else{s=Math.min(3,s+1);i=it.f||i<1?1:i<3?3:Math.round(i*e);e=Math.min(2.8,e+.04);d=midnight(i)}
  P.cards[c.id]=[s,i,+e.toFixed(2),d,n,l,k,x,now];
  const t=key(),D=P.days[t]||{c:0,k:0,x:0,ms:0};P.days[t]={c:D.c+1,k:D.k+tiles.length,x:D.x+err+hint,ms:D.ms+Math.round(ms)};store.set('p',P);
  return{again,bad,i};
}

const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function finish(){
  K.done=true;const me=K,{c,tiles}=K,g=grade(),n=tiles.length,clean=!K.err&&!K.hint;S.done++;S.k+=n;S.x+=K.err;S.ms+=K.ms;
  S.log.push({id:c.id,bad:g.bad});const it=S.q.shift();it.r=1;if(g.again)S.q.splice(Math.min(S.q.length,S.f.talk?99:3+(Math.random()*3|0)),0,it);
  rail();head();const a=c.de.match(/^(der|die|das) /);if(c.kind==='w'&&a)$('slots').style.setProperty('--gen',`var(--${a[1]})`);$('slots').classList.add('done');
  tiles.forEach((t,i)=>anim(t.el,[{transform:'none'},{transform:'translateY(-8px)'},{transform:'none'}],{duration:320,delay:i*Math.min(14,320/n)}));
  if(clean){[523,659,784].forEach((f,i)=>tone(f,.3,.04,i*.08));burst(c.emo)}else tone(392,.3,.04);
  await wait(clean?480:640);if(K!==me)return;
  // the question and your answer, together
  const back=g.bad?'Coming back in this round':g.again?'Next time with fewer letters':g.i?`Next review in ${g.i} ${g.i===1?'day':'days'}`:'';
  const why=c.kind==='w'&&a&&c.why&&!/plural|singular|:|common/.test(c.why)?'Plural: '+c.why:c.why;
  const top=c.kind==='w'&&a?`<b lang="de" style="color:var(--${a[1]})">${esc(plain(c.de))}</b>`:`<b lang="de">${rich(c.de)}</b>`;
  $('duo').innerHTML=(c.q?`<div class="say them"><b lang="de">${esc(c.q)}</b><span>${esc(c.qen)}</span></div>`:'')+`<div class="say ${c.q?'you':'solo'}"><span class="e" aria-hidden="true">${esc(c.emo)}</span>${top}<span>${esc(c.en)}</span></div><div class="why" id="why" title="Click to stay on this one">${tagOf[c.tag]?`<b>${esc(tagOf[c.tag][1])}</b>`:''}${esc(why)}<em>${back}</em></div>`;
  view('duo');typing(true);const says=[...$('duo').querySelectorAll('.say')];
  says.forEach((e,i)=>anim(e,[{opacity:0,transform:c.q?`translateX(${i?46:-46}px)`:'scale(.94)'},{opacity:1,transform:'none'}],{duration:420,delay:i*110,fill:'backwards'}));anim($('why'),[{opacity:0},{opacity:1}],{duration:400,delay:260,fill:'backwards'});
  $('why').onclick=()=>{me.stay=true;$('why').querySelector('em').textContent='Staying here. Press Enter when you are ready.'};
  const words=(c.q||'').split(' ').length+(why||'').split(' ').length,read=Math.min(6500,(clean?1300:2300)+words*170);
  const mark=i=>{$('duo').classList.add('talking');says.forEach((e,j)=>e.classList.toggle('now',i===j))};
  await Promise.all([wait(read),speak(parts(c),mark).then(()=>{if(K===me){$('duo').classList.remove('talking');says.forEach(e=>e.classList.remove('now'))}return wait(350)})]);
  if(K===me&&!me.stay&&O.auto&&!$('sheet').open)leave();
}
let leaving=false;
function leave(){if(leaving||phase!=='duo')return;leaving=true;hush();const f=()=>{leaving=false;next()};const a=anim($('duo'),[{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-18px)'}],{duration:150,easing:'ease-in'});a?a.onfinish=f:f()}
function burst(emo){if(calm)return;const box=$('emo').getBoundingClientRect(),g=[...new Intl.Segmenter('en',{granularity:'grapheme'}).segment(emo)].map(x=>x.segment);for(let i=0;i<9;i++){const e=document.createElement('span');e.textContent=g[i%g.length];e.style.cssText=`position:fixed;left:${box.left+box.width/2-14}px;top:${box.top+box.height/2-14}px;font-size:28px;pointer-events:none;z-index:9`;document.body.append(e);const r=(i/9)*Math.PI*2,q=110+Math.random()*80;const a=e.animate([{transform:'scale(.4)',opacity:1},{transform:`translate(${Math.cos(r)*q*1.4}px,${Math.sin(r)*q}px) scale(1) rotate(${Math.random()*80-40}deg)`,opacity:0}],{duration:750,easing:'cubic-bezier(.1,.8,.3,1)'});a.onfinish=a.oncancel=()=>e.remove()}}

function finishRound(){
  const s=S,bad=[...new Set(s.log.filter(l=>l.bad).map(l=>l.id))];K=null;typing(false);view('end');if(!s.log.length)return start({});
  $('end').innerHTML=`<h2>${bad.length||s.x?'Angekommen!':'Angekommen, ohne Fehler!'}</h2><div class="figs">${[[s.log.length,'cards'],[s.ms?Math.round(s.k/5/(s.ms/6e4)):0,'wpm'],[Math.round(s.k/(s.k+s.x)*100)+'%','accuracy'],[s.best,'best combo']].map(f=>`<div><b>${f[0]}</b>${f[1]}</div>`).join('')}</div><div class="acts"><button class="go" id="again">Next round</button>${bad.length?'<button class="alt" id="drill">Only the mistakes</button>':''}</div>${bad.length?`<ul class="rows" style="max-width:640px">${bad.map(i=>byId[i]).filter(Boolean).map(row).join('')}</ul>`:''}`;
  [...$('end').children].forEach((e,i)=>anim(e,[{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:420,delay:i*80,fill:'backwards'}));
  $('again').onclick=again;if(bad.length)$('drill').onclick=()=>start({ids:shuffle([...bad])});
}
const again=()=>{const f=S.f;if(f.ids||(f.talk&&mode===3))return start(f.ids?{}:{talk:1,scene:nextTalk()});start(f)||start({})};
$('skip').onclick=leave;$('hint').onclick=giveHint;$('hear').onclick=()=>{if(!K)return;if(phase==='play'&&!K.listen&&K.lv)K.hint++;speak(phase==='duo'?parts(K.c):[{text:plain(K.c.de),who:'you'}],null,1);focusKb()};
$('tools').addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.preventDefault()});$('uml').onclick=e=>{const u=e.target.dataset.u,t=K?.tiles[K.i];if(u){type(t&&t.ch===u.toUpperCase()?t.ch:u);focusKb()}};
$('slots').onclick=focusKb;addEventListener('mousemove',e=>{if(phase==='play'&&Math.abs(e.movementX)+Math.abs(e.movementY)>4)typing(false)});
function bindKb(){const k=$('kb');let seen='';
  k.oninput=e=>{const v=k.value,add=v.startsWith(seen)?v.slice(seen.length):v.slice(-1);if(e.isComposing&&/^[¨´`^~"]$/.test(add))return;seen=v;for(const c of add)type(c);if(!e.isComposing){k.value=seen=''}};
  k.addEventListener('compositionend',()=>{setTimeout(()=>{k.value=seen=''},0)})}
addEventListener('keydown',e=>{
  if($('sheet').open||e.ctrlKey||e.metaKey||(e.altKey&&e.key.length>1))return;
  const btn=e.target.closest?.('button');
  if(phase==='duo'){if((e.key==='Enter'||e.key===' ')&&!(btn&&btn.id!=='skip')){e.preventDefault();if(!e.repeat)leave()}return}
  if(phase==='end'){if(e.key==='Enter'&&!btn){e.preventDefault();again()}return}
  if(e.key==='Escape'){e.preventDefault();start(S.f)}
  else if(e.key==='Tab'&&!e.shiftKey&&!btn){e.preventDefault();giveHint()}
  else if(e.target.id!=='kb'&&e.key.length===1&&e.key!==' '){e.preventDefault();focusKb();type(e.key)}
});

// ---------- header ----------
function head(){const t=P.days[key()]?.c||0,[cur]=streaks();$('ring').style.strokeDasharray=`${Math.min(100,t/O.goal*100)} 100`;$('streak').textContent=cur?`${cur} ${cur===1?'day':'days'}`:'Start a streak'}

// ---------- panels ----------
const sheet=(t,h)=>{hush();$('sheet-h').textContent=t;$('sheet-b').innerHTML=h;if(!$('sheet').open)$('sheet').showModal();$('sheet').scrollTop=0;[...$('sheet-b').children].forEach((e,i)=>anim(e,[{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:320,delay:60+i*45,fill:'backwards'}))};
const shut=()=>$('sheet').close();$('sheet-x').onclick=shut;$('sheet').addEventListener('click',e=>{if(e.target===$('sheet'))shut()});
$('sheet').addEventListener('close',()=>{hush();head();modes();if(phase==='play')focusKb()});
const meter=x=>`<span class="st"><i style="width:${Math.round(x*100)}%"></i></span>`;
const share=cs=>`${cs.filter(known).length} of ${cs.length} known`;
function places(){
  sheet('Where are you?',`<div class="places">${SCENES.map(([s,en,,e])=>`<button data-s="${s}" style="--g:${HUE[s]}"><i>${e}</i><b>${en}</b><span>${share(all.filter(c=>c.scene===s))}</span></button>`).join('')}<button data-s="" style="--g:110"><i>🎲</i><b>Surprise me</b><span>Any dialogue</span></button></div>`);
  $('sheet-b').firstChild.onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;const s=b.dataset.s||SCENES[Math.random()*SCENES.length|0][0];if(!b.dataset.s)return run({scene:s,talk:1});
    const cs=all.filter(c=>c.scene===s),n=f=>cs.filter(f).length;sheet(sceneOf[s][3]+' '+sceneOf[s][1],`<div class="kinds">${[['talk','Dialogue',n(c=>c.talk)+' lines, in order'],['s','Sentences',n(c=>c.kind==='s')],['w','Words',n(c=>c.kind==='w')],['','Mix','Due cards first']].map(x=>`<button data-k="${x[0]}">${x[1]}<span>${x[2]}</span></button>`).join('')}</div>`);
    $('sheet-b').firstChild.onclick=v=>{const k=v.target.closest('[data-k]')?.dataset.k;if(k!==undefined)run(k==='talk'?{scene:s,talk:1}:{scene:s,kind:k||undefined})}};
  const run=f=>{mode=f.scene==='alltag'?7:5;start(f);shut()};
}
function grammar(){sheet('Drill one grammar point',`<div class="kinds">${GRAMMAR.map(([t,n,x])=>`<button data-t="${t}">${n}<span><i lang="de" style="font-style:normal">${x}</i><br>${share(all.filter(c=>c.tag===t))}</span></button>`).join('')}</div>`);$('sheet-b').firstChild.onclick=e=>{const t=e.target.closest('[data-t]')?.dataset.t;if(t){mode=6;start({tag:t});shut()}}}
function progress(){
  const ds=Object.values(P.days),sum=k=>ds.reduce((a,d)=>a+(d[k]||0),0),ms=sum('ms'),[cur,best]=streaks(),now=new Date(),dow=(now.getDay()+6)%7,t=P.days[key()]?.c||0;let h='',lastM=-1;
  for(let w=52;w>=0;w--){let col='',m='';for(let d=0;d<7;d++){const n=d-dow-w*7;if(n>0){col+='<i style="visibility:hidden"></i>';continue}const dt=new Date(midnight(n)+432e5),k=key(dt),c=P.days[k]?.c||0;if(!d&&dt.getMonth()!==lastM){lastM=dt.getMonth();if(w<52&&w>1)m=dt.toLocaleDateString('en-GB',{month:'short'})}col+=`<i class="l${c?c<10?1:c<25?2:c<50?3:4:0}" data-d="${k}" title="${k}: ${c} cards"></i>`}h+=`<span>${m}</span>`+col}
  const g=GRAMMAR.map(([id,n])=>{let a=0,b=0;for(const c of all)if(c.tag===id&&C(c.id)){a+=C(c.id)[6];b+=C(c.id)[7]}return[n,a?a/(a+b):null]}).sort((a,b)=>(a[1]??2)-(b[1]??2));
  const hard=all.filter(c=>C(c.id)?.[7]).sort((a,b)=>C(b.id)[5]-C(a.id)[5]||C(b.id)[7]-C(a.id)[7]).slice(0,8);
  sheet('Progress',`<div class="figs" style="justify-content:flex-start">${[[`${t}/${O.goal}`,'today'],[cur,'day streak'],[best,'best streak'],[all.filter(known).length,'known'],[all.filter(due).length,'due now'],[ms?Math.round(sum('k')/5/(ms/6e4)):0,'wpm']].map(f=>`<div><b>${f[0]}</b>${f[1]}</div>`).join('')}</div><div><h3>Your year</h3><div class="scroll" id="mapbox"><div class="map" id="map">${h}</div></div><p class="dim" id="dayinfo">Tap a day to see it.</p></div><div><h3>Trickiest cards</h3><ul class="rows">${hard.map(row).join('')||'<li class="dim">No slips yet. They collect here as you play.</li>'}</ul>${hard.length?'<button class="go" id="pd">Practise these</button>':''}</div><div><h3>Accuracy by grammar point</h3>${g.map(([n,v])=>`<div class="hb"><span>${n}</span>${meter(v||0)}<em>${v===null?'not yet':Math.round(v*100)+'%'}</em></div>`).join('')}</div>`);
  $('mapbox').scrollLeft=1e5;$('map').onclick=e=>{const k=e.target.dataset.d;if(!k)return;document.querySelector('.map .sel')?.classList.remove('sel');e.target.classList.add('sel');const d=P.days[k];$('dayinfo').textContent=new Date(k+'T12:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})+(d?.c?`: ${d.c} cards, ${d.k} letters, ${Math.max(1,Math.round(d.ms/6e4))} min`:': no practice')};
  if(hard.length)$('pd').onclick=()=>{mode=0;start({ids:shuffle(hard.map(c=>c.id))});shut()};
}
const rich=de=>{let o=false;return esc(de).replace(/\*/g,()=>(o=!o)?'<u>':'</u>')+(o?'</u>':'')};
const ago=t=>{const d=Math.round((midnight(0)-new Date(t).setHours(0,0,0,0))/DAY);return d<=0?'today':d===1?'yesterday':d+' days ago'};
const stat=c=>{const p=C(c.id);if(!p)return'';const d=Math.ceil((p[3]-Date.now())/DAY);return `<span class="hist">${p[4]}x, ${Math.round(p[6]/(p[6]+p[7]||1)*100)}% right, ${ago(p[8])}. ${p[3]<=Date.now()?'Due now':d===1?'Back tomorrow':`Back in ${d} days`}</span>`};
const row=c=>`<li data-id="${esc(c.id)}"><span class="em" aria-hidden="true">${esc(c.emo)}</span><div class="tx"><b lang="de">${rich(c.de)}</b><span>${esc(c.en)}</span>${stat(c)}</div>${meter(strength(c)/5)}<button data-a="say">Hear</button>${c.own?'<button data-a="edit">Edit</button><button data-a="del">Delete</button>':''}</li>`;
const opt=(v,t,s)=>`<option value="${v}"${s===v?' selected':''}>${t}</option>`,saveMine=m=>{store.set('mine',m);loadMine()};
const put=(d,id=hash(plain(d.de)))=>{const m=store.get('mine',[]).filter(x=>x.id!==id);m.unshift({id,...d});saveMine(m);return id},drop=id=>saveMine(store.get('mine',[]).filter(x=>x.id!==id));
let bankTab='did';
function bank(edit){
  const e=edit||{};let lim=40;
  const FORMS=`<details id="addd"${edit?' open':''}><summary>${edit?'Edit card':'Add your own'}</summary><form id="addf"><label>German<input id="a-de" required maxlength="160" lang="de" autocomplete="off" placeholder="Ich habe *einen* Termin." value="${esc(e.de)}"></label><label>English<input id="a-en" required maxlength="200" autocomplete="off" placeholder="I have an appointment." value="${esc(e.en)}"></label><label>The question before it, in German<input id="a-q" maxlength="160" lang="de" autocomplete="off" placeholder="Kann ich Ihnen helfen?" value="${esc(e.q)}"></label><label>That question in English<input id="a-qen" maxlength="200" autocomplete="off" value="${esc(e.qen)}"></label><div class="pair"><label>Emoji<input id="a-emo" maxlength="24" autocomplete="off" placeholder="📅" value="${esc(e.emo)}"></label><label>Place<select id="a-scene">${SCENES.map(s=>opt(s[0],s[1],e.scene||'reden')).join('')}</select></label></div><label>Grammar<select id="a-tag">${opt('','None','')+GRAMMAR.map(g=>opt(g[0],g[1],e.tag)).join('')}</select></label><label>Why it works that way<input id="a-why" maxlength="240" autocomplete="off" value="${esc(e.why)}"></label><p class="dim">Put *stars* around the part to drill. For nouns, include der, die or das.</p><button class="go">${edit?'Save changes':'Add to bank'}</button></form></details><details><summary>Paste a list</summary><form id="bulkf"><label>One per line: German = English<textarea id="bulk" rows="6" placeholder="die Brezel = the pretzel"></textarea></label><button class="go">Add all</button></form></details>`;
  sheet('Bank',`${edit?FORMS:''}<div><div class="tabs" id="tabs" role="group" aria-label="Show"></div><label style="margin-top:14px">Search<input id="bq" type="search" placeholder="German or English"></label><p id="msg" role="status" class="dim"></p><ul class="rows" id="list"></ul><button class="alt" id="more">Show more</button></div>${edit?'':FORMS}`);
  const did=c=>!!C(c.id),TABS=[['did','Practised',did],['bad','Slipped on',c=>C(c.id)?.[7]>0],['due','Due now',due],['own','Added',c=>c.own],['all','Everything',()=>true]];
  const draw=()=>{const q=$('bq').value.trim().toLowerCase(),t=TABS.find(x=>x[0]===bankTab);
    $('tabs').innerHTML=TABS.map(x=>`<button data-tab="${x[0]}" aria-pressed="${x===t}">${x[1]} <span>${all.filter(x[2]).length}</span></button>`).join('');
    const r=all.filter(c=>t[2](c)&&(!q||(plain(c.de)+' '+c.en).toLowerCase().includes(q)));if(bankTab!=='all'&&bankTab!=='own')r.sort((a,b)=>(C(b.id)?.[8]||0)-(C(a.id)?.[8]||0));
    $('list').innerHTML=r.slice(0,lim).map(row).join('')||`<li class="dim">${q?'Nothing matches here. Try Everything.':{did:'Nothing yet. Every card you finish lands here.',bad:'No slips so far.',due:'Nothing is due. Nice.',own:'Add your first card below.'}[bankTab]||''}</li>`;$('more').hidden=r.length<=lim};
  draw();$('bq').oninput=()=>{lim=40;draw()};$('tabs').onclick=x=>{const t=x.target.closest('[data-tab]')?.dataset.tab;if(t){bankTab=t;lim=40;draw()}};$('more').onclick=()=>{lim+=60;draw()};$('sheet-b').ondraw=draw;
  $('addf').onsubmit=x=>{x.preventDefault();const v=i=>$('a-'+i).value.trim(),d={de:v('de'),en:v('en'),q:v('q'),qen:v('qen'),emo:v('emo')||'📝',scene:v('scene'),tag:v('tag'),why:v('why'),at:Date.now()};if(!/\p{L}/u.test(d.de))return $('msg').textContent='The German needs at least one letter.';const id=put(d);if(edit&&edit.id!==id)drop(edit.id);bankTab='own';bank();$('msg').textContent='Saved. New cards come up first in your next round.'};
  $('bulkf').onsubmit=x=>{x.preventDefault();const ls=$('bulk').value.split('\n').map(l=>l.split(/\s*=\s*/)).filter(l=>l.length>1&&/\p{L}/u.test(l[0])&&l[1].trim());if(!ls.length)return $('msg').textContent='Write each line as German = English.';ls.forEach(([de,en])=>put({de:de.trim().slice(0,160),en:en.trim().slice(0,200),emo:'📝',scene:'reden',at:Date.now()}));bankTab='own';bank();$('msg').textContent=`Added ${ls.length}.`};
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const c=byId[b.closest('li').dataset.id];if(!c)return;const a=b.dataset.a;if(a==='say')speak(parts(c),null,1);if(a==='edit')bank(c);if(a==='del'){if(b.dataset.sure){drop(c.id);$('sheet-b').ondraw?.()}else{b.dataset.sure=1;b.textContent='Sure?'}}});
function options(){
  const chk=(k,t,s)=>`<label class="chk"><span>${t}${s?`<small>${s}</small>`:''}</span><input type="checkbox" data-o="${k}"${O[k]?' checked':''}></label>`,sel=(k,t,xs)=>`<label>${t}<select data-o="${k}">${xs.map(x=>opt(x[0],x[1],O[k])).join('')}</select></label>`,L=document.documentElement.dataset.look;
  sheet('Options',`<div class="looks">${['light','dark','brown'].map(l=>`<button data-look-set="${l}" aria-pressed="${l===L}">${l[0].toUpperCase()+l.slice(1)}</button>`).join('')}</div><div class="opt">${sel('help','How much to show',[['auto','Fade out as I learn it'],['all','Always show the letters'],['first','First letters only'],['none','Nothing, I will recall it']])}<div class="pair">${sel('len','Cards per round',['6','12','20','40'].map(x=>[x,x]))}${sel('goal','Daily goal',['20','40','60','100'].map(x=>[x,x]))}</div>${sel('speed','Speaking speed',[['1','Normal'],['0.85','A bit slower'],['0.7','Slow']])}${chk('voice','Read the German aloud','A woman asks, a man answers')}${chk('auto','Jump to the next one by itself','After you have heard it. Tap the note to stay.')}${chk('snd','Key sounds')}${chk('uml','Easy umlauts','a, o, u and s work for ä, ö, ü and ß')}${chk('caps','Strict capitals','Nouns need Shift')}</div><div class="opt"><h3>Move to another device</h3><p class="dim">Progress lives in this browser. Copy a backup here and paste it there.</p><div class="acts" style="justify-content:flex-start"><button class="alt" id="bcopy">Copy backup</button></div><form id="bform"><label>Paste a backup<textarea id="bpaste" rows="2"></textarea></label><button class="alt">Restore</button></form><p id="bmsg" role="status" class="dim"></p></div>`);
  $('sheet-b').querySelectorAll('[data-o]').forEach(i=>i.onchange=()=>{O[i.dataset.o]=i.type==='checkbox'?i.checked:i.value;saveO();uml()});
  $('sheet-b').querySelectorAll('[data-look-set]').forEach(b=>b.onclick=()=>{O.look=b.dataset.lookSet;document.documentElement.dataset.look=O.look;saveO();$('sheet-b').querySelectorAll('[data-look-set]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
  $('bcopy').onclick=async()=>{const t=JSON.stringify({p:P,mine:store.get('mine',[])});try{await navigator.clipboard.writeText(t);$('bmsg').textContent='Copied.'}catch(e){$('bpaste').value=t;$('bpaste').select();$('bmsg').textContent='Copy the text in the box.'}};
  $('bform').onsubmit=e=>{e.preventDefault();try{const d=JSON.parse($('bpaste').value);if(!d.p?.cards||!d.p?.days)throw 0;for(const k in d.p.cards)if(Array.isArray(d.p.cards[k])&&!(P.cards[k]?.[8]>=d.p.cards[k][8]))P.cards[k]=d.p.cards[k];for(const k in d.p.days)if(!(P.days[k]?.c>=d.p.days[k].c))P.days[k]=d.p.days[k];store.set('p',P);const m=store.get('mine',[]),h=new Set(m.map(x=>x.id));saveMine([...m,...(Array.isArray(d.mine)?d.mine:[]).filter(x=>x.id&&!h.has(x.id))]);head();$('bmsg').textContent='Restored.'}catch(x){$('bmsg').textContent="That isn't a backup from this app. Copy the whole text and try again."}};
}
const uml=()=>$('uml').classList.toggle('on',!O.uml);uml();
$('b-prog').onclick=progress;$('b-bank').onclick=()=>bank();$('b-opt').onclick=options;$('logo').onclick=()=>{mode=0;start({})};
head();start({});
}
