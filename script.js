/* ==========================================================================
   АНИ — Город, который продолжает говорить
   Интерактивный скрипт для всех страниц сайта
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileNav();
  initScrollReveal();
  initPlateauMap();
  initMonumentTabs();
  initTimelineFilter();
  initGalleryLightbox();
});

/* 1. Изменение шапки при прокрутке */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header || header.classList.contains('site-header--solid')) return;

  const update = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* 2. Мобильное меню */
function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav-links');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* 3. Плавное появление блоков при прокрутке */
function initScrollReveal() {
  const nodes = document.querySelectorAll('[data-reveal]');
  if (!nodes.length) return;

  if (!('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  nodes.forEach((n) => observer.observe(n));
}

/* 4. Интерактивная карта плато Ани (index.html) */
function initPlateauMap() {
  const pins = document.querySelectorAll('.map-pin');
  const inspector = document.getElementById('plateau-inspector');
  if (!pins.length || !inspector) return;

  const sites = {
    cathedral: {
      era: '989 – 1001 гг.',
      title: 'Кафедральный собор (Сурб Аствацацин)',
      body: 'Главный храм Ани работы зодчего Трдата. Здесь появились стрельчатые арки и пучковые колонны — задолго до европейской готики.',
      patron: 'Смбат II и Катраниде I',
      plan: 'Купольная базилика',
      link: 'monuments.html#cathedral'
    },
    redeemer: {
      era: '1035 год',
      title: 'Церковь Святого Спасителя (Сурб Пркич)',
      body: 'Круглая 19-гранная церковь для святыни из Константинополя. После грозы 1957 года уцелела ровно половина здания.',
      patron: 'Князь Аблхариб Пахлавуни',
      plan: '19-гранная ротонда',
      link: 'monuments.html#holy-redeemer'
    },
    honents: {
      era: '1215 год',
      title: 'Церковь Св. Григория Тиграна Оненца',
      body: 'Храм над ущельем Ахуряна, построенный купцом Тиграном Оненцем. Сохранил острый купол, резьбу и яркие фрески.',
      patron: 'Купец Тигран Оненц',
      plan: 'Зал с куполом',
      link: 'monuments.html#tigran-honents'
    },
    walls: {
      era: '977 – 989 гг.',
      title: 'Стены Смбата II и Львиные ворота',
      body: 'Двойные стены длиной 2,5 км с башнями, прикрывавшие Ани с севера. Над входом вырезан рельеф льва.',
      patron: 'Царь Смбат II',
      plan: 'Двойная стена',
      link: 'monuments.html#other-landmarks'
    },
    gagikashen: {
      era: '1001 – 1005 гг.',
      title: 'Гагикашен (Храм Гагика I)',
      body: 'Трёхъярусный круглый храм зодчего Трдата по образцу Звартноца. При раскопках здесь нашли статую царя Гагика.',
      patron: 'Царь Гагик I',
      plan: 'Круглая ротонда',
      link: 'monuments.html#other-landmarks'
    }
  };

  const eraEl = inspector.querySelector('[data-field="era"]');
  const titleEl = inspector.querySelector('[data-field="title"]');
  const bodyEl = inspector.querySelector('[data-field="body"]');
  const patronEl = inspector.querySelector('[data-field="patron"]');
  const planEl = inspector.querySelector('[data-field="plan"]');
  const linkEl = inspector.querySelector('[data-field="link"]');

  const activate = (id) => {
    const data = sites[id];
    if (!data) return;

    pins.forEach((p) => p.classList.toggle('is-active', p.dataset.site === id));
    eraEl.textContent = data.era;
    titleEl.textContent = data.title;
    bodyEl.textContent = data.body;
    patronEl.textContent = data.patron;
    planEl.textContent = data.plan;
    linkEl.setAttribute('href', data.link);
  };

  pins.forEach((pin) => {
    pin.addEventListener('click', () => activate(pin.dataset.site));
    pin.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate(pin.dataset.site);
      }
    });
  });
}

/* 5. Переключение вкладок у памятников (monuments.html) */
function initMonumentTabs() {
  const groups = document.querySelectorAll('[data-tab-group]');
  if (!groups.length) return;

  groups.forEach((group) => {
    const buttons = group.querySelectorAll('.detail-tab');
    const panels = group.querySelectorAll('.detail-panel');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
        panels.forEach((p) => p.classList.toggle('is-active', p.dataset.panel === target));
      });
    });
  });
}

/* 6. Фильтр эпох на ленте времени (history.html) */
function initTimelineFilter() {
  const pills = document.querySelectorAll('.filter-pill');
  const items = document.querySelectorAll('.timeline-item');
  if (!pills.length || !items.length) return;

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const era = pill.dataset.era;
      pills.forEach((p) => p.classList.toggle('is-active', p === pill));

      items.forEach((item) => {
        const match = era === 'all' || item.dataset.era === era;
        item.classList.toggle('is-hidden', !match);
      });
    });
  });
}

/* 7. Лайтбокс для галереи (heritage.html) */
function initGalleryLightbox() {
  const cards = document.querySelectorAll('.gallery-card');
  const lightbox = document.getElementById('lightbox');
  if (!cards.length || !lightbox) return;

  const img = lightbox.querySelector('img');
  const title = lightbox.querySelector('[data-lb="title"]');
  const caption = lightbox.querySelector('[data-lb="caption"]');
  const closeBtn = lightbox.querySelector('.lightbox__close');

  const close = () => {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      img.src = card.dataset.img;
      img.alt = card.dataset.title;
      title.textContent = card.dataset.title;
      caption.textContent = card.dataset.caption;
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });
  });

  closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) close();
  });
}
