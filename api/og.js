const z=require('zlib');
const W=1200,H=630,sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const rr=(x,y,cx,cy,w,h,r)=>{const dx=Math.abs(x-cx)-w/2+r,dy=Math.abs(y-cy)-h/2+r;return Math.hypot(Math.max(dx,0),Math.max(dy,0))+Math.min(Math.max(dx,dy),0)-r};
const el=(x,y,cx,cy,a,b,rot)=>{const c=Math.cos(rot),s=Math.sin(rot),dx=x-cx,dy=y-cy,u=(dx*c+dy*s)/a,v=(-dx*s+dy*c)/b;return (Math.hypot(u,v)-1)*Math.min(a,b)};
const cov=d=>1-sm(-1,1,d);
let buf;
function render(){const px=Buffer.alloc(W*H*3);const bokeh=[[180,120,70,.1],[1010,150,90,.09],[300,520,60,.08],[930,500,80,.1],[90,380,40,.07],[1120,360,50,.08],[470,70,45,.07],[760,90,55,.08]];
const stars=[[250,230,26],[960,300,22],[860,120,16],[380,440,14],[1050,520,18]];
const C=[hex('#d9b068'),hex('#b98a3e'),hex('#7d1f30'),hex('#5c1523'),hex('#efd7a0')];
for(let y=0;y<H;y++)for(let x=0;x<W;x++){
let c=mix(hex('#1c1511'),hex('#3a2a1e'),Math.min(1,(x/W*.4+y/H*.6)));
const g=Math.hypot(x-600,y-330)/520;c=mix(c,hex('#5a4128'),Math.max(0,1-g)*.55);
for(const [bx,by,r,a] of bokeh){c=mix(c,hex('#e8c47c'),a*cov(Math.hypot(x-bx,y-by)-r))}
const sh=el(x,y,600,545,250,26,0);c=mix(c,[10,7,5],.45*(1-sm(-26,26,sh)));
let d=rr(x,y,600,410,300,250,14);if(d<2){const t=(y-285)/250;c=mix(c,mix(C[0],C[1],t),cov(d))}
d=rr(x,y,600,278,346,72,12);if(d<2){c=mix(c,mix(C[4],C[0],(y-242)/72),cov(d))}
d=rr(x,y,600,410,56,250,0);if(d<2&&Math.abs(y-410)<125){c=mix(c,mix(C[2],C[3],(x-572)/56),cov(d))}
d=rr(x,y,600,278,56,72,0);if(d<2){c=mix(c,mix(C[2],C[3],(x-572)/56),cov(d))}
for(const [cx,rot] of [[552,-.5],[648,.5]]){const e=el(x,y,cx,214,56,34,rot);const ring=Math.abs(e)-8;if(ring<2)c=mix(c,mix(C[2],C[3],(y-180)/70),cov(ring))}
d=Math.hypot(x-600,y-236)-18;if(d<2)c=mix(c,C[2],cov(d));
for(const [sx,sy,r] of stars){const u=Math.abs(x-sx)/r,v=Math.abs(y-sy)/r;const f=Math.sqrt(u)+Math.sqrt(v);if(f<1.3)c=mix(c,C[4],.9*(1-sm(.95,1.05,f)))}
const i=(y*W+x)*3;px[i]=c[0];px[i+1]=c[1];px[i+2]=c[2]}
const raw=Buffer.alloc((W*3+1)*H);for(let y=0;y<H;y++){raw[y*(W*3+1)]=0;px.copy(raw,y*(W*3+1)+1,y*W*3,(y+1)*W*3)}
const T=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;T[n]=c>>>0}
const crc=b=>{let c=~0;for(const v of b)c=T[(c^v)&255]^(c>>>8);return(~c)>>>0};
const ch=(t,d)=>{const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const td=Buffer.concat([Buffer.from(t),d]),cr=Buffer.alloc(4);cr.writeUInt32BE(crc(td));return Buffer.concat([l,td,cr])};
const ih=Buffer.alloc(13);ih.writeUInt32BE(W,0);ih.writeUInt32BE(H,4);ih[8]=8;ih[9]=2;
return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',ih),ch('IDAT',z.deflateSync(raw,{level:9})),ch('IEND',Buffer.alloc(0))])}
module.exports=(req,res)=>{buf=buf||render();res.setHeader('Content-Type','image/png');res.setHeader('Cache-Control','public, max-age=86400, s-maxage=31536000, immutable');res.statusCode=200;res.end(buf)};
module.exports.render=render;
