/* ============================================================
   SEBRA WEBSITES — init.js  (Clinic Premium · 10 pages)
   Reads CLIENT from config.js and populates all pages.
   Never edit HTML files directly — edit config.js only.
   ============================================================ */

(function () {

  /* ── CSS variables ── */
  const root = document.documentElement;
  root.style.setProperty('--primary',  CLIENT.primaryColor);
  root.style.setProperty('--accent',   CLIENT.accentColor);
  root.style.setProperty('--light-bg', CLIENT.lightBg);

  /* ── Meta / SEO ── */
  document.title = CLIENT.metaTitle;
  setMeta('description',    CLIENT.metaDesc);
  setMeta('og:title',       CLIENT.metaTitle);
  setMeta('og:description', CLIENT.metaDesc);

  /* ── Favicon ── */
  let fav = document.querySelector("link[rel='icon']");
  if (!fav) { fav = document.createElement('link'); fav.rel = 'icon'; document.head.appendChild(fav); }
  fav.href = CLIENT.favicon;

  /* ── Navbar ── */
  fill('.nav-name', CLIENT.shortName || CLIENT.name);
  attr('.nav-logo', 'src', CLIENT.logo);
  attr('.nav-logo', 'alt', CLIENT.name);

  /* ── Active nav link ── */
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  /* ── Sticky navbar ── */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => navbar.classList.toggle('scrolled', window.scrollY > 10));
  }

  /* ── Mobile nav toggle ── */
  const toggle    = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.nav-mobile');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        toggle.classList.remove('open');
        mobileNav.classList.remove('open');
      });
    });
  }

  /* ── WhatsApp float ── */
  const waBtn = document.querySelector('.whatsapp-float');
  if (waBtn) {
    if (CLIENT.whatsapp) {
      waBtn.href = `https://wa.me/${CLIENT.whatsapp}?text=Hello%2C%20I%20found%20your%20clinic%20online%20and%20would%20like%20to%20enquire.`;
    } else {
      waBtn.style.display = 'none';
    }
  }

  /* ── Footer ── */
  fill('.footer-tagline', CLIENT.footerTagline || CLIENT.tagline);
  fill('.footer-year',    CLIENT.copyrightYear);
  fill('.footer-name',    CLIENT.name);
  fill('.contact-phone',  CLIENT.phone);
  fill('.contact-email',  CLIENT.email);
  fill('.contact-address', CLIENT.address);
  attr('.footer-logo', 'src', CLIENT.logo);
  attr('.footer-logo', 'alt', CLIENT.name);
  if (CLIENT.phone) attr('.contact-phone-link', 'href', `tel:${CLIENT.phone.replace(/\s/g, '')}`);
  if (CLIENT.email) attr('.contact-email-link', 'href', `mailto:${CLIENT.email}`);
  toggleLink('.social-facebook',  CLIENT.facebook);
  toggleLink('.social-instagram', CLIENT.instagram);
  toggleLink('.social-twitter',   CLIENT.twitter);
  toggleLink('.social-youtube',   CLIENT.youtube);

  /* ════════════════════════════════════════
     PAGE-SPECIFIC
  ════════════════════════════════════════ */

  /* ── index.html ── */
  if (page === 'index.html' || page === '') {
    setStyle('.hero-bg', 'backgroundImage', `url(${CLIENT.heroImage})`);
    fill('.hero-heading', CLIENT.heroHeading);
    fill('.hero-subtext', CLIENT.heroSubtext);
    fill('.hero-cta',     CLIENT.heroCTA);
    attr('.hero-cta',     'href', CLIENT.heroCTALink);
    buildStats('.stats-grid');
    buildServices('.services-preview-grid');
    buildFeatures('.features-grid');
    attr('.about-img', 'src', CLIENT.aboutImage);
    attr('.about-img', 'alt', CLIENT.name);
    fill('.about-text', CLIENT.about);
    buildNewsPreview('.news-grid');
  }

  /* ── about.html ── */
  if (page === 'about.html') {
    fill('.about-text',   CLIENT.about);
    fill('.mission-text', CLIENT.mission);
    fill('.vision-text',  CLIENT.vision);
    fill('.founded-year', CLIENT.founded);
    attr('.about-img', 'src', CLIENT.aboutImage);
    attr('.about-img', 'alt', CLIENT.name);
    buildStats('.stats-grid');
  }

  /* ── services.html ── */
  if (page === 'services.html') {
    buildServices('.services-grid');
  }

  /* ── appointments.html ── */
  if (page === 'appointments.html') {
    buildAppointmentSteps('.appt-steps');
    buildHours('.hours-table-body');
    const walkInBadge = document.querySelector('.walkin-badge');
    if (walkInBadge) {
      if (CLIENT.acceptsWalkIns) {
        walkInBadge.textContent = '✓ Walk-ins Welcome';
      } else {
        walkInBadge.textContent = '📅 By Appointment Only';
        walkInBadge.style.cssText += ';background:rgba(198,40,40,0.1);border-color:rgba(198,40,40,0.3);color:#c62828';
      }
    }
    const waApptBtn = document.getElementById('appt-wa-btn');
    if (waApptBtn && CLIENT.whatsapp) {
      waApptBtn.href = `https://wa.me/${CLIENT.whatsapp}?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment.`;
    }
  }

  /* ── contact.html (with form + map) ── */
  if (page === 'contact.html') {
    fill('.contact-page-phone',   CLIENT.phone);
    fill('.contact-page-email',   CLIENT.email);
    fill('.contact-page-address', CLIENT.address);
    buildHours('.hours-table-body');
    const mapFrame = document.querySelector('.map-embed');
    if (mapFrame && CLIENT.mapEmbed) mapFrame.src = CLIENT.mapEmbed;
    const waContactBtn = document.getElementById('contact-wa-btn');
    if (waContactBtn && CLIENT.whatsapp) {
      waContactBtn.href = `https://wa.me/${CLIENT.whatsapp}?text=Hello%2C%20I%20have%20a%20question%20about%20your%20clinic.`;
    }
    const form = document.querySelector('.contact-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!CLIENT.whatsapp) { alert('Please call us directly to get in touch.'); return; }
        const name    = (form.querySelector('[name="name"]')    || {}).value || '';
        const phone   = (form.querySelector('[name="phone"]')   || {}).value || '';
        const subject = (form.querySelector('[name="subject"]') || {}).value || '';
        const msg     = (form.querySelector('[name="message"]') || {}).value || '';
        const text    = `Hello ${CLIENT.name}! My name is ${name}${phone ? ' (' + phone + ')' : ''}.${subject ? ' Re: ' + subject + '.' : ''} ${msg}`.trim();
        window.open(`https://wa.me/${CLIENT.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
      });
    }
  }

  /* ── news.html ── */
  if (page === 'news.html') {
    const newsGrid = document.querySelector('.news-grid');
    if (newsGrid && CLIENT.news) {
      newsGrid.innerHTML = CLIENT.news.map(n => `
        <div class="news-card fade-in">
          <div class="news-card-body">
            <div class="news-date">${esc(n.date)}</div>
            <h3>${esc(n.title)}</h3>
            <p>${esc(n.excerpt)}</p>
          </div>
        </div>`).join('');
    }
  }

  /* ── insurance.html ── */
  if (page === 'insurance.html') {
    buildHMOs('.hmo-grid');
    buildPaymentMethods('.payment-tags');
  }

  /* ── Scroll animations — must run before gallery/fees inline scripts add elements ── */
  observeAnimations();

  /* ── Expose for gallery.html inline script (fixes fade-in on dynamic items) ── */
  window._sebraObserveElements = function (elements) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 80);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    elements.forEach(el => obs.observe(el));
  };

  /* ════════════════════════════════════════
     SHARED HELPERS
  ════════════════════════════════════════ */

  function buildStats(sel) {
    const el = document.querySelector(sel);
    if (!el || !CLIENT.stats) return;
    el.innerHTML = CLIENT.stats.map(s => `
      <div class="stat-item fade-in">
        <span class="stat-value">${esc(s.value)}</span>
        <span class="stat-label">${esc(s.label)}</span>
      </div>`).join('');
  }

  function buildServices(sel) {
    const el = document.querySelector(sel);
    if (!el || !CLIENT.services) return;
    const items = sel.includes('preview') ? CLIENT.services.slice(0, 6) : CLIENT.services;
    el.innerHTML = items.map(s => `
      <div class="service-card fade-in">
        <div class="service-icon"><i class="${s.icon}"></i></div>
        <h3>${esc(s.name)}</h3>
        <p>${esc(s.desc)}</p>
      </div>`).join('');
  }

  function buildFeatures(sel) {
    const el = document.querySelector(sel);
    if (!el || !CLIENT.features) return;
    el.innerHTML = CLIENT.features.map(f => `
      <div class="feature-card fade-in">
        <div class="feature-icon"><i class="${f.icon}"></i></div>
        <h3>${esc(f.title)}</h3>
        <p>${esc(f.desc)}</p>
      </div>`).join('');
  }

  function buildNewsPreview(sel) {
    const el = document.querySelector(sel);
    if (!el || !CLIENT.news) return;
    el.innerHTML = CLIENT.news.slice(0, 3).map(n => `
      <div class="news-card fade-in">
        <div class="news-card-body">
          <div class="news-date">${esc(n.date)}</div>
          <h3>${esc(n.title)}</h3>
          <p>${esc(n.excerpt)}</p>
        </div>
      </div>`).join('');
  }

  function buildAppointmentSteps(sel) {
    const el = document.querySelector(sel);
    if (!el || !CLIENT.appointmentSteps) return;
    el.innerHTML = CLIENT.appointmentSteps.map((s, i) => `
      <div class="appt-step fade-in">
        <div class="appt-num">${i + 1}</div>
        <div><p>${esc(s)}</p></div>
      </div>`).join('');
  }

  function buildHours(sel) {
    const el = document.querySelector(sel);
    if (!el || !CLIENT.openingHours) return;
    el.innerHTML = CLIENT.openingHours.map(h => {
      const closed = h.hours.toLowerCase().includes('closed');
      return `<tr>
        <td>${esc(h.day)}</td>
        <td class="${closed ? 'hours-closed' : ''}">${esc(h.hours)}</td>
      </tr>`;
    }).join('');
  }

  function buildHMOs(sel) {
    const el = document.querySelector(sel);
    if (!el || !CLIENT.hmos) return;
    el.innerHTML = CLIENT.hmos.map(h => `
      <div class="hmo-card fade-in">
        ${h.logo ? `<img class="hmo-logo" src="${esc(h.logo)}" alt="${esc(h.name)} logo"/>` : ''}
        <div class="hmo-name">${esc(h.name)}</div>
      </div>`).join('');
  }

  function buildPaymentMethods(sel) {
    const el = document.querySelector(sel);
    if (!el || !CLIENT.paymentMethods) return;
    el.innerHTML = CLIENT.paymentMethods.map(m => `<span class="payment-tag">${esc(m)}</span>`).join('');
  }

  function observeAnimations() {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('visible'), i * 80);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.fade-in').forEach(el => obs.observe(el));
  }

  function fill(sel, val) {
    if (val == null) return;
    document.querySelectorAll(sel).forEach(el => { el.textContent = val; });
  }
  function attr(sel, a, val) {
    if (val == null) return;
    document.querySelectorAll(sel).forEach(el => { el.setAttribute(a, val); });
  }
  function setStyle(sel, p, v) {
    const el = document.querySelector(sel); if (el && v) el.style[p] = v;
  }
  function setMeta(name, val) {
    if (!val) return;
    let el = document.querySelector(`meta[name="${name}"],meta[property="${name}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(name.includes(':') ? 'property' : 'name', name);
      document.head.appendChild(el);
    }
    el.setAttribute('content', val);
  }
  function toggleLink(sel, href) {
    const el = document.querySelector(sel);
    if (!el) return;
    if (!href) { el.style.display = 'none'; } else { el.href = href; }
  }
  function esc(s) {
    if (s == null) return '';
    return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

})();
