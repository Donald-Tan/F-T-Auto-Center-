// Mobile menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

function closeMenu() {
  mobileMenu.classList.remove('open');
}

// Sticky header shadow
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header.style.boxShadow = window.scrollY > 20
    ? '0 4px 32px rgba(0,0,0,0.4)'
    : 'none';
});

// Smooth active nav highlight
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => observer.observe(s));

// Add active style dynamically
const style = document.createElement('style');
style.textContent = `.nav-links a.active { color: var(--gold) !important; }`;
document.head.appendChild(style);

// Animate service cards on scroll
const cards = document.querySelectorAll('.service-card, .review-card');
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, (entry.target.dataset.delay || 0));
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

cards.forEach((card, i) => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(24px)';
  card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  card.dataset.delay = (i % 4) * 80;
  cardObserver.observe(card);
});

// Contact form — sends SMS to shop via Textbelt
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const SHOP_PHONE = '5167083202'; // SMS destination

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name     = document.getElementById('name').value.trim();
  const phone    = document.getElementById('phone').value.trim();
  const vehicle  = document.getElementById('vehicle').value.trim();
  const service  = document.getElementById('service').value.trim();
  const message  = document.getElementById('message').value.trim();

  if (!name) {
    document.getElementById('name').focus();
    return;
  }

  // Compose SMS text
  const smsBody = [
    'New F&T Auto Center inquiry:',
    `Name: ${name}`,
    phone    ? `Phone: ${phone}`   : null,
    vehicle  ? `Vehicle: ${vehicle}` : null,
    service  ? `Service: ${service}` : null,
    message  ? `Message: ${message}` : null,
  ].filter(Boolean).join('\n');

  // Disable button while sending
  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  btn.textContent = 'Sending…';

  try {
    const res = await fetch('https://textbelt.com/text', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phone:   SHOP_PHONE,
        message: smsBody,
        key:     'textbelt',   // free tier key (1 SMS/day); replace with paid key for production
      }),
    });
    const data = await res.json();
    console.log('Textbelt response:', data);
  } catch (err) {
    console.warn('SMS send error:', err);
  }

  // Show success regardless (UX)
  btn.disabled = false;
  btn.innerHTML = 'Send Message <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
  formSuccess.classList.add('show');
  setTimeout(() => {
    formSuccess.classList.remove('show');
    form.reset();
  }, 4000);
});

// Parallax checker background in hero (subtle)
const heroBg = document.querySelector('.hero-checker-bg');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    heroBg.style.transform = `translateY(${y * 0.15}px)`;
  }, { passive: true });
}
