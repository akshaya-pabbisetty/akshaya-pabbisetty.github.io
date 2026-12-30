/* The hand that takes a badge off its hook. Drawn here as two layers: the back of the hand goes behind the lanyard, the curled fingers go in front.
   0,0 is where the fingers close on the strap. The arm runs off to the upper right. */
(()=>{
const D=`<defs><linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#C58E68"/><stop offset=".55" stop-color="#B07A55"/><stop offset="1" stop-color="#8F5E41"/></linearGradient><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#F5DC98"/><stop offset="1" stop-color="#B98B2E"/></linearGradient><linearGradient id="hn" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#B8283C"/><stop offset="1" stop-color="#6E0E1C"/></linearGradient></defs>`;
const E='#6E422C',ln=`stroke="${E}" stroke-width="1.1" stroke-opacity=".55"`;
const SL={knit:['#2B2B31','#17171B'],blouse:['#FBFAF6','#D9D8D2'],cardi:['#B3A596','#8E8072']};
const F=[[-29,43],[-14.6,47],[0,45],[13.8,37]];
const svg=(c,b)=>`<svg class="${c}" width="1" height="1" viewBox="0 0 1 1" aria-hidden="true">${D}<g transform="rotate(-17)"><g class="arm">${b}</g></g></svg>`;
window.HAND=top=>{const s=SL[top]||SL.cardi;return{
back:svg('hb',`<linearGradient id="hc" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${s[0]}"/><stop offset="1" stop-color="${s[1]}"/></linearGradient>
<g class="reach">${F.map(([y,l],i)=>`<rect x="${-46+[6,0,3,12][i]}" y="${y}" width="60" height="15" rx="7.500" fill="url(#hs)" ${ln}/>`).join('')}</g>
<path d="M-12-29C-24-29-25-20-24-8L-23 14C-23 27-16 30-6 30L30 31C50 32 62 25 78 20L104 19V-19L78-20C62-23 52-36 30-35Z" fill="url(#hs)" ${ln}/>
<path d="M36 22C46 20 54 10 52-4" fill="none" stroke="${E}" stroke-width="1.600" stroke-opacity=".35" stroke-linecap="round"/>
<path d="M87-19.500q4 19.500 0 39" fill="none" stroke="url(#hg)" stroke-width="3"/><circle cx="89" cy="4" r="3" fill="#F5DC98"/>
<path d="M112-30L2600-120V120L112 30Z" fill="url(#hc)"/><path d="M118 22L2600 78" stroke="#000" stroke-opacity=".1" stroke-width="10"/>
<rect x="98" y="-27" width="21" height="54" rx="6" fill="#FBFAF6" stroke="#C9C6BC" stroke-width="1.200"/><path d="M103-23V23M114-25V25" stroke="#DAD7CE" stroke-width="1.200"/><circle cx="108.500" cy="14" r="2.200" fill="#E8E5DC" stroke="#B9B5A8" stroke-width=".8"/>`),
front:svg('hf',`<g class="curl">${F.map(([y,l],i)=>`<g><rect x="-25" y="${y}" width="${l}" height="15" rx="7.500" fill="url(#hs)" ${ln}/><rect x="${l-25-12}" y="${y+2.600}" width="10.500" height="9.800" rx="4.600" fill="url(#hn)"/><path d="M${l-25-9} ${y+5}h4" stroke="#fff" stroke-opacity=".5" stroke-width="1.300" stroke-linecap="round"/>${i===2?`<path d="M-8 ${y-.3}q3 7.800 0 15.600" fill="none" stroke="url(#hg)" stroke-width="3.400"/>`:''}</g>`).join('')}</g>
<g class="thumb"><path d="M62-14C50-6 40-12 30-17L5-27C-3-31-1-43 9-41L38-34C50-31 58-28 66-22Z" fill="url(#hs)"/><path d="M58-12.500C48-6.500 40-12 30-17L5-27C-3-31-1-43 9-41L38-34C48-31.500 55-29 61-25" fill="none" stroke-linecap="round" ${ln}/><path d="M3-37.500C-1-34-1-31 4-29.500L12-27.500C16-28.500 17-35.500 13-37.500Z" fill="url(#hn)"/><path d="M5-35l6 1" stroke="#fff" stroke-opacity=".5" stroke-width="1.300" stroke-linecap="round"/></g>`)}};
})();
