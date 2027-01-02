/* Mini Akshaya: strolls through the empty space on the page, follows the reader, chats, and can change clothes.
   Answers come from the FACTS list below. To connect a real AI later, put the address of the chat server in CHAT_URL.
   The key must stay on that server. Never put an API key in this file: everyone can read it. */
(()=>{
const CHAT_URL='';
const here=document.currentScript,MODEL=/modeling/.test(location.pathname),HOME=MODEL?'index.html':'';
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const SMALL=()=>innerWidth<=700,TAP=window.TOUCH?'Tap':'Click',back=window.backClose||(()=>()=>{});
const store={get(k){try{return sessionStorage.getItem(k)}catch{return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch{}}};
const MAIL=['Email me','mailto:akshayapabbisetty@gmail.com'];
/* [words to look for, answer, [button, link]] : the entry with the most hits wins */
const FACTS=[
[/\b(outfit|outfits|clothes|dress up|wear|wearing|change your|closet|style|fashion)\b/g,'You get to pick! Open my closet and choose a full outfit, or mix and match.',['Open my closet','#dress']],
[/\b(real|human|bot|robot|chatbot|are you ai|an ai|chatgpt|claude|actually you)\b/g,'I’m a little chatbot version of Akshaya, not the real one. I only know what’s on this website. For anything else, email the real me.',MAIL],
[/\b(home address|where do you live|phone|your number|your age|how old|birthday|boyfriend|girlfriend|dating|are you single|married|snap|snapchat|password|salary|gpa)\b/g,'I keep that private. If it’s for work or school, you can email the real me.',MAIL],
[/\b(intern|internship|internships|hire|hiring|job|jobs|available|availability|recruit|recruiter|recruiting|open to|full.?time|co-?op)\b/g,'Yes, I’m open to internships in software engineering and AI. The fastest way to reach me is email or the form at the bottom of the page.',['Go to contact','#contact']],
[/\b(contact|email|reach|message|talk to you|linkedin|connect)\b/g,'You can email me at akshayapabbisetty@gmail.com, find me on LinkedIn, or use the form at the bottom of the page.',['Go to contact','#contact']],
[/\b(cancer|health|healthcare|medical|hospital|hospitals|diagnosis|honors research|india)\b/g,'In fall 2025 I studied how AI could help find cancer earlier in places with few specialists, with a close look at India. AI can help read scans, but cost, data and access get in the way, and doctors still have to check its work.',['See that research','#cancer']],
[/\b(research|paper|chi|silicon|alert|alerts|emergency|emergencies|simulat\w*|residents?|polisim|publish\w*|barcelona)\b/g,'I test emergency alerts on AI “residents” before real people see them. Across 17 alerts, putting the action first gave a small but steady lift in what they remembered. Our paper was accepted at a CHI 2026 workshop.',['See my research','#research']],
[/\b(rebuild\w*|rebuild you|patriot ?hacks|hackfax|breakup|break up|wellness|habit|habits|journal)\b/g,'RebuildYou helps women rebuild their confidence and routines after a breakup. I designed the welcome steps and built the server that connects the chat and journal to AI. My team built it at PatriotHacks.',['Open RebuildYou','#rebuild']],
[/\b(hollow|twin|watch|underground|hackfest|3d)\b/g,'Hollow Twin is a 3D city underground. When the power fails, it warns each block before it goes dark. I made the family watch, with an “I’m OK” button that gets through when the network is down.',['Open Hollow Twin','#hollow']],
[/\b(mediz|medicine|drug|drugs|fda|label|vthacks|virginia tech|insurance)\b/g,'MediZ turns an FDA drug label into a guide patients can read. A doctor picks a medicine, and every claim links back to the label. My team built it at VTHacks 14.',['Open MediZ','#mediz']],
[/\b(safersync|safer|ship|ships|aws|amazon|bedrock|summit|cargo|convoy)\b/g,'SaferSync watches over a group of cargo ships, spots threats with AI, and asks a person before anything big happens. I designed the dashboard. My team built it for the AWS Summit hackathon in Washington, DC, and I presented it there.',['Open SaferSync','#safersync']],
[/\b(immigrant|hall|honor|ihh|museum|proof of arrival|challenge\w*|trailblazers)\b/g,'I’m a web development intern at the Immigrant Hall of Honor. It started when my team built them a prototype called Proof of Arrival, one of three winners in their Challenge+X challenge.',['Open that project','#ihh']],
[/\b(color|colour|colors|selfie|working on now|working on)\b/g,'Right now I’m building Color Analysis with a friend. You take a selfie and it finds the colors that suit you.',['See my projects','#projects']],
[/\b(project|projects|built|build|portfolio|apps?|hackathon|hackathons|made)\b/g,'My favorites are Hollow Twin, MediZ, SaferSync and the Immigrant Hall of Honor site. '+TAP+' a card and it flips open with a film of the real app.',['See my projects','#projects']],
[/\b(class|classes|course|courses|coursework|data structures|cs ?\d+|minesweeper|malloc|school project)\b/g,'I’ve taken computer systems, data structures, low-level C and data analysis in R. Each class card has small projects you can play with.',['See my classes','#class']],
[/\b(skill|skills|language|languages|python|java|javascript|typescript|react|code in|tech stack|stack|tools)\b/g,'I write Python, Java, C, TypeScript, JavaScript and R. I also use React, AWS, the Gemini API, Git and Linux.',['See what I built with them','#projects']],
[/\b(club|crowdstrike|cloudforce|panel|panels|speaking|speaker|education|event|events|office|visit|visits|badge|badges|officer|marketing)\b/g,'I go to hackathons, summits and office visits, like Cloudforce, where I spoke on a panel about AI in education, and CrowdStrike. I’m also an officer in the AI Club at Mason, where I run outreach, social media and promotion.',['See my badges','#badges']],
[/\b(work|worked|experience|resume|blogiq|assistant)\b/g,'I’m a web development intern at the Immigrant Hall of Honor and a research assistant at George Mason. Before that I interned at BlogIQ.ai.',['See my experience','#experience']],
[/\b(win|won|winner|award|awards|prize|achievements?|scholarship)\b/g,'My team was one of three winners in the Immigrant Hall of Honor’s Challenge+X challenge. I also made the Dean’s List and have the Mason Excellence Scholarship.',['See my badges','#badges']],
[/\b(school|college|university|mason|gmu|major|study|studying|graduat\w*|degree|year|student|honors)\b/g,'I study computer science at George Mason University, in the Honors College. I graduate in May 2029.',['See my experience','#experience']],
[/\b(model|modeling|modelling|photo|photos|pictures|shoot|lehenga|saree|sari|photoshoot)\b/g,'I model too. The photos have their own page, with lehengas, sarees and studio shoots.',['See the photos','modeling.html']],
[/\b(github|repo|repos|source)\b/g,'My GitHub has the same projects, plus videos of each one. My class code stays private.',['Open my GitHub','https://github.com/akshaya-pabbisetty']],
[/\b(who are you|about you|about yourself|yourself|introduce|akshaya|tell me more|what do you do)\b/g,'I’m Akshaya. I study computer science at George Mason, research how AI can test emergency alerts, and build apps at hackathons.',['See my work','#projects']],
[/\b(thanks|thank you|thx|cool|awesome|love|nice|amazing|great|cute)\b/g,'Thank you! Want to see something else?'],
[/\b(bye|goodbye|see you|later|gtg)\b/g,'Bye! Thanks for stopping by.'],
[/\b(hi|hey|hello|hola|yo|sup|namaste|good (morning|evening|afternoon))\b/g,'Hi! Ask me about my research, my projects or internships.']
];
const CHIPS=['What do you research?','Show me a project','Are you open to internships?','What events have you been to?'];
const answer=q=>{q=' '+q.toLowerCase().replace(/[’']/g,'')+' ';let best=null,n=0;for(const f of FACTS){const h=(q.match(f[0])||[]).length;if(h>n){n=h;best=f}}return best?[best[1],best[2]]:['I don’t know that one. I only know what’s on this website, but the real me can answer.',MAIL]};
const past=[];
async function reply(q){past.push({role:'user',content:q});if(CHAT_URL){try{const r=await fetch(CHAT_URL,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({messages:past.slice(-10)}),signal:AbortSignal.timeout(20000)});const j=await r.json();if(r.ok&&j.reply){past.push({role:'assistant',content:j.reply});return[j.reply,answer(q)[1]]}}catch{}}
 await new Promise(r=>setTimeout(r,calm?0:650));const a=answer(q);past.push({role:'assistant',content:a[0]});return a}

/* ---------- where is the page empty? ---------- */
const C=8;
const world={ok:0};
const SOLID='.stk,img,svg,video,button,input,textarea,.win,.say,.fc,.badge,.ask,.alert,.reply,.btn,.album,.hero .page';
function survey(bw,bh){const W=document.documentElement.clientWidth,H=document.documentElement.scrollHeight,cols=Math.floor(W/C),rows=Math.ceil(H/C),sy=scrollY,sat=new Int32Array((cols+1)*(rows+1)),hit=new Uint8Array(cols*rows),pad=SMALL()?4:7;
 /* rows that scroll sideways only count for the part you can see */
 const cut=(r,e)=>{const s=e.closest('.rail,.modes ul');if(!s)return r;const q=s.getBoundingClientRect(),left=Math.max(r.left,q.left),right=Math.min(r.right,q.right);return{left,right,top:r.top,bottom:r.bottom,width:right-left,height:r.height}};
 const add=r=>{if(r.width<2||r.height<2)return;const x0=Math.max(0,Math.floor((r.left-pad)/C)),x1=Math.min(cols-1,Math.floor((r.right+pad)/C)),y0=Math.max(0,Math.floor((r.top+sy-pad)/C)),y1=Math.min(rows-1,Math.floor((r.bottom+sy+pad)/C));for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)hit[y*cols+x]=1};
 const roots=document.querySelectorAll('body>header,body>ul,body>.modes,main,body>footer'),rg=document.createRange();
 roots.forEach(root=>{root.querySelectorAll(SOLID).forEach(e=>add(cut(e.getBoundingClientRect(),e)));const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=tw.nextNode()){if(!n.data.trim()||n.parentElement.closest('style,script,.fc,.flip,.win,.stk'))continue;rg.selectNodeContents(n);for(const r of rg.getClientRects())add(cut(r,n.parentElement))}});
 for(let y=0;y<rows;y++)for(let x=0,s=0;x<cols;x++){s+=hit[y*cols+x];sat[(y+1)*(cols+1)+x+1]=sat[y*(cols+1)+x+1]+s}
 const sum=(x0,y0,x1,y1)=>sat[(y1+1)*(cols+1)+x1+1]-sat[y0*(cols+1)+x1+1]-sat[(y1+1)*(cols+1)+x0]+sat[y0*(cols+1)+x0];
 const hw=Math.ceil(bw/2/C),up=Math.ceil(bh/C),stand=new Uint8Array(cols*rows);
 for(let y=up;y<rows-1;y++)for(let x=0;x<cols;x++){const px=(x+.5)*C;if(px<bw/2-2||px>W-bw/2+2)continue;const a=Math.max(0,Math.floor((px-bw/2)/C)),b=Math.min(cols-1,Math.floor((px+bw/2-1)/C));if(!sum(a,y-up,b,y))stand[y*cols+x]=1}
 /* light or dark floor, for the footprints */
 const bands=[...document.querySelectorAll('body>header,body>.modes,body>ul,main>section,main>.trim,body>.trim,body>footer')].map(e=>{const r=e.getBoundingClientRect(),cs=getComputedStyle(e);if(cs.backgroundImage!=='none')return[r.top+sy,r.bottom+sy,200];const m=cs.backgroundColor.match(/[\d.]+/g)||[255,255,255],a=m.length>3?+m[3]:1;return[r.top+sy,r.bottom+sy,a<.5?255:(+m[0]*.3+m[1]*.59+m[2]*.11)]});
 Object.assign(world,{ok:1,W,H,cols,rows,stand,sum,up,free:(px,py)=>{const x=Math.floor(px/C),y=Math.floor(py/C);return x>=0&&x<cols&&y>=0&&y<rows&&!!stand[y*cols+x]},tone:y=>{const b=bands.find(b=>y>=b[0]&&y<b[1]);return b?b[2]:255}})}
/* steps from one spot to every other spot she can reach through empty space */
function flood(px,py,y0,y1){const{cols,stand}=world,a=Math.max(0,Math.floor(y0/C)),b=Math.min(world.rows-1,Math.floor(y1/C)),from=new Int32Array(cols*(b-a+1)).fill(-1),dist=new Float32Array(cols*(b-a+1));let sx=Math.floor(px/C),sy=Math.floor(py/C);
 if(!world.free(px,py)){let best=1e9,t=null;for(let y=Math.max(a,sy-10);y<=Math.min(b,sy+10);y++)for(let x=Math.max(0,sx-10);x<=Math.min(cols-1,sx+10);x++)if(stand[y*cols+x]){const d=Math.hypot(x-sx,y-sy);if(d<best){best=d;t=[x,y]}}if(!t)return null;[sx,sy]=t}
 if(sy<a||sy>b)return null;const id=(x,y)=>(y-a)*cols+x,q=[[sx,sy]];from[id(sx,sy)]=id(sx,sy);for(let i=0;i<q.length;i++){const[x,y]=q[i],d=dist[id(x,y)];for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const X=x+dx,Y=y+dy;if(X<0||X>=cols||Y<a||Y>b||!stand[Y*cols+X]||from[id(X,Y)]>=0)continue;if(dx&&dy&&(!stand[y*cols+X]||!stand[Y*cols+x]))continue;from[id(X,Y)]=id(x,y);dist[id(X,Y)]=d+(dx&&dy?1.41:1);q.push([X,Y])}}
 return{has:(x,y)=>y>=a&&y<=b&&from[id(x,y)]>=0,dist:(x,y)=>dist[id(x,y)]*C,path(x,y){const p=[];let i=id(x,y);for(let k=0;k<9999;k++){p.push([(i%cols+.5)*C,(Math.floor(i/cols)+a+.5)*C]);if(from[i]===i)break;i=from[i]}p.reverse();
  /* pull the string tight so she walks in straight lines */
  const see=(u,v)=>{const n=Math.ceil(Math.hypot(v[0]-u[0],v[1]-u[1])/8);for(let k=1;k<n;k++)if(!world.free(u[0]+(v[0]-u[0])*k/n,u[1]+(v[1]-u[1])*k/n))return false;return true},o=[p[0]];let c=0;while(c<p.length-1){let j=Math.min(p.length-1,c+110);while(j>c+1&&!see(p[c],p[j]))j--;o.push(p[j]);c=j}return o}}}

const css=document.createElement('style');css.textContent=`
body{position:relative}.myard{position:absolute;inset:0;overflow:hidden;overflow:clip;pointer-events:none;z-index:4}
#mini{position:absolute;left:0;top:0;z-index:4;width:var(--w);height:var(--h);pointer-events:none;will-change:transform;--w:124px;--h:176px}
.mb,.mi{position:absolute;inset:0}.mhole{position:absolute;left:18%;right:18%;top:88.5%;height:22%;margin-top:-11%;translate:0 -4%;border-radius:50%;background:#8B9099;scale:0}
#mini.hop::before{display:none}
/* standing on top of a badge: the box ends at the badge's top edge, so her toes are behind it */
.mperch{position:absolute;z-index:3;left:calc(50% - 150px);top:-200px;width:300px;height:200px;overflow:hidden;pointer-events:none}
#mini canvas,#mini img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
#mini>button{all:unset;position:absolute;left:24%;right:24%;top:9%;bottom:11%;border-radius:40px;pointer-events:auto;cursor:pointer;touch-action:none}
#mini.sit::before{display:none}#mini.held>button{cursor:grabbing}#mini>button:focus-visible{outline:3px solid #3B82C4;outline-offset:2px}
#mini img{transform-origin:50% 88%}
#mini::before{content:"";position:absolute;z-index:-1;left:27%;right:27%;top:85.500%;height:11px;border-radius:50%;background:radial-gradient(rgba(12,20,40,.3),transparent 70%)}
.mstep{position:absolute;z-index:1;width:6px;height:11px;margin:-6px 0 0 -3px;border-radius:50% 50% 45% 45%/60% 60% 40% 40%;opacity:0;pointer-events:none;animation:mfade 7s linear}
@keyframes mfade{0%{opacity:0}4%{opacity:.07}55%{opacity:.05}100%{opacity:0}}
.mhi,.mchat{position:fixed;z-index:21;background:#fff;color:#14213D;box-shadow:0 0 0 2px #14213D,0 16px 40px rgba(12,20,40,.3);font-family:Poppins,system-ui,sans-serif;letter-spacing:-.01em}
.mhi{padding:9px 17px;border-radius:20px;font-weight:500;font-size:16px;line-height:1.35;white-space:nowrap;pointer-events:none;opacity:0;scale:.7;transform-origin:50% 100%;transition:opacity .18s,scale .25s cubic-bezier(.3,1.7,.5,1)}
.mhi.on{opacity:1;scale:1}
.mhi::after,.mchat::after{content:"";position:absolute;left:var(--tail,50%);bottom:-11px;width:20px;height:20px;margin-left:-10px;background:#fff;border:solid #14213D;border-width:0 2px 2px 0;border-radius:0 0 4px 0;rotate:45deg}
.low::after{bottom:auto;top:-11px;rotate:225deg}.side::after{display:none}.mchat.side{overflow-y:auto}.mchat.side .mlog{flex:none}
.mchat{display:flex;flex-direction:column;width:min(350px,100vw - 24px);border-radius:24px;opacity:1}
.mchat[hidden]{display:none}
@media not (prefers-reduced-motion:reduce){.mchat{animation:mpop .3s cubic-bezier(.3,1.5,.5,1)}@keyframes mpop{from{opacity:0;scale:.8}}}
.mchat header{display:flex;align-items:center;gap:8px;padding:12px 12px 8px 20px}
.mchat header b{font:400 25px/1 'Instrument Serif',serif;letter-spacing:-.02em}.mchat header small{font-size:14px;color:#46536B;margin-right:auto}
.mchat header button{all:unset;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;font-size:24px;cursor:pointer}.mchat header button:hover{background:#EEF4FA}
.mdress{all:unset;display:flex;align-items:center;justify-content:center;gap:9px;margin:0 16px 8px;min-height:44px;border-radius:99px;background:#6B0F1A;color:#fff;font-weight:600;font-size:15px;cursor:pointer}.mdress:hover{background:#8E1526}.mdress svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.mlog{flex:1;min-height:72px;overflow-y:auto;overscroll-behavior:contain;padding:4px 18px 10px;display:flex;flex-direction:column;gap:10px;font-size:16px;line-height:1.5}
.mlog p{margin:0}.mlog .me{align-self:flex-end;max-width:85%;padding:8px 14px;border-radius:18px 18px 5px 18px;background:#14213D;color:#fff;overflow-wrap:anywhere}
.mlog a{display:inline-block;margin-top:6px;font-weight:600;text-underline-offset:4px}
.mdots{display:flex;gap:5px;padding:8px 0}.mdots i{width:9px;height:9px;border-radius:50%;background:#7FA6CB;animation:mdot 1s infinite}.mdots i:nth-child(2){animation-delay:.15s}.mdots i:nth-child(3){animation-delay:.3s}@keyframes mdot{40%{transform:translateY(-5px)}}
.mchips{display:flex;flex-wrap:wrap;gap:7px;padding:2px 16px 10px}.mchips button{all:unset;padding:8px 14px;border-radius:99px;background:#C9DDF0;font-weight:500;font-size:14px;line-height:1.35;cursor:pointer}.mchips button:hover{background:#A9C8E6}
.mchat form{display:flex;gap:8px;padding:4px 12px 6px}.mchat input{flex:1;min-width:0;height:44px;padding:0 16px;border:2px solid #C9DDF0;border-radius:99px;background:#fff;color:#14213D;font:400 16px Poppins,sans-serif}.mchat input::placeholder{color:#5B677D}
.mchat form button{all:unset;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#14213D;color:#fff;cursor:pointer;font-size:20px;flex:none}
.mrest{all:unset;align-self:center;padding:4px 10px 12px;font-size:14px;color:#46536B;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.mchat :is(button,input,a):focus-visible,.mrest:focus-visible{outline:3px solid #3B82C4;outline-offset:2px}
.mback{position:fixed;z-index:20;right:14px;bottom:14px;min-height:44px;padding:0 18px;border:2px solid #14213D;border-radius:99px;background:#fff;color:#14213D;font:600 15px Poppins,sans-serif;cursor:pointer}
@media(pointer:coarse){#mini>button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}}
@media(max-width:899px){#mini{--w:100px;--h:142px}}
@media(max-width:700px){#mini{--w:60px;--h:85px}#mini>button{left:12%;right:12%;top:0;bottom:2%}
 .mchat{left:0;right:0;width:100%;border-radius:24px 24px 0 0;box-shadow:0 0 0 2px #14213D,0 -14px 50px rgba(12,20,40,.35);padding-bottom:env(safe-area-inset-bottom)}.mchat::after{display:none}
 .mchat header button{width:48px;height:48px}.mchips button{padding:11px 16px;font-size:15px}.mchat form button,.mchat input{height:48px}.mchat form button{width:48px}.mrest{padding:10px 14px 14px}.mlog a{padding:8px 0}}
@media(max-width:700px) and (prefers-reduced-motion:no-preference){.mchat{animation:mup .32s cubic-bezier(.2,.8,.2,1)}@keyframes mup{from{translate:0 100%}}}
dialog.dress{width:min(1000px,100vw - 24px);height:min(700px,100dvh - 24px);max-width:none;max-height:none;margin:auto;padding:0;border:0;border-radius:18px;overflow:hidden;background:#fff;color:#14213D;box-shadow:0 30px 90px rgba(12,20,40,.5)}
dialog.dress::backdrop{background:rgba(12,20,40,.62)}
.dress .bar{height:44px;padding-right:4px}.dx{all:unset;display:grid;place-items:center;width:44px;height:44px;margin-left:auto;font-size:26px;cursor:pointer}
.db{display:grid;grid-template-columns:.8fr 1.2fr;height:calc(100% - 44px)}
.ds{position:relative;display:grid;place-items:center;overflow:hidden;background:url(images/cloth/gingham.svg) center/56px}
.ds::before{content:"";position:absolute;left:14%;right:14%;bottom:7%;height:15%;border-radius:50%;background:#6B0F1A;box-shadow:inset 0 0 0 7px #6B0F1A,inset 0 0 0 9px #F3DC9C}
.ds canvas,.ds img{position:relative;width:100%;height:100%;object-fit:contain;touch-action:pan-y;cursor:grab}.ds canvas:active{cursor:grabbing}
.dsay{position:absolute;left:50%;top:20px;translate:-50%;margin:0;padding:8px 17px;border-radius:20px;background:#fff;box-shadow:0 0 0 2px #14213D;font-weight:500;font-size:15px;white-space:nowrap}.dsay:empty{display:none}
.dc{overflow-y:auto;padding:clamp(20px,3vw,36px) clamp(20px,3vw,36px) 0}.dc h2{font-size:clamp(46px,5vw,66px)}.dc .aside{margin-top:10px;font-size:16px}.dc h3{margin:24px 0 12px;font-size:18px}
.dl{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:12px}
.dl button,.dm button{all:unset;box-sizing:border-box;cursor:pointer;border-radius:14px;background:#EEF4FA;box-shadow:inset 0 0 0 2px transparent;text-align:center}
.dl button{padding:8px 8px 13px}.dl img{display:block;height:150px;width:100%;object-fit:contain}.dl span{display:block;font-weight:500;font-size:14px;line-height:1.35;letter-spacing:-.01em;text-wrap:balance}
.dm{display:grid;grid-template-columns:1fr 1fr;gap:12px 20px}.dm div{display:flex;gap:8px}.dm button{flex:1;display:grid;place-items:center;height:78px;max-width:92px}.dm img{width:68px;height:68px;object-fit:contain}.dm em{font-style:normal;font-weight:500;font-size:14px;line-height:1.25;padding:4px}
.dl button:hover,.dm button:hover{background:#DCE9F5}.dress [aria-pressed=true]{background:#fff!important;box-shadow:inset 0 0 0 3px #6B0F1A}
.dress button:focus-visible{outline:3px solid #3B82C4;outline-offset:2px}
.df{position:sticky;bottom:0;display:flex;flex-wrap:wrap;gap:12px;margin-top:20px;padding:14px 0 18px;background:#fff;border-top:1px solid #D9E1EA}
@media(max-width:760px) and (min-height:481px){.db{grid-template-columns:1fr;grid-template-rows:32% 1fr}.dc{padding:14px 16px 0;overscroll-behavior:contain}.dc h2{font-size:38px}.dc .aside{display:none}.dc h3{margin:14px 0 9px;font-size:16px}
 .dl{grid-template-columns:repeat(auto-fit,minmax(74px,1fr));gap:8px}.dl button{padding:6px 5px 9px}.dl img{height:92px}.dl span{font-size:14px;line-height:1.25}
 .dm{gap:8px 12px}.dm div{gap:6px}.dm button{height:58px}.dm img{width:46px;height:46px}
 .df{margin-top:14px;padding:12px 0 calc(14px + env(safe-area-inset-bottom));flex-wrap:nowrap}.df .btn{flex:1;justify-content:center;padding:0 10px}
 .dsay{top:9px;font-size:14px;padding:6px 14px}.ds{place-items:end center}.ds canvas,.ds img{height:calc(100% - 30px)}.dx{width:52px;height:48px}.dress .bar{height:48px}.db{height:calc(100% - 48px)}}
@media(max-width:700px){dialog.dress{width:100vw;height:100dvh;border-radius:0}}`;document.head.append(css);
const mk=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;document.body.append(e);return e};
const HANGER='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 9.5V8.4c1.3-.3 2-1.200 2-2.300A2.100 2.100 0 0 0 9.800 6M12 9.500 2.900 16.400c-.8.600-.4 1.900.6 1.900h17c1 0 1.400-1.300.6-1.900z"/></svg>';
function start(){
 const yard=mk('div','myard'),el=document.createElement('div');yard.append(el);el.id='mini';el.style.opacity=0;el.innerHTML='<i class="mhole"></i><span class="mb"><span class="mi"><canvas aria-hidden="true"></canvas></span></span><button type="button" aria-haspopup="dialog" aria-label="Mini Akshaya: chat or change her outfit"></button>';
 const btn=el.querySelector('button'),hi=mk('div','mhi');hi.setAttribute('aria-hidden','true');
 const chat=mk('div','mchat',`<header><b>mini Akshaya</b><small>${CHAT_URL?'(AI chatbot)':'(chatbot)'}</small><button type="button" aria-label="Close chat">×</button></header><button type="button" class="mdress">${HANGER}Change my outfit</button><div class="mlog" role="log" aria-live="polite"></div><div class="mchips"></div><form><input type="text" maxlength="300" autocomplete="off" aria-label="Ask me something" placeholder="Ask me something"><button aria-label="Send">↑</button></form><button type="button" class="mrest">Hide mini me</button>`);chat.hidden=true;chat.setAttribute('role','dialog');chat.setAttribute('aria-label','Chat with mini Akshaya');
 const log=chat.querySelector('.mlog'),inp=chat.querySelector('input'),chips=chat.querySelector('.mchips');
 const mb=el.querySelector('.mb'),mi=el.querySelector('.mi'),holeEl=el.querySelector('.mhole');let clip='';let bw=62,bh=140,CW=0,CH=0,FEET=0;const measure=()=>{CW=el.offsetWidth;CH=el.offsetHeight;FEET=CH*.885;bw=CW*.54;bh=CH*.79;const rx=CW*.32,ry=CH*.11,cx=CW/2,cy=CH*.875;clip=`path('M-60 -90H${CW+60}V${cy}H${cx+rx}A${rx} ${ry} 0 0 1 ${cx-rx} ${cy}H-60Z')`};
 let act=null;const perched=()=>!!(act&&act.perch);let sit=0,x=0,y=0,path=[],mode='idle',until=0,hover=0,held=null,said=0,open=0,talkT=0,waveT=0,spinT=0,mx=null,my=null,gone=0,placed=0,fade=1,lastPrint=[0,0],foot=1,speed=90;
 const o={walk:0,phase:0,wave:0,yaw:0,lookX:0,lookY:0,lift:0,up:0,hold:0,t:0};let B=null,S=null,pic=null,tr=null,vel=0,rem=0,raf=0,last=0,blink=2,mood='smile',LOOK=null;
 const vh=()=>innerHeight,NAV=64;
 const seen=()=>placed&&!sit&&y-bh>=scrollY+NAV-4&&y<=scrollY+vh()-4&&x>0&&x<world.W;
 /* the best empty spot on screen right now */
 function spot(reach,top=scrollY){const{cols,stand,sum,up}=world,t=Math.max(0,Math.ceil((top+NAV+bh+12)/C)),b=Math.min(world.rows-1,Math.floor((top+vh()-14)/C)),aim=top+vh()*(sdir>0?.76:.5);let best=null,bs=-1e9;for(let r=t;r<=b;r++)for(let c=0;c<cols;c++){if(!stand[r*cols+c])continue;const px=(c+.5)*C,py=(r+.5)*C;let s=-Math.abs(py-aim)*.1;
   const a0=Math.max(0,c-Math.ceil(bw/C)),a1=Math.min(cols-1,c+Math.ceil(bw/C));if(r<world.rows-3&&!sum(a0,Math.max(0,r-up-2),a1,Math.min(world.rows-1,r+2))){s+=34;const w2=Math.ceil(bw*1.6/C);if(!sum(Math.max(0,c-w2),Math.max(0,r-up-6),Math.min(cols-1,c+w2),Math.min(world.rows-1,r+5)))s+=64}if(world.tone(py)>235)s+=62;
   /* a spot she can walk to always wins, and a short walk beats a long one */if(reach&&reach.has(c,r))s+=1000-reach.dist(c,r)*.12;if(mx!==null&&Math.abs(mx-px)<110&&my+scrollY>py-bh-50&&my+scrollY<py+50)s-=60;
   if(s>bs){bs=s;best=[c,r,px,py]}}return best}
 let big=1;const put=()=>{el.style.transform=`translate3d(${(x-CW/2).toFixed(1)}px,${(y-FEET-lift).toFixed(1)}px,0)${big===1?'':` scale(${big.toFixed(3)})`}`;el.style.opacity=placed?fade:0};let lift=0;
 const showing=()=>placed&&y>scrollY+NAV&&y-bh<scrollY+vh();
 /* bend a route so she strolls in curves, never leaving the empty space */
 const line=(a,b)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/8);for(let k=1;k<n;k++)if(!world.free(a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n))return false;return true};
 const curve=pts=>{pts=pts.map(p=>[...p]);
  /* swing a little wide at each corner, the way people do, so it can be rounded off */
  for(let i=1;i<pts.length-1;i++){const[a,b,c]=[pts[i-1],pts[i],pts[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,m=Math.hypot(c[0]-b[0],c[1]-b[1])||1,u=(b[0]-a[0])/l-(c[0]-b[0])/m,v=(b[1]-a[1])/l-(c[1]-b[1])/m;for(const w of[90,66,46,30,18]){const q=[b[0]+u*w,b[1]+v*w];if(world.free(q[0],q[1])&&line(a,q)&&line(q,c)){pts[i]=q;break}}}
  const d=[];for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[p,q]=pts[i],n=Math.max(1,Math.round(Math.hypot(p-a,q-b)/9));for(let k=i>1?1:0;k<=n;k++)d.push([a+(p-a)*k/n,b+(q-b)*k/n])}const n=d.length;if(n<5)return d.slice(1);
  const amp=Math.min(74,n*9*.2)*bend,wave=n*9<420?1:Math.round(n*9/380),e=d.map((p,i)=>{const a=d[Math.max(0,i-4)],b=d[Math.min(n-1,i+4)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,o=amp*Math.sin(Math.PI*wave*i/(n-1));for(const m of[1,.8,.6,.4,.2]){const q=[p[0]-(b[1]-a[1])/l*o*m,p[1]+(b[0]-a[0])/l*o*m];if(world.free(q[0],q[1]))return q}return p});
  for(let k=0;k<260;k++){const w=k<200?4:1;for(let i=1;i<n-1;i++){const a=e[Math.max(0,i-w)],b=e[Math.min(n-1,i+w)],m=(i<w||i>n-1-w)?[(e[i-1][0]+e[i+1][0])/2,(e[i-1][1]+e[i+1][1])/2]:[(a[0]+b[0])/2,(a[1]+b[1])/2];for(const g of[.3,.1]){const q=[e[i][0]+(m[0]-e[i][0])*g,e[i][1]+(m[1]-e[i][1])*g];if(world.free(q[0],q[1])){e[i]=q;break}}}}return e.slice(1)};
 /* a walk is natural if it has no sharp turn and no long, ruler-straight stretch along the page */
 const natural=(q,far)=>{let run=0;for(let i=4;i<q.length;i++){const a=Math.atan2(q[i][1]-q[i-4][1],q[i][0]-q[i-4][0]);if(Math.abs(Math.sin(2*a))<.05){run+=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]);if(run>far)return false}else run=0;if(i>=8){let t=a-Math.atan2(q[i-4][1]-q[i-8][1],q[i-4][0]-q[i-8][0]);t=Math.abs(Math.atan2(Math.sin(t),Math.cos(t)));if(t>.62)return false}}return true};
 let bend=1;const route=p=>{const a=curve(p);if(p.length<2||natural([p[0],...a],190))return a;bend=-bend;const b=curve(p);if(natural([p[0],...b],190))return b;bend=-bend;return a};
 const stroll=(p,max)=>{path=p;rem=0;let a=[x,y];for(const q of path){rem+=Math.hypot(q[0]-a[0],q[1]-a[1]);a=q}speed=max;mode=path.length?'walk':'idle'};
 /* no way to walk there: a hole opens, she drops in, and pops up out of another one */
 const hole=(a,b)=>{path=[];hi.classList.remove('on');vel=0;mode='idle';tr={to:[a,b],t:0,out:showing()};el.classList.add('hop');if(!tr.out)arrive()};
 const arrive=()=>{[x,y]=tr.to;placed=1;fade=1;lastPrint=[x,y];tr.out=false;tr.t=0};
 const sink=dt=>{const c=v=>Math.max(0,Math.min(1,v)),ez=v=>1-(1-c(v))**3,D=CH*.98;tr.t+=dt;const t=tr.t;let h,d;
  if(tr.out){const p=c((t-.24)/.5);h=t<.72?ez(t/.26):1-c((t-.76)/.2);d=p<.32?-CH*.09*Math.sin(p/.32*Math.PI):D*((p-.32)/.68)**2;if(t>1){if(tr.to)arrive();else{tr=null;placed=0;el.classList.remove('hop')}h=0;d=D}}
  else{const p=c((t-.3)/.62);h=t<1.02?ez(t/.3):1-ez((t-1.02)/.3);d=p<.6?D-(D+CH*.13)*ez(p/.6):-CH*.13*(1-((p-.6)/.4)**2);if(t>1.34){tr=null;h=d=0;el.classList.remove('hop')}}
  o.lift=Math.max(o.lift,d<-1?.5:0);holeEl.style.scale=h;if(!placed)d=0;mi.style.transform=d?`translateY(${d.toFixed(1)}px)`:'';mb.style.clipPath=d>0?clip:''};
 /* when the page opens she sits on top of the name window, kicking her feet, until the reader scrolls past */
 const ledge=MODEL?null:document.querySelector('.hero .page');
 const seat=()=>{const q=ledge.getBoundingClientRect();x=q.right-Math.max(bw*.75,q.width*.13);y=q.top+scrollY+CH*.213;placed=1;fade=1;path=[];mode='idle';put()};
 const sitting=v=>{sit=v;o.sit=v;el.classList.toggle('sit',!!v);still()};
 const still=()=>{const i=el.querySelector('img');if(i&&LOOK)i.src=sit?`images/sit-${LOOK.id||'cardi'}.${calm?'png':'webp'}`:`images/mini-${LOOK.id||'cardi'}.png`};
 /* Keep the reader company: walk along as they scroll, at an easy pace.
    The circle is only for when the reader scrolls so fast that she would have to run: she drops in, and pops up where they stop. */
 let sdir=1,sv=0,lsc=0,stuck=0,ask0=0,leap=null;
 const comfy=()=>placed&&y-bh>=scrollY+NAV+4&&y<=scrollY+vh()-8;
 /* hop off the window and land on the nearest empty floor */
 const hopOff=()=>{const{cols,rows,stand}=world,q=ledge.getBoundingClientRect(),f0=y-CH*.213,a=Math.max(0,Math.floor(f0/C)),b=Math.min(rows-1,a+Math.ceil(vh()*.9/C));let bd=1e9,t=null;for(let r=a;r<=b;r++)for(let c=0;c<cols;c++)if(stand[r*cols+c]){const X=(c+.5)*C,Y=(r+.5)*C;if(X<q.right+4&&X>q.left-4&&Y<q.bottom+scrollY)continue;const d=Math.hypot(X-x,Y-f0-CH*.45);if(d<bd){bd=d;t=[X,Y]}}
  hi.classList.remove('on');sitting(0);waveT=0;if(!t)return;const far=Math.hypot(t[0]-x,t[1]-y);leap={a:[x,y],b:t,t:0,T:Math.min(.85,.5+far/900),h:CH*.32+far*.12}};
 const dive=()=>{path=[];vel=0;mode='idle';hi.classList.remove('on');tr={to:null,t:0,out:1};el.classList.add('hop')};
 function follow(){if(!world.ok||gone||held||open||tr||leap||act)return;const quiet=performance.now()-lsc>260;
  if(sit){if(scrollY<18)return;if(calm)sitting(0);else{hopOff();return}}
  if(calm){if(!quiet&&placed||seen())return;const s=spot(null);if(!s)return;const was=placed&&fade;x=s[2];y=s[3];placed=1;fade=0;put();clearTimeout(follow.t);follow.t=setTimeout(()=>{fade=1;put()},was?260:30);return}
  if(comfy()&&world.free(x,y)&&!path.length)return;
  if(!quiet&&Math.abs(sv)>1700&&showing()&&!comfy()){dive();return}
  const ahead=quiet?0:Math.max(-vh()*.3,Math.min(vh()*.3,sv*.3)),top=Math.max(0,Math.min(world.H-vh(),scrollY+ahead));
  if(path.length){const e=path[path.length-1][1];if(e-bh>=top+NAV+4&&e<=top+vh()-8)return}
  const gap=placed?Math.max(0,scrollY+NAV-y,y-bh-scrollY-vh()):1e9;let s=null;
  if(gap<vh()*.16){const reach=flood(x,y,Math.min(y,top)-260,Math.max(y,top+vh())+160);s=reach&&spot(reach,top);
   if(s&&reach.has(s[0],s[1])){const L=reach.dist(s[0],s[1]),run=path.length>0;stroll(route([[x,y],...reach.path(s[0],s[1]).slice(1)]),Math.max(90,Math.min(240,L/2.2)));if(!run)lastPrint=[x,y];return}}
  if(showing()){if(quiet)stuck=1;return}
  if(!quiet)return;s=spot(null);if(s)hole(s[2],s[3]);else stuck=1}
 const print=(dx,dy)=>{const s=document.createElement('i');s.className='mstep';const a=Math.atan2(dy,dx);foot=-foot;s.style.cssText=`left:${x-Math.sin(a)*5*foot}px;top:${y+Math.cos(a)*4*foot}px;rotate:${a+Math.PI/2}rad;background:${world.tone(y)<130?'#fff':'#14213D'}`;s.onanimationend=()=>s.remove();yard.insertBefore(s,el)};
 /* speech bubbles sit above her, or below when there is no room */
 const vv=window.visualViewport;const sheet=()=>{const H=vv?vv.height:vh(),gap=vv?Math.max(0,vh()-vv.height-vv.offsetTop):0;chat.style.cssText=`bottom:${gap}px;max-height:${Math.min(540,H-(gap?12:150))}px`;chat.classList.remove('low','side')};if(vv)vv.addEventListener('resize',()=>{if(open&&SMALL())sheet()});
 const place=()=>{if(!chat.hidden&&SMALL())sheet();const cx=x,top=y-(perched()?act.perch.tall:bh)-scrollY-lift,bot=y-scrollY;for(const b of[hi,chat]){if(b===chat&&(chat.hidden||SMALL()))continue;const w=b.offsetWidth,l=Math.max(12,Math.min(document.documentElement.clientWidth-w-12,cx-w/2));b.style.left=l+'px';b.style.setProperty('--tail',Math.max(26,Math.min(w-26,cx-l))+'px');b.classList.remove('low','side');b.style.top=b.style.bottom='auto';
   if(b===hi){if(top>NAV+(sit?42:56))b.style.bottom=vh()-top+(sit?1:12)+'px';else{b.classList.add('low');b.style.top=bot+14+'px'}continue}
   const up=top-NAV-20,dn=vh()-bot-28;if(up>=470){b.style.bottom=vh()-top+12+'px';b.style.maxHeight=Math.min(500,up)+'px'}else if(dn>=470){b.classList.add('low');b.style.top=bot+16+'px';b.style.maxHeight=Math.min(500,dn)+'px'}else{b.classList.add('side');b.style.maxHeight=vh()-NAV-24+'px';b.style.bottom='12px';const W=document.documentElement.clientWidth;if(W>700)b.style.left=(cx>W/2?Math.max(12,cx-bw/2-w-18):Math.min(W-w-12,cx+bw/2+18))+'px'}}};
 const speak=(t,ms=2200)=>{hi.textContent=t;hi.classList.add('on');place();clearTimeout(speak.t);speak.t=setTimeout(()=>hi.classList.remove('on'),ms)};
 const greet=()=>{waveT=1.7;if(perched()&&y-act.perch.tall-scrollY<NAV+56)return;speak(['Hi!','Hi! Want to chat?','Want to pick my outfit?'][said++%3])};
 const add=(cls,text,link)=>{const p=document.createElement(link?'div':'p');p.className=cls;if(link){const s=document.createElement('p');s.textContent=text;const a=document.createElement('a');a.textContent=link[0];a.href=link[1][0]==='#'&&link[1]!=='#dress'?HOME+link[1]:link[1];if(/^https/.test(link[1])){a.target='_blank';a.rel='noopener'}else if(link[1]==='#dress')a.onclick=e=>{e.preventDefault();closet()};else if(link[1][0]==='#')a.onclick=()=>shut(true);p.append(s,a)}else p.textContent=text;log.append(p);log.scrollTop=1e6;place();return p};
 const setChips=()=>{chips.innerHTML='';for(const c of CHIPS){const b=document.createElement('button');b.type='button';b.textContent=c;b.onclick=()=>ask(c);chips.append(b)}};
 async function ask(q){q=q.trim();if(!q||ask.busy)return;ask.busy=1;chips.innerHTML='';add('me',q);const d=mk('div','mdots','<i></i><i></i><i></i>');d.setAttribute('aria-label','Thinking');log.append(d);log.scrollTop=1e6;place();const[a,l]=await reply(q);d.remove();add('bot',a,l);talkT=Math.min(3.2,a.length/38);ask.busy=0}
 function show(){if(open)return;open=1;path=[];mode='idle';hi.classList.remove('on');chat.hidden=false;if(!log.children.length){add('bot','Hi, I’m mini Akshaya. Ask me about my research, my projects or internships.');setChips();waveT=1.7}place();if(SMALL()){const d=y-scrollY-(vh()-chat.offsetHeight-10),room=y-bh-scrollY-NAV-8;if(d>0&&room>0)scrollBy({top:Math.min(d,room),behavior:calm?'auto':'smooth'})}if(matchMedia('(hover:hover)').matches)inp.focus({preventScroll:true})}
 document.addEventListener('pointerdown',e=>{if(open&&(SMALL()||window.TOUCH)&&!chat.contains(e.target)&&!el.contains(e.target))shut(true)});
 function shut(quiet){if(!open)return;open=0;chat.hidden=true;until=o.t+20;if(!quiet)btn.focus({preventScroll:true});later()}
 chat.querySelector('form').onsubmit=e=>{e.preventDefault();const v=inp.value;inp.value='';ask(v)};chat.querySelector('header button').onclick=()=>shut();chat.onkeydown=e=>{if(e.key==='Escape')shut()};chat.querySelector('.mdress').onclick=()=>closet();
 const bring=mk('button','mback','Bring back mini me');bring.type='button';
 const hide=v=>{if(perched())unperch();gone=v;document.documentElement.classList.toggle('nomini',v);el.style.display=v?'none':'';bring.style.display=v?'':'none';store.set('mini',v?'off':'on');if(!v){placed=0;tr=leap=null;holeEl.style.scale=0;mb.style.cssText=mi.style.cssText='';sitting(0);follow();wake()}};
 chat.querySelector('.mrest').onclick=()=>{shut(true);hi.classList.remove('on');hide(true)};bring.onclick=()=>{hide(false);setTimeout(greet,900)};
 btn.onpointerenter=e=>{if(e.pointerType==='mouse'){hover=1;if(!open&&!held)greet()}};btn.onpointerleave=()=>{hover=0};btn.onfocus=()=>{if(btn.matches(':focus-visible')&&!open){hover=1;greet()}};btn.onblur=()=>{hover=0};
 /* pick her up and put her down; a plain press opens the chat */
 btn.onpointerdown=e=>{if(e.button||e.pointerType==='touch')return;btn.setPointerCapture(e.pointerId);held={sx:e.clientX,sy:e.clientY,x0:x,y0:y,on:0}};
 btn.onpointermove=e=>{if(!held)return;const dx=e.clientX-held.sx,dy=e.clientY-held.sy;if(!held.on&&Math.hypot(dx,dy)>8&&!calm&&!tr){held.on=1;if(perched()){unperch();btn.setPointerCapture(e.pointerId)}path=[];if(sit)sitting(0);el.classList.add('held');shut(true);speak('Whoa!',900)}if(held.on){x=Math.max(20,Math.min(world.W-20,held.x0+dx));y=Math.max(bh,Math.min(world.H-10,held.y0+dy));place()}};
 const drop=()=>{if(!held)return;const was=held.on;held=null;el.classList.remove('held');if(was){btn.dataset.drag=1;if(world.free(x,y)){until=o.t+25;mode='idle'}else setTimeout(()=>{const s=spot(null);if(!s)return;let bd=1e9,t=s;const c0=Math.floor(x/C),r0=Math.floor(y/C);for(let r=Math.max(0,r0-52);r<=Math.min(world.rows-1,r0+52);r++)for(let c=0;c<world.cols;c++)if(world.stand[r*world.cols+c]){const d=Math.hypot(c-c0,r-r0);if(d<bd){bd=d;t=[c,r,(c+.5)*C,(r+.5)*C]}}hole(t[2],t[3])},350)}};btn.onpointerup=drop;btn.onpointercancel=drop;
 btn.onclick=()=>{if(btn.dataset.drag){delete btn.dataset.drag;return}open?shut():show()};
 addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX;my=e.clientY}},{passive:true});document.addEventListener('pointerleave',()=>mx=null);
 let mapped=0,lt=0,ly0=scrollY;const later=()=>{clearTimeout(lt);lt=setTimeout(()=>{if(!open&&performance.now()-mapped>2500)map();follow()},300)};
 addEventListener('scroll',()=>{hover=0;stuck=0;const nw=performance.now(),dy=scrollY-ly0,dt=Math.max(8,nw-lsc);ly0=scrollY;sv=dt>200?0:sv*.7+dy/dt*300;if(dy)sdir=dy>0?1:-1;lsc=nw;if(open||hi.classList.contains('on'))place();later()},{passive:true});
 const map=()=>{measure();sharp();survey(bw,bh);mapped=performance.now();if(sit)seat();else if(placed&&!world.free(x,y)&&!path.length&&!open&&!tr&&!leap)follow();stuck=0;place()};let rt=0,rh=0;const remap=()=>{clearTimeout(rt);rt=setTimeout(map,300)};
 addEventListener('resize',remap);new ResizeObserver(()=>{const h=document.documentElement.scrollHeight;if(Math.abs(h-rh)>8){rh=h;remap()}}).observe(document.body);document.fonts&&document.fonts.ready.then(remap);
 const step=ms=>{raf=requestAnimationFrame(step);if(ms-last<30)return;const real=Math.min(.1,(ms-last)/1000),dt=Math.min(.06,real);last=ms;if(act){perform(real);return}if(document.querySelector('dialog[open]'))return;o.t+=dt;const t=o.t,air=held&&held.on;if(!leap)lift+=((air?14:0)-lift)*Math.min(1,dt*14);if(fade<1&&placed&&world.free(x,y))fade=Math.min(1,fade+dt*2.4);
  if(leap){const L=leap;L.t+=real;const k=Math.min(1,L.t/L.T);x=L.a[0]+(L.b[0]-L.a[0])*k;y=L.a[1]+(L.b[1]-L.a[1])*k*(.35+.65*k);if(L.m)big=L.m+(1-L.m)*k;lift=L.h*4*k*(1-k);o.lift=Math.max(o.lift,.45*(1-k));if(k>=1){leap=null;lift=0;big=1;el.style.transformOrigin='';lastPrint=[x,y];ask0=0}}
  if(tr)sink(real);let go=mode==='walk'&&path.length&&!open&&!air&&!hover&&!tr,ty=0;if(!go)vel=0;
  if(go){vel+=(Math.min(speed,40+Math.sqrt(500*Math.max(0,rem)))-vel)*Math.min(1,real*7);let d=vel*real;rem-=d;const ah=path[Math.min(3,path.length-1)];ty=Math.atan2(ah[0]-x,ah[1]-y);while(d>0&&path.length){const[px,py]=path[0],r=Math.hypot(px-x,py-y);if(r<=d){x=px;y=py;d-=r;path.shift()}else{const ux=(px-x)/r,uy=(py-y)/r;x+=ux*d;y+=uy*d;if(Math.hypot(x-lastPrint[0],y-lastPrint[1])>21){lastPrint=[x,y];print(ux,uy)}d=0}}o.phase+=vel*real*.105;if(!path.length)mode='idle';else step.y=ty}
  if(!stuck&&!tr&&!leap&&!open&&!hover&&!air&&t>ask0&&(path.length||sit||!comfy()||!world.free(x,y))){ask0=t+(sit?.05:Math.abs(sv)>1500?.07:.28);follow()}
  const e=(k,b,r)=>o[k]+=(b-o[k])*Math.min(1,dt*r);e('walk',go?Math.min(1.15,.8+vel/500):0,9);let want=go?step.y||0:leap?Math.atan2(leap.b[0]-leap.a[0],60)*.7:0;if(spinT>0){spinT-=dt}let df=want-o.yaw;df=Math.atan2(Math.sin(df),Math.cos(df));o.yaw+=df*Math.min(1,dt*8);e('lift',air?1:0,tr?5:12);waveT=Math.max(0,waveT-dt);talkT=Math.max(0,talkT-dt);e('wave',waveT>0&&!air&&!go?1:0,10);
  let lx=0,ly=0;if(mx!==null&&!go){lx=Math.max(-.75,Math.min(.75,(mx-x)/420));ly=Math.max(-.2,Math.min(.42,(y-bh*.75-scrollY-my)/560))}if(hover||open){ly=Math.max(ly,.3);if(open)lx*=.4}e('lookX',lx,6);e('lookY',ly,6);
  blink-=dt;if(blink<-.13)blink=2+Math.random()*3.5;const m=(waveT>0&&!go)||air?'happy':talkT>0&&Math.sin(t*16)>0?'talk':blink<0?'blink':'smile';if(S){if(m!==mood)S.a.face(mood=m);B.pose(S.a,o);S.draw()}else if(pic)pic.style.transform=sit?'':`translateY(${(-Math.abs(Math.sin(o.phase))*5*o.walk).toFixed(1)}px) rotate(${(Math.sin(o.phase)*4.5*o.walk).toFixed(1)}deg)`;put();if(open||hi.classList.contains('on'))place()};
 /* helping with a badge: flashcards.js borrows her, moves her around inside the open badge, and tells her which pose to hold */
 const perform=dt=>{o.t+=dt;if(act.perch){waveT=Math.max(0,waveT-dt);talkT=Math.max(0,talkT-dt);act.hold=waveT>0?0:1;act.happy=waveT>0;stand();if(open||hi.classList.contains('on'))place();if(!open&&!held&&strayed()){hopDown();return}}const e=(k,b,r)=>o[k]+=(b-o[k])*Math.min(1,dt*r);e('up',act.up||0,15);e('hold',act.hold||0,11);e('lift',act.lift||0,12);e('walk',0,9);e('wave',act.perch&&waveT>0?1:0,10);e('yaw',act.yaw||0,9);let lx=0;if(mx!==null&&act.hold)lx=Math.max(-.6,Math.min(.6,(mx-(act.perch?x:innerWidth/2))/620));e('lookX',lx,6);e('lookY',act.up?-.2:act.hold?.1:0,7);
  blink-=dt;if(blink<-.13)blink=2+Math.random()*3.5;const m=act.happy?'happy':talkT>0&&Math.sin(o.t*16)>0?'talk':blink<0?'blink':'smile';if(S){if(m!==mood)S.a.face(mood=m);B.pose(S.a,o);S.draw()}};
 const sharp=()=>{const m=perched()?act.perch.tall/bh:1;S&&S.size(CW,CH,m===1?Math.min(2,devicePixelRatio||1):Math.min(4,(devicePixelRatio||1)*Math.max(1,m)))},pin=()=>{measure();sharp()};
 /* after a badge is hung back up she stays standing on it, so she can hop straight to the next one. She hops down once the reader scrolls on */
 const stand=()=>{const p=act.perch,r=p.box.getBoundingClientRect();x=r.left+r.width/2+p.side;y=r.bottom+p.dip+scrollY;el.style.transformOrigin=`${CW/2}px ${FEET}px`;el.style.transform=`translate(${150+p.side-CW/2}px,${200+p.dip-FEET}px) scale(${(p.tall/bh).toFixed(4)})`};
 const strayed=()=>{const p=act.perch,v=y-scrollY;return !p.box.isConnected||v<NAV+p.tall*1.04||v>vh()-2||x<p.tall*.2||x>document.documentElement.clientWidth-p.tall*.2};
 const unperch=()=>{const p=act.perch;act=null;yard.append(el);p.box.remove();el.classList.remove('hop');el.style.transformOrigin='';pin();o.up=o.hold=0;big=1;placed=1;fade=1;lastPrint=[x,y];ask0=0;put();return p.tall/bh};
 const hopDown=()=>{const tall=act.perch.tall,v=y-scrollY,m=unperch(),{cols,rows,stand:st}=world;hi.classList.remove('on');let t=null,bd=1e9;
  if(!calm&&v>-30&&v-tall<vh()+30){const go=Math.max(-.35*vh(),Math.min(.45*vh(),sv*.7)),a=Math.max(0,Math.ceil((scrollY+go+NAV+bh+(sdir>0?vh()*.16:8))/C)),b=Math.min(rows-1,Math.floor((scrollY+go+vh()*(sdir>0?.96:.8))/C));for(let r=a;r<=b;r++)for(let c=0;c<cols;c++)if(st[r*cols+c]){const d=Math.hypot((c+.5)*C-x,(r+.5)*C-y);if(d<bd){bd=d;t=[(c+.5)*C,(r+.5)*C]}}}
  if(!t){placed=0;put();later();return}big=m;el.style.transformOrigin=`${CW/2}px ${FEET}px`;leap={a:[x,y],b:t,t:0,T:Math.min(.85,.5+bd/900),h:CH*(sdir>0?.18:.32)+bd*(sdir>0?.06:.12),m};put()};
 window.MINI={
  /* returns where her feet are on the screen (or no spot, if she is out of sight), and her size */
  take(host,tall){const on=perched()?act.perch:null;if(gone||(act&&!on)||!(S||pic||calm)||!world.ok||el.style.display==='none')return null;shut(true);hi.classList.remove('on');measure();if(on)stand();const see=placed&&!tr&&!leap&&y>scrollY+NAV+30&&y-(on?tall:bh)<scrollY+vh();big=1;
   act={x,y,see};held=null;path=[];vel=0;mode='idle';tr=leap=null;lift=0;waveT=0;el.classList.remove('hop','held');holeEl.style.scale=0;mb.style.cssText=mi.style.cssText='';if(sit)sitting(0);o.sit=0;
   const m=tall/bh;host.append(el);if(on)on.box.remove();el.inert=true;el.classList.add('hop');el.style.opacity=1;el.style.transform='';S&&S.size(CW,CH,Math.min(4,(devicePixelRatio||1)*Math.max(1,m)));return{see,x,y:y-scrollY,w:CW,feet:FEET,m,from:on?1:1/m,on:on&&on.host}},
  /* leave her standing on the badge (host), at the strap's side */
  perch(host,c){if(!act||calm||gone)return;const box=document.createElement('div');box.className='mperch';host.append(box);box.append(el);act={perch:{box,host,...c}};el.inert=false;placed=1;fade=1;measure();sharp();stand()},
  pose(p){if(act)Object.assign(act,{up:0,hold:0,lift:0,yaw:0,happy:0},p)},
  /* the floor she hops back down to */
  floor(){if(!act||!world.ok)return null;if(act.see&&act.y-bh>=scrollY+NAV&&act.y<=scrollY+vh()-4&&world.free(act.x,act.y))return{x:act.x,y:act.y-scrollY};const s=spot(null);return s&&{x:s[2],y:s[3]-scrollY}},
  give(at){if(!act||act.perch)return;act=null;yard.append(el);el.inert=false;el.classList.remove('hop');el.style.transformOrigin='';pin();o.up=o.hold=0;if(at){x=at.x;y=at.y+scrollY;placed=1;fade=1;lastPrint=[x,y]}else placed=0;ask0=0;put();later()}};
 const wake=()=>{if((S||pic)&&!raf&&!gone&&!document.hidden){last=performance.now();raf=requestAnimationFrame(step)}},sleep=()=>{cancelAnimationFrame(raf);raf=0};
 document.addEventListener('visibilitychange',()=>document.hidden?sleep():wake());
 const LK=()=>{try{return JSON.parse(store.get('look'))}catch{return null}};
 const wear=l=>{LOOK=l;store.set('look',JSON.stringify(l));if(S){S.wear(l);mood='';S.a.face(mood='smile')}else still()};

 /* ---------- the dress-up game ---------- */
 const NAMES={top:[['knit','Black knit over a shirt'],['blouse','White blouse'],['cardi','Taupe cardigan']],pants:[['black','Black trousers'],['gray','Gray trousers'],['wine','Burgundy trousers']],bag:[['tote','Black tote'],['brown','Brown shoulder bag'],[null,'No bag','None']],glasses:[[true,'Glasses'],[false,'No glasses','None']]};
 let pics=null;
 function closet(){if(document.querySelector('dialog.dress'))return;shut(true);hi.classList.remove('on');const D=mk('dialog','dress',`<div class="bar ui"><i></i><i></i><i></i><span>my_closet.app</span><button type="button" class="dx" aria-label="Close">×</button></div><div class="db"><div class="ds">${S?'<canvas aria-hidden="true"></canvas>':`<img src="images/mini-${LOOK.id||'cardi'}.png" alt="">`}<p class="dsay" role="status"></p></div><div class="dc"><h2>Pick my <mark>outfit</mark></h2><p class="aside">(${S?'drag me to spin me around':'choose a look'})</p><h3>Full outfits</h3><div class="dl"></div>${S?'<h3>Or mix and match</h3><div class="dm"></div>':''}<div class="df">${S?'<button type="button" class="btn dr">Surprise me</button>':''}<button type="button" class="btn full dn">Done</button></div></div></div>`);D.setAttribute('aria-label','Pick my outfit');
  const looks=[...B.LOOKS,...MODEL?[B.LEHENGA]:[]],same=(a,b)=>['top','pants','bag','glasses'].every(k=>(a[k]||null)===(b[k]||null));let G=null,yaw=0,vy=0,spin=0,drag=null,r=0,tt=0,cur={...LOOK},gl=0;const say=D.querySelector('.dsay');
  const lines=['Love this one.','Ooh, good choice.','I’d wear this to a summit.','Ready for an office visit.','This is so me.'];let li=0;
  const draw=()=>{D.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',same(looks[b.dataset.l],cur)));D.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',(cur[b.dataset.k]??null)===NAMES[b.dataset.k][b.dataset.i][0]||(b.dataset.k==='glasses'&&!!cur.glasses===NAMES.glasses[b.dataset.i][0])))};
  const pick=l=>{cur={...l};wear({...l});if(G){G.wear(l);G.a.face('happy');gl=1.3;if(!calm)spin=Math.PI*2}else D.querySelector('.ds img').src=`images/mini-${l.id}.png`;say.textContent=lines[li++%lines.length];draw()};
  const base=l=>l.top==='lehenga'?{...B.LOOKS[2]}:{...l};
  const undo=back(()=>end());D.showModal();
  if(S){G=B.stage(D.querySelector('.ds canvas'),cur);const cv=D.querySelector('.ds canvas'),fit=()=>{const q=cv.getBoundingClientRect();G.size(q.width,q.height,Math.min(2,devicePixelRatio||1))};fit();addEventListener('resize',fit);D.fit=fit;
   if(!pics){pics={l:[...B.LOOKS,B.LEHENGA].map(l=>G.shot(l,null,130,176))};for(const k of['top','pants','bag'])pics[k]=B.LOOKS.map(l=>G.shot(l,k,100,100));pics.g=G.shot(B.LOOKS[0],'glasses',100,100)}
   cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,yaw];spin=0};cv.onpointermove=e=>{if(drag){const n=drag[1]+(e.clientX-drag[0])*.012;vy=n-yaw;yaw=n}};cv.onpointerup=cv.onpointercancel=()=>drag=null;
   let lm=performance.now();const tick=ms=>{r=requestAnimationFrame(tick);if(ms-lm<24)return;const dt=Math.min(.05,(ms-lm)/1000);lm=ms;tt+=dt;if(spin>0){const d=Math.min(spin,dt*(2+spin*2.4));yaw+=d;spin-=d}else if(!drag){yaw+=vy;vy*=.93;const n=Math.round(yaw/(Math.PI*2))*Math.PI*2;if(Math.abs(vy)<.004)yaw+=(n-yaw)*Math.min(1,dt*1.6)}if(gl>0&&(gl-=dt)<=0)G.a.face('smile');B.pose(G.a,{walk:0,phase:0,wave:0,yaw,lookX:0,lookY:.05,t:tt,tilt:Math.sin(tt*1.2)*.03});G.draw()};r=requestAnimationFrame(tick)}
  D.querySelector('.dl').innerHTML=looks.map((l,i)=>`<button type="button" data-l="${i}"><img src="${S?pics.l[l.id==='lehenga'?3:i]:`images/mini-${l.id}.png`}" alt=""><span>${SMALL()?{knit:'Black knit',blouse:'White blouse',cardi:'Cardigan',lehenga:'Lehenga'}[l.id]:l.name}</span></button>`).join('');
  if(S)D.querySelector('.dm').innerHTML=Object.keys(NAMES).map(k=>`<div role="group" aria-label="${{top:'Tops',pants:'Trousers',bag:'Bags',glasses:'Glasses'}[k]}">${NAMES[k].map(([v,n,sh],i)=>{const src=k==='bag'?(v==='tote'?pics.bag[0]:v?pics.bag[2]:''):k==='glasses'?(v?pics.g:''):pics[k][i];return`<button type="button" data-k="${k}" data-i="${i}" aria-label="${n}" title="${n}">${src?`<img src="${src}" alt="">`:`<em>${sh||n}</em>`}</button>`}).join('')}</div>`).join('');
  D.querySelector('.dl').onclick=e=>{const b=e.target.closest('[data-l]');if(b)pick(looks[b.dataset.l])};const dm=D.querySelector('.dm');if(dm)dm.onclick=e=>{const b=e.target.closest('[data-k]');if(b){const n=base(cur);n[b.dataset.k]=NAMES[b.dataset.k][b.dataset.i][0];delete n.id;delete n.name;pick(n)}};
  const rn=D.querySelector('.dr');if(rn)rn.onclick=()=>{const n={};for(const k in NAMES)n[k]=NAMES[k][Math.random()*NAMES[k].length|0][0];same(n,cur)?rn.onclick():pick(n)};
  const end=()=>{undo();cancelAnimationFrame(r);D.fit&&removeEventListener('resize',D.fit);G&&G.end();D.close();D.remove();if(!gone){btn.focus({preventScroll:true});waveT=1.6;speak('Thanks! How do I look?',2400)}};D.querySelector('.dx').onclick=D.querySelector('.dn').onclick=end;D.oncancel=e=>{e.preventDefault();end()};D.onclick=e=>{if(e.target===D)end()};draw();D.querySelector('.dl button').focus({preventScroll:true})}
 const dressHash=()=>{if(location.hash==='#dress'){try{history.replaceState(null,'',location.pathname+location.search)}catch{}closet()}};addEventListener('hashchange',dressHash);

 const first=()=>{if(ledge&&!gone&&scrollY<40&&!location.hash){sitting(1);seat();setTimeout(()=>{if(sit&&!open&&!document.querySelector('dialog[open]')){store.set('met','1');waveT=2.6;speak('Hi! '+TAP+' me to chat',4200)}},900);return}follow();setTimeout(()=>{if(!open&&!gone&&!store.get('met')&&seen()&&!document.querySelector('dialog[open]')){store.set('met','1');waveT=2;speak('Hi! '+TAP+' me to chat',3400)}},2600)};
 const flat=()=>{const i=new Image;i.alt='';el.querySelector('canvas').replaceWith(i);if(calm)el.style.transition='opacity .25s';else pic=i;B=B||{LOOKS:['knit','blouse','cardi'].map((id,k)=>({id,name:['Black knit and glasses','White blouse and gray trousers','Cardigan and burgundy trousers'][k],top:id})),LEHENGA:{id:'lehenga',name:'Green lehenga',top:'lehenga'}};S=null;wear(LK()||(MODEL?B.LEHENGA:B.LOOKS[2]));map();wake();first();dressHash()};
 if(store.get('mini')==='off'){gone=1;document.documentElement.classList.add('nomini');el.style.display='none'}else bring.style.display='none';measure();
 if(calm){flat();return}
 const root=new URL('.',here?here.src:location.href);
 import(new URL('avatar-body.js?v=8',root)).then(m=>{B=m;LOOK=LK()||(MODEL?m.LEHENGA:m.LOOKS[2]);S=m.stage(el.querySelector('canvas'),LOOK);map();wake();first();dressHash();el.dataset.ready=1}).catch(e=>{console.warn('3D is off here',e);B=null;flat()})}
const go=()=>(window.requestIdleCallback||(f=>setTimeout(f,300)))(start,{timeout:1500});document.readyState==='complete'?go():addEventListener('load',go);
})();
