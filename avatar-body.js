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
export function build(outfit='work'){
 const root=new T.Group,body=grp(root),skin=M(SK,{roughness:.62}),hair=M(HR,{roughness:.5}),gold=M(GOLD,{metalness:.75,roughness:.28}),dress=outfit==='lehenga';
 const cloth=dress?M('#fff',{map:tex(256,256,(x,w,h)=>{x.fillStyle='#12432F';x.fillRect(0,0,w,h);for(let i=0;i<9;i++){const cx=(i%3)*85+42,cy=(i/3|0)*85+42;x.fillStyle=['#F0D9C8','#E59AA6','#F4E3B0'][i%3];for(let k=0;k<5;k++){x.beginPath();x.ellipse(cx+Math.cos(k*1.257)*11,cy+Math.sin(k*1.257)*11,9,6,k*1.257,0,7);x.fill()}x.fillStyle='#D9A93F';x.beginPath();x.arc(cx,cy,5,0,7);x.fill()}},3,1.6)}):M('#fff',{map:tex(64,64,gingham,7,5)});
 const sleeve=dress?cloth:M('#fff',{map:tex(64,64,gingham,3.4,3)}),navy=M(NV),wine=M(WINE,{roughness:.4});
 /* legs */
 const legs=[-1,1].map(s=>{const h=grp(body,s*.17,.98,0);if(!dress){const g=new T.CylinderGeometry(.165,.2,.52,20);put(h,g,navy,0,-.24,0)}else put(h,new T.CylinderGeometry(.1,.09,.5,14),skin,0,-.24,0);
  const k=grp(h,0,-.48,0);if(!dress)put(k,new T.CylinderGeometry(.2,.215,.36,20),navy,0,-.15,0);else put(k,new T.CylinderGeometry(.09,.08,.36,14),skin,0,-.15,0);
  const sh=put(k,new T.SphereGeometry(.17,20,14),dress?gold:wine,0,-.4,.09);sh.scale.set(.86,.56,1.4);return{h,k}});
 /* torso */
 const L=pts=>new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),36);
 const chest=grp(body,0,.92,0),up=grp(chest);
 if(dress){put(chest,L([[.66,-.78],[.68,-.76],[.58,-.48],[.44,-.2],[.33,0],[.29,.1],[.02,.12]]),cloth);const b=put(chest,new T.TorusGeometry(.675,.035,10,48),gold,0,-.75,0);b.rotation.x=Math.PI/2;const w=put(chest,new T.TorusGeometry(.3,.03,10,36),gold,0,.09,0);w.rotation.x=Math.PI/2}
 else put(chest,L([[.02,-.04],[.31,-.02],[.345,.08],[.33,.16]]),navy);
 const t=put(up,L([[.335,.08],[.31,.24],[.325,.42],[.35,.56],[.31,.68],[.17,.75],[.1,.76]]),cloth);t.scale.z=.82;
 if(!dress){const wh=M('#fff');for(const s of[-1,1]){const c=put(up,new T.BoxGeometry(.2,.035,.13),wh,s*.1,.755,.17);c.rotation.set(.75,s*-.35,s*-.42)}put(up,new T.BoxGeometry(.055,.52,.02),wh,0,.4,.288).rotation.x=.04;for(let i=0;i<4;i++)put(up,new T.SphereGeometry(.017,8,8),navy,0,.22+i*.12,.302+(i===2?.006:0))}
 put(up,new T.CylinderGeometry(.115,.13,.2,18),skin,0,.8,0);
 const nk=put(up,new T.TorusGeometry(.17,.013,8,40),gold,0,.755,.045);nk.rotation.x=1.95;put(up,new T.SphereGeometry(dress?.045:.03,12,12),gold,0,.665,.3);
 /* arms */
 const arms=[-1,1].map(s=>{const a=grp(up,s*.35,.6,0);put(a,new T.SphereGeometry(.135,18,14),sleeve);const u=dress?.2:.36;put(a,new T.CylinderGeometry(.125,.115,u,16),sleeve,0,-u/2,0);if(dress)put(a,new T.CylinderGeometry(.085,.08,.2,14),skin,0,-.28,0);
  const e=grp(a,0,-.36,0);put(e,new T.SphereGeometry(dress?.082:.112,14,12),dress?skin:sleeve);if(!dress){put(e,new T.CylinderGeometry(.112,.105,.13,16),sleeve,0,-.07,0);put(e,new T.CylinderGeometry(.118,.118,.06,16),M('#fff'),0,-.14,0)}
  put(e,new T.CylinderGeometry(.075,.068,.32,14),skin,0,-.18,0);for(let i=0;i<(dress?4:1);i++){const b=put(e,new T.TorusGeometry(.085,.012,8,24),gold,0,-.3+i*.035,0);b.rotation.x=Math.PI/2}
  const h=put(e,new T.SphereGeometry(.1,16,14),skin,0,-.42,0);h.scale.set(.8,1.1,.6);put(e,new T.CapsuleGeometry(.028,.06,4,8),skin,s*-.075,-.4,.035).rotation.z=s*-.6;return{a,e}});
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
 let mood='';const face=m=>{if(m!==mood){mood=m;faceArt(fx,m);ft.needsUpdate=true}};face('smile');
 return{root,body,legs,arms,neck,head,tail,locks,chest,up,face}}
export function stage(canvas,outfit){const r=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});r.outputColorSpace=T.SRGBColorSpace;const s=new T.Scene,c=new T.PerspectiveCamera(24,1,.1,50);c.position.set(0,2.1,9.6);c.lookAt(0,1.52,0);
 s.add(new T.HemisphereLight('#FFF6EC','#8A93B5',2.1));const d=new T.DirectionalLight('#FFF1DE',2.3);d.position.set(3,5,6);s.add(d);const b=new T.DirectionalLight('#BFD8FF',1.2);b.position.set(-4,4,-4);s.add(b);
 const a=build(outfit);s.add(a.root);return{a,size(w,h,k){r.setPixelRatio(k);r.setSize(w,h,false);c.aspect=w/h;c.updateProjectionMatrix()},draw(){r.render(s,c)}}}
/* pose(a, state): state has walk 0..1, phase, wave 0..1, yaw, lookX, lookY, lift 0..1, t */
export function pose(a,o){const w=o.walk,s=Math.sin(o.phase),t=o.t,lift=o.lift||0;a.root.rotation.y=o.yaw;a.body.position.y=Math.abs(Math.cos(o.phase))*.06*w+Math.sin(t*2)*.008;a.body.rotation.z=s*.035*w+(lift?Math.sin(t*9)*.09*lift:0);
 a.legs.forEach((l,i)=>{const k=i?1:-1;l.h.rotation.x=s*k*.62*w+Math.sin(t*11+i*3)*.6*lift;l.k.rotation.x=Math.max(0,-Math.cos(o.phase)*k)*.8*w+.35*lift});
 a.arms.forEach((m,i)=>{const k=i?1:-1;m.a.rotation.set(-s*k*.55*w-.05,0,k*(.16+.02*Math.sin(t*2))+k*1.5*lift);m.e.rotation.set(-.22-.3*w,0,0)});
 if(o.wave>0){const m=a.arms[1],q=o.wave;m.a.rotation.z=m.a.rotation.z*(1-q)+q*2.02;m.a.position.z=.1*q;m.a.rotation.x*=1-q;m.e.rotation.x*=1-q;m.e.rotation.z=q*(.85+.38*Math.sin(t*9))}else a.arms[1].e.rotation.z=0;
 a.neck.rotation.set(-o.lookY,o.lookX,s*.03*w+(o.tilt||0));const h=s*.05*w+Math.sin(t*1.6)*.012;a.tail.rotation.set(.05*w+o.lookY*.7,0,h);a.locks.forEach((l,i)=>l.rotation.set(o.lookY*.45,0,h*.5))}
