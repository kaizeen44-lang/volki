// Volki avatarı: fotoğraf kalitesinde ayı + derinlik haritası. Baş dönüşü, göz kırpma, nefes ve alev gölgelendiricide.
window.VolkiAyi=(cv,o,calm,on)=>{const g=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!g)return false;
const FS=`precision highp float;uniform sampler2D A,F,D,G;uniform vec2 r,l;uniform float t,e,b,z;uniform vec2 c;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float el(vec2 p,vec2 c,vec2 q){p=(p-c)/q;return dot(p,p);}
void main(){vec2 s=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y);vec2 p=(s-r*vec2(.5,1.))/z+c;vec2 S=vec2(625.,710.);
vec2 gu=vec2((s.x/r.x-.5)*min(1.,r.x/r.y*1.25)+.5,s.y/r.y);gu.x=(gu.x-.5)*.94+.5+l.x*.012;vec3 C=texture2D(G,gu).rgb;
vec2 q=p;float up=clamp((660.-q.y)/500.,0.,1.);q.y+=sin(t*1.5)*2.6*up*up;q.x+=sin(t*.75)*1.2*up;
vec2 m=vec2(l.x,-l.y)*vec2(26.,16.);vec2 u=q;for(int i=0;i<4;i++){float d=texture2D(D,clamp(u/S,.002,.998)).r;u=q-m*(d-.3);}
vec2 w=u;float bl=0.,ln=0.;if(b<.98){for(int i=0;i<2;i++){vec2 k=i==0?vec2(180.,361.):vec2(284.,361.);vec2 R=i==0?vec2(19.,16.):vec2(22.,17.);float d=el(u,k,R);float y=k.y-R.y+(1.-b)*2.*R.y;float I=smoothstep(1.1,.86,d)*smoothstep(y+1.5,y-1.,u.y);if(I>.01){w=mix(u,vec2(u.x,k.y-R.y-13.-(u.y-k.y)*.35),step(.01,I));bl=max(bl,I);}ln=max(ln,smoothstep(1.15,.9,d)*smoothstep(2.4,.6,abs(u.y-y)));}}
vec4 a=texture2D(A,clamp(u/S,.001,.999));if(u.x<0.||u.x>S.x||u.y<0.||u.y>S.y)a.a=0.;if(bl>0.)a.rgb=mix(a.rgb,texture2D(A,w/S).rgb*.88,bl);a.rgb*=1.-ln*.6*step(b,.98);
vec2 fp=q+vec2((n(vec2(q.x*.03,q.y*.028+t*2.3))-.5)*24.,(n(vec2(q.x*.02+9.,q.y*.02+t*2.9))-.35)*26.);vec2 fq=q+vec2((n(vec2(q.x*.05,q.y*.04+t*3.4))-.5)*18.,14.+18.*n(vec2(q.x*.03,t*1.6)));
float k=0.;if(q.x>2.&&q.x<S.x-40.&&q.y>2.&&q.y<S.y-4.)k=texture2D(F,clamp(fp/S,.002,.998)).r*.95+texture2D(F,clamp(fq/S,.002,.998)).r*.55;k*=.8+.3*sin(t*5.+q.x*.03)*sin(t*3.1)+e*.5;
float al=.5*smoothstep(250.,80.,abs(p.x-300.))*smoothstep(46.,8.,abs(p.y-668.));C*=1.-al*vec3(.62,.42,.2);
vec3 fc=mix(vec3(.05,.42,1.),vec3(.7,.97,1.),smoothstep(.25,1.,k));C=mix(C,fc,clamp(k*1.15,0.,1.)*.93);
if(a.a>.003){vec2 E=vec2(5.,0.);float dx=texture2D(D,(u+E.xy)/S).r-texture2D(D,(u-E.xy)/S).r,dy=texture2D(D,(u+E.yx)/S).r-texture2D(D,(u-E.yx)/S).r;vec3 c1=a.rgb;c1*=1.+clamp(dot(vec2(dx,dy),vec2(-l.x-.25,l.y+.2))*2.6,-.22,.26);
float bz=clamp((c1.b-max(c1.r*1.25,.12))*1.7,0.,1.)*smoothstep(.45,.9,c1.b);float pu=n(vec2(u.x*.03,u.y*.022+t*1.7));c1+=vec3(.08,.42,.75)*bz*(pu*pu*1.5+e*.5);
float ey=min(el(u,vec2(181.,362.),vec2(11.,11.)),el(u,vec2(285.,362.),vec2(12.,12.)));float gl=min(el(u,vec2(181.,362.),vec2(34.,28.)),el(u,vec2(285.,362.),vec2(36.,28.)));float P=.16+.1*sin(t*2.)+e*(.6+.4*sin(t*7.));c1+=vec3(.1,.55,1.)*(smoothstep(1.1,.2,ey)*P*b+exp(-gl*2.6)*P*.32*b);C=mix(C,c1,a.a);}
for(int i=0;i<9;i++){float f=float(i),v=.05+.05*h(vec2(f,3.));vec2 k=vec2(fract(h(vec2(f,1.))+sin(t*.3+f)*.05),1.-fract(h(vec2(f,2.))+t*v));vec2 d=(s/r-k)*r/r.x;C=mix(C,vec3(.8,.97,1.),smoothstep(.007,.0,length(d))*.8*sin(k.y*3.14));}
gl_FragColor=vec4(C,1.);}`;
const sh=(k,s)=>{const x=g.createShader(k);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(x));return x},p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));g.attachShader(p,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(p);g.useProgram(p);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const L=g.getAttribLocation(p,'a');g.enableVertexAttribArray(L);g.vertexAttribPointer(L,2,g.FLOAT,false,0,0);
const u={};for(const x of['r','l','t','e','b','z','c','A','F','D','G'])u[x]=g.getUniformLocation(p,x);
const tex=(i,s,n)=>new Promise((ok,no)=>{const m=new Image();m.onload=()=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,m);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);g.uniform1i(u[n],i);ok()};m.onerror=no;m.src=s});
let t=1,last=0,en=0,x=0,y=0,q=1.5,slow=0,cnt=0;
const fr=n=>{if(!calm||cnt<3)requestAnimationFrame(fr);if(n-last<31||!on())return;const dt=(n-last)/1000;last=n;cnt++;if(cnt>15&&dt<.4&&dt>.055&&q>.75&&++slow>10){q*=.78;slow=0}
const d=Math.min(q,devicePixelRatio||1),W=Math.round(cv.clientWidth*d),H=Math.round(cv.clientHeight*d);if(!W||!H)return;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;g.viewport(0,0,W,H)}
const s=Math.min(.06,dt);t+=s;en+=(o.e-en)*.1;x+=(o.tx-x)*.12;y+=(o.ty-y)*.12;const k=t%5.2,bl=k>4.95?Math.abs(1-(k-4.95)/.125):1;
g.uniform2f(u.r,W,H);g.uniform2f(u.l,x+Math.sin(t*.55)*.22*(1-Math.abs(x)),y+Math.sin(t*.4)*.08);g.uniform1f(u.t,t);g.uniform1f(u.e,en);g.uniform1f(u.b,Math.max(0,Math.min(1,bl)));g.uniform1f(u.z,Math.min(H/690,W/585));g.uniform2f(u.c,308,712);g.drawArrays(g.TRIANGLES,0,3)};
Promise.all([tex(0,'ayi.webp','A'),tex(1,'alev.webp','F'),tex(2,'derinlik.png','D'),tex(3,'gok.webp','G')]).then(()=>{requestAnimationFrame(fr);cv.classList.add('hazir')}).catch(()=>{});return true};
