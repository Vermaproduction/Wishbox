(()=>{const K=document.body.dataset.k;if(!K)return;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const TH={christmas:[['Pine & Gold','linear-gradient(160deg,#142a20,#264a38)','#e2c26d','#f6efdc','🎄'],['Ivory Snow','linear-gradient(160deg,#f7f2e8,#e6dcc8)','#9b1c2e','#2a2220','❄️'],['Ruby Velvet','linear-gradient(160deg,#3a1822,#5c2a37)','#f0d28a','#fbeee0','🎁']],
newyear:[['Midnight Champagne','linear-gradient(160deg,#171a2e,#2b2f52)','#e2c26d','#f6f1e4','🥂'],['Silver Frost','linear-gradient(160deg,#eef0f5,#cfd4e2)','#2b3a7a','#1b1f33','✨'],['Rose Gold','linear-gradient(160deg,#2a1217,#5a2a33)','#f2c2a0','#fbece4','🎆'],],
general:[['Warm & Golden','linear-gradient(145deg,#33251b,#70502f)','#e8c27b','#fff1db','💛'],['Blush Letter','linear-gradient(145deg,#492b35,#87515e)','#f2c5b8','#fff0eb','💌'],['Sky & Wishes','linear-gradient(145deg,#20364a,#456783)','#d6e8f4','#f5f8ff','✨'],['Garden Note','linear-gradient(145deg,#203b2d,#42634b)','#d6dba4','#f4f2df','🌿']]}[K];
TH.push(['Your colors','','','','✨']);const FX=K=='christmas'?'❄':K=='newyear'?'✦':'✧',ST=K=='christmas'?['🎄','⭐','🎅','🦌','🔔','🕯️']:K=='newyear'?['🥂','🎆','✨','🍾','🎇','🕛']:['💛','💌','🌷','🌿','⭐','🎁'];
const D={cb:'#2e2230',cb2:'#4a3347',ca:'#f0c987',ct:'#f7efe6',fn:0,p:'',t:0,to:'',m:'',f:'',st:'',g:'none',gt:'',gc:'',u:'',v:'',snd:0};let s={...D},photo='',ac,iv;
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
else{v.append(e('span','','Enter the reveal code'));const i=e('input');i.setAttribute('aria-label','Reveal code');const b=e('button','','Unlock');
b.onclick=()=>i.value.trim().toLowerCase()==(s.gc||'').trim().toLowerCase()?open():(i.value='',i.placeholder='Try again');v.append(i,b)}w.append(v)}return w}
function draw(){const b=$('#card'),h=s.t==TH.length-1?['',`linear-gradient(160deg,${s.cb},${s.cb2})`,s.ca,s.ct,'✨']:TH[s.t];b.style.cssText=`--bg:${h[1]};--ac:${h[2]};--tx:${h[3]};--fm:${['Cormorant Garamond,Georgia,serif','Caveat,cursive','DM Sans,sans-serif'][s.fn|0]}`;b.dataset.f=s.fn|0;b.innerHTML='';
for(let i=0;i<14;i++){const f=e('span','fx',FX);f.style.cssText=`left:${Math.random()*100}%;font-size:${10+Math.random()*14}px;animation-duration:${6+Math.random()*8}s;animation-delay:-${Math.random()*8}s`;b.append(f)}
b.append(e('div','em',[...s.st].slice(0,6).join(' ')||h[4]));if(s.to)b.append(e('p','to','Dear '+s.to+','));
b.append(e('p','msg',s.m||'Your message appears here.'));
if(s.p){const i=e('img','ph');i.src=s.p;i.alt='Your photo';b.append(i)}if(s.v){try{const url=new URL(s.v);if(url.protocol==='https:'&&/(^|\.)((youtube\.com)|(youtu\.be)|(vimeo\.com))$/i.test(url.hostname)){const a=e('a','video-link','▶ Watch the video message');a.href=url.href;a.target='_blank';a.rel='noopener noreferrer';b.append(a)}}catch{}}
if(s.f)b.append(e('p','fr','— '+s.f));if(s.g!='none')b.append(gift());
if(s.snd){const m=e('button','btn ghost','▶ Play music');let on=0;m.onclick=()=>{on=!on;snd(on);m.textContent=on?'❚❚ Pause music':'▶ Play music'};b.append(m)}}
const enc=async()=>{const raw=new TextEncoder().encode(JSON.stringify(s));if('CompressionStream'in window&&'DecompressionStream'in window){const stream=new Blob([raw]).stream().pipeThrough(new CompressionStream('gzip'));const buf=new Uint8Array(await new Response(stream).arrayBuffer());let bin='';for(let i=0;i<buf.length;i++)bin+=String.fromCharCode(buf[i]);return 'z='+btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}return 'c='+btoa(unescape(encodeURIComponent(JSON.stringify(s))))};
async function decodeCard(){const id=new URLSearchParams(location.search).get('card');if(id){const r=await fetch('/api/cards?id='+encodeURIComponent(id),{cache:'no-store'});if(!r.ok)throw new Error('Card link expired or unavailable');const d=await r.json();return d.card}const h=location.hash.slice(1);if(h.startsWith('z=')){const bin=atob(h.slice(2).replace(/-/g,'+').replace(/_/g,'/'));const bytes=Uint8Array.from(bin,c=>c.charCodeAt(0));const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));return JSON.parse(new TextDecoder().decode(await new Response(stream).arrayBuffer()))}return JSON.parse(decodeURIComponent(escape(atob(h.slice(2)))))}
function boom(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=document.createElement('canvas'),w=c.width=innerWidth,h=c.height=innerHeight;c.id='fx';document.body.append(c);
const x=c.getContext('2d'),P=[],C=['#e2c26d','#ff5a5f','#4ee1c1','#ffffff','#8ab4ff','#ff9ff3'],rn=(a,b)=>a+Math.random()*(b-a);
const side=(sx,a0,a1)=>{for(let i=0;i<80;i++){const a=rn(a0,a1),v=rn(9,22);P.push({x:sx,y:h,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:.28,s:rn(5,10),r:rn(0,6),c:C[i%6],l:1,d:rn(.006,.014),t:0})}};
const burst=(bx,by)=>{for(let i=0;i<60;i++){const a=rn(0,6.28),v=rn(2,9);P.push({x:bx,y:by,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:.08,s:rn(3,5),r:0,c:C[i%6],l:1,d:rn(.012,.02),t:1})}};
side(0,-1.4,-.6);side(w,-2.5,-1.7);[500,1000,1500,2100].forEach((t,i)=>setTimeout(()=>burst(rn(w*.2,w*.8),rn(h*.15,h*.45)),t));
setTimeout(()=>{side(0,-1.3,-.7);side(w,-2.4,-1.8)},900);
const T0=Date.now();(function f(){x.clearRect(0,0,w,h);P.forEach(p=>{p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.vx*=.992;p.l-=p.d;p.r+=.2;x.globalAlpha=Math.max(p.l,0);x.fillStyle=p.c;
if(p.t){x.beginPath();x.arc(p.x,p.y,p.s/2,0,7);x.fill()}else{x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()}});
Date.now()-T0<4800?requestAnimationFrame(f):c.remove()})()}
function intro(){const b=$('#card');b.classList.add('hide');const o=e('div');o.id='intro';const g=e('div','bx','🎁'),t=e('p','','A card for you'+(s.f?' from '+s.f:'')),bt=e('button','btn','Tap to open');o.append(g,t,bt);document.body.append(o);
const go=()=>{o.classList.add('go');boom();const m=b.querySelector('.btn.ghost');if(s.snd&&m)m.click();setTimeout(()=>{o.remove();b.classList.remove('hide');b.classList.add('pop')},800)};bt.onclick=g.onclick=go}
async function load(){try{s={...D,...await decodeCard()};const str=(v,n)=>String(v??'').slice(0,n);const color=(v,f)=>/^#[0-9a-f]{6}$/i.test(String(v))?String(v):f;s.to=str(s.to,40);s.m=str(s.m,280);s.f=str(s.f,40);s.gt=str(s.gt,120);s.gc=str(s.gc,20);s.u=str(s.u,60);s.v=str(s.v,500);try{const vu=new URL(s.v);if(vu.protocol!=='https:'||!/(^|\.)((youtube\.com)|(youtu\.be)|(vimeo\.com))$/i.test(vu.hostname))s.v=''}catch{s.v=''}s.st=str(s.st,60);s.cb=color(s.cb,D.cb);s.cb2=color(s.cb2,D.cb2);s.ca=color(s.ca,D.ca);s.ct=color(s.ct,D.ct);s.t=Number.isInteger(Number(s.t))&&Number(s.t)>=0&&Number(s.t)<TH.length?Number(s.t):0;s.fn=[0,1,2].includes(Number(s.fn))?Number(s.fn):0;s.g=['none','scratch','tap','pass'].includes(s.g)?s.g:'none';s.snd=s.snd?1:0;if(typeof s.p!=='string'||s.p.length>500000||!/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(s.p))s.p='';document.body.classList.add('view');draw();intro()}catch(x){const b=$('#card');if(b)b.textContent='This card link is invalid or incomplete.'}}
if(new URLSearchParams(location.search).has('card')||location.hash.startsWith('#c=')||location.hash.startsWith('#z=')){load()}else{
const tb=$('#themes');TH.forEach((h,i)=>{const b=e('button','chip',h[0]);b.setAttribute('aria-pressed',i==0);b.onclick=()=>{s.t=i;$$('#themes .chip').forEach((c,j)=>c.setAttribute('aria-pressed',j==i));draw()};tb.append(b)});
const sp=$('#stickers');ST.forEach(x=>{const b=e('button','chip',x);b.onclick=()=>{s.st+=x;draw()};sp.append(b)});
const cl=e('button','chip','Clear');cl.onclick=()=>{s.st='';draw()};sp.append(cl);
$$('.editor [name]').forEach(i=>i.oninput=()=>{s[i.name]=i.type=='checkbox'?+i.checked:i.value;draw()});
$$('.editor input[type=color]').forEach(i=>i.addEventListener('input',()=>{s.t=TH.length-1;$$('#themes .chip').forEach((c,j)=>c.setAttribute('aria-pressed',j==s.t));draw()}));
$$('.ideas li').forEach(l=>l.onclick=()=>{s.m=l.textContent;$('[name=m]').value=s.m;draw();$('#card').scrollIntoView({behavior:'smooth',block:'center'})});
const hp=$('#photo').nextElementSibling;if(hp)hp.textContent='Optional. It is shrunk to a small square and travels inside the share link.';
$('#photo').onchange=ev=>{const f=ev.target.files[0];if(!f)return;if(!f.type.startsWith('image/')){$('#ok').textContent='Please choose an image file.';ev.target.value='';return}if(f.size>8*1024*1024){$('#ok').textContent='Please choose an image smaller than 8 MB.';ev.target.value='';return}$('#ok').textContent='Preparing your photo…';const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),z=480,m=Math.min(im.width,im.height);c.width=c.height=z;c.getContext('2d').drawImage(im,(im.width-m)/2,(im.height-m)/2,m,m,0,0,z,z);s.p=c.toDataURL('image/jpeg',.78);$('#ok').textContent='Photo added. It will be saved with your private card link.';draw()};im.src=r.result};r.readAsDataURL(f)};
$('#share').onclick=async()=>{const btn=$('#share');btn.disabled=true;$('#ok').textContent='Creating your short card link…';try{const r=await fetch('/api/cards',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({card:s})});const d=await r.json();if(!r.ok)throw new Error(d.error||'Could not create a short link.');const u=location.origin+location.pathname+'?card='+encodeURIComponent(d.id);$('#link').value=u;const tx='I made a little card for you 🎁 Tap to open it:';if(navigator.share){try{await navigator.share({title:'A card for you',text:tx,url:u});$('#ok').textContent='Short link ready and share sheet opened.'}catch(x){const field=$('#link');field.focus();field.select();$('#ok').textContent=x&&x.name==='AbortError'?'Share cancelled. Your short link is ready below.':'Your short link is ready below. Tap it to select and copy.'}}else if(navigator.clipboard&&window.isSecureContext){try{await navigator.clipboard.writeText(tx+' '+u);$('#ok').textContent='Short link copied. Paste it in WhatsApp or a message.'}catch(x){$('#ok').textContent='Your short link is ready below. Tap the link field to copy it.'}}else{$('#ok').textContent='Your short link is ready below. Tap the link field to copy it.'}}catch(x){$('#ok').textContent=x.message||'Short links are temporarily unavailable. Please try again.'}finally{btn.disabled=false}}
draw();
window.WishboxState=()=>({...s});
const imageBtn=e('button','btn ghost','Share as digital card');
imageBtn.type='button';imageBtn.style.marginTop='10px';$('#share').insertAdjacentElement('afterend',imageBtn);
imageBtn.onclick=async()=>{try{
const w=1080,h=1350,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
const theme=s.t===TH.length-1?['',s.cb,s.cb2,s.ca,s.ct]:[...TH[s.t]];
const colors=String(theme[1]||'').match(/#[0-9a-f]{6}/gi)||[];const bg=x.createLinearGradient(0,0,w,h);bg.addColorStop(0,colors[0]||'#241b18');bg.addColorStop(1,colors[1]||theme[2]||'#563c2c');x.fillStyle=bg;x.fillRect(0,0,w,h);
x.strokeStyle=theme[3]||'#e4c27a';x.lineWidth=5;x.strokeRect(38,38,w-76,h-76);x.strokeRect(55,55,w-110,h-110);
x.textAlign='center';x.fillStyle=theme[3]||'#e4c27a';x.font='72px Georgia';x.fillText(K==='christmas'?'Merry Christmas':K==='newyear'?'Happy New Year':'A card for you',w/2,235);
x.font='44px Georgia';x.fillStyle=theme[4]||'#fff4e5';if(s.to)x.fillText('Dear '+s.to+',',w/2,345);
let fontSize=42,lines=[];const wrapMessage=()=>{x.font=fontSize+'px Georgia';lines=[];let line='';for(const word of (s.m||'A little wish, made just for you.').split(/\s+/)){const candidate=(line+' '+word).trim();if(line&&x.measureText(candidate).width>w-180){lines.push(line);line=word}else line=candidate}if(line)lines.push(line)};wrapMessage();while(lines.length>7&&fontSize>28){fontSize-=2;wrapMessage()}x.font=fontSize+'px Georgia';let yy=470;for(const line of lines.slice(0,7)){x.fillText(line,w/2,yy);yy+=fontSize*1.35}
if(s.p){const im=new Image();im.src=s.p;await new Promise((ok,no)=>{im.onload=ok;im.onerror=no});x.save();x.beginPath();x.arc(w/2,yy+115,100,0,Math.PI*2);x.clip();x.drawImage(im,w/2-100,yy+15,200,200);x.restore();yy+=260}
x.font='42px Georgia';x.fillText(s.st||'✦  ✨  ✦',w/2,Math.min(yy+90,1050));
x.font='36px Georgia';x.fillText(s.f?'— '+s.f:'Made with Wishbox',w/2,1190);
x.font='30px Arial';x.fillText('A little card. A little surprise. Wishbox.',w/2,1270);
const blob=await new Promise(ok=>c.toBlob(ok,'image/png'));if(!blob)throw new Error('Image export failed');
const file=new File([blob],'wishbox-card.png',{type:'image/png'});
let link=location.origin+location.pathname+'#'+await enc();
if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'A card for you 🎁',text:'I made this for you. Open the interactive card too: '+link})}
else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='wishbox-card.png';a.click();URL.revokeObjectURL(a.href);$('#ok').textContent='Card image saved. Share it in WhatsApp, and copy the interactive link above.'}
}catch(err){$('#ok').textContent='Could not create the image on this device. Please use Get share link.'}};
}
addEventListener('hashchange',()=>((location.hash.startsWith('#c=')||location.hash.startsWith('#z='))&&location.reload()))})();
