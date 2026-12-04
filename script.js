document.documentElement.classList.add('js');

const projects = [
  {
    name: 'Requirements Management App',
    kind: 'Academic project · Team development',
    categories: ['software'],
    description: 'A collaborative web application for managing software requirements, Use Cases, CRC Cards and UML diagrams, developed using Scrum.',
    tech: ['Java', 'Spring Boot', 'MySQL', 'Thymeleaf', 'JUnit', 'Mockito', 'Maven'],
    repo: 'requirements-app',
    details: [
      'Requirements management and Use Case workflows.',
      'CRC Cards and UML diagram generation.',
      'Team-based development following Scrum.'
    ]
  },
  {
    name: 'Product Price Data Manager',
    kind: 'Academic project · Backend',
    categories: ['software', 'data'],
    description: 'A team-developed backend for processing and analysing historical product prices, producing statistical reports and supporting automated software testing.',
    tech: ['Java', 'JUnit', 'Maven'],
    repo: 'product-price-data-manager',
    details: [
      'Historical product price data processing and analysis.',
      'Statistical report generation.',
      'Automated testing with JUnit.'
    ]
  },
  {
    name: 'Complex Data Management',
    kind: 'Academic project · Databases',
    categories: ['data'],
    description: 'A team implementation of algorithms for query processing, spatial indexing and vector similarity search.',
    tech: ['Python', 'R-tree', 'kNN', 'iDistance', 'Join Algorithms'],
    repo: 'complex-data-management',
    details: [
      'Query processing and relational join algorithms.',
      'Spatial indexing using R-trees.',
      'Vector similarity search using kNN and iDistance.'
    ]
  },
  {
    name: 'Food Hazard Detection – NLP',
    kind: 'Kaggle challenge · Team project',
    categories: ['ai'],
    description: 'A team project developing and evaluating machine learning and deep learning models to classify food recall reports by hazard and product category.',
    tech: ['Python', 'scikit-learn', 'pandas', 'NumPy', 'TensorFlow', 'Keras'],
    repo: 'food-hazard-detection-nlp',
    details: [
      'Text classification of food recall reports.',
      'Development and evaluation of machine learning and deep learning models.'
    ]
  },
  {
    name: 'Computational Intelligence Projects',
    kind: 'Academic project · Machine learning',
    categories: ['ai'],
    description: 'Java implementations of a Multilayer Perceptron and K-Means clustering, with Python data visualisation.',
    tech: ['Java', 'Python', 'MLP', 'K-Means'],
    repo: 'computational-intelligence-projects',
    details: [
      'Multilayer Perceptron implementation.',
      'K-Means clustering and data visualisation.'
    ]
  },
  {
    name: 'Artificial Intelligence Projects',
    kind: 'Academic project · Search algorithms',
    categories: ['ai'],
    description: 'Java implementations of pathfinding and adversarial search algorithms.',
    tech: ['Java', 'UCS', 'A*', 'Chebyshev', 'Minimax'],
    repo: 'artificial-intelligence-projects',
    details: [
      'Uniform-cost search and A* pathfinding.',
      'Chebyshev heuristics and Minimax adversarial search.'
    ]
  },
  {
    name: 'Case++ Compiler',
    kind: 'Academic project · Compilers',
    categories: ['software'],
    description: 'A compiler implemented in Python, featuring lexical and syntax analysis, intermediate code generation, symbol table management and RISC-V assembly generation.',
    tech: ['Python', 'Compiler Design', 'RISC-V'],
    repo: 'case-plus-plus-compiler',
    details: [
      'Lexical and syntax analysis.',
      'Intermediate code generation and symbol table management.',
      'RISC-V assembly generation.'
    ]
  },
  {
    name: 'Unity Enemy Invasion',
    kind: 'Academic project · Game development',
    categories: ['games'],
    description: 'A 3D shooting game developed in Unity and C#, featuring enemy movement, projectile mechanics, collision detection and interactive camera controls.',
    tech: ['Unity', 'C#'],
    repo: 'unity-enemy-invasion',
    details: [
      'Enemy movement and projectile mechanics.',
      'Collision detection and interactive camera controls.'
    ]
  },
  {
    name: 'OpenGL Shooter Game',
    kind: 'Academic project · Computer graphics',
    categories: ['games'],
    description: 'A 3D shooting game developed in C++ using OpenGL, with enemy movement, projectile mechanics, collision detection and texture mapping.',
    tech: ['C++', 'OpenGL'],
    repo: 'opengl-shooter-game',
    details: [
      '3D game development using C++ and OpenGL.',
      'Enemy movement, collision detection and texture mapping.'
    ]
  },
  {
    name: 'Java Console Games',
    kind: 'Academic project · Object-oriented programming',
    categories: ['software', 'games'],
    description: 'Three Java console games demonstrating object-oriented programming, data structures, algorithms and game logic.',
    tech: ['Java', 'OOP', 'Data Structures', 'Algorithms'],
    repo: 'java-console-games',
    details: [
      'Three console-based games.',
      'Object-oriented design, data structures and game logic.'
    ]
  }
];

const projectGrid = document.querySelector('#project-grid');
const projectCount = document.querySelector('#project-count');

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function renderProjects() {
  if (!projectGrid) return;
  projects.forEach((project, index) => {
    const card = createElement('article', 'project-card reveal');
    card.dataset.categories = project.categories.join(' ');

    const top = createElement('div', 'project-topline');
    top.append(createElement('span', 'project-kind', `${String(index + 1).padStart(2, '0')} / ${project.kind}`));
    card.append(top);

    card.append(createElement('h3', '', project.name));
    card.append(createElement('p', '', project.description));

    const tags = createElement('div', 'project-tags');
    project.tech.forEach(technology => tags.append(createElement('span', '', technology)));
    card.append(tags);

    const details = createElement('details', 'project-details');
    details.append(createElement('summary', '', 'Project highlights'));
    const list = createElement('ul');
    project.details.forEach(detail => list.append(createElement('li', '', detail)));
    details.append(list);
    card.append(details);

    const link = createElement('a', 'project-link', 'View source on GitHub ↗');
    link.href = `https://github.com/blioumis/${project.repo}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    card.append(link);

    projectGrid.append(card);
  });
}
renderProjects();

function filterProjects(filter) {
  let visible = 0;
  document.querySelectorAll('.project-card').forEach(card => {
    const matches = filter === 'all' || card.dataset.categories.split(' ').includes(filter);
    card.hidden = !matches;
    if (matches) visible += 1;
  });
  if (projectCount) projectCount.textContent = `Showing ${visible} of ${projects.length} projects`;
  document.querySelectorAll('.filter-button').forEach(button => {
    const active = button.dataset.filter === filter;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}
document.querySelectorAll('.filter-button').forEach(button => {
  button.addEventListener('click', () => filterProjects(button.dataset.filter));
});
filterProjects('all');

const themeToggle = document.querySelector('#theme-toggle');
function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  if (themeToggle) {
    themeToggle.textContent = theme === 'dark' ? '☼' : '☾';
    themeToggle.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
  }
}
let savedTheme = 'dark';
try { savedTheme = localStorage.getItem('blioumis-theme') === 'light' ? 'light' : 'dark'; } catch {}
setTheme(savedTheme);
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem('blioumis-theme', next); } catch {}
  });
}

const menuToggle = document.querySelector('#menu-toggle');
const navLinks = document.querySelector('#nav-links');
function closeMenu() {
  if (!navLinks || !menuToggle) return;
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
}
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
}

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

  const sections = document.querySelectorAll('main section[id]');
  const activeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.nav-links a').forEach(link => {
          link.classList.toggle('current', link.hash === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: '-22% 0px -60% 0px' });
  sections.forEach(section => activeObserver.observe(section));
} else {
  document.querySelectorAll('.reveal').forEach(element => element.classList.add('is-visible'));
}

const cursorMedia = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');
let pointerX = 0, pointerY = 0, ringX = 0, ringY = 0, cursorActive = false, cursorFrame = 0;

function moveCursor(element, x, y) {
  if (element) element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
}
function animateCursor() {
  ringX += (pointerX - ringX) * 0.22;
  ringY += (pointerY - ringY) * 0.22;
  moveCursor(cursorRing, ringX, ringY);
  if (cursorActive) cursorFrame = requestAnimationFrame(animateCursor);
}
function disableCustomCursor() {
  cursorActive = false;
  cancelAnimationFrame(cursorFrame);
  document.documentElement.classList.remove('custom-cursor', 'cursor-hover', 'cursor-press');
}
window.addEventListener('pointermove', event => {
  if (!cursorMedia.matches || event.pointerType !== 'mouse') {
    disableCustomCursor();
    return;
  }
  pointerX = event.clientX;
  pointerY = event.clientY;
  moveCursor(cursorDot, pointerX, pointerY);
  if (!cursorActive) {
    cursorActive = true;
    ringX = pointerX;
    ringY = pointerY;
    moveCursor(cursorRing, ringX, ringY);
    document.documentElement.classList.add('custom-cursor');
    cursorFrame = requestAnimationFrame(animateCursor);
  }
  document.documentElement.classList.toggle('cursor-hover', Boolean(event.target.closest('a, button, summary')));
}, { passive: true });
window.addEventListener('pointerdown', () => document.documentElement.classList.add('cursor-press'));
window.addEventListener('pointerup', () => document.documentElement.classList.remove('cursor-press'));
window.addEventListener('blur', disableCustomCursor);
document.documentElement.addEventListener('pointerleave', disableCustomCursor);
if (cursorMedia.addEventListener) cursorMedia.addEventListener('change', disableCustomCursor);

const progress = document.querySelector('.scroll-progress');
function updateScrollProgress() {
  if (!progress) return;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
  progress.style.transform = `scaleX(${ratio})`;
}
window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);
updateScrollProgress();
