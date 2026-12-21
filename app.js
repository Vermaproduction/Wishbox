(()=>{const K=document.body.dataset.k;if(!K)return;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const TH={christmas:[['Pine & Gold','linear-gradient(160deg,#142a20,#264a38)','#e2c26d','#f6efdc','\ud83c\udf84'],['Ivory Snow','linear-gradient(160deg,#f7f2e8,#e6dcc8)','#9b1c2e','#2a2220','\u2744\ufe0f'],['Ruby Velvet','linear-gradient(160deg,#3a1822,#5c2a37)','#f0d28a','#fbeee0','\ud83c\udf81']],
newyear:[['Midnight Champagne','linear-gradient(160deg,#171a2e,#2b2f52)','#e2c26d','#f6f1e4','\ud83e\udd42'],['Silver Frost','linear-gradient(160deg,#eef0f5,#cfd4e2)','#2b3a7a','#1b1f33','\u2728'],['Rose Gold','linear-gradient(160deg,#2a1217,#5a2a33)','#f2c2a0','#fbece4','\ud83c\udf86']]}[K];
TH.push(['Your colors','','','','\u2728']);const FX=K=='christmas'?'\u2744':'\u2726',ST=K=='christmas'?['\ud83c\udf84','\u2b50','\ud83c\udf85','\ud83e\udd8c','\ud83d\udd14','\ud83d\udd6f\ufe0f']:['\ud83e\udd42','\ud83c\udf86','\u2728','\ud83c\udf7e','\ud83c\udf87','\ud83d\udd5b'];
const D={cb:'#2e2230',cb2:'#4a3347',ca:'#f0c987',ct:'#f7efe6',fn:0,p:'',t:0,to:'',m:'',f:'',st:'',g:'none',gt:'',gc:'',u:'',snd:0};let s={...D},photo='',ac,iv;
const e=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x)n.textContent=x;return n};
function snd(on){clearInterval(iv);if(!on)return;ac=ac||new AudioContext();const n=[523,587,659,784,880,1047];
iv=setInterval(()=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=n[Math.random()*6|0];
g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.12,t+.05);g.gain.exponentialRampToValueAtTime(.0001,t+1.6);
o.connect(g).connect(ac.destination);o.start();o.stop(t+1.7)},650)}
function gift(){const w=e('div','gift'),p=e('div','prize');p.append(e('b','',s.gt||'A little surprise for you \ud83c\udf81'));
if(s.u){const a=e('a','','Open payment app');a.href='upi://pay?pa='+encodeURIComponent(s.u);p.append(a)}w.append(p);
if(s.g=='scratch'){const c=e('canvas','scr');w.append(c);requestAnimationFrame(()=>{c.width=w.clientWidth;c.height=w.clientHeight;const x=c.getContext('2d');
x.fillStyle='#b9bac6';x.fillRect(0,0,c.width,c.height);x.fillStyle='#fff';x.font='600 15px sans-serif';x.textAlign='center';x.fillText('Scratch here \u2728',c.width/2,c.height/2);
x.globalCompositeOperation='destination-out';let d=0;const m=v=>{if(!d)return;const b=c.getBoundingClientRect();x.beginPath();x.arc(v.clientX-b.left,v.clientY-b.top,18,0,7);x.fill()};
c.onpointerdown=v=>{d=1;m(v)};c.onpointermove=m;addEventListener('pointerup',()=>d=0)})}
else{const v=e('div','cover'),open=()=>v.classList.add('open');
if(s.g=='tap'){const b=e('button','','\ud83c\udf81 Tap to open');b.onclick=open;v.append(b)}
else{v.append(e('span','','Enter the secret code'));const i=e('input');i.setAttribute('aria-label','Secret code');const b=e('button','','Unlock');
b.onclick=()=>i.value.trim().toLowerCase()==(s.gc||'').trim().toLowerCase()?open():(i.value='',i.placeholder='Try again');v.append(i,b)}w.append(v)}return w}
function draw(){const b=$('#card'),h=s.t==TH.length-1?['',`linear-gradient(160deg,${s.cb},${s.cb2})`,s.ca,s.ct,'\u2728']:TH[s.t];b.style.cssText=`--bg:${h[1]};--ac:${h[2]};--tx:${h[3]};--fm:${['Cormorant Garamond,Georgia,serif','Caveat,cursive','DM Sans,sans-serif'][s.fn|0]}`;b.dataset.f=s.fn|0;b.innerHTML='';
for(let i=0;i<14;i++){const f=e('span','fx',FX);f.style.cssText=`left:${Math.random()*100}%;font-size:${10+Math.random()*14}px;animation-duration:${6+Math.random()*8}s;animation-delay:-${Math.random()*8}s`;b.append(f)}
b.append(e('div','em',[...s.st].slice(0,6).join(' ')||h[4]));if(s.to)b.append(e('p','to','Dear '+s.to+','));
b.append(e('p','msg',s.m||'Your message appears here.'));
if(s.p){const i=e('img','ph');i.src=s.p;i.alt='Your photo';b.append(i)}
if(s.f)b.append(e('p','fr','\u2014 '+s.f));if(s.g!='none')b.append(gift());
if(s.snd){const m=e('button','btn ghost','\u25b6 Play music');let on=0;m.onclick=()=>{on=!on;snd(on);m.textContent=on?'\u275a\u275a Pause music':'\u25b6 Play music'};b.append(m)}}
const enc=()=>btoa(unescape(encodeURIComponent(JSON.stringify(s))));
function boom(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=document.createElement('canvas'),w=c.width=innerWidth,h=c.height=innerHeight;c.id='fx';document.body.append(c);
const x=c.getContext('2d'),P=[],C=['#e2c26d','#ff5a5f','#4ee1c1','#ffffff','#8ab4ff','#ff9ff3'],rn=(a,b)=>a+Math.random()*(b-a);
const side=(sx,a0,a1)=>{for(let i=0;i<80;i++){const a=rn(a0,a1),v=rn(9,22);P.push({x:sx,y:h,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:.28,s:rn(5,10),r:rn(0,6),c:C[i%6],l:1,d:rn(.006,.014),t:0})}};
const burst=(bx,by)=>{for(let i=0;i<60;i++){const a=rn(0,6.28),v=rn(2,9);P.push({x:bx,y:by,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:.08,s:rn(3,5),r:0,c:C[i%6],l:1,d:rn(.012,.02),t:1})}};
side(0,-1.4,-.6);side(w,-2.5,-1.7);[500,1000,1500,2100].forEach((t,i)=>setTimeout(()=>burst(rn(w*.2,w*.8),rn(h*.15,h*.45)),t));
setTimeout(()=>{side(0,-1.3,-.7);side(w,-2.4,-1.8)},900);
const T0=Date.now();(function f(){x.clearRect(0,0,w,h);P.forEach(p=>{p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.vx*=.992;p.l-=p.d;p.r+=.2;x.globalAlpha=Math.max(p.l,0);x.fillStyle=p.c;
if(p.t){x.beginPath();x.arc(p.x,p.y,p.s/2,0,7);x.fill()}else{x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()}});
Date.now()-T0<4800?requestAnimationFrame(f):c.remove()})()}
function intro(){const b=$('#card');b.classList.add('hide');const o=e('div');o.id='intro';const g=e('div','bx','\ud83c\udf81'),t=e('p','','A card for you'+(s.f?' from '+s.f:'')),bt=e('button','btn','Tap to open');o.append(g,t,bt);document.body.append(o);
const go=()=>{o.classList.add('go');boom();const m=b.querySelector('.btn.ghost');if(s.snd&&m)m.click();setTimeout(()=>{o.remove();b.classList.remove('hide');b.classList.add('pop')},800)};bt.onclick=g.onclick=go}
function load(){try{s={...D,...JSON.parse(decodeURIComponent(escape(atob(location.hash.slice(3)))))};document.body.classList.add('view');draw();intro()}catch(x){}}
if(location.hash.startsWith('#c=')){load()}else{
const tb=$('#themes');TH.forEach((h,i)=>{const b=e('button','chip',h[0]);b.setAttribute('aria-pressed',i==0);b.onclick=()=>{s.t=i;$$('#themes .chip').forEach((c,j)=>c.setAttribute('aria-pressed',j==i));draw()};tb.append(b)});
const sp=$('#stickers');ST.forEach(x=>{const b=e('button','chip',x);b.onclick=()=>{s.st+=x;draw()};sp.append(b)});
const cl=e('button','chip','Clear');cl.onclick=()=>{s.st='';draw()};sp.append(cl);
$$('.editor [name]').forEach(i=>i.oninput=()=>{s[i.name]=i.type=='checkbox'?+i.checked:i.value;draw()});
$$('.editor input[type=color]').forEach(i=>i.addEventListener('input',()=>{s.t=TH.length-1;$$('#themes .chip').forEach((c,j)=>c.setAttribute('aria-pressed',j==s.t));draw()}));
$$('.ideas li').forEach(l=>l.onclick=()=>{s.m=l.textContent;$('[name=m]').value=s.m;draw();$('#card').scrollIntoView({behavior:'smooth',block:'center'})});
const hp=$('#photo').nextElementSibling;if(hp)hp.textContent='Optional. It is shrunk to a small square and travels inside the share link.';
$('#photo').onchange=ev=>{const f=ev.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),z=200,m=Math.min(im.width,im.height);c.width=c.height=z;c.getContext('2d').drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,z,z);s.p=c.toDataURL('image/jpeg',.6);draw()};im.src=r.result};r.readAsDataURL(f)};
$('#share').onclick=async()=>{const u=location.origin+location.pathname+'#c='+enc();$('#link').value=u;
const tx='I made a little card for you \ud83c\udf81 Tap to open it:';try{navigator.share?await navigator.share({title:'A card for you',text:tx,url:u}):await navigator.clipboard.writeText(tx+' '+u);$('#ok').textContent=navigator.share?'':'Link copied. Paste it in WhatsApp or a text.'}catch(x){}}
draw()}
addEventListener('hashchange',()=>location.hash.startsWith('#c=')&&location.reload())})();
