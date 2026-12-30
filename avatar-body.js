/* The little 3D Akshaya: builds the figure and moves it. avatar.js decides where she walks and what she says. */
import * as T from './vendor/three.module.min.js';
const SK='#B9835E',HR='#22130E',GOLD='#D9A93F',NV='#14213D',WINE='#6B0F1A';
const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.72,...o});
const put=(p,g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o};
const grp=(p,x=0,y=0,z=0)=>{const o=new T.Group;o.position.set(x,y,z);p.add(o);return o};
const smooth=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const tex=(w,h,draw,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t};
const gingham=(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='rgba(88,140,190,.55)';x.fillRect(0,0,w/2,h);x.fillRect(0,0,w,h/2)};
/* a lock of hair: a tapered tube along a curve */
function lock(pts,r,end=.25,flat=.75){const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))),N=30,S=9,f=c.computeFrenetFrames(N),pos=[],ix=[];
 for(let i=0;i<=N;i++){const t=i/N,p=c.getPointAt(t),q=r*(smooth(0,.34,t)*.72+.28)*(1-(1-end)*smooth(.45,1,t));for(let j=0;j<S;j++){const a=j/S*Math.PI*2,n=f.normals[i],b=f.binormals[i],u=Math.cos(a)*q,v=Math.sin(a)*q*flat;pos.push(p.x+n.x*u+b.x*v,p.y+n.y*u+b.y*v,p.z+n.z*u+b.z*v)}}
 for(let i=0;i<N;i++)for(let j=0;j<S;j++){const a=i*S+j,b=i*S+(j+1)%S;ix.push(a,b,a+S,b,b+S,a+S)}
 const e=c.getPointAt(1);pos.push(e.x,e.y-r*end*.8,e.z);const k=pos.length/3-1;for(let j=0;j<S;j++)ix.push(N*S+j,N*S+(j+1)%S,k);
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();return g}
function faceArt(x,mood){const W=620,H=512;x.clearRect(0,0,W,H);
 const blush=(cx)=>{const g=x.createRadialGradient(cx,318,4,cx,318,54);g.addColorStop(0,'rgba(196,72,72,.36)');g.addColorStop(1,'rgba(196,72,72,0)');x.fillStyle=g;x.fillRect(cx-60,258,120,120)};blush(160);blush(460);
 x.lineCap='round';x.lineJoin='round';
 for(const s of[-1,1]){const cx=310+s*100,cy=236;x.save();x.translate(cx,cy);x.scale(1.16,1.16);x.translate(-cx,-cy);
  x.strokeStyle='#241410';x.lineWidth=11;x.beginPath();x.moveTo(cx-s*46,cy-76);x.quadraticCurveTo(cx+s*10,cy-104,cx+s*58,cy-72);x.stroke();
  if(mood==='blink'||mood==='happy'){x.strokeStyle='#160B08';x.lineWidth=13;x.beginPath();if(mood==='happy'){x.moveTo(cx-44,cy+12);x.quadraticCurveTo(cx,cy-44,cx+44,cy+12)}else{x.moveTo(cx-46,cy+4);x.quadraticCurveTo(cx,cy+30,cx+46,cy+4)}x.stroke();x.restore();continue}
  x.save();x.beginPath();x.moveTo(cx-s*46,cy+16);x.bezierCurveTo(cx-s*34,cy-52,cx+s*36,cy-56,cx+s*52,cy-8);x.bezierCurveTo(cx+s*38,cy+46,cx-s*28,cy+50,cx-s*46,cy+16);x.closePath();x.fillStyle='#fff';x.fill();x.clip();
  const g=x.createRadialGradient(cx,cy+8,4,cx,cy,42);g.addColorStop(0,'#7A4424');g.addColorStop(.62,'#3B1D10');g.addColorStop(1,'#1D0D07');x.fillStyle=g;x.beginPath();x.ellipse(cx,cy-2,34,42,0,0,7);x.fill();
  x.fillStyle='#0D0504';x.beginPath();x.ellipse(cx,cy-4,16,21,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx+12,cy-20,11,0,7);x.fill();x.globalAlpha=.7;x.beginPath();x.arc(cx-12,cy+16,6,0,7);x.fill();x.restore();
  x.strokeStyle='#160B08';x.lineWidth=12;x.beginPath();x.moveTo(cx-s*48,cy+14);x.bezierCurveTo(cx-s*36,cy-54,cx+s*36,cy-58,cx+s*54,cy-10);x.lineTo(cx+s*70,cy-30);x.stroke();x.restore()}
 x.strokeStyle='rgba(110,58,36,.65)';x.lineWidth=7;x.beginPath();x.moveTo(296,312);x.quadraticCurveTo(310,324,325,311);x.stroke();
 if(mood==='talk'||mood==='happy'){x.fillStyle='#7A1F28';x.beginPath();x.moveTo(262,356);x.quadraticCurveTo(310,372,358,356);x.quadraticCurveTo(348,414,310,415);x.quadraticCurveTo(272,414,262,356);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(272,361);x.quadraticCurveTo(310,374,348,361);x.quadraticCurveTo(342,378,310,380);x.quadraticCurveTo(278,378,272,361);x.fill();x.strokeStyle='#A8434B';x.lineWidth=6;x.beginPath();x.moveTo(262,356);x.quadraticCurveTo(310,372,358,356);x.stroke()}
 else{x.strokeStyle='#9B3640';x.lineWidth=10;x.beginPath();x.moveTo(264,360);x.quadraticCurveTo(310,396,356,360);x.stroke()}}
/* ---------- clothes ---------- */
/* A look is {top, pants, bag, glasses}. LOOKS are the full outfits in the dress-up game. */
export const LOOKS=[
{id:'knit',name:'Black knit and glasses',top:'knit',pants:'black',bag:'tote',glasses:true},
{id:'blouse',name:'White blouse and gray trousers',top:'blouse',pants:'gray',bag:'tote',glasses:false},
{id:'cardi',name:'Cardigan and burgundy trousers',top:'cardi',pants:'wine',bag:'brown',glasses:false}];
export const LEHENGA={id:'lehenga',name:'Green lehenga',top:'lehenga',pants:null,bag:null,glasses:false};
const front=t=>{t.offset.x=.5;return t};
/* torso art: a V neck at the front, with a shirt or skin inside it */
const torso=(base,inside,o={})=>front(tex(768,512,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);if(o.rib){x.fillStyle=o.rib;for(let i=0;i<w;i+=8)x.fillRect(i,0,2,h)}
 const c=w/2,b=o.deep||330,s=o.wide||92;x.fillStyle=inside;x.beginPath();x.moveTo(c-s,-4);x.lineTo(c,b);x.lineTo(c+s,-4);x.fill();if(o.edge){x.strokeStyle=o.edge;x.lineWidth=9;x.beginPath();x.moveTo(c-s,-4);x.lineTo(c,b);x.lineTo(c+s,-4);x.stroke()}
 if(o.shirt){x.fillStyle=o.skin;x.beginPath();x.moveTo(c-34,-4);x.lineTo(c,150);x.lineTo(c+34,-4);x.fill();x.strokeStyle='#D8D4CB';x.lineWidth=3;x.beginPath();x.moveTo(c,150);x.lineTo(c,b);x.stroke()}
 if(o.seam){x.strokeStyle=o.seam;x.lineWidth=4;x.beginPath();x.moveTo(c,b);x.lineTo(c,h);x.stroke()}}));
export function build(look=LOOKS[2]){
 const root=new T.Group,body=grp(root),skin=M(SK,{roughness:.62}),hair=M(HR,{roughness:.5}),gold=M(GOLD,{metalness:.75,roughness:.28}),silver=M('#C9CED6',{metalness:.8,roughness:.25}),white=M('#FBFAF6'),black=M('#16161A',{roughness:.5});
 const parts={top:[],pants:[],bag:[],glasses:[]},P=(k,m)=>{parts[k].push(m);return m};
 const dress=look.top==='lehenga',top=look.top,HIP=1.14;
 const leh=dress&&M('#fff',{map:tex(256,256,(x,w,h)=>{x.fillStyle='#12432F';x.fillRect(0,0,w,h);for(let i=0;i<9;i++){const cx=(i%3)*85+42,cy=(i/3|0)*85+42;x.fillStyle=['#F0D9C8','#E59AA6','#F4E3B0'][i%3];for(let k=0;k<5;k++){x.beginPath();x.ellipse(cx+Math.cos(k*1.257)*11,cy+Math.sin(k*1.257)*11,9,6,k*1.257,0,7);x.fill()}x.fillStyle='#D9A93F';x.beginPath();x.arc(cx,cy,5,0,7);x.fill()}},3,1.6)});
 const pant=M({black:'#1D1D22',gray:'#55585E',wine:'#561B26'}[look.pants]||'#222',{roughness:.82}),knitC='#1B1B20',cardC='#A39484';
 /* legs: wide trousers that nearly cover the shoes */
 const legs=[-1,1].map(s=>{const h=grp(body,s*.17,HIP,0);if(!dress)P('pants',put(h,new T.CylinderGeometry(.18,.205,.6,24),pant,0,-.28,0));else put(h,new T.CylinderGeometry(.1,.09,.56,14),skin,0,-.28,0);
  const k=grp(h,0,-.55,0);if(!dress)P('pants',put(k,new T.CylinderGeometry(.205,.268,.5,26),pant,0,-.23,0));else put(k,new T.CylinderGeometry(.09,.08,.44,14),skin,0,-.2,0);
  if(look.pants==='gray'){const f=P('pants',put(k,new T.SphereGeometry(.13,18,14),skin,0,-.5,.12));f.scale.set(.85,.5,1.6);const so=P('pants',put(k,new T.SphereGeometry(.14,18,14),black,0,-.545,.12));so.scale.set(.9,.22,1.62);const st=P('pants',put(k,new T.TorusGeometry(.105,.02,8,24,Math.PI),black,0,-.51,.2));st.rotation.x=-.15}
  else{const sh=P('pants',put(k,new T.SphereGeometry(.17,20,14),dress?gold:black,0,-.5,.11));sh.scale.set(.82,.5,1.45)}return{h,k}});
 /* torso */
 const L=pts=>new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),40);
 const chest=grp(body,0,HIP-.06,0),up=grp(chest);
 if(dress){put(chest,L([[.68,-.94],[.7,-.92],[.6,-.6],[.45,-.24],[.33,0],[.29,.1],[.02,.12]]),leh);const b=put(chest,new T.TorusGeometry(.695,.035,10,48),gold,0,-.91,0);b.rotation.x=Math.PI/2;const w=put(chest,new T.TorusGeometry(.3,.03,10,36),gold,0,.09,0);w.rotation.x=Math.PI/2}
 else{P('pants',put(chest,L([[.02,-.06],[.33,-.04],[.348,.06],[.325,.17]]),pant)).scale.z=.84;if(look.pants!=='wine'){const m=look.pants==='gray'?silver:gold,b=P('pants',put(chest,new T.TorusGeometry(.325,.032,8,44),black,0,.165,0));b.rotation.x=Math.PI/2;b.scale.set(1,.86,1.25);const q=grp(chest,0,.165,.3);for(const[x,y,w,h]of[[0,.036,.13,.016],[0,-.036,.13,.016],[-.058,0,.016,.08],[.058,0,.016,.08]])P('pants',put(q,new T.BoxGeometry(w,h,.02),m,x,y,0))}}
 const map=top==='knit'?torso(knitC,'#FBFAF6',{shirt:1,skin:SK,rib:'#24242A'}):top==='cardi'?torso(cardC,'#FBFAF6',{shirt:1,skin:SK,deep:300,rib:'#998A7A',seam:'#83766A'}):top==='blouse'?torso('#FBFAF6',SK,{deep:250,wide:62,seam:'#DAD6CD',edge:'#E8E4DB'}):null;
 const cloth=dress?leh:M('#fff',{map,roughness:.86});
 const bodyL=top==='cardi'?[[.352,.07],[.335,.2],[.335,.4],[.355,.55],[.315,.68],[.17,.75],[.1,.76]]:top==='blouse'?[[.33,.17],[.345,.25],[.335,.42],[.35,.56],[.31,.68],[.17,.75],[.1,.76]]:[[.338,.12],[.31,.26],[.325,.42],[.35,.56],[.31,.68],[.17,.75],[.1,.76]];
 const t=P('top',put(up,L(bodyL),cloth));t.scale.z=.84;
 if(top==='cardi'){const hem=P('top',put(up,L([[.385,-.01],[.372,.09]]),white));hem.scale.z=.88;const rb=P('top',put(up,new T.TorusGeometry(.345,.028,8,44),M('#93857A',{roughness:.9}),0,.095,0));rb.rotation.x=Math.PI/2;rb.scale.y=.86;for(let i=0;i<4;i++)P('top',put(up,new T.SphereGeometry(.02,10,10),M('#3A2A22'),.012,.15+i*.085,.293+(i>2?.006:0)))}
 if(top==='knit'||top==='cardi')for(const s of[-1,1]){const g=new T.BoxGeometry(.21,.035,.14);const c=P('top',put(up,g,white,s*.11,.755,.165));c.rotation.set(.8,s*-.35,s*-.45)}
 if(top==='blouse')for(const s of[-1,1]){const c=P('top',put(up,new T.BoxGeometry(.055,.025,.2),white,s*.085,.725,.2));c.rotation.set(1.0,0,s*.38)}
 put(up,new T.CylinderGeometry(.115,.13,.2,18),skin,0,.8,0);
 const nk=put(up,new T.TorusGeometry(.17,.011,8,40),gold,0,.755,.045);nk.rotation.x=1.95;put(up,new T.SphereGeometry(dress?.045:.024,12,12),gold,0,.67,.305);
 /* arms */
 const sl=dress?leh:M(top==='knit'?knitC:top==='cardi'?cardC:'#FBFAF6',{roughness:.86});
 const arms=[-1,1].map(s=>{const a=grp(up,s*.355,.6,0),n=top==='cardi',short=dress||top==='blouse';
  if(top==='blouse'){const c=P('top',put(a,new T.SphereGeometry(.15,18,14,0,7,0,1.75),sl,0,-.01,0));c.scale.set(1,.98,1);put(a,new T.CylinderGeometry(.09,.08,.36,16),skin,0,-.18,0)}
  else{const q=P('top',put(a,new T.SphereGeometry(.135,18,14),sl));void q;const u=dress?.2:.36;P('top',put(a,new T.CylinderGeometry(.125,.115,u,16),sl,0,-u/2,0));if(dress)put(a,new T.CylinderGeometry(.085,.08,.2,14),skin,0,-.28,0)}
  const e=grp(a,0,-.36,0),el=put(e,new T.SphereGeometry(short?.082:.112,14,12),short?skin:sl);if(!short)P('top',el);
  if(top==='knit'){const c=P('top',put(e,new T.CylinderGeometry(.13,.125,.1,18),white,0,-.03,0));c.rotation.z=s*.06}
  if(n){P('top',put(e,new T.CylinderGeometry(.112,.1,.26,16),sl,0,-.13,0));P('top',put(e,new T.CylinderGeometry(.108,.112,.07,18),white,0,-.285,0))}
  put(e,new T.CylinderGeometry(.075,.068,.32,14),skin,0,-.18,0);
  const ring=(m,y,r=.082,w=.012)=>{const b=put(e,new T.TorusGeometry(r,w,8,24),m,0,y,0);b.rotation.x=Math.PI/2;return b};
  if(dress)for(let i=0;i<4;i++)ring(gold,-.3+i*.035);else if(s<0&&top!=='cardi')ring(top==='blouse'?silver:gold,-.31);else if(s>0){const w=ring(black,n?-.335:-.31,.08,.017);void w;put(e,new T.CylinderGeometry(.036,.036,.02,16),top==='blouse'?silver:gold,0,n?-.335:-.31,.088).rotation.x=Math.PI/2}
  const h=put(e,new T.SphereGeometry(.1,16,14),skin,0,-.42,0);h.scale.set(.8,1.1,.6);put(e,new T.CapsuleGeometry(.028,.06,4,8),skin,s*-.075,-.4,.035).rotation.z=s*-.6;return{a,e}});
 /* bag on her right shoulder */
 const bag=grp(up,-.53,.02,.02);if(look.bag){bag.rotation.y=.5;const tote=look.bag==='tote',m=M(tote?'#1A1A1E':'#3B2219',{roughness:.38}),w=tote?.2:.16,h=tote?.5:.32,d=tote?.52:.46;
  const g=new T.BoxGeometry(w,h,d,4,4,4),q=g.attributes.position;for(let i=0;i<q.count;i++){const y=q.getY(i)/h+.5,k=tote?1-.16*y:1-.08*y;q.setXYZ(i,q.getX(i)*(tote?1-.45*y:1-.2*y),q.getY(i),q.getZ(i)*k)}g.computeVertexNormals();P('bag',put(bag,g,m,-.06,tote?-.12:-.02,0));
  if(tote)for(const z of[-.1,.1])P('bag',put(bag,lock([[-.06,.1,z],[-.03,.36,z*.9],[.1,.6,z*.7],[.2,.67,z*.4],[.24,.6,0]],.02,1,1),m));else{P('bag',put(bag,lock([[-.05,.12,.17],[.02,.42,.13],[.16,.67,.04],[.12,.5,-.12],[-.05,.12,-.17]],.024,1,1),m));P('bag',put(bag,new T.BoxGeometry(.02,.1,.07),gold,-.15,.02,.02));P('bag',put(bag,new T.BoxGeometry(.12,.05,.02),gold,-.06,.02,.235))}
  if(tote)P('bag',put(bag,new T.BoxGeometry(.1,.03,.02),silver,-.06,.05,.245))}
 /* head */
 const neck=grp(up,0,.86,0),head=grp(neck,0,.56,.02),R=.62;
 const shape=g=>{const a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),d=smooth(.12,-.62,y);a.setXYZ(i,x*(1-.2*d),y*(1.02+.07*d),z*(.95-.05*d)+.04*d)}g.computeVertexNormals();return g};put(head,shape(new T.SphereGeometry(R,56,44)),skin);
 const cv=document.createElement('canvas');cv.width=620;cv.height=512;const fx=cv.getContext('2d'),ft=new T.CanvasTexture(cv);ft.colorSpace=T.SRGBColorSpace;ft.anisotropy=4;
 put(head,shape(new T.SphereGeometry(R*1.01,44,34,Math.PI*.5-.98,1.96,Math.PI*.29,Math.PI*.5)),new T.MeshStandardMaterial({map:ft,transparent:true,roughness:.6,depthWrite:false}));
 put(head,new T.SphereGeometry(.045,14,12),skin,0,-.095,.6);
 const cap=new T.SphereGeometry(R*1.09,56,44),p=cap.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const part=Math.abs(x-.05),line=.40-part*.62,f=smooth(.02,.2,z)*smooth(line+.05,line-.08,y);const k=1-.2*f+(z<.1?.02*Math.sin(y*14+x*4):0);p.setXYZ(i,x*k,y*k*1.01,z*k)}cap.computeVertexNormals();put(head,cap,hair,0,.02,-.015);
 const tail=grp(head,0,-.12,-.2),bg=new T.SphereGeometry(1,40,36),q=bg.attributes.position;for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),w=1+.05*Math.sin(y*11+x*5);q.setXYZ(i,x*.67*w,y*.98-.32,z*.36*w)}bg.computeVertexNormals();put(tail,bg,hair);
 const locks=[];for(const s of[-1,1]){const o=s<0?-.02:.1,G=grp(head);locks.push(G);
  for(const[l,r]of[[[[o,.6,.16],[s*.33,.53,.37],[s*.57,.2,.36],[s*.655,-.18,.3],[s*.57,-.52,.34],[s*.66,-.86,.3],[s*.56,-1.16,.33]],.135],[[[s*.1,.6,.0],[s*.42,.46,.2],[s*.64,.08,.16],[s*.71,-.32,.12],[s*.65,-.68,.2],[s*.72,-1.0,.14],[s*.62,-1.26,.2]],.16],[[[s*.16,.56,-.12],[s*.46,.4,-.05],[s*.66,0,-.08],[s*.68,-.44,-.1],[s*.74,-.8,-.06],[s*.62,-1.2,-.05]],.18]])put(G,lock(l,r),hair);
  const ear=grp(head,s*.6,-.2,.2);put(ear,new T.SphereGeometry(.035,12,10),gold);if(dress){put(ear,new T.CylinderGeometry(.02,.075,.08,16),gold,0,-.08,0);put(ear,new T.SphereGeometry(.022,8,8),gold,0,-.14,0)}else{const r=put(ear,new T.TorusGeometry(.06,.012,8,24),gold,0,-.08,0);r.rotation.y=.5}ear.position.set(s*.56,-.24,.36)}
 if(dress){const m=put(head,new T.SphereGeometry(.045,14,12),gold,.05,.42,.52);m.scale.z=.5;put(head,lock([[.05,.7,.12],[.05,.62,.36],[.05,.47,.5]],.012,1,1),gold)}
 if(look.glasses){const m=M('#1C2333',{roughness:.3});for(const s of[-1,1]){const g=P('glasses',put(head,new T.TorusGeometry(.142,.0165,10,40),m,s*.2,-.035,.625));g.scale.y=.8;g.rotation.y=s*.24;P('glasses',put(head,lock([[s*.335,-.02,.585],[s*.47,-.015,.47],[s*.6,-.03,.2]],.014,1,1),m))}P('glasses',put(head,new T.CylinderGeometry(.013,.013,.1,8),m,0,-.02,.655)).rotation.z=Math.PI/2}
 let mood='';const face=m=>{if(m!==mood){mood=m;faceArt(fx,m);ft.needsUpdate=true}};face('smile');
 return{root,body,legs,arms,neck,head,tail,locks,chest,up,face,parts,look}}
const toss=r=>r.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){o.material.map&&o.material.map.dispose();o.material.dispose()}});
export function stage(canvas,look){const r=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});r.outputColorSpace=T.SRGBColorSpace;const s=new T.Scene,c=new T.PerspectiveCamera(23,1,.1,50);
 const view=(y=1.56,d=10.2,h=1.5,x=0)=>{c.position.set(x,y+h,d);c.lookAt(x,y,0)};view();
 s.add(new T.HemisphereLight('#FFF6EC','#8A93B5',2.1));const d=new T.DirectionalLight('#FFF1DE',2.3);d.position.set(3,5,6);s.add(d);const b=new T.DirectionalLight('#BFD8FF',1.2);b.position.set(-4,4,-4);s.add(b);
 const S={a:null,wear(l){if(S.a){s.remove(S.a.root);toss(S.a.root)}S.a=build(l);s.add(S.a.root)},size(w,h,k){S.w=w;S.h=h;S.k=k;r.setPixelRatio(k);r.setSize(w,h,false);c.aspect=w/h;c.updateProjectionMatrix()},draw(){r.render(s,c)},
  /* a picture of a whole look, or of one piece of it */
  shot(l,part,w=150,h=190){const keep=[S.w,S.h,S.k],old=S.a;s.remove(old.root);const a=build(l);s.add(a.root);pose(a,{walk:0,phase:0,wave:0,yaw:part==='bag'?.95:.12,lookX:0,lookY:0,t:1});if(part){a.root.traverse(o=>{if(o.isMesh)o.visible=a.parts[part].includes(o)});view(...{top:[1.62,3.7,.4],pants:[.68,5.0,.5],bag:[l.bag==='tote'?1.27:1.36,3.3,.3,-.3],glasses:[2.46,2.6,.05]}[part])}S.size(w,h,2);S.draw();const u=canvas.toDataURL();s.remove(a.root);toss(a.root);s.add(old.root);view();S.size(...keep);return u},
  end(){toss(S.a.root);r.dispose();r.forceContextLoss()}};S.wear(look);return S}
/* state.sit: sitting on a ledge, kicking her feet. */
/* pose(a, state): state has walk 0..1, phase, wave 0..1, yaw, lookX, lookY, lift 0..1, t */
export function pose(a,o){const w=o.walk,s=Math.sin(o.phase),t=o.t,lift=o.lift||0;a.root.rotation.y=o.yaw;a.body.position.y=Math.abs(Math.cos(o.phase))*.06*w+Math.sin(t*2)*.008;a.body.rotation.z=s*.035*w+(lift?Math.sin(t*9)*.09*lift:0);
 a.legs.forEach((l,i)=>{const k=i?1:-1;l.h.rotation.x=s*k*.62*w+Math.sin(t*11+i*3)*.6*lift;l.k.rotation.x=Math.max(0,-Math.cos(o.phase)*k)*.8*w+.35*lift});
 a.arms.forEach((m,i)=>{const k=i?1:-1;const bg=!i&&a.look.bag;m.a.rotation.set(-s*k*(bg?.3:.55)*w-(bg?-.02:.05),0,k*(.16+(bg?.1:0)+.02*Math.sin(t*2))+k*1.5*lift);m.e.rotation.set(-.22-.3*w,0,0)});
 if(o.sit){a.body.position.y=0;a.legs.forEach((l,i)=>{const k=Math.sin(t*4.4+(i?Math.PI:0));l.h.rotation.x=-1.32-.05*k;l.k.rotation.x=1.2-.62*k});a.body.rotation.z=Math.sin(t*2.2)*.025;if(!o.wave)a.arms.forEach((m,i)=>{m.a.rotation.set(.12,0,(i?1:-1)*.42);m.e.rotation.set(-.1,0,0)})}
 if(o.wave>0){const m=a.arms[1],q=o.wave;m.a.rotation.z=m.a.rotation.z*(1-q)+q*1.86;m.a.position.z=.1*q;m.a.rotation.x*=1-q;m.e.rotation.x*=1-q;m.e.rotation.z=q*(.62+.34*Math.sin(t*9))}else a.arms[1].e.rotation.z=0;
 /* hold: one arm out to the side, a hand around the strap. up: the same arm lifting it off the hook */
 const q=Math.max(o.hold||0,o.up||0);if(q>.01){const m=a.arms[1],n=a.arms[0],g=(v,p,to)=>{v[p]+=(to-v[p])*q};g(m.a.rotation,'x',-.12);g(m.a.rotation,'z',1.5+.45*(o.up||0)+.02*Math.sin(t*2));g(m.e.rotation,'x',0);g(m.e.rotation,'z',.12);g(n.a.rotation,'z',-.3)}
 a.neck.rotation.set(-o.lookY,o.lookX,s*.03*w+(o.tilt||0));const h=s*.05*w+Math.sin(t*1.6)*.012;a.tail.rotation.set(.05*w+o.lookY*.7,0,h);a.locks.forEach((l,i)=>l.rotation.set(o.lookY*.45,0,h*.5))}
