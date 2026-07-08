// Current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu toggle
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle) {
  toggle.addEventListener('click', () => {
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    nav.style.flexDirection = 'column';
    nav.style.position = 'absolute';
    nav.style.top = '68px';
    nav.style.left = '0';
    nav.style.right = '0';
    nav.style.background = '#fff';
    nav.style.padding = '1rem';
    nav.style.borderBottom = '1px solid #e5e7eb';
  });
}

// Header shadow on scroll
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 10) header.style.boxShadow = '0 2px 12px rgba(0,0,0,.06)';
  else header.style.boxShadow = 'none';
});

// Smooth reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-card, .aud-card, .weapon, .testimonials blockquote').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity .6s ease, transform .6s ease';
  io.observe(el);
});

// Monthly / Annual pricing toggle
document.querySelectorAll('.bt-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.billing;
    document.querySelectorAll('.bt-btn').forEach(b => b.classList.toggle('active', b === btn));
    document.querySelectorAll('.pc-price .mo').forEach(el => el.hidden = mode !== 'monthly');
    document.querySelectorAll('.pc-price .yr').forEach(el => el.hidden = mode !== 'annual');
  });
});