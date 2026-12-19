(()=>{const K=document.body.dataset.k;if(!K)return;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const TH={christmas:[['Pine & Gold','linear-gradient(160deg,#0b241b,#1b4a38)','#e2c26d','#f6efdc','🎄'],['Ivory Snow','linear-gradient(160deg,#f7f2e8,#e6dcc8)','#9b1c2e','#2a2220','❄️'],['Ruby Velvet','linear-gradient(160deg,#35091a,#6e1429)','#f0d28a','#fbeee0','🎁']],
newyear:[['Midnight Champagne','linear-gradient(160deg,#090a18,#1d1f45)','#e2c26d','#f6f1e4','🥂'],['Silver Frost','linear-gradient(160deg,#eef0f5,#cfd4e2)','#2b3a7a','#1b1f33','✨'],['Rose Gold','linear-gradient(160deg,#2a1217,#5a2a33)','#f2c2a0','#fbece4','🎆']]}[K];
const FX=K=='christmas'?'❄':'✦',ST=K=='christmas'?['🎄','⭐','🎅','🦌','🔔','🕯️']:['🥂','🎆','✨','🍾','🎇','🕛'];
const D={t:0,to:'',m:'',f:'',st:'',g:'none',gt:'',gc:'',u:'',snd:0};let s={...D},photo='',ac,iv;
const e=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x)n.textContent=x;return n};
function snd(on){clearInterval(iv);if(!on)return;ac=ac||new AudioContext();const n=[523,587,659,784,880,1047];
iv=setInterval(()=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=n[Math.random()*6|0];
g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+.05);g.gain.exponentialRampToValueAtTime(.0001,t+1.6);
o.connect(g).connect(ac.destination);o.start();o.stop(t+1.7)},650)}
function gift(){const w=e('div','gift'),p=e('div','prize');p.append(e('b','',s.gt||'A little surprise for you 🎁'));
if(s.u){const a=e('a','','Open payment app');a.href='upi://pay?pa='+encodeURIComponent(s.u);p.append(a)}w.append(p);
if(s.g=='scratch'){const c=e('canvas','scr');w.append(c);requestAnimationFrame(()=>{c.width=w.clientWidth;c.height=w.clientHeight;const x=c.getContext('2d');
x.fillStyle='#b9bac6';x.fillRect(0,0,c.width,c.height);x.fillStyle='#fff';x.font='600 15px sans-serif';x.textAlign='center';x.fillText('Scratch here ✨',c.width/2,c.height/2);
x.globalCompositeOperation='destination-out';let d=0;const m=v=>{if(!d)return;const b=c.getBoundingClientRect();x.beginPath();x.arc(v.clientX-b.left,v.clientY-b.top,18,0,7);x.fill()};
c.onpointerdown=v=>{d=1;m(v)};c.onpointermove=m;addEventListener('pointerup',()=>d=0)})}
else{const v=e('div','cover'),open=()=>v.classList.add('open');
if(s.g=='tap'){const b=e('button','','🎁 Tap to open');b.onclick=open;v.append(b)}
else{v.append(e('span','','Enter the secret code'));const i=e('input');i.setAttribute('aria-label','Secret code');const b=e('button','','Unlock');
b.onclick=()=>i.value.trim().toLowerCase()==(s.gc||'').trim().toLowerCase()?open():(i.value='',i.placeholder='Try again');v.append(i,b)}w.append(v)}return w}
function draw(){const b=$('#card'),h=TH[s.t];b.style.cssText=`--bg:${h[1]};--ac:${h[2]};--tx:${h[3]}`;b.innerHTML='';
for(let i=0;i<14;i++){const f=e('span','fx',FX);f.style.cssText=`left:${Math.random()*100}%;font-size:${10+Math.random()*14}px;animation-duration:${6+Math.random()*8}s;animation-delay:-${Math.random()*8}s`;b.append(f)}
b.append(e('div','em',[...s.st].slice(0,6).join(' ')||h[4]));if(s.to)b.append(e('p','to','Dear '+s.to+','));
b.append(e('p','msg',s.m||'Your message appears here.'));
if(photo){const i=e('img','ph');i.src=photo;i.alt='Your photo';b.append(i)}
if(s.f)b.append(e('p','fr','— '+s.f));if(s.g!='none')b.append(gift());
if(s.snd){const m=e('button','btn ghost','▶ Play music');let on=0;m.onclick=()=>{on=!on;snd(on);m.textContent=on?'❚❚ Pause music':'▶ Play music'};b.append(m)}}
const enc=()=>btoa(unescape(encodeURIComponent(JSON.stringify(s))));
function load(){try{s={...D,...JSON.parse(decodeURIComponent(escape(atob(location.hash.slice(3)))))};document.body.classList.add('view');draw()}catch(x){}}
if(location.hash.startsWith('#c=')){load()}else{
const tb=$('#themes');TH.forEach((h,i)=>{const b=e('button','chip',h[0]);b.setAttribute('aria-pressed',i==0);b.onclick=()=>{s.t=i;$$('#themes .chip').forEach((c,j)=>c.setAttribute('aria-pressed',j==i));draw()};tb.append(b)});
const sp=$('#stickers');ST.forEach(x=>{const b=e('button','chip',x);b.onclick=()=>{s.st+=x;draw()};sp.append(b)});
const cl=e('button','chip','Clear');cl.onclick=()=>{s.st='';draw()};sp.append(cl);
$$('.editor [name]').forEach(i=>i.oninput=()=>{s[i.name]=i.type=='checkbox'?+i.checked:i.value;draw()});
$$('.ideas li').forEach(l=>l.onclick=()=>{s.m=l.textContent;$('[name=m]').value=s.m;draw();$('#card').scrollIntoView({behavior:'smooth',block:'center'})});
$('#photo').onchange=ev=>{const f=ev.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{photo=r.result;draw()};r.readAsDataURL(f)};
$('#share').onclick=async()=>{const u=location.origin+location.pathname+'#c='+enc();$('#link').value=u;
try{navigator.share?await navigator.share({title:'A card for you',url:u}):await navigator.clipboard.writeText(u);$('#ok').textContent=navigator.share?'':'Link copied. Paste it in WhatsApp or a text.'}catch(x){}}
draw()}
addEventListener('hashchange',()=>location.hash.startsWith('#c=')&&location.reload())})();
