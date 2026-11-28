// Nav background on scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile menu
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
toggle.addEventListener('click', () => links.classList.toggle('open'));
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

// Reveal on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Animated counters
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = +el.dataset.count;
    const duration = 1600;
    const start = performance.now();
    const tick = now => {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));


// Interactive project showcase — tap an image to slide it right and reveal the details
const stages = Array.from(document.querySelectorAll('.stage'));
const closeStage = s => {
  s.classList.remove('active');
  s.setAttribute('aria-expanded', 'false');
};
const closeAll = except => stages.forEach(s => { if (s !== except) closeStage(s); });

stages.forEach(stage => {
  const toggle = () => {
    const willOpen = !stage.classList.contains('active');
    closeAll(stage);
    if (willOpen) {
      stage.classList.add('active');
      stage.setAttribute('aria-expanded', 'true');
      const r = stage.getBoundingClientRect();
      if (r.top < 8 || r.bottom > window.innerHeight - 8) {
        stage.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } else {
      closeStage(stage);
    }
  };
  stage.addEventListener('click', toggle);
  stage.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
      e.preventDefault();
      toggle();
    }
  });
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeAll(null);
});
