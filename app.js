const header = document.getElementById('siteHeader');
const progress = document.getElementById('scrollProgress');
const reveals = [...document.querySelectorAll('.reveal')];
const statNumbers = [...document.querySelectorAll('.stat-number')];
const storyOutput = document.getElementById('storyOutput');
let counted = new WeakSet();

function updateProgress(){
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${height > 0 ? (scrollTop / height) * 100 : 0}%`;
  header.classList.toggle('is-scrolled', scrollTop > 20);
}

function animateNumber(el){
  if(counted.has(el)) return;
  counted.add(el);
  const target = parseFloat(el.dataset.value || '0');
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const steps = 46;
  let i = 0;
  const timer = setInterval(() => {
    i++;
    const raw = target * (i / steps);
    const value = Number.isInteger(target) ? Math.round(raw) : raw.toFixed(1);
    el.textContent = `${prefix}${value}${suffix}`;
    if(i >= steps){
      clearInterval(timer);
      el.textContent = `${prefix}${target}${suffix}`;
    }
  }, 22);
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      if(entry.target.classList.contains('stat')){
        const number = entry.target.querySelector('.stat-number');
        if(number) animateNumber(number);
      }
    }
  });
}, {threshold:.18});

reveals.forEach(el => observer.observe(el));
document.querySelectorAll('.stat').forEach(el => observer.observe(el));

const stories = {
  region: 'Story value: a visitor is no longer only looking at CoR content. They become part of a live regional story, visible to others during the event.',
  quiz: 'Story value: a cultural fact becomes a moment of surprise, discussion and learning. The visitor remembers the region because they had to guess.',
  report: 'Story value: a long institutional report becomes a guided path. The reader reaches key messages faster and can still access the full source.'
};

document.querySelectorAll('.story-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    storyOutput.textContent = stories[btn.dataset.story];
    storyOutput.animate([
      {transform:'translateY(10px)', opacity:.55},
      {transform:'translateY(0)', opacity:1}
    ], {duration:330, easing:'ease-out'});
  });
});

document.getElementById('printBtn').addEventListener('click', () => window.print());
window.addEventListener('scroll', updateProgress, {passive:true});
window.addEventListener('resize', updateProgress);
updateProgress();
