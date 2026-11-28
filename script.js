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

// Contact form — delivers to the LOE inbox via FormSubmit (no backend needed)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const status = document.getElementById('formStatus');
  const submitBtn = document.getElementById('contactSubmit');
  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    if (!contactForm.reportValidity()) return;
    const data = Object.fromEntries(new FormData(contactForm).entries());
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    status.className = 'form-status';
    status.textContent = '';
    try {
      const res = await fetch('https://formsubmit.co/ajax/27af84e371e55b708ea22cc91df182fc', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          project_type: data.project_type,
          message: data.message,
          _replyto: data.email,
          _subject: 'New project request — ' + data.name + ' (' + data.project_type + ')',
          _template: 'table',
          _captcha: 'false'
        })
      });
      if (!res.ok) throw new Error('send failed');
      contactForm.classList.add('sent');
      contactForm.reset();
      status.textContent = 'Request received. Our team will get back to you shortly.';
      status.className = 'form-status show success';
      submitBtn.textContent = 'Sent ✓';
      setTimeout(() => {
        contactForm.classList.remove('sent');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Request';
        status.className = 'form-status';
      }, 6000);
    } catch (err) {
      status.textContent = 'Something went wrong — please email us directly at engmostafanassif@gmail.com';
      status.className = 'form-status show error';
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Request';
    }
  });
}
