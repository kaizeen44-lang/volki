// Yazım tahmini: klima sözlüğüne en yakın kelimeyi bulur. Hata kodunun anlamını değiştirecek tahmin yapmaz.
window.Duzelt=(()=>{
const F=s=>s.toLocaleLowerCase('tr').replace(/i̇/g,'i').replace(/[çğıöşüâî]/g,c=>({'ç':'c','ğ':'g','ı':'i','ö':'o','ş':'s','ü':'u','â':'a','î':'i'})[c]);
const HED=('Mitsubishi Heavy Electric Arçelik Hantech Altus Baymak salon kaset kanal ticari split duvar soğutmuyor soğutuyor soğutma ısıtmıyor ısıtıyor ısıtma ısıtmada çalışmıyor çalışıyor çalışıp açılmıyor açılıyor kapanıyor kapanmıyor damlatıyor damlatma damlıyor akıtıyor akıyor kaçırıyor geliyor buzlanıyor buzlanma buzlandı donuyor karlanıyor duruyor sigorta şalter attırıyor atıyor yapıyor yapmıyor çıkarıyor çıkıyor gürültü titreşim titriyor uğultu vınlıyor tıkırtı kokuyor kumanda üflemiyor üflüyor vermiyor veriyor serinletmiyor tepki enerji klima ünite kompresör filtre basınç kaçak sensör kondansatör ekran ekranda arıza kendine devreye girip dakika yanıyor yazıyor yaramadı düzelmedi ediyor merhaba teşekkür günaydın sıcak soğuk zayıf').split(' ').map(w=>({w,f:F(w)}));
const TAM=new Map(HED.map(h=>[h.f,h.w])),OLUMSUZ=/m[iu]yor$/;
const ALT={wrf:'VRF',vfr:'VRF',vrff:'VRF',wrv:'VRV',fvr:'VRF'};
// Doğru yazılmış ama sözlük kelimesine benzeyen kelimeler: bunlara dokunma
const GEC=new Set(F('elektrik kalan kalma balon solun duyar sayın sağlam bakıyor yazıyor oluyor ediyor gidiyor kalıyor dönüyor dönmüyor basıyor basmıyor çekiyor çekmiyor tutuyor tutmuyor alıyor almıyor bitiyor biliyor istiyor yanmıyor yazmıyor olmuyor gelmiyor çıkmıyor değişiyor artıyor düşüyor yükseliyor ısınıyor ısınmıyor soğuyor soğumuyor durmuyor damlamıyor akmıyor kokmuyor atmıyor görünüyor diyor bekliyor kasa kalın kapak kapalı açık hala bile sonra önce dışarı içeri ariston vestel daikin samsung bosch beko siemens toshiba fujitsu gree midea hitachi panasonic general kombi tekrar sürekli hemen normal kanat kanatlar salonda duvarda arada').split(' '));
let hazir=false;const doldur=()=>{hazir=true;const ek=s=>{for(const x of F(String(s||'')).match(/[a-z]{4,}/g)||[])GEC.add(x)};for(const y of window.YEREL||[]){ek(y.b+' '+y.c+' '+y.s);y.a.forEach(q=>ek(q[0]))}for(const d of window.VERI?.D||[]){ek(d.m);ek(d.x)}};
const K={};['qwertyuiopgu','asdfghjklsi','zxcvbnmoc'].forEach((r,y)=>[...r].forEach((c,x)=>{(K[c]??=[]).push([x+y*.4,y])}));
const BENZ=new Set(['ck','kc','vw','wv','qk','kq','iy','yi','sz','zs','db','bd','pb','bp','td','dt','ae','ea']);
const deg=(a,b)=>a===b?0:BENZ.has(a+b)||(K[a]||[]).some(p=>(K[b]||[]).some(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<1.3))?.7:1;
function uzak(a,b){const n=a.length,m=b.length,d=Array.from({length:n+1},()=>new Array(m+1).fill(0));for(let i=1;i<=n;i++)d[i][0]=i;for(let j=1;j<=m;j++)d[0][j]=j*.8;
 for(let i=1;i<=n;i++)for(let j=1;j<=m;j++){d[i][j]=Math.min(d[i-1][j]+(a[i-1]===a[i-2]?.4:1),d[i][j-1]+.8,d[i-1][j-1]+deg(a[i-1],b[j-1]));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+.8)}return d[n][m]}
const sinir=n=>n<5?.8:n<6?1:n<9?1.7:2.5;
function yakin(f,en=9){if(f.length<4)return'';const L=HED.map(h=>({w:h.w,f:h.f,u:Math.abs(h.f.length-f.length)>3?9:uzak(f,h.f)-(OLUMSUZ.test(h.f)?.25:0)})).sort((a,b)=>a.u-b.u),x=L[0];
 if(x.u>Math.min(en,sinir(f.length))||(x.f[0]!==f[0]&&x.u>.9)||(L[1].u-x.u<.05))return'';return x.w}
const ONEK=['su','ses','hiç','buz','gaz','LG','Mitsubishi','Arçelik','Hantech','Altus','Baymak'];
// Dönen değer: {m: düzeltilmiş metin, d: [[yazılan, tahmin], ...]}. Yalnızca Türkçe harf farkı varsa bildirilmez.
return a=>{if(!hazir)doldur();const d=[],bil=(x,y)=>{if(F(x)!==F(y)&&!d.some(q=>q[0]===x))d.push([x,y])};
 // "CH 05", "e-40" gibi ayrık kodları birleştir; kodun içindeki O ve I harflerini rakam say
 let s=a.replace(/(^|[\s(“"])(ch|[efpu])[ \-]+(\d[\do]{0,2})(?![\p{L}\d])/giu,(_,o,h,r)=>o+h.toUpperCase()+r);
 const var_=new Set((window.VERI?.D||[]).map(x=>String(x.c).toUpperCase()));
 s=s.replace(/(?<![\p{L}\d])(CH|[EFPU])([\dOIl]{1,3})(?![\p{L}\d])/giu,(t,h,r)=>{const u=t.toUpperCase();if(var_.has(u)||!/\d/.test(r)||!/[oil]/i.test(r))return t;const y=h.toUpperCase()+r.replace(/o/gi,'0').replace(/[il]/gi,'1');d.push([t,y]);return y});
 let P=s.split(/(\p{L}+)/u);// tek sıralılar kelime
 for(let i=1;i<P.length;i+=2){const w=P[i],f=F(w);
  if(TAM.has(f)){P[i]=TAM.get(f);continue}
  if(ALT[f]){bil(w,ALT[f]);P[i]=ALT[f];continue}
  if(/\d$/.test(P[i-1])||/^\d/.test(P[i+1]||''))continue;
  // "çalış mıyor", "mitsu bishi"
  if(i+2<P.length&&/^ +$/.test(P[i+1])){const b=F(P[i+2]),t=TAM.get(f+b)||(!TAM.has(b)&&!GEC.has(b)&&!GEC.has(f)&&b.length>2?yakin(f+b,.9):'');if(t){bil(w+P[i+1]+P[i+2],t);P.splice(i,3,t);continue}}
  const on=HED.find(h=>h.f.length>4&&f.startsWith(h.f));if(on){P[i]=on.w+w.slice(on.w.length);continue}
  if(f.length<4||GEC.has(f))continue;
  const o=ONEK.find(p=>f.startsWith(F(p))&&f.length-p.length>3&&(TAM.has(f.slice(p.length))||yakin(f.slice(p.length),.9)));
  const t=o?`${o} ${TAM.get(f.slice(o.length))||yakin(f.slice(o.length),.9)}`:yakin(f);if(t){bil(w,t);P[i]=t}}
 let m=P.join('').replace(/mitsubishi\s+(elektr?i?k|elektirik|elektirk|elektrk|elektric|electrik|electirc)(?!\p{L})/iu,(t,e)=>{if(F(e)!=='elektrik')d.push([e,'Electric']);return'Mitsubishi Electric'});
 return{m,d}}})();
