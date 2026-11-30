(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const languageButtons = document.querySelectorAll('[data-language]');
  const translatable = document.querySelectorAll('[data-es][data-en]');
  const ariaTranslatable = document.querySelectorAll('[data-es-aria][data-en-aria]');
  const altTranslatable = document.querySelectorAll('[data-es-alt][data-en-alt]');
  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const filterButtons = document.querySelectorAll('[data-filter]');
  const projectCards = document.querySelectorAll('.project-card[data-category]');
  const projectCount = document.getElementById('project-count');

  const setFilter = (filter) => {
    let visible = 0;
    projectCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.category === filter;
      card.hidden = !matches;
      if (matches) visible += 1;
    });
    filterButtons.forEach((button) => {
      const active = button.dataset.filter === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    projectCount.textContent = `${String(visible).padStart(2, '0')} / ${String(projectCards.length).padStart(2, '0')}`;
  };

  const setLanguage = (language) => {
    const lang = language === 'en' ? 'en' : 'es';
    root.lang = lang;
    root.dataset.lang = lang;
    translatable.forEach((element) => {
      element.textContent = element.dataset[lang];
    });
    ariaTranslatable.forEach((element) => {
      element.setAttribute('aria-label', element.dataset[`${lang}Aria`]);
    });
    altTranslatable.forEach((element) => {
      element.alt = element.dataset[`${lang}Alt`];
    });
    languageButtons.forEach((button) => {
      const active = button.dataset.language === lang;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    document.title = lang === 'es'
      ? 'Omar Gustavo Rodriguez Becerra — Ingeniero de Software y Datos'
      : 'Omar Gustavo Rodriguez Becerra — Software & Data Engineer';
    try { localStorage.setItem('portfolio-language', lang); } catch (_) { /* Storage can be disabled. */ }
  };

  languageButtons.forEach((button) => {
    button.addEventListener('click', () => setLanguage(button.dataset.language));
  });

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => setFilter(button.dataset.filter));
  });

  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    navLinks.classList.toggle('is-open', !open);
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      navLinks.classList.remove('is-open');
    });
  });

  let storedLanguage;
  try { storedLanguage = localStorage.getItem('portfolio-language'); } catch (_) { storedLanguage = null; }
  setLanguage(storedLanguage || 'es');
  setFilter('all');
  document.getElementById('current-year').textContent = new Date().getFullYear();
})();
