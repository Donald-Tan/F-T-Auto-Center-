// ── FILTER PILLS ─────────────────────────────────────────
const filterPills = document.querySelectorAll('.filter-pill');
const galleryItems = document.querySelectorAll('.gallery-item');
const showcaseItems = document.querySelectorAll('.showcase-main, .showcase-small');

filterPills.forEach(pill => {
  pill.addEventListener('click', () => {
    filterPills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');

    const filter = pill.dataset.filter;

    // Showcase items
    showcaseItems.forEach(item => {
      const cat = item.dataset.category;
      const show = filter === 'all' || cat === filter;
      item.classList.toggle('hidden', !show);
    });

    // Gallery items
    galleryItems.forEach((item, i) => {
      const cat = item.dataset.category;
      const show = filter === 'all' || cat === filter;
      if (show) {
        item.classList.remove('hidden');
        item.style.animationDelay = `${(i % 6) * 50}ms`;
        item.classList.add('fade-in');
        setTimeout(() => item.classList.remove('fade-in'), 400 + i * 50);
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

// ── LIGHTBOX ──────────────────────────────────────────────
const lightboxOverlay = document.createElement('div');
lightboxOverlay.className = 'lightbox-overlay';
lightboxOverlay.innerHTML = `
  <div class="lightbox-content">
    <button class="lightbox-nav lightbox-prev" aria-label="Previous">&#8592;</button>
    <div class="lightbox-img"></div>
    <div class="lightbox-info">
      <div class="lightbox-meta">
        <span class="lightbox-tag"></span>
        <span class="lightbox-title"></span>
      </div>
      <button class="lightbox-close" aria-label="Close">&#x2715;</button>
    </div>
    <button class="lightbox-nav lightbox-next" aria-label="Next">&#8594;</button>
  </div>
`;
document.body.appendChild(lightboxOverlay);

const lbImg   = lightboxOverlay.querySelector('.lightbox-img');
const lbTag   = lightboxOverlay.querySelector('.lightbox-tag');
const lbTitle = lightboxOverlay.querySelector('.lightbox-title');
const lbClose = lightboxOverlay.querySelector('.lightbox-close');
const lbPrev  = lightboxOverlay.querySelector('.lightbox-prev');
const lbNext  = lightboxOverlay.querySelector('.lightbox-next');

let currentIndex = 0;
let visibleItems = [];

function getVisibleItems() {
  return [...document.querySelectorAll('.gallery-item:not(.hidden), .showcase-main:not(.hidden), .showcase-small:not(.hidden)')];
}

function openLightbox(item) {
  visibleItems = getVisibleItems();
  currentIndex = visibleItems.indexOf(item);
  renderLightbox(item);
  lightboxOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function renderLightbox(item) {
  const svg = item.querySelector('svg');
  const tag = item.querySelector('.gi-tag, .sl-tag');
  const title = item.querySelector('.gi-title, .sl-title');

  lbImg.innerHTML = svg ? svg.outerHTML : '';
  lbTag.textContent = tag ? tag.textContent : '';
  lbTitle.textContent = title ? title.textContent : '';
}

function closeLightbox() {
  lightboxOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

function prevItem() {
  visibleItems = getVisibleItems();
  currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
  renderLightbox(visibleItems[currentIndex]);
}

function nextItem() {
  visibleItems = getVisibleItems();
  currentIndex = (currentIndex + 1) % visibleItems.length;
  renderLightbox(visibleItems[currentIndex]);
}

// Attach click to all gallery cards
[...galleryItems, ...showcaseItems].forEach(item => {
  item.addEventListener('click', () => openLightbox(item));
});

lbClose.addEventListener('click', closeLightbox);
lbPrev.addEventListener('click', (e) => { e.stopPropagation(); prevItem(); });
lbNext.addEventListener('click', (e) => { e.stopPropagation(); nextItem(); });
lightboxOverlay.addEventListener('click', (e) => {
  if (e.target === lightboxOverlay) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (!lightboxOverlay.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') prevItem();
  if (e.key === 'ArrowRight') nextItem();
});

// ── SCROLL REVEAL ─────────────────────────────────────────
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

galleryItems.forEach((item, i) => {
  item.style.opacity = '0';
  item.style.transform = 'translateY(20px)';
  item.style.transition = `opacity 0.45s ease ${(i % 3) * 80}ms, transform 0.45s ease ${(i % 3) * 80}ms`;
  revealObs.observe(item);
});
