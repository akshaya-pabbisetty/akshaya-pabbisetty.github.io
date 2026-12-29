/* Mini Akshaya: walks along the bottom of the page, looks at the cursor, says hi, and answers questions in a speech bubble.
   Answers come from the FACTS list below. To connect a real AI later, put the address of the chat server in CHAT_URL.
   The key must stay on that server. Never put an API key in this file: everyone can read it. */
const CHAT_URL='';
const here=document.currentScript,OUTFIT=/modeling/.test(location.pathname)?'lehenga':'work',HOME=OUTFIT==='work'?'':'index.html';
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const store={get(k){try{return sessionStorage.getItem(k)}catch{return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch{}}};
/* [words to look for, answer, [button, link]] : the first match with the most hits wins */
const MAIL=['Email me','mailto:akshayapabbisetty@gmail.com'];
const FACTS=[
[/\b(real|human|bot|robot|chatbot|are you ai|an ai|chatgpt|claude|actually you)\b/g,'I’m a little chatbot version of Akshaya, not the real one. I only know what’s on this website. For anything else, email the real me.',MAIL],
[/\b(home address|where do you live|phone|your number|your age|how old|birthday|boyfriend|girlfriend|dating|are you single|married|snap|snapchat|password|salary|gpa)\b/g,'I keep that private. If it’s for work or school, you can email the real me.',MAIL],
[/\b(intern|internship|internships|hire|hiring|job|jobs|available|availability|recruit|recruiter|recruiting|open to|full.?time|co-?op)\b/g,'Yes, I’m open to internships in software engineering and AI. The fastest way to reach me is email or the form at the bottom of the page.',['Go to contact','#contact']],
[/\b(contact|email|reach|message|talk to you|linkedin|connect)\b/g,'You can email me at akshayapabbisetty@gmail.com, find me on LinkedIn, or use the form at the bottom of the page.',['Go to contact','#contact']],
[/\b(cancer|health|healthcare|medical|hospital|hospitals|diagnosis|honors research|india)\b/g,'In fall 2025 I studied how AI could help find cancer earlier in places with few specialists, with a close look at India. AI can help read scans, but cost, data and access get in the way, and doctors still have to check its work.',['See that research','#cancer']],
[/\b(research|paper|chi|silicon|alert|alerts|emergency|emergencies|simulat\w*|residents?|polisim|publish\w*|barcelona)\b/g,'I test emergency alerts on AI “residents” before real people see them. Across 17 alerts, putting the action first gave a small but steady lift in what they remembered. Our paper was accepted at a CHI 2026 workshop.',['See my research','#research']],
[/\b(hollow|twin|watch|underground|patriot|hackfest|3d)\b/g,'Hollow Twin is a 3D city underground. When the power fails, it warns each block before it goes dark. I made the family watch, with an “I’m OK” button that gets through when the network is down.',['Open Hollow Twin','#hollow']],
[/\b(mediz|medicine|drug|drugs|fda|label|vthacks|virginia tech|insurance)\b/g,'MediZ turns an FDA drug label into a guide patients can read. A doctor picks a medicine, and every claim links back to the label. My team built it at VTHacks 14.',['Open MediZ','#mediz']],
[/\b(safersync|safer|ship|ships|aws|amazon|bedrock|summit|cargo|convoy)\b/g,'SaferSync watches over a group of cargo ships, spots threats with AI, and asks a person before anything big happens. I designed the dashboard. My team built it at the AWS Summit in Washington, DC.',['Open SaferSync','#safersync']],
[/\b(immigrant|hall|honor|ihh|museum|proof of arrival|challenge\w*|trailblazers)\b/g,'I’m a web development intern at the Immigrant Hall of Honor. It started when my team built them a prototype called Proof of Arrival, one of three winners in their Challenge+X challenge.',['Open that project','#ihh']],
[/\b(color|colour|colors|selfie|working on now|working on)\b/g,'Right now I’m building Color Analysis with a friend. You take a selfie and it finds the colors that suit you.',['See my projects','#projects']],
[/\b(project|projects|built|build|portfolio|apps?|hackathon|hackathons|made)\b/g,'My favorites are Hollow Twin, MediZ, SaferSync and the Immigrant Hall of Honor site. Click a card and it flips open with a film of the real app.',['See my projects','#projects']],
[/\b(class|classes|course|courses|coursework|data structures|cs ?\d+|minesweeper|malloc|school project)\b/g,'I’ve taken computer systems, data structures, low-level C and data analysis in R. Each class card has small projects you can play with.',['See my classes','#class']],
[/\b(skill|skills|language|languages|python|java|javascript|typescript|react|code in|tech stack|stack|tools)\b/g,'I write Python, Java, C, TypeScript, JavaScript and R. I also use React, AWS, the Gemini API, Git and Linux.',['See what I built with them','#projects']],
[/\b(club|crowdstrike|event|events|office|visit|visits|badge|badges|officer|marketing)\b/g,'I’m an officer in the AI Club at Mason, where I run outreach, social media and promotion. We also visit offices, like CrowdStrike’s in Arlington.',['See my badges','#badges']],
[/\b(work|worked|experience|resume|blogiq|assistant)\b/g,'I’m a web development intern at the Immigrant Hall of Honor and a research assistant at George Mason. Before that I interned at BlogIQ.ai.',['See my experience','#experience']],
[/\b(win|won|winner|award|awards|prize|achievements?|scholarship)\b/g,'My team was one of three winners in the Immigrant Hall of Honor’s Challenge+X challenge. I also made the Dean’s List and have the Mason Excellence Scholarship.',['See my badges','#badges']],
[/\b(school|college|university|mason|gmu|major|study|studying|graduat\w*|degree|year|student|honors)\b/g,'I study computer science at George Mason University, in the Honors College. I graduate in May 2029.',['See my experience','#experience']],
[/\b(model|modeling|modelling|photo|photos|pictures|shoot|lehenga|saree|sari|outfit|clothes|wearing)\b/g,'I model too. The photos have their own page, with lehengas, sarees and studio shoots.',['See the photos','modeling.html']],
[/\b(github|repo|repos|source)\b/g,'My GitHub has the same projects, plus videos of each one. My class code stays private.',['Open my GitHub','https://github.com/akshaya-pabbisetty']],
[/\b(who are you|about you|about yourself|yourself|introduce|akshaya|tell me more|what do you do)\b/g,'I’m Akshaya. I study computer science at George Mason, research how AI can test emergency alerts, and build apps at hackathons.',['See my work','#projects']],
[/\b(thanks|thank you|thx|cool|awesome|love|nice|amazing|great|cute)\b/g,'Thank you! Want to see something else?'],
[/\b(bye|goodbye|see you|later|gtg)\b/g,'Bye! Thanks for stopping by.'],
[/\b(hi|hey|hello|hola|yo|sup|namaste|good (morning|evening|afternoon))\b/g,'Hi! Ask me about my research, my projects or internships.']];
const CHIPS=['What do you research?','Show me a project','Are you open to internships?','What’s the AI Club?'];
const answer=q=>{q=' '+q.toLowerCase().replace(/[’']/g,'')+' ';let best=null,n=0;for(const f of FACTS){const h=(q.match(f[0])||[]).length;if(h>n){n=h;best=f}}return best?[best[1],best[2]]:['I don’t know that one. I only know what’s on this website, but the real me can answer.',MAIL]};
const past=[];
async function reply(q){past.push({role:'user',content:q});if(CHAT_URL){try{const r=await fetch(CHAT_URL,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({messages:past.slice(-10)}),signal:AbortSignal.timeout(20000)});const j=await r.json();if(r.ok&&j.reply){past.push({role:'assistant',content:j.reply});return[j.reply,answer(q)[1]]}}catch{}}
 await new Promise(r=>setTimeout(r,calm?0:650));const a=answer(q);past.push({role:'assistant',content:a[0]});return a}

const css=document.createElement('style');css.textContent=`
#mini{position:fixed;left:0;bottom:calc(var(--h)*-.075);z-index:20;width:var(--w);height:var(--h);pointer-events:none;will-change:transform;--w:150px;--h:210px}
#mini canvas,#mini>img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%}
#mini>button{all:unset;position:absolute;left:24%;right:24%;top:10%;bottom:10%;border-radius:40px;pointer-events:auto;cursor:pointer;touch-action:none}
#mini.held>button{cursor:grabbing}#mini>button:focus-visible{outline:3px solid #3B82C4;outline-offset:2px}
#mini::after{content:"";position:absolute;z-index:-1;left:27%;right:27%;bottom:9.5%;height:12px;border-radius:50%;background:radial-gradient(rgba(12,20,40,.34),transparent 70%);transform:translateY(var(--lift,0px));opacity:var(--sh,1)}
.mhi,.mchat{position:fixed;z-index:21;background:#fff;color:#14213D;box-shadow:0 0 0 2px #14213D,0 16px 40px rgba(12,20,40,.3);font-family:Poppins,system-ui,sans-serif;letter-spacing:-.01em}
.mhi{padding:9px 17px;border-radius:20px;font-weight:500;font-size:16px;line-height:1.35;white-space:nowrap;pointer-events:none;opacity:0;scale:.7;transform-origin:50% 100%;transition:opacity .18s,scale .25s cubic-bezier(.3,1.7,.5,1)}
.mhi.on{opacity:1;scale:1}
.mhi::after,.mchat::after{content:"";position:absolute;left:var(--tail,50%);bottom:-11px;width:20px;height:20px;margin-left:-10px;background:#fff;border:solid #14213D;border-width:0 2px 2px 0;border-radius:0 0 4px 0;rotate:45deg}
.mchat{display:flex;flex-direction:column;width:min(350px,100vw - 24px);max-height:min(450px,100dvh - var(--up,230px) - 74px);border-radius:24px;opacity:1}
.mchat[hidden]{display:none}
@media not (prefers-reduced-motion:reduce){.mchat{animation:mpop .3s cubic-bezier(.3,1.5,.5,1)}@keyframes mpop{from{opacity:0;scale:.8}}}
.mchat header{display:flex;align-items:center;gap:8px;padding:12px 12px 8px 20px}
.mchat header b{font:400 25px/1 'Instrument Serif',serif;letter-spacing:-.02em}.mchat header small{font-size:14px;color:#46536B;margin-right:auto}
.mchat header button{all:unset;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;font-size:24px;cursor:pointer}.mchat header button:hover{background:#EEF4FA}
.mlog{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:4px 18px 10px;display:flex;flex-direction:column;gap:10px;font-size:16px;line-height:1.5}
.mlog p{margin:0}.mlog .me{align-self:flex-end;max-width:85%;padding:8px 14px;border-radius:18px 18px 5px 18px;background:#14213D;color:#fff;overflow-wrap:anywhere}
.mlog a{display:inline-block;margin-top:6px;font-weight:600;text-underline-offset:4px}
.mdots{display:flex;gap:5px;padding:8px 0}.mdots i{width:9px;height:9px;border-radius:50%;background:#7FA6CB;animation:mdot 1s infinite}.mdots i:nth-child(2){animation-delay:.15s}.mdots i:nth-child(3){animation-delay:.3s}@keyframes mdot{40%{transform:translateY(-5px)}}
.mchips{display:flex;flex-wrap:wrap;gap:7px;padding:2px 16px 10px}.mchips button{all:unset;padding:8px 14px;border-radius:99px;background:#C9DDF0;font-weight:500;font-size:14px;line-height:1.35;cursor:pointer}.mchips button:hover{background:#A9C8E6}
.mchat form{display:flex;gap:8px;padding:4px 12px 6px}.mchat input{flex:1;min-width:0;height:44px;padding:0 16px;border:2px solid #C9DDF0;border-radius:99px;background:#fff;color:#14213D;font:400 16px Poppins,sans-serif}.mchat input::placeholder{color:#5B677D}
.mchat form button{all:unset;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#14213D;color:#fff;cursor:pointer;font-size:20px;flex:none}
.mrest{all:unset;align-self:center;padding:4px 10px 12px;font-size:14px;color:#46536B;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.mchat :is(button,input,a):focus-visible,.mrest:focus-visible{outline:3px solid #3B82C4;outline-offset:2px}
.mback{position:fixed;z-index:20;right:14px;bottom:14px;min-height:44px;padding:0 18px;border:2px solid #14213D;border-radius:99px;background:#fff;color:#14213D;font:600 15px Poppins,sans-serif;cursor:pointer}
@media(max-width:700px){#mini{--w:112px;--h:157px}}`;document.head.append(css);

const mk=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h)e.innerHTML=h;document.body.append(e);return e};
function start(){
 const el=mk('div');el.id='mini';el.innerHTML='<canvas aria-hidden="true"></canvas><button type="button" aria-haspopup="dialog" aria-label="Chat with mini Akshaya"></button>';
 const btn=el.querySelector('button'),hi=mk('div','mhi');hi.setAttribute('aria-hidden','true');
 const chat=mk('div','mchat',`<header><b>mini Akshaya</b><small>${CHAT_URL?'(AI chatbot)':'(chatbot)'}</small><button type="button" aria-label="Close chat">×</button></header><div class="mlog" role="log" aria-live="polite"></div><div class="mchips"></div><form><input type="text" maxlength="300" autocomplete="off" aria-label="Ask me something" placeholder="Ask me something"><button aria-label="Send">↑</button></form><button type="button" class="mrest">Hide mini me</button>`);chat.hidden=true;chat.setAttribute('role','dialog');chat.setAttribute('aria-label','Chat with mini Akshaya');
 const log=chat.querySelector('.mlog'),inp=chat.querySelector('input'),chips=chat.querySelector('.mchips');
 const W=()=>el.offsetWidth,H=()=>el.offsetHeight;
 let x=Math.min(innerWidth*.78,innerWidth-W()),y=0,vy=0,dir=-1,mode='idle',until=0,goal=x,hover=0,held=null,said=0,open=0,talkT=0,waveT=0,mx=null,my=null,gone=0;
 const o={walk:0,phase:0,wave:0,yaw:0,lookX:0,lookY:0,lift:0,t:0};
 const place=()=>{const cx=x+W()/2,up=H()*.86-y;for(const b of[hi,chat]){if(b===chat&&chat.hidden)continue;const w=b.offsetWidth,l=Math.max(12,Math.min(innerWidth-w-12,cx-w/2));b.style.left=l+'px';b.style.bottom=Math.min(up,innerHeight-80)+'px';b.style.setProperty('--tail',Math.max(26,Math.min(w-26,cx-l))+'px')}chat.style.setProperty('--up',up+'px')};
 const speak=(t,ms=2200)=>{hi.textContent=t;hi.classList.add('on');place();clearTimeout(speak.t);speak.t=setTimeout(()=>hi.classList.remove('on'),ms)};
 const greet=()=>{waveT=1.7;speak(['Hi!','Hi! Want to chat?','Hey, ask me anything'][said++%3])};
 const add=(cls,text,link)=>{const p=document.createElement(link?'div':'p');p.className=cls;if(link){const s=document.createElement('p');s.textContent=text;const a=document.createElement('a');a.textContent=link[0];a.href=link[1][0]==='#'?HOME+link[1]:link[1];if(/^https/.test(link[1])){a.target='_blank';a.rel='noopener'}else if(link[1][0]==='#')a.onclick=()=>shut(true);p.append(s,a)}else p.textContent=text;log.append(p);log.scrollTop=1e6;place();return p};
 const setChips=()=>{chips.innerHTML='';for(const c of CHIPS){const b=document.createElement('button');b.type='button';b.textContent=c;b.onclick=()=>ask(c);chips.append(b)}};
 async function ask(q){q=q.trim();if(!q||ask.busy)return;ask.busy=1;chips.innerHTML='';add('me',q);const d=mk('div','mdots','<i></i><i></i><i></i>');d.setAttribute('aria-label','Thinking');log.append(d);log.scrollTop=1e6;place();const[a,l]=await reply(q);d.remove();add('bot',a,l);talkT=Math.min(3.2,a.length/38);ask.busy=0}
 function show(){if(open)return;open=1;hi.classList.remove('on');mode='idle';chat.hidden=false;if(!log.children.length){add('bot','Hi, I’m mini Akshaya. Ask me about my research, my projects or internships.');setChips();waveT=1.7}place();if(matchMedia('(hover:hover)').matches)inp.focus({preventScroll:true})}
 function shut(quiet){if(!open)return;open=0;chat.hidden=true;until=o.t+1.2;if(!quiet)btn.focus({preventScroll:true})}
 chat.querySelector('form').onsubmit=e=>{e.preventDefault();const v=inp.value;inp.value='';ask(v)};chat.querySelector('header button').onclick=()=>shut();chat.onkeydown=e=>{if(e.key==='Escape')shut()};
 const back=mk('button','mback','Bring back mini me');back.type='button';
 const hide=v=>{gone=v;el.hidden=v;el.style.display=v?'none':'';back.hidden=!v;back.style.display=v?'':'none';store.set('mini',v?'off':'on');if(!v)wake()};
 chat.querySelector('.mrest').onclick=()=>{shut(true);hi.classList.remove('on');hide(true)};back.onclick=()=>{hide(false);setTimeout(greet,300)};
 btn.onpointerenter=e=>{if(e.pointerType==='mouse'){hover=1;if(!open&&!held)greet()}};btn.onpointerleave=()=>{hover=0;until=o.t+.9};btn.onfocus=()=>{if(btn.matches(':focus-visible')&&!open){hover=1;greet()}};btn.onblur=()=>{hover=0};
 /* pick her up: drag and drop, a plain press opens the chat */
 btn.onpointerdown=e=>{if(e.button)return;btn.setPointerCapture(e.pointerId);held={sx:e.clientX,sy:e.clientY,x0:x,y0:y,on:0}};
 btn.onpointermove=e=>{if(!held)return;const dx=e.clientX-held.sx,dy=e.clientY-held.sy;if(!held.on&&Math.hypot(dx,dy)>8&&!calm){held.on=1;el.classList.add('held');shut(true);speak('Whoa!',900)}if(held.on){x=Math.max(-W()*.2,Math.min(innerWidth-W()*.8,held.x0+dx));y=Math.min(0,Math.max(-(innerHeight-H()),held.y0+dy))}};
 const drop=()=>{if(!held)return;const was=held.on;held=null;el.classList.remove('held');vy=0;if(was)btn.dataset.drag=1;until=o.t+1.4};btn.onpointerup=drop;btn.onpointercancel=drop;
 btn.onclick=()=>{if(btn.dataset.drag){delete btn.dataset.drag;return}open?shut():show()};
 addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX;my=e.clientY}},{passive:true});document.addEventListener('pointerleave',()=>mx=null);
 addEventListener('resize',()=>{x=Math.min(x,innerWidth-W());size();place()});
 let S=null,raf=0,last=0,blink=2,mood='smile',size=()=>{};
 const step=ms=>{raf=requestAnimationFrame(step);if(ms-last<30)return;const dt=Math.min(.06,(ms-last)/1000);last=ms;if(document.querySelector('dialog[open]'))return;o.t+=dt;const t=o.t,air=held&&held.on||y<0;
  if(!(held&&held.on)&&y<0){vy+=2600*dt;y=Math.min(0,y+vy*dt);if(y===0){if(vy>260){vy=-vy*.28;y=-1}else vy=0}}
  if(!open&&!hover&&!held&&!air){if(mode==='idle'&&t>until){mode='walk';const m=innerWidth-W();goal=Math.random()*m;if(Math.abs(goal-x)<m*.18)goal=x>m/2?x-m*.4:x+m*.4;goal=Math.max(0,Math.min(m,goal));dir=Math.sign(goal-x)||1}
   if(mode==='walk'){const v=(innerWidth<700?38:56)*dt;x+=dir*v;o.phase+=dt*7.2;if((goal-x)*dir<=0){mode='idle';until=t+2.5+Math.random()*4}}}else if(!air&&mode==='walk'){mode='idle';until=t+1}
  const go=mode==='walk'&&!air&&!open&&!hover&&!held,e=(k,b,r)=>o[k]+=(b-o[k])*Math.min(1,dt*r);e('walk',go?1:0,9);e('yaw',go?dir*1.05:0,7);e('lift',air?1:0,12);waveT=Math.max(0,waveT-dt);talkT=Math.max(0,talkT-dt);e('wave',waveT>0&&!air?1:0,10);
  let lx=0,ly=0;const near=mx!==null&&!go;if(near){const hx=x+W()/2,hy=innerHeight-H()*.66+y;lx=Math.max(-.75,Math.min(.75,(mx-hx)/420));ly=Math.max(-.22,Math.min(.42,(hy-my)/560))}if(hover||open){ly=Math.max(ly,.3);if(open)lx*=.4}if(go)lx=-dir*.25;e('lookX',lx,6);e('lookY',ly,6);
  blink-=dt;if(blink<-.13)blink=2+Math.random()*3.5;const m=waveT>0||air?'happy':talkT>0&&Math.sin(t*16)>0?'talk':blink<0?'blink':'smile';if(m!==mood)S.a.face(mood=m);
  S.pose(S.a,o);S.draw();el.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;el.style.setProperty('--lift',-y+'px');el.style.setProperty('--sh',Math.max(.25,1+y/500));if(open||hi.classList.contains('on'))place()};
 const wake=()=>{if(S&&!raf&&!gone&&!document.hidden){last=performance.now();raf=requestAnimationFrame(step)}},sleep=()=>{cancelAnimationFrame(raf);raf=0};
 document.addEventListener('visibilitychange',()=>document.hidden?sleep():wake());
 const flat=()=>{const i=new Image;i.src=`images/mini-${OUTFIT}.png`;i.alt='';el.querySelector('canvas').replaceWith(i);x=innerWidth-W()-8;el.style.transform=`translate(${x}px,0)`;place()};
 const first=()=>setTimeout(()=>{if(!open&&!gone&&!store.get('met')){store.set('met','1');waveT=1.9;speak('Hi! Tap me to chat',3200)}},900);
 if(store.get('mini')==='off')hide(true);else back.style.display='none';
 if(calm){flat();return}
 const base=new URL('.',here?here.src:location.href);
 import(new URL('avatar-body.js?v=1',base)).then(m=>{const cv=el.querySelector('canvas');S=m.stage(cv,OUTFIT);S.pose=m.pose;size=()=>S.size(W(),H(),Math.min(2,devicePixelRatio||1));size();until=3.5;wake();first();el.dataset.ready=1}).catch(()=>{flat();first()})}
const go=()=>(window.requestIdleCallback||(f=>setTimeout(f,300)))(start,{timeout:1500});document.readyState==='complete'?go():addEventListener('load',go);
