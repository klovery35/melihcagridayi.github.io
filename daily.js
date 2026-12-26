import {bank,solutions,dictionary} from './pool.js?v=4.4';
const allowed=new Set(dictionary);
function feedback(g,a){const out=Array(5).fill('x'),left=a.split('');for(let i=0;i<5;i++)if(g[i]===a[i]){out[i]='g';left[i]=null}for(let i=0;i<5;i++)if(out[i]!=='g'){const j=left.indexOf(g[i]);if(j>=0){out[i]='y';left[j]=null}}return out}
const norm=s=>String(s??'').trim().toLocaleUpperCase('tr-TR').normalize('NFC').replace(/\s+/g,' ');
const day=()=>new Date(Date.now()+10800000).toISOString().slice(0,10);
const dayIndex=d=>Math.floor(Date.parse(d+'T00:00:00Z')/86400000);
const root=document.querySelector('#content'),letters='ABCÇDEFGHIKLMNOÖPRSŞTUÜVYZ'.split('');let mode,game,state,timer,handleKey;const $=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};const button=(text,fn)=>{const b=$('button',text,'button primary');b.onclick=fn;return b};
const nav=document.querySelector('#mobile-nav'),toggle=document.querySelector('#menu-toggle');toggle.onclick=()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))};document.querySelector('#year').textContent=new Date().getFullYear();document.querySelectorAll('[data-page=daily]').forEach(a=>a.classList.add('active'));
function ring(marks=[],active=-1){const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 320');svg.classList.add('ring');letters.forEach((l,i)=>{const x=160+135*Math.sin(i*2*Math.PI/26),y=160-135*Math.cos(i*2*Math.PI/26);const c=document.createElementNS(ns,'circle');for(const [k,v] of Object.entries({cx:x,cy:y,r:14,fill:marks[i]==='g'?'#397a4c':marks[i]==='x'?'#9e354f':i===active?'#ad72f1':marks[i]==='p'?'#89622b':'#54357d'}))c.setAttribute(k,v);const t=document.createElementNS(ns,'text');for(const [k,v] of Object.entries({x,y:y+4,fill:'white','font-size':12,'text-anchor':'middle'}))t.setAttribute(k,v);t.textContent=l;svg.append(c,t)});const t=document.createElementNS(ns,'text');t.setAttribute('x',160);t.setAttribute('y',160);t.setAttribute('text-anchor','middle');t.setAttribute('fill','white');t.setAttribute('font-size',24);t.setAttribute('class','clock');t.textContent='05:00';svg.append(t);return svg}
function tiles(guesses=[]){const grid=$('div','','tiles');for(let i=0;i<6;i++)for(let j=0;j<5;j++)grid.append($('div',guesses[i]?.word[j]||'',`tile ${guesses[i]?.colors[j]||''}`));return grid}
function board(title){const c=$('section','','daily-card');c.append($('h2',title));return c}
const games={parolla:'Parolla',wordle:'Wordle'}, modes={daily:'Günlük',random:'Rastgele'};
const historyKey='klovery-history-v42';
const key=(g=game,m=mode)=>'klovery-'+(m==='daily'?'local':'random')+'-v44-'+g;
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
const history=()=>read(historyKey)||[];
const soundOn=()=>{try{return localStorage.getItem('klovery-sound')!=='off'}catch{return false}};
const label=s=>s.game==='parolla'?s.correct+'/26':s.correct?s.attempts+'/6':'X/6';
const time=n=>[Math.floor(n/60),n%60].map(x=>String(x).padStart(2,'0')).join(':');
const left=s=>Math.max(0,Math.ceil((s.started+300000-Date.now())/1000));
const clean=v=>norm(v).replaceAll('Â','A').replaceAll('Î','İ').replaceAll('Û','U');
const answerKey=v=>clean(v).replaceAll(' ','');
const isLetter=v=>/^[ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ]$/.test(v);
const done=x=>x==='g'||x==='x';
let audio;
function beep(t){
 if(!soundOn())return;
 try{
  audio??=new AudioContext();audio.resume();
  const osc=audio.createOscillator(),gain=audio.createGain();
  osc.frequency.value={g:730,x:200,tick:500,start:420}[t];
  gain.gain.value=t==='tick'?.024:.065;
  gain.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.14);
  osc.connect(gain).connect(audio.destination);osc.start();osc.stop(audio.currentTime+.15);
 }catch{}
}
function soundButton(){
 const b=button('',()=>{try{localStorage.setItem('klovery-sound',soundOn()?'off':'on');refresh();beep('start')}catch{}});
 b.className='button';function refresh(){b.textContent=soundOn()?'Sesi kapat':'Sesi aç';b.setAttribute('aria-pressed',soundOn())}
 refresh();return b;
}
function save(s=state){
 if(!write(key(s.game,s.mode),s)){clearInterval(timer);handleKey=null;root.replaceChildren($('p','Oyunu kaydetmek için tarayıcı depolamasına izin ver.','notice'));return false}
 if(s.finished){
  const h=history(),{game,mode,date,correct,attempts,id}=s;
  if(!h.some(x=>x.id===id))write(historyKey,[...h,{game,mode,date,correct,attempts,id}]);
 }
 return true;
}
function expired(s){
 if(!s||s.finished)return false;
 if((s.game==='parolla'&&!left(s))||(s.mode==='daily'&&s.date!==day())){
  s.finished=true;save(s);return true;
 }
 return false;
}
function current(g,m){
 const s=read(key(g,m));expired(s);
 if(s&&(m==='random'||s.date===day()))return s;
}
function locked(g){
 return history().some(x=>x.mode==='daily'&&x.game===g&&x.date===day())||
 read('klovery-local-v43-'+g)?.day===day()&&read('klovery-local-v43-'+g)?.finished;
}
function start(g,m,again=false){
 game=g;mode=m;
 const prior=current(g,m);
 if(prior&&!again)state=prior;
 else{
  if(m==='daily'&&locked(g))return home();
  const date=day(),i=dayIndex(date),random=m==='random';
  const pick=(n,old)=>{
   let k=i%n;
   if(random){do{k=Math.floor(Math.random()*n)}while(k===i%n||k===old)}
   return k;
  };
  state={game,mode,date,id:g+':'+(random?'random-'+Date.now()+'-'+Math.random():date),
    started:Date.now(),finished:false,correct:0,attempts:0,draft:''};
  if(g==='parolla')Object.assign(state,{marks:Array(26).fill(''),idx:0,responses:[],
    picks:letters.map((l,j)=>pick(bank[l].length,prior?.picks[j]))});
  else Object.assign(state,{guesses:[],target:pick(solutions.length,prior?.target)});
  if(!save())return;
 }
 if(!state.finished)beep('start');
 render();root.scrollIntoView({block:'start'});
}
function stats(){
 const h=history(),p=board('Kişisel istatistikler'),grid=$('div','','stat-grid');
 for(const [g,title] of Object.entries(games))for(const [m,caption] of Object.entries(modes)){
  const rows=h.filter(x=>x.game===g&&x.mode===m),count=rows.length;
  const wins=rows.filter(x=>x.correct===(g==='parolla'?26:1)).length;
  const dates=new Set(rows.map(x=>dayIndex(x.date)));
  let streak=0,d=dayIndex(day()),best=0,run=0,last;
  if(!dates.has(d))d--;
  while(dates.has(d--))streak++;
  for(const n of [...dates].sort((a,b)=>a-b)){run=last===n-1?run+1:1;best=Math.max(run,best);last=n}
  const box=$('div','','stat');
  box.append($('strong',title+' · '+caption),$('p',count+' oyun · '+wins+(g==='parolla'?' tam puan':' galibiyet')));
  if(count)box.append($('p',g==='parolla'?'En iyi '+Math.max(...rows.map(x=>x.correct))+'/26':'Başarı %'+Math.round(100*wins/count)));
  if(m==='daily')box.append($('small','Seri '+streak+' gün · Rekor '+best+' gün'));
  if(wins)box.append($('div','★ İlk galibiyet','badge'));
  if(rows.some(x=>g==='parolla'?x.correct===26:x.correct&&x.attempts===1))box.append($('div',g==='parolla'?'★ Kusursuz tur':'★ İlk tahminde','badge'));
  if(best>=7&&m==='daily')box.append($('div','★ 7 günlük seri','badge'));
  grid.append(box);
 }
 const details=$('details');details.append($('summary','Oyun geçmişi'));
 if(!h.length)details.append($('p','Tamamladığın oyunları burada göreceksin.'));
 for(const x of h.slice(-50).reverse())details.append($('p',[x.date,games[x.game],modes[x.mode],label(x)].join(' · ')));
 p.append(grid,details);return p;
}
function home(){
 clearInterval(timer);handleKey=null;state=null;
 const date=day(),bar=$('div','','game-bar'),cd=$('span','','notice');bar.append(cd,soundButton());
 const grid=$('div','','daily-grid'),active=[];
 for(const [g,name] of Object.entries(games)){
  const c=board(name),p=g==='parolla',daily=current(g,'daily'),random=current(g,'random');
  const demo=p?ring():tiles([{word:'KALEM',colors:['g','x','y','x','x']},{word:'KİTAP',colors:['g','g','g','g','g']}]);
  demo.classList.add('demo');demo.setAttribute('aria-hidden','true');
  c.append($('p',p?'26 soru · 5 dakika':'5 harf · 6 tahmin','muted'),demo);
  const actions=$('div','','actions');
  const a=button(daily?daily.finished?'Bugünün sonucu':'Günlüğe devam':locked(g)?'Bugün oynandı':'Günlük oyun',()=>start(g,'daily'));
  a.disabled=!daily&&locked(g);
  const r=button(random&&!random.finished?'Rastgeleye devam':'Rastgele oyun',()=>start(g,'random',!!random?.finished));
  r.className='button';actions.append(a,r);c.append(actions);
  for(const s of [daily,random])if(s&&!s.finished&&p){
   const text=$('small','','notice');c.append(text);active.push([s,text]);
  }
  const help=$('details');help.append($('summary','Nasıl oynanır?'),$('p',p?
   'Her harf için ipucunu oku ve o harfle başlayan cevabı yaz. Pas geçtiğin sorulara geri dönersin. Süre sayfadan ayrılsan da işler.':
   'Beş harfli Türkçe kelimeyi bul. Yeşil doğru konumu, sarı başka bir konumu, gri ise eşleşmeyen harfi gösterir. Geçersiz kelimeler hakkını azaltmaz.'));
  c.append(help);grid.append(c);
 }
 const link=$('a','Soru ve sözlük kaynakları');link.href='kaynaklar.txt';
 root.replaceChildren(bar,grid,$('p','Her oyun için günde bir hak var. Rastgele mod sınırsız. İlerleme ve sonuçlar yalnızca bu tarayıcıda saklanır.','muted'),stats(),link);
 function tick(){
  if(day()!==date||active.some(([s])=>!left(s)))return home();
  const n=86400-Math.floor((Date.now()+10800000)%86400000/1000);
  cd.textContent='Türkiye saatiyle yenilenmeye '+String(Math.floor(n/3600)).padStart(2,'0')+':'+time(n%3600);
  for(const [s,t] of active)t.textContent=modes[s.mode]+' · '+time(left(s))+' kaldı';
 }
 timer=setInterval(tick,1000);tick();
}
function question(i){return bank[letters[i]][state.picks[i]]}
function result(p){
 const s=state,isP=game==='parolla',win=isP?s.correct===26:!!s.correct;
 p.append($('h3',win?'Tebrikler!':mode==='daily'?'Günlük oyun tamamlandı':'Tur tamamlandı'));
 if(isP){
  p.append($('p',s.correct+' doğru · '+s.marks.filter(x=>x==='x').length+' yanlış · '+s.marks.filter(x=>!done(x)).length+' boş','notice'));
  const dial=ring(s.marks);dial.querySelector('.clock').textContent=label(s);p.append(dial);
 }else p.append($('p','Kelime '+solutions[s.target]+' · '+s.attempts+'/6 tahmin','notice'),tiles(s.guesses));
 const share=$('a','WhatsApp’ta paylaş','button');
 const text=games[game]+' · '+modes[mode]+' · '+s.date+' · '+label(s)+'\n'+(isP?'':s.guesses.map(row=>row.colors.map(k=>({g:'🟩',y:'🟨',x:'⬛'})[k]).join('')).join('\n')+'\n')+location.href.split('#')[0];
 share.href='https://wa.me/?text='+encodeURIComponent(text);share.target='_blank';share.rel='noopener noreferrer';
 p.append(share,button(mode==='random'?'Tekrar oyna':'Rastgele oyna',()=>start(game,'random',mode==='random'||current(game,'random')?.finished)));
 if(isP&&!win){
  const list=$('div','','answer-review');list.append($('h3','Yanlış ve boş cevaplar'));
  s.marks.forEach((mark,i)=>{
   if(done(mark)&&mark==='g')return;
   const [q,a]=question(i),row=$('p');row.append($('strong',letters[i]+' · '+q),$('span','Cevabın · '+(s.responses[i]||'Boş')), $('b','Doğru cevap · '+norm(a)));list.append(row);
  });p.append(list);
 }
}
function render(){
 clearInterval(timer);handleKey=null;
 const s=state,p=board(games[game]+' · '+modes[mode]),bar=$('div','','game-bar');
 bar.append(button('← Günlük oyunlar',home),soundButton());p.classList.add('game-panel');
 root.replaceChildren(bar,p);
 if(s.finished)return result(p);
 const msg=$('div','','notice');msg.setAttribute('role','status');
 function stale(){
  if(s!==state)return true;
  if(expired(s)){render();return true}
  const stored=read(key());
  if(stored?.id!==s.id||stored?.finished||stored?.attempts!==s.attempts){home();return true}
  return false;
 }
 if(game==='parolla'){
  const dial=ring(s.marks,s.idx),clock=dial.querySelector('.clock');
  const [q,a,cat]=question(s.idx),input=$('input');
  input.placeholder='Cevabını yaz';input.setAttribute('aria-label','Cevabın');input.autocomplete='off';input.spellcheck=false;input.maxLength=48;input.value=s.draft;
  input.oninput=()=>{if(!stale()){s.draft=input.value;save()}};
  const form=$('form'),submit=button('Cevapla',null),pass=button('Pas',()=>next(true));
  pass.type='button';pass.className='button';submit.type='submit';form.onsubmit=e=>{e.preventDefault();next(false)};
  form.append(input,submit,pass);
  p.append(dial,$('div',s.correct+' doğru · '+(s.attempts-s.correct)+' yanlış · '+(26-s.attempts)+' kaldı','muted'),
   $('p',letters[s.idx]+' · '+cat+' · '+answerKey(a).length+' harf','badge'),$('h3',q),form,msg);
  msg.textContent=s.message||'';
  function next(skip){
   if(stale())return;
   const i=s.idx,v=norm(input.value);
   if(!skip&&!v){msg.textContent='Bir cevap yaz veya pas geç.';return}
   if(skip){
    if(s.attempts===25){msg.textContent='Son soru kaldı.';return}
    s.marks[i]='p';s.message=letters[i]+' · Pas';
   }else{
    const ok=answerKey(v)===answerKey(a);s.marks[i]=ok?'g':'x';s.responses[i]=v;
    s.correct+=Number(ok);s.attempts++;s.message=letters[i]+(ok?' · Doğru':' · Yanlış');beep(s.marks[i]);
   }
   s.draft='';s.finished=s.attempts===26;
   if(!s.finished)do{s.idx=(s.idx+1)%26}while(done(s.marks[s.idx]));
   if(save()){render();if(s.finished)root.scrollIntoView({block:'start'});else root.querySelector('input')?.focus({preventScroll:true})}
  }
  let prev;
  const tick=()=>{
   if(expired(s)){beep('x');render();return}
   const n=left(s);if(prev===n)return;
   clock.textContent=time(n);dial.classList.toggle('urgent',n<=30);
   if(n<=30&&prev!=null)beep('tick');prev=n;
  };
  timer=setInterval(tick,250);tick();
  if(matchMedia('(pointer:fine)').matches)input.focus({preventScroll:true});
 }else{
  const grid=tiles(s.guesses),kb=$('div','','keyboard'),best={},rank={x:1,y:2,g:3};
  for(const {word,colors} of s.guesses)colors.forEach((c,i)=>{if((rank[best[word[i]]]||0)<rank[c])best[word[i]]=c});
  const paint=()=>{for(let j=0;j<5;j++)grid.children[5*s.attempts+j].textContent=s.draft[j]||''};
  function press(k){
   if(stale())return;
   msg.textContent='';
   if(k==='Sil')s.draft=s.draft.slice(0,-1);
   else if(k==='Dene'){
    const word=s.draft;
    if(word.length!==5){msg.textContent='Beş harf gir.';return}
    if(!allowed.has(word)){msg.textContent='Bu kelime sözlük listesinde yok. Hakkın eksilmedi.';return}
    if(s.guesses.some(x=>x.word===word)){msg.textContent='Bu kelimeyi zaten denedin.';return}
    const target=solutions[s.target],colors=feedback(word,target);
    s.guesses.push({word,colors});s.attempts++;s.correct=Number(word===target);
    s.finished=!!s.correct||s.attempts===6;s.draft='';beep(s.correct?'g':'x');
    if(save())render();return;
   }else if(isLetter(k)&&s.draft.length<5)s.draft+=k;
   paint();save();
  }
  for(const keys of [[...'ERTYUIOPĞÜ'],[...'ASDFGHJKLŞİ'],['Dene',...'ZCVBNMÖÇ','Sil']]){
   const row=$('div');
   for(const k of keys){
    const b=button(k,()=>press(k));b.onpointerdown=e=>e.preventDefault();b.className=best[k]||(k.length>1?'wide':'');
    if(best[k])b.setAttribute('aria-label',k+' '+({g:'doğru yerde',y:'başka yerde',x:'yok'})[best[k]]);
    row.append(b);
   }kb.append(row);
  }
  handleKey=e=>{
   if(e.metaKey||e.altKey||e.ctrlKey||e.isComposing)return;
   const k=e.key==='Enter'?'Dene':e.key==='Backspace'?'Sil':norm(e.key);
   if(k==='Dene'&&e.target.closest?.('button:focus-visible'))return;
   if(isLetter(k)||k==='Dene'||k==='Sil'){e.preventDefault();press(k)}
  };
  p.append(grid,msg,kb,$('small','Yeşil · Doğru yerde     Sarı · Başka yerde     Gri · Eşleşmedi','muted'));
  paint();timer=setInterval(()=>{if(expired(s))render()},1000);
 }
}
document.addEventListener('keydown',e=>handleKey?.(e));
window.addEventListener('storage',e=>{
 if(!e.key||e.key.startsWith('klovery-local-v44-')||e.key.startsWith('klovery-random-v44-')){
  if(!state)return home();
  if(e.key===key()){const s=read(key());if(!s)return home();state=s;expired(s);render()}
 }
});
window.addEventListener('pageshow',e=>{if(e.persisted)home()});
home();
