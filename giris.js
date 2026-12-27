// Açılış: karanlıkta gözler yanar, kıvılcımlar toplanır, Volki alevle belirir, ekran açılır. Dokununca atlanır.
window.VolkiGiris=(kisa,ac)=>{const cv=document.createElement('canvas'),c=cv.getContext('2d');let bitti=false,acildi=false;
const son=()=>{if(bitti)return;bitti=true;goster();cv.remove();window.volkiKapali=false},goster=()=>{if(!acildi){acildi=true;window.volkiKapali=false;ac?.()}};
if(!c){son();return}
document.getElementById('giris')?.remove();cv.id='giris';cv.setAttribute('aria-hidden','true');cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:90;touch-action:none';document.body.append(cv);window.volkiKapali=true;
const q=Math.min(1.5,devicePixelRatio||1),W=innerWidth,H=innerHeight;cv.width=W*q;cv.height=H*q;
const A=new Image(),F=new Image();let var_=0;A.onload=F.onload=()=>{if(++var_===2)golge()};A.src='ayi.webp';F.src='alev.webp';
const bw=Math.min(W*1.02,H*.5,600),bh=bw*710/625,cx=W/2,cy=Math.max(H*.4,bh*.5+20),fs=Math.min(W*.23,120),ly=Math.min(H-40,cy+bh*.5+fs*.95);
const mk=(w,h,f)=>{const k=document.createElement('canvas');k.width=w;k.height=h;f(k.getContext('2d'));return k};
const nur=mk(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(235,250,255,1)');r.addColorStop(.22,'rgba(110,205,255,.85)');r.addColorStop(.55,'rgba(20,110,255,.28)');r.addColorStop(1,'rgba(0,60,220,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});
const isin=mk(256,256,g=>{g.translate(128,128);for(let i=0;i<14;i++){g.rotate(Math.PI/7+.13*Math.sin(i*9));const r=g.createLinearGradient(0,0,128,0);r.addColorStop(0,'rgba(120,205,255,.5)');r.addColorStop(1,'rgba(60,150,255,0)');g.fillStyle=r;g.beginPath();g.moveTo(0,0);g.lineTo(128,-9-6*(i%3));g.lineTo(128,9+6*(i%2));g.fill()}});
let kara;const golge=()=>{kara=mk(312,355,g=>{g.drawImage(A,0,0,312,355);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(3,16,52,.93)';g.fillRect(0,0,312,355)})};
const R=Math.random,TAU=Math.PI*2,P=Array.from({length:70},()=>({a:R()*TAU,r:.5+R()*.75,g:R()*420,s:5+R()*13,d:R()<.5?1.6:2.6})),B=Array.from({length:46},(_,i)=>{const a=R()*TAU,v=.35+R()*.95;return{x:Math.cos(a)*v,y:Math.sin(a)*v-.12,s:4+R()*15,k:.3+R()*.5,d:R()*TAU,w:(R()-.5)*14,buz:i%3===0}});
const l=v=>v<0?0:v>1?1:v,co=v=>1-Math.pow(1-l(v),3),bk=v=>{v=l(v)-1;return 1+2.7*v*v*v+1.7*v*v};
// Zaman çizelgesi (ms): patlama 760, harfler 900, açılma AC
const PAT=760,AC=1900,SON=2620;let t0=0,ek=kisa?560:0;const hiz=kisa?1.35:1;
cv.addEventListener('pointerdown',()=>{const t=an();if(t<AC)ek+=AC-t});
let simdi=performance.now();const an=()=>(simdi-t0)*hiz+ek;
const G=(x,y,s,a)=>{if(a<=0)return;c.globalAlpha=Math.min(1,a);c.drawImage(nur,x-s/2,y-s/2,s,s)};
const ciz=n=>{if(bitti)return;simdi=n;
 // Görseller yüklenmeden süre başlamaz, ama en çok 0,7 sn beklenir
 if(!t0){if(var_<2&&n-bas<700){zemin(0);requestAnimationFrame(ciz);return}t0=n}
 const t=an();if(t>=SON){son();return}if(t>=AC-120)goster();
 const p=(t-PAT)/1000,sar=p>0&&p<.3?(1-p/.3)*7:0;c.setTransform(q,0,0,q,sar*Math.sin(t*.09)*q,sar*Math.cos(t*.13)*q);zemin(l(p*3));
 c.globalCompositeOperation='lighter';
 if(p>0){c.save();c.translate(cx,cy);c.rotate(t*.00022);c.globalAlpha=co(p*2)*.75;const s=Math.max(W,H)*1.5;c.drawImage(isin,-s/2,-s/2,s,s);c.restore()}
 G(cx,cy,bw*(1.1+.5*co(p*2)),p>0?.75:l(t/700)*.4);
 // toplanan kıvılcımlar
 if(p<.05)for(const k of P){const u=l((t-k.g*.8)/520);if(u<=0||u>=1)continue;const e=u*u,r=k.r*Math.max(W,H)*.62*(1-e),a=k.a+e*k.d;const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;G(x,y,k.s*(1+u),u*1.3);G(cx+Math.cos(a-.05)*r*1.05,cy+Math.sin(a-.05)*r*1.05,k.s*.7,u*.6)}
 // Volki
 if(kara){const z=p>0?.9+.12*bk(p*2.2)+.05*l(p):.86+.04*l(t/PAT),w=bw*z,h=bh*z,x=cx-w/2,y=cy-h/2,al=(k,a,m)=>{c.globalAlpha=a;c.drawImage(F,x-w*.02*m,y-h*k,w*(1+.04*m),h*(1+k))};
  const yan=p>0?1:l((t-420)/340)*.35;al(.03+.02*Math.sin(t*.021),yan*.9,1);al(.07+.03*Math.sin(t*.013+2),yan*.6,-1);
  c.globalCompositeOperation='source-over';c.globalAlpha=l(t/420);c.drawImage(kara,x,y,w,h);if(p>0){c.globalAlpha=co(p*3.4);c.drawImage(A,x,y,w,h)}
  c.globalCompositeOperation='lighter';if(p>0){c.globalAlpha=.28+.14*Math.sin(t*.03);c.drawImage(F,x,y,w,h)}
  const g=l((t-260)/260)*(p>0?Math.max(.3,1-p*1.2):1)*(t<560&&t>470?.45:1);for(const ex of[181,285]){const X=x+w*ex/625,Y=y+h*361/710;G(X,Y,w*.2,g);G(X,Y,w*.075,g);if(g>.2){c.globalAlpha=g*.6;c.drawImage(nur,X-w*.17,Y-w*.012,w*.34,w*.024)}}}
 // patlama
 if(p>0){for(const[d,v]of[[0,1.25],[.1,.95],[.2,.7]]){const u=(p-d)/.75;if(u<=0||u>=1)continue;c.globalAlpha=(1-u)*.9;c.strokeStyle=d?'#5cc6ff':'#e6f7ff';c.lineWidth=(1-u)*(d?7:12);c.beginPath();c.arc(cx,cy,Math.max(W,H)*v*.62*co(u),0,TAU);c.stroke()}
  for(const k of B){const u=p/(k.k+.55);if(u>=1)continue;const f=co(u)*Math.max(W,H)*.6,x=cx+k.x*f,y=cy+k.y*f+u*u*70;if(k.buz){c.save();c.translate(x,y);c.rotate(k.d+k.w*u);c.globalAlpha=(1-u)*.85;c.fillStyle='#bfe8ff';c.beginPath();c.moveTo(0,-k.s);c.lineTo(k.s*.42,0);c.lineTo(0,k.s*.7);c.lineTo(-k.s*.34,.1*k.s);c.fill();c.restore()}else G(x,y,k.s*1.7*(1-u*.4),1-u)}
  if(p<.28){c.globalAlpha=(1-p/.28)*.8;c.fillStyle='#d8f1ff';c.fillRect(-20,-20,W+40,H+40)}}
 // yazı
 c.globalCompositeOperation='source-over';c.font=`italic 800 ${fs}px "Exo 2",system-ui`;c.textBaseline='alphabetic';const Y='Volki',tw=c.measureText(Y).width;let x=cx-tw/2;
 [...Y].forEach((h,i)=>{const u=(t-900-i*85)/330,w=c.measureText(h).width;if(u>0){const e=co(u),z=1+(1-e)*1.5;c.save();c.translate(x+w/2,ly);c.scale(z,z);c.globalAlpha=l(u*1.8);c.fillStyle='#fff';c.fillText(h,-w/2,0);c.restore();c.globalCompositeOperation='lighter';G(x+w/2,ly-fs*.32,fs*2.1,(1-l((u-.4)*.9))*.75);c.globalCompositeOperation='source-over'}x+=w});
 // yazının üstünden geçen ışık
 const su=(t-1420)/420;if(su>0&&su<1){const X=cx-tw/2-fs+su*(tw+2*fs);c.save();c.globalCompositeOperation='source-atop';const g=c.createLinearGradient(X-fs*.5,0,X+fs*.5,fs*.2);g.addColorStop(0,'rgba(92,198,255,0)');g.addColorStop(.5,'rgba(92,198,255,.75)');g.addColorStop(1,'rgba(92,198,255,0)');c.fillStyle=g;c.globalAlpha=1;c.globalCompositeOperation='multiply';c.fillRect(X-fs*.5,ly-fs*.8,fs,fs);c.restore()}
 // ekran ayıdan dışarı doğru açılır
 if(t>AC){const u=l((t-AC)/(SON-AC)),r=Math.hypot(W,H)*.86*u*u*(1.6-.6*u);c.setTransform(q,0,0,q,0,0);c.globalAlpha=1;c.globalCompositeOperation='destination-out';c.beginPath();c.arc(cx,cy,r,0,TAU);c.fill();c.globalCompositeOperation='source-over';for(const[w,a,k]of[[26,.25,'#5cc6ff'],[11,.55,'#8ad8ff'],[4,1,'#fff']]){c.globalAlpha=a*(1-u*.5);c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.arc(cx,cy,r,0,TAU);c.stroke()}}
 requestAnimationFrame(ciz)};
const zemin=v=>{c.globalCompositeOperation='source-over';c.globalAlpha=1;const g=c.createRadialGradient(cx,cy,0,cx,cy,Math.max(W,H)*.75);g.addColorStop(0,v?`rgb(${8+14*v},${52+58*v},${140+90*v})`:'#083488');g.addColorStop(1,'#041640');c.fillStyle=g;c.fillRect(-20,-20,W+40,H+40)};
const bas=performance.now();document.fonts?.load?.('italic 800 40px "Exo 2"','Volki').catch(()=>{});c.setTransform(q,0,0,q,0,0);zemin(0);requestAnimationFrame(ciz);
// Sekme arka plandaysa kare çizilmez; takılıp kalmasın
setTimeout(()=>{if(!bitti&&!document.hidden)son()},6000);document.addEventListener('visibilitychange',()=>{if(document.hidden)son()},{once:true})};
