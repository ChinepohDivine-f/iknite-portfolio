const revealTargets = document.querySelectorAll('.project-card, .about-heading, .about-content, .timeline article, .contact h2, .contact-link');

revealTargets.forEach((element) => element.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach((element) => observer.observe(element));

const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 120) nav.style.position = 'fixed';
  else nav.style.position = 'absolute';

  if (window.scrollY > 120) {
    nav.style.background = 'rgba(242,240,233,.92)';
    nav.style.backdropFilter = 'blur(12px)';
  } else {
    nav.style.background = 'transparent';
    nav.style.backdropFilter = 'none';
  }
});
