/* ============================================================
   SEBRA WEBSITES — init.js
   Runs on every page. Reads CLIENT from config.js and
   populates all template slots. Never edit HTML files.
   ============================================================ */

(function () {
  /* ── Apply CSS variables from config ── */
  const root = document.documentElement;
  root.style.setProperty('--primary',  CLIENT.primaryColor);
  root.style.setProperty('--accent',   CLIENT.accentColor);
  root.style.setProperty('--light-bg', CLIENT.lightBg);

  /* ── Meta / SEO ── */
  document.title = CLIENT.metaTitle;
  setMeta('description', CLIENT.metaDesc);
  setMeta('og:title',    CLIENT.metaTitle);
  setMeta('og:description', CLIENT.metaDesc);

  /* ── Favicon ── */
  let fav = document.querySelector("link[rel='icon']");
  if (!fav) { fav = document.createElement('link'); fav.rel = 'icon'; document.head.appendChild(fav); }
  fav.href = CLIENT.favicon;

  /* ── Navbar ── */
  fill('.nav-name',      CLIENT.shortName || CLIENT.name);
  fill('.site-name',     CLIENT.name);
  attr('.nav-logo',      'src', CLIENT.logo);
  attr('.nav-logo',      'alt', CLIENT.name + ' logo');

  /* WhatsApp float button */
  const waBtn = document.querySelector('.whatsapp-float');
  if (waBtn) {
    waBtn.href = `https://wa.me/${CLIENT.whatsapp}?text=Hello%2C%20I%20found%20your%20school%20online%20and%20would%20like%20to%20learn%20more.`;
    waBtn.setAttribute('aria-label', 'Chat with us on WhatsApp');
  }

  /* ── Active nav link ── */
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  /* ── Sticky navbar shadow ── */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 10);
    });
  }

  /* ── Mobile nav toggle ── */
  const toggle   = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.nav-mobile');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
  }

  /* ── Footer ── */
  fill('.footer-tagline',  CLIENT.footerTagline || CLIENT.tagline);
  fill('.footer-year',     CLIENT.copyrightYear);
  fill('.footer-name',     CLIENT.name);
  fill('.contact-phone',   CLIENT.phone);
  fill('.contact-email',   CLIENT.email);
  fill('.contact-address', CLIENT.address);
  attr('.footer-logo',     'src', CLIENT.logo);
  attr('.footer-logo',     'alt', CLIENT.name);

  /* Social links */
  toggleLink('.social-facebook',  CLIENT.facebook);
  toggleLink('.social-instagram', CLIENT.instagram);
  toggleLink('.social-twitter',   CLIENT.twitter);
  toggleLink('.social-youtube',   CLIENT.youtube);

  /* ── PAGE: index.html (homepage) ── */
  if (page === 'index.html' || page === '') {
    /* Hero */
    setStyle('.hero-bg', 'backgroundImage', `url(${CLIENT.heroImage})`);
    fill('.hero-heading',  CLIENT.heroHeading);
    fill('.hero-subtext',  CLIENT.heroSubtext);
    fillAll('.hero-cta',   CLIENT.heroCTA);
    attrAll('.hero-cta',   'href', CLIENT.heroCTALink);

    /* Stats */
    const statsGrid = document.querySelector('.stats-grid');
    if (statsGrid && CLIENT.stats) {
      statsGrid.innerHTML = CLIENT.stats.map(s => `
        <div class="stat-item fade-in">
          <span class="stat-value">${s.value}</span>
          <span class="stat-label">${s.label}</span>
        </div>`).join('');
    }

    /* Features */
    const featGrid = document.querySelector('.features-grid');
    if (featGrid && CLIENT.features) {
      featGrid.innerHTML = CLIENT.features.map(f => `
        <div class="feature-card fade-in">
          <div class="feature-icon">${f.icon}</div>
          <h3>${f.title}</h3>
          <p>${f.desc}</p>
        </div>`).join('');
    }

    /* About snippet */
    fill('.about-text', CLIENT.about);
    attr('.about-img', 'src', CLIENT.aboutImage);
    attr('.about-img', 'alt', CLIENT.name + ' school');

    /* News preview (3 items) */
    const newsGrid = document.querySelector('.news-grid');
    if (newsGrid && CLIENT.news) {
      newsGrid.innerHTML = CLIENT.news.slice(0, 3).map(n => `
        <div class="news-card fade-in">
          <div class="news-card-body">
            <div class="news-date">${n.date}</div>
            <h3>${n.title}</h3>
            <p>${n.excerpt}</p>
          </div>
        </div>`).join('');
    }
  }

  /* ── PAGE: about.html ── */
  if (page === 'about.html') {
    fill('.about-text',    CLIENT.about);
    fill('.mission-text',  CLIENT.mission);
    fill('.vision-text',   CLIENT.vision);
    fill('.founded-year',  CLIENT.founded);
    attr('.about-img',     'src', CLIENT.aboutImage);
    attr('.about-img',     'alt', CLIENT.name + ' school');

    const statsGrid = document.querySelector('.stats-grid');
    if (statsGrid && CLIENT.stats) {
      statsGrid.innerHTML = CLIENT.stats.map(s => `
        <div class="stat-item fade-in">
          <span class="stat-value">${s.value}</span>
          <span class="stat-label">${s.label}</span>
        </div>`).join('');
    }
  }

  /* ── PAGE: academics.html ── */
  if (page === 'academics.html') {
    const classGrid = document.querySelector('.class-grid');
    if (classGrid && CLIENT.classes) {
      classGrid.innerHTML = CLIENT.classes.map(c => `
        <div class="class-card fade-in">
          <div class="class-card-head">
            <h3>${c.name}</h3>
            <span class="class-age">${c.age}</span>
          </div>
          <div class="class-card-body"><p>${c.desc}</p></div>
        </div>`).join('');
    }
  }

  /* ── PAGE: admissions.html ── */
  if (page === 'admissions.html') {
    fill('.adm-session', CLIENT.admissionsSession);
    fill('.adm-fee',     CLIENT.applicationFee);
    fill('.adm-contact', CLIENT.admissionsContact);

    const stepsEl = document.querySelector('.adm-steps');
    if (stepsEl && CLIENT.admissionsSteps) {
      stepsEl.innerHTML = CLIENT.admissionsSteps.map((step, i) => `
        <div class="adm-step fade-in">
          <div class="adm-num">${i + 1}</div>
          <div><p>${step}</p></div>
        </div>`).join('');
    }

    /* Admissions closed banner */
    const closedBanner = document.querySelector('.adm-closed');
    const openContent  = document.querySelector('.adm-open');
    if (closedBanner && openContent) {
      if (CLIENT.admissionsOpen) {
        closedBanner.style.display = 'none';
      } else {
        openContent.style.display = 'none';
      }
    }
  }

  /* ── PAGE: news.html ── */
  if (page === 'news.html') {
    const newsGrid = document.querySelector('.news-grid');
    if (newsGrid && CLIENT.news) {
      newsGrid.innerHTML = CLIENT.news.map(n => `
        <div class="news-card fade-in">
          <div class="news-card-body">
            <div class="news-date">${n.date}</div>
            <h3>${n.title}</h3>
            <p>${n.excerpt}</p>
          </div>
        </div>`).join('');
    }
  }

  /* ── PAGE: contact.html ── */
  if (page === 'contact.html') {
    fill('.contact-page-phone',   CLIENT.phone);
    fill('.contact-page-email',   CLIENT.email);
    fill('.contact-page-address', CLIENT.address);

    /* Map embed */
    const mapFrame = document.querySelector('.map-embed');
    if (mapFrame && CLIENT.mapEmbed) {
      mapFrame.src = CLIENT.mapEmbed;
    }

    /* Contact form submission (Formspree or similar) */
    const form = document.querySelector('.contact-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const btn = form.querySelector('button[type="submit"]');
        btn.textContent = 'Sending…';
        btn.disabled = true;

        /* Replace with actual form endpoint */
        setTimeout(() => {
          btn.textContent = 'Message Sent ✓';
          form.reset();
        }, 1200);
      });
    }
  }

  /* ── Scroll animations ── */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

  /* ── Helpers ── */
  function fill(sel, val)    { document.querySelectorAll(sel).forEach(el => { if (val != null) el.textContent = val; }); }
  function fillAll(sel, val) { fill(sel, val); }
  function attr(sel, a, val) { document.querySelectorAll(sel).forEach(el => { if (val != null) el.setAttribute(a, val); }); }
  function attrAll(sel, a, val) { attr(sel, a, val); }
  function setStyle(sel, prop, val) { const el = document.querySelector(sel); if (el && val) el.style[prop] = val; }
  function setMeta(name, val) {
    let el = document.querySelector(`meta[name="${name}"], meta[property="${name}"]`);
    if (!el) { el = document.createElement('meta'); el.setAttribute(name.includes(':') ? 'property' : 'name', name); document.head.appendChild(el); }
    if (val) el.setAttribute('content', val);
  }
  function toggleLink(sel, href) {
    const el = document.querySelector(sel);
    if (!el) return;
    if (!href) { el.style.display = 'none'; } else { el.href = href; }
  }

})();
