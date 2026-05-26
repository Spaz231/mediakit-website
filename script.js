// Mobile nav toggle
const toggle = document.querySelector('.mobile-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  const closeBtn = document.createElement('button');
  closeBtn.className = 'mobile-close';
  closeBtn.innerHTML = '&times;';
  nav.prepend(closeBtn);
  toggle.addEventListener('click', () => nav.classList.add('open'));
  closeBtn.addEventListener('click', () => nav.classList.remove('open'));
}

// Testimonial slider
const testimonials = document.querySelectorAll('.testimonial');
const dots = document.querySelectorAll('.dot');
let current = 0;

function showTestimonial(index) {
  testimonials.forEach(t => t.classList.remove('active'));
  dots.forEach(d => d.classList.remove('active'));
  testimonials[index].classList.add('active');
  dots[index].classList.add('active');
  current = index;
}

dots.forEach(dot => {
  dot.addEventListener('click', () => showTestimonial(Number(dot.dataset.index)));
});

// Auto-rotate every 5 seconds
setInterval(() => {
  showTestimonial((current + 1) % testimonials.length);
}, 5000);

// Contact form submission (demo)
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.btn-submit');
    btn.textContent = 'Thank you! We\'ll be in touch.';
    btn.disabled = true;
    btn.style.background = '#3a6230';
  });
}

// Smooth active nav highlight on scroll
const sections = document.querySelectorAll('section[id], div[id]');
const navLinks = document.querySelectorAll('.main-nav a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) current = section.id;
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === '#' + current ? '#4a7c3a' : '';
  });
});
