const envelope = document.getElementById('envelope');
const openBtn = document.getElementById('openBtn');
const details = document.getElementById('details');
const weddingSong = document.getElementById('weddingSong');
const musicBtn = document.getElementById('musicBtn');
const celebration = document.getElementById('celebration');
const rain = document.querySelector('.rain');
const countdownTarget = new Date('2027-01-14T19:00:00+02:00').getTime();
let opened = false;
const shapes = ['✦','❀','✿','♥','•','◆'];
for(let i=0;i<28;i++){
  const item=document.createElement('span');
  item.textContent=shapes[i%shapes.length];
  item.style.setProperty('--x',`${Math.random()*100}%`);
  item.style.setProperty('--delay',`${Math.random()*5}s`);
  item.style.setProperty('--duration',`${5+Math.random()*5}s`);
  item.style.setProperty('--drift',`${-80+Math.random()*160}px`);
  rain.appendChild(item);
}
function updateCountdown(){
  const remaining=Math.max(0,countdownTarget-Date.now());
  const totalSeconds=Math.floor(remaining/1000);
  const days=Math.floor(totalSeconds/86400);
  const hours=Math.floor((totalSeconds%86400)/3600);
  const minutes=Math.floor((totalSeconds%3600)/60);
  const seconds=totalSeconds%60;
  const values={days,hours,minutes,seconds};
  Object.entries(values).forEach(([key,value])=>{
    document.getElementById(key).textContent=String(value).padStart(2,'0');
    document.getElementById(`hero${key[0].toUpperCase()+key.slice(1)}`).textContent=String(value).padStart(2,'0');
  });
}
updateCountdown();
setInterval(updateCountdown,1000);
function openInvitation(){
  if(opened) return;
  opened = true;
  envelope.classList.add('open');
  celebration.classList.add('active');
  musicBtn.classList.remove('muted');
  weddingSong.play().catch(()=>{});
  openBtn.textContent = 'التفاصيل بالأسفل ↓';
  details.setAttribute('aria-hidden','false');
  setTimeout(()=>{ details.classList.add('visible'); details.scrollIntoView({behavior:'smooth'}); }, 650);
}
envelope.addEventListener('click',openInvitation);
envelope.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openInvitation()}});
openBtn.addEventListener('click',openInvitation);
musicBtn.addEventListener('click',()=>{
  if(weddingSong.paused){ weddingSong.play(); musicBtn.classList.remove('muted'); musicBtn.setAttribute('aria-label','إيقاف الموسيقى'); }
  else { weddingSong.pause(); musicBtn.classList.add('muted'); musicBtn.setAttribute('aria-label','تشغيل الموسيقى'); }
});
