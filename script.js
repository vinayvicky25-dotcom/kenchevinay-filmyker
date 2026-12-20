const counter = document.getElementById('counter');
const intro = document.getElementById('intro');

if (counter && intro) {
  const duration = 4000;
  const startTime = performance.now();
  function animateCounter(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    counter.textContent = `${Math.floor(progress * 1000)}%`;
    if (progress < 1) requestAnimationFrame(animateCounter);
    else {
      counter.textContent = '1000%';
      setTimeout(() => {
        intro.classList.add('lift');
        setTimeout(() => intro.remove(), 2200);
      }, 700);
    }
  }
  requestAnimationFrame(animateCounter);
}

const inquiryForm = document.getElementById('inquiry-form');
if (inquiryForm) {
  inquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = inquiryForm.querySelectorAll('input, textarea');
    const [name, senderEmail, subject, message] = Array.from(fields, field => field.value.trim());
    const emailSubject = encodeURIComponent(subject);
    const emailBody = encodeURIComponent(`Name / Production House: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`);
    window.location.href = `mailto:vinayvicky25@gmail.com?subject=${emailSubject}&body=${emailBody}`;
  });
}

/* Bidirectional section reveal */
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('section[id]:not(#home), #poster-wall, #contact-approach');
  sections.forEach((section, index) => {
    section.classList.add('scroll-reveal');
    section.dataset.direction = index % 2 === 0 ? 'left' : 'right';
    section.classList.add(index % 2 === 0 ? 'from-left' : 'from-right');
  });
  if (!('IntersectionObserver' in window)) {
    sections.forEach(section => section.classList.add('visible'));
  } else {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const section = entry.target;
        if (entry.isIntersecting) {
          section.classList.remove('from-left', 'from-right');
          section.classList.add('visible');
        } else {
          section.classList.remove('visible');
          section.classList.add(section.dataset.direction === 'left' ? 'from-left' : 'from-right');
        }
      });
    }, { threshold: 0.12 });
    sections.forEach(section => observer.observe(section));
  }
});

/* Staggered content animation */
document.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll(
    '.home-content h1, .home-content p, .about-page h1, .about-page h2, .about-page p, ' +
    '.film-card, .upcoming-film, .poster-item, .contact-detail, .approach-column, .inquiry-column, .contact-approach footer'
  );
  elements.forEach((element, index) => {
    element.classList.add('stagger-reveal');
    element.style.transitionDelay = `${(index % 5) * 0.1}s`;
  });
  if (!('IntersectionObserver' in window)) {
    elements.forEach(element => element.classList.add('element-visible'));
  } else {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('element-visible');
        else entry.target.classList.remove('element-visible');
      });
    }, { threshold: 0.12 });
    elements.forEach(element => observer.observe(element));
  }
});

/* Intro sound toggle */
const soundToggle = document.getElementById('soundToggle');
const introAudio = new Audio('https://raw.githubusercontent.com/vinayvicky25-dotcom/vinay-portfolio-assets/main/intro_sound_effects.mp3');
introAudio.preload = 'auto';
let soundEnabled = false;
if (soundToggle) {
  soundToggle.addEventListener('click', async () => {
    soundEnabled = !soundEnabled;
    if (soundEnabled) {
      soundToggle.textContent = 'SFX: ON';
      try { introAudio.currentTime = 0; await introAudio.play(); }
      catch (error) { soundEnabled = false; soundToggle.textContent = 'SFX: OFF'; console.error('Audio playback failed:', error); }
    } else {
      introAudio.pause(); introAudio.currentTime = 0; soundToggle.textContent = 'SFX: OFF';
    }
  });
}

/* Open portfolio at top, preserving the original behaviour */
if (window.location.hash) history.replaceState(null, '', window.location.pathname);
window.scrollTo(0, 0);
