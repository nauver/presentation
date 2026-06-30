const slides = [...document.querySelectorAll('.slide')];
const navButtons = [...document.querySelectorAll('.rail button')];
const progress = document.getElementById('progress');
let current = 0;
let counted = new Set();

function animateStats(slideIndex){
  const cards = slides[slideIndex].querySelectorAll('.stat-card');
  cards.forEach(card => {
    const out = card.querySelector('.number');
    const target = parseFloat(card.dataset.count || '0');
    const prefix = card.dataset.prefix || '';
    const suffix = card.dataset.suffix || '';
    let start = 0;
    const steps = 42;
    let i = 0;
    const timer = setInterval(() => {
      i++;
      const val = start + (target-start) * (i/steps);
      const display = Number.isInteger(target) ? Math.round(val) : val.toFixed(1);
      out.textContent = `${prefix}${display}${suffix}`;
      if(i >= steps){ clearInterval(timer); out.textContent = `${prefix}${target}${suffix}`; }
    }, 22);
  });
}

function goTo(index){
  current = Math.max(0, Math.min(slides.length - 1, index));
  slides.forEach((s,i) => s.classList.toggle('active', i === current));
  navButtons.forEach((b,i) => b.classList.toggle('active', i === current));
  progress.style.width = `${((current + 1) / slides.length) * 100}%`;
  document.body.dataset.accent = slides[current].dataset.accent || 'yellow';
  if(slides[current].classList.contains('stats-slide') && !counted.has(current)){
    counted.add(current);
    animateStats(current);
  }
}

document.getElementById('nextBtn').addEventListener('click', () => goTo(current + 1));
document.getElementById('prevBtn').addEventListener('click', () => goTo(current - 1));
document.getElementById('fsBtn').addEventListener('click', () => {
  if(!document.fullscreenElement) document.documentElement.requestFullscreen?.();
  else document.exitFullscreen?.();
});
navButtons.forEach(btn => btn.addEventListener('click', () => goTo(parseInt(btn.dataset.go, 10))));
window.addEventListener('keydown', e => {
  if(['ArrowRight','PageDown',' '].includes(e.key)){ e.preventDefault(); goTo(current + 1); }
  if(['ArrowLeft','PageUp'].includes(e.key)){ e.preventDefault(); goTo(current - 1); }
  if(e.key === 'Home') goTo(0);
  if(e.key === 'End') goTo(slides.length - 1);
});

const demoOutput = document.getElementById('demoOutput');
document.querySelectorAll('.demo-btn').forEach(btn => btn.addEventListener('click', () => {
  const demo = btn.dataset.demo;
  if(demo === 'region') demoOutput.innerHTML = 'Simulated participation: <b>visitor selects a region → adds message → admin approves → public wall updates live.</b>';
  if(demo === 'quiz') demoOutput.innerHTML = 'Simulated quiz: <b>visitor answers → immediate feedback → short explanation → next question.</b>';
  if(demo === 'modules') demoOutput.innerHTML = 'Reusable module: <b>adapt the same interaction model for music, flags, maps or reports.</b>';
  demoOutput.animate([{transform:'scale(.98)',opacity:.6},{transform:'scale(1)',opacity:1}],{duration:280,easing:'ease-out'});
}));

let wheelLock = false;
window.addEventListener('wheel', e => {
  if(window.innerWidth <= 1050) return;
  if(wheelLock) return;
  if(Math.abs(e.deltaY) < 25) return;
  wheelLock = true;
  goTo(current + (e.deltaY > 0 ? 1 : -1));
  setTimeout(() => wheelLock = false, 720);
}, {passive:true});

goTo(0);
