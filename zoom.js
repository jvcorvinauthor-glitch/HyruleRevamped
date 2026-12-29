
const d=document.getElementById('viewer'),b=document.getElementById('big');
document.querySelectorAll('.zoom').forEach(z=>z.addEventListener('click',()=>{const i=z.querySelector('img');b.src=i.src;b.alt=i.alt;d.showModal()}));
d.addEventListener('click',e=>{if(e.target===d)d.close()});
const R=document.getElementById('reader');
if(R){const el=i=>document.getElementById(i),A=R.querySelectorAll('article'),tones=['dark','sepia','light'];
let st={c:0,s:1.2,t:'dark'};
try{Object.assign(st,JSON.parse(localStorage.getItem('td-reader')))}catch(e){}
function draw(move){st.c=Math.min(Math.max(st.c,0),A.length-1);
A.forEach((a,i)=>a.hidden=i!==st.c);el('chap').value=st.c;
R.dataset.tone=st.t;R.style.setProperty('--size',st.s+'rem');
el('prev').disabled=!st.c;el('next').disabled=st.c===A.length-1;
el('where').textContent=(st.c+1)+' of '+A.length;
try{localStorage.setItem('td-reader',JSON.stringify(st))}catch(e){}
if(move)R.scrollIntoView()}
el('chap').onchange=e=>{st.c=+e.target.value;draw(true)};
el('prev').onclick=()=>{st.c--;draw(true)};
el('next').onclick=()=>{st.c++;draw(true)};
el('smaller').onclick=()=>{st.s=Math.max(1,+(st.s-.1).toFixed(1));draw()};
el('larger').onclick=()=>{st.s=Math.min(1.7,+(st.s+.1).toFixed(1));draw()};
el('tone').onclick=()=>{st.t=tones[(tones.indexOf(st.t)+1)%3];draw()};
draw()}

