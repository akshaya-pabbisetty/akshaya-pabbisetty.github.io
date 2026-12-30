/* Phone touches shared by every page.
   backClose(fn): while a card, photo or the closet is open, the phone's back button runs fn (close it) instead of leaving the site.
   It returns a function to call when the thing is closed some other way. */
(()=>{
const touch=matchMedia('(pointer:coarse)').matches;window.TOUCH=touch;
const open=[];let skip=0,owed=0,timer=0;
window.backClose=fn=>{if(!touch)return()=>{};const it={fn};try{history.scrollRestoration='manual';history.pushState({sheet:1},'')}catch{return()=>{}}open.push(it);
 return()=>{const i=open.indexOf(it);if(i<0)return;open.splice(i,1);owed++;clearTimeout(timer);timer=setTimeout(()=>{skip++;history.go(-owed);owed=0},0)}};
addEventListener('popstate',()=>{if(!open.length||skip||open.length===1)setTimeout(()=>{if(!open.length)history.scrollRestoration='auto'},50);if(skip){skip--;return}const it=open.pop();if(it)it.fn()});
/* people tap on a phone, they don't click */
if(touch)document.querySelectorAll('.aside').forEach(e=>{e.textContent=e.textContent.replace(/\bclick\b/,'tap')});
})();
