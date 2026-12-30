// ===== EASY EDITS =====
const PHOTOS = [ // [file, caption]
 ['photos/1.png','Little moments, big memories.'],
 ['photos/2.png','Random pictures, unforgettable memories.'],
 ['photos/3.png','Some memories deserve their own place.'],
 ['photos/4.png','The chaos was worth it XD'],
 ['photos/5.png','That smile? Protect at all costs 🥹'],
 ['photos/6.png','Main character energy, obviously ✨']];
const STICKER = 'sticker/shy.webp';
const LETTER = [
 ['Dear Suhani, ❤️',1],
 ['Soo here we are, entering another year! First of all, HAPPY NEW YEAR, YOUUU! 🥹✨'],
 ['Idk where to start, but I just wanna say that I\'m genuinely glad to have you in my life. You might not realise it, but your presence, your random talks, your silly moments and even your little annoying habits make things a bit more special. 😭'],
 ['I hope this year brings you endless happiness, success, peace and everything you\'ve been wishing for. I hope you achieve all your goals, smile a little more, overthink a little less (ik that\'s difficult for you XD), and never lose that beautiful personality of yours.'],
 ['And please, never let random people ruin your peace. Stay away from weirdos, random stalkers and unnecessary drama. You\'ve got better things to do, miss ma\'am. 😭🤚'],
 ['Also, remember that you don\'t have to be perfect or pretend to be okay all the time. Take your time, enjoy the little things, make crazy memories and always believe in yourself.'],
 ['Thank you for being YOU. No matter how many silly conversations, random arguments or questionable jokes we have, I hope our friendship keeps collecting more memories.'],
 ['And one last thing: don\'t become too mature this year, warna meri bakwaas kaun tolerate karega? 😭😂'],
 ['Once again, Happy New Year, Suhani!',1],
 ['Stay happy, stay safe, keep shining and keep being the amazing person you are.'],
 ['With lots of good wishes,'],
 ['– Sujit ❤️',1]];

const $ = s => document.querySelector(s);
const TARGET = Date.parse('2027-01-01T00:00:00+05:30');

// ---- clock: server time when hosted, device time as fallback ----
let base = Date.now(), mark = performance.now(), synced = false, open = false;
const now = () => synced ? base + performance.now() - mark : Date.now();
async function sync(){
  if (location.protocol === 'file:') return;
  try {
    const t0 = performance.now(), ac4 = new AbortController(); setTimeout(() => ac4.abort(), 4000);
    const r = await fetch(location.pathname + '?t=' + Date.now(), {method:'HEAD', cache:'no-store', signal:ac4.signal});
    const d = Date.parse(r.headers.get('date'));
    if (d) { base = d + (+r.headers.get('age') || 0) * 1000; mark = (t0 + performance.now()) / 2; synced = true; }
  } catch {}
}
// testing works only on your own computer
const local = ['localhost','127.0.0.1',''].includes(location.hostname);
const test = local && new URLSearchParams(location.search).get('test');

function tick(){
  if (open) return;
  let left = TARGET - now();
  if (test === 'locked') left = Math.max(left, 3600000);
  if (test === 'midnight') left = 10000 - performance.now();
  if (test === 'unlocked') left = 0;
  if (left <= 0) return unlock();
  const s = Math.ceil(left / 1000);
  [['d',s/86400],['h',s/3600%24],['m',s/60%60],['s',s%60]].forEach(([i,v]) => $('#'+i).textContent = String(Math.floor(v)).padStart(2,'0'));
}
sync().then(() => { tick(); setInterval(tick, 250); setInterval(sync, 60000); });
document.addEventListener('visibilitychange', () => !document.hidden && sync().then(tick));

// ---- sound ----
const song = $('#song'); let ac, wanted = true;
function start(){ ac ||= new AudioContext(); if (wanted) song.play().catch(()=>{}); }
song.onplay = song.onpause = () => $('#play').textContent = song.paused ? '▶️' : '⏸️';
$('#play').onclick = () => { wanted = song.paused; wanted ? song.play() : song.pause(); };
$('#mute').onclick = e => { song.muted = !song.muted; e.target.textContent = song.muted ? '🔇' : '🔊'; };
function chime(notes){ if (!ac || song.muted) return; notes.forEach((f,i) => {
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i*.09;
  o.frequency.value = f; g.gain.setValueAtTime(.09,t); g.gain.exponentialRampToValueAtTime(.001,t+.5);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t+.5); }); }

// ---- hearts, petals, confetti, fireworks ----
for (let i=0;i<(innerWidth<700?12:24);i++){ const e = document.createElement('span'); e.textContent = ['🌸','♡','✨','💗','⭐'][i%5];
  e.style.cssText = `left:${Math.random()*100}%;color:#e96b9f;animation-duration:${10+Math.random()*12}s;animation-delay:-${Math.random()*20}s`; $('#sky').append(e); }
const cv = $('#fx'), cx = cv.getContext('2d'); let bits = [], running = false;
function burst(x = innerWidth/2, y = innerHeight/3, n = innerWidth<700 ? 45 : 90){
  cv.width = innerWidth; cv.height = innerHeight;
  for (let i=0;i<n;i++){ const a = Math.random()*6.28, v = 2+Math.random()*6;
    bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:90+Math.random()*40,c:['#ff6fa5','#ffb3cf','#c9a7ff','#ffd36e'][i%4],h:i%9==0}); }
  if (!running) draw();
}
function draw(){ cx.clearRect(0,0,cv.width,cv.height); bits = bits.filter(p => p.l-- > 0);
  for (const p of bits){ p.x += p.vx *= .97; p.y += p.vy = p.vy*.97+.09; cx.fillStyle = p.c; cx.globalAlpha = Math.min(1,p.l/40);
    if (p.h){ cx.font = '22px serif'; cx.fillText('♥',p.x,p.y); } else cx.fillRect(p.x,p.y,6,9); }
  running = bits.length > 0; if (running) requestAnimationFrame(draw); }
const party = () => [0,400,800,1300].forEach(t => setTimeout(() => burst(innerWidth*(.15+Math.random()*.7), innerHeight*(.15+Math.random()*.35)), t));

// ---- the surprise ----
function unlock(){
  open = true; $('#lock').remove(); $('#app').append($('#surprise').content);
  $('#player').hidden = false; party();
  document.addEventListener('click', start, {once:true});
  const seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), {threshold:.15});
  PHOTOS.forEach(([src,cap]) => { const f = document.createElement('figure');
    f.innerHTML = `<img src="${src}" alt="Suhani"><figcaption>${cap}</figcaption><img class="sticker" src="${STICKER}" alt="shy cat sticker">`;
    $('#grid').append(f); seen.observe(f); });
  document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { const s = $('#'+b.dataset.go); s.hidden = false; s.scrollIntoView(); });
  $('#env1').onclick = e => { e.currentTarget.classList.add('open'); chime([523,659,784]); burst(); setTimeout(() => $('#note').hidden = false, 1200); };
  let typed = false;
  $('#env2').onclick = e => { if (typed) return; typed = true; const env = e.currentTarget; env.classList.add('open'); chime([523,659,784,1046]); burst();
    setTimeout(() => { env.hidden = true; type(); }, 1500); };
  $('#last').onclick = e => { e.target.hidden = true; $('#secret').hidden = false; chime([659,784,1046,1318]); party(); $('#secret').scrollIntoView({block:'center'}); };
}
function type(){
  const box = $('#letter'), skip = $('#skip'); box.hidden = skip.hidden = false; box.scrollIntoView();
  const ps = LETTER.map(([t,bold]) => { const p = box.appendChild(document.createElement('p')); if (bold) p.style.fontWeight = 700; return [p,Array.from(t)]; });
  let i = 0, j = 0;
  const done = () => { clearInterval(timer); ps.forEach(([p,c]) => p.textContent = c.join('')); skip.hidden = true; $('#last').hidden = false; };
  const timer = setInterval(() => { const [p,c] = ps[i]; p.textContent += c[j++];
    if (j === c.length){ j = 0; if (++i === ps.length) done(); } }, 28);
  skip.onclick = done;
}
