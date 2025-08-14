
// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.getElementById('primary-nav');

if (navToggle && primaryNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  // Close menu when a link is clicked (mobile)
  primaryNav.addEventListener('click', (e) => {
    const target = e.target;
    if (target.tagName === 'A') {
      primaryNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Open menu');
    }
  });
}

// Footer year
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear().toString();

// Contact form (no backend)
const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const status = document.getElementById('form-status');
    if (status) status.textContent = 'Thanks! Your message was received (demo only).';
    form.reset();
  });
}

// Simple projects data (kept here to stick to only 3 files)
const PROJECTS = [
  {
    title: 'Clean Travel App',
    summary: 'Wireframes to hi-fi screens for a simple trip planner.',
    tags: ['Wireframe', 'Prototype', 'Mobile'],
    image: 'https://picsum.photos/seed/travel/800/400',
    url: '#'
  },
  {
    title: 'HealthCircle',
    summary: 'HealthCircle is a mobile app designed to help families securely manage, track, and share the health records of all household members in one centralized platform.',
    tags: ['User Flow', 'UI', 'Accessibility'],
    image: 'images/HealthCircle.jpg',
    url: '#'
  },
  {
    title: 'ElderFit Mobile App Design',
    summary: 'ElderFit is a fitness app that helps seniors stay active and connected through simple exercises, practical health tips, and a supportive community—making daily wellness easy and enjoyable.',
    tags: ['User Flow', 'Layout', 'Accessibility'],
    image: 'images/Elderfit.jpg',
    url: '#'
  }
];

// Render project cards
const grid = document.getElementById('project-grid');
const count = document.getElementById('results-count');

function renderCards(items) {
  if (!grid) return;
  grid.innerHTML = '';
  items.forEach((p) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.setAttribute('role', 'listitem');

    const img = document.createElement('img');
    img.src = p.image;
    img.alt = p.title + ' preview';
    img.loading = 'lazy';
    card.appendChild(img);

    const body = document.createElement('div');
    body.className = 'card-body';

    const h3 = document.createElement('h3');
    h3.className = 'card-title';
    h3.textContent = p.title;

    const summary = document.createElement('p');
    summary.textContent = p.summary;

    const tags = document.createElement('div');
    tags.className = 'card-tags';
    p.tags.forEach(t => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = t;
      tags.appendChild(span);
    });

    body.appendChild(h3);
    body.appendChild(summary);
    body.appendChild(tags);
    card.appendChild(body);

    const link = document.createElement('a');
    link.className = 'button';
    link.href = p.url;
    link.textContent = 'View';
    card.appendChild(link);

    grid.appendChild(card);
  });

  if (count) count.textContent = items.length + ' project' + (items.length !== 1 ? 's' : '');
}

// Initial render
renderCards(PROJECTS);

// Simple search/filter
const filterForm = document.getElementById('filter-form');
const q = document.getElementById('q');

if (filterForm && q) {
  const runFilter = () => {
    const term = q.value.trim().toLowerCase();
    const filtered = PROJECTS.filter(p =>
      p.title.toLowerCase().includes(term) ||
      p.summary.toLowerCase().includes(term) ||
      p.tags.join(' ').toLowerCase().includes(term)
    );
    renderCards(filtered);
  };

  filterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    runFilter();
  });

  filterForm.addEventListener('reset', () => {
    q.value = '';
    renderCards(PROJECTS);
  });

  q.addEventListener('input', runFilter);
}
