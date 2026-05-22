document.addEventListener('mousemove', (e) => {
  const glow = document.querySelector('.cursor-glow');
  if (glow) {
    glow.style.transform = `translate(${e.clientX - 200}px, ${e.clientY - 200}px)`;
  }
});

// ========== АКТУАЛЬНЫЕ НОВОСТИ (МАЙ 2026) ==========
const newsData = [
  {
    title: "DreamLeague Season 29: PARIVISION в топ-3",
    desc: "PARIVISION с обновлённым составом и стендином гарантировала себе топ-3, одолев Team Falcons в финале верхней сетки. Турнир проходит 13–24 мая.",
    category: "ТУРНИРЫ",
    date: "22 мая 2026",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800"
  },
  {
    title: "BetBoom Streamers Battle #13 прямо сейчас",
    desc: "Турнир стримеров проходит с 18 по 24 мая. Самые яркие моменты битвы — прямо сейчас!",
    category: "ТУРНИРЫ",
    date: "22 мая 2026",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800"
  },
  {
    title: "Tundra может уйти из Dota 2",
    desc: "Слухи: организация может распустить состав. Игроки (Pure, bzm, 33) могут перейти в 1w Team.",
    category: "СЛУХИ",
    date: "21 мая 2026",
    image: "https://images.unsplash.com/photo-1547394765-185e71c4e3d2?w=800"
  },
  {
    title: "SabeRLight- хочет вернуть Battle Pass",
    desc: "Офлейнер Virtus.pro считает, что без Battle Pass Dota стала грустнее, и требует больше патчей.",
    category: "ИНТЕРВЬЮ",
    date: "20 мая 2026",
    image: "https://images.unsplash.com/photo-1566737236501-f252a2243ac7?w=800"
  },
  {
    title: "Night Stalker — лучший герой месяца",
    desc: "По данным Dotabuff, Night Stalker лидирует по винрейту с показателем 55.33% на высоких рангах.",
    category: "МЕТА",
    date: "19 мая 2026",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800"
  },
  {
    title: "Invoker на миде — 55.5% винрейта",
    desc: "Маг продолжает доминировать на центральной линии. Эксперты советуют учить этого героя в текущем патче.",
    category: "МЕТА",
    date: "18 мая 2026",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800"
  }
];

// ========== ПАТЧИ 7.41 — 7.41с ==========
const patchesData = [
  { version: "7.41с", desc: "Микробаланс героев", date: "7 мая 2026", highlight: "Актуальный патч" },
  { version: "7.41b", desc: "Фиксы и небольшие нерфы топ-героев", date: "20 апреля 2026", highlight: "" },
  { version: "7.41", desc: "Удалены Аспекты, нейтральные предметы с 0 минут, новый герой", date: "28 марта 2026", highlight: "Глобальное обновление" }
];

// ========== ТУРНИРЫ (МАЙ-СЕНТЯБРЬ 2026) ==========
const tournamentsData = [
  { name: "DreamLeague Season 29", prize: "$1,000,000", status: "ИДЁТ СЕЙЧАС", teams: "16 команд", format: "Online", live: true },
  { name: "BetBoom Streamers Battle #13", prize: "Призовой фонд", status: "18-24 МАЯ", teams: "Стримеры", format: "Online", live: true },
  { name: "ESL One Summer 2026", prize: "$1,000,000", status: "ИЮНЬ 2026", teams: "12 команд", format: "LAN", live: false },
  { name: "The International 2026", prize: "$3,000,000+", status: "СЕНТЯБРЬ 2026", teams: "20 команд", format: "LAN", live: false }
];

// ========== МЕТА НЕДЕЛИ (7.41с) ==========
const heroesData = [
  { name: "Night Stalker", winrate: "55.33%", trend: "up" },
  { name: "Invoker", winrate: "55.5%", trend: "up" },
  { name: "Spectre", winrate: "55.25%", trend: "down" },
  { name: "Meepo", winrate: "55.05%", trend: "up" },
  { name: "Legion Commander", winrate: "54.6%", trend: "up" },
  { name: "Techies", winrate: "53.8%", trend: "up" }
];

// ========== ИНСАЙДЫ И СЛУХИ ==========
const insightsData = [
  {
    title: "Tundra解散?",
    desc: "Организация Tundra может полностью уйти из Dota 2. Игроки уже ведут переговоры с 1w Team."
  },
  {
    title: "Battle Pass возвращается?",
    desc: "Сообщество активно требует вернуть Battle Pass. SabeRLight- поддержал эту идею. Возможно, Valve прислушается."
  },
  {
    title: "Новый герольд?",
    desc: "В патче 7.41 добавили нового героя, но его способности пока полностью не изучены. Ждём гайдов от профессионалов."
  }
];

function renderNews() {
  const container = document.getElementById('newsGrid');
  if (!container) return;
  
  container.innerHTML = newsData.map(news => `
    <div class="news-card">
      <div class="news-card-img" style="background-image: linear-gradient(0deg, #0a0c12, transparent), url('${news.image}');">
        <span class="news-card-category">${news.category}</span>
      </div>
      <div class="news-card-content">
        <div class="news-card-date">${news.date}</div>
        <h3>${news.title}</h3>
        <p>${news.desc}</p>
      </div>
    </div>
  `).join('');
}

function renderPatches() {
  const container = document.getElementById('patchesTimeline');
  if (!container) return;
  
  container.innerHTML = patchesData.map(patch => `
    <div class="patch-item">
      <div class="patch-version">${patch.version}</div>
      <div class="patch-desc">${patch.desc}</div>
      <div class="patch-date">${patch.date}</div>
      ${patch.highlight ? `<div class="patch-highlight">${patch.highlight}</div>` : ''}
    </div>
  `).join('');
}

function renderTournaments() {
  const container = document.getElementById('tournamentsGrid');
  if (!container) return;
  
  container.innerHTML = tournamentsData.map(tournament => `
    <div class="tournament-card">
      <div class="tournament-prize">💰 ${tournament.prize}</div>
      <h3>${tournament.name}</h3>
      <div class="tournament-details">${tournament.teams} • ${tournament.format}</div>
      <span class="tournament-status ${tournament.live ? 'live' : ''}">${tournament.status}</span>
    </div>
  `).join('');
}

function renderHeroes() {
  const container = document.getElementById('heroesList');
  if (!container) return;
  
  container.innerHTML = heroesData.map(hero => `
    <div class="hero-card">
      <div class="hero-name">
        <span>${hero.trend === 'up' ? '📈' : '📉'}</span>
        <span>${hero.name}</span>
      </div>
      <div class="hero-winrate" style="color: ${parseFloat(hero.winrate) > 54 ? '#4caf50' : '#ff9800'}">
        ${hero.winrate}
      </div>
    </div>
  `).join('');
}

function renderInsights() {
  const container = document.getElementById('insightsGrid');
  if (!container) return;
  
  container.innerHTML = insightsData.map(insight => `
    <div class="insight-card">
      <h3>🔮 ${insight.title}</h3>
      <p>${insight.desc}</p>
    </div>
  `).join('');
}

function initMobileMenu() {
  const menuBtn = document.getElementById('menuBtn');
  const nav = document.querySelector('nav');
  
  if (!menuBtn || !nav) return;
  
  const style = document.createElement('style');
  style.textContent = `
    @media (max-width: 768px) {
      nav.show-mobile {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 70px;
        left: 0;
        width: 100%;
        background: #0a0c12;
        padding: 20px;
        gap: 15px;
        border-bottom: 2px solid #8866ff;
        z-index: 100;
      }
    }
  `;
  document.head.appendChild(style);
  
  menuBtn.addEventListener('click', () => {
    nav.classList.toggle('show-mobile');
  });
  
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('show-mobile');
    });
  });
}

function initSubscribe() {
  const form = document.getElementById('subscribeForm');
  if (!form) return;
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.querySelector('input[type="email"]').value;
    if (email) {
      alert(`Спасибо за подписку, ${email}!\nВы будете получать свежие новости Dota 2.`);
      form.reset();
    }
  });
}

function initScrollAnimation() {
  const elements = document.querySelectorAll('.news-card, .patch-item, .tournament-card, .hero-card, .insight-card');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '20px' });
  
  elements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
}

function initActiveNav() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('nav a');
  
  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPos = window.scrollY + 150;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href').substring(1);
      if (href === current) {
        link.classList.add('active');
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderNews();
  renderPatches();
  renderTournaments();
  renderHeroes();
  renderInsights();
  initMobileMenu();
  initSubscribe();
  initScrollAnimation();
  initActiveNav();
});