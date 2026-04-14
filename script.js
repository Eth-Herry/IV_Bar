/* ─────────────────────────────────────────────
   INFUSE IV BAR — Shared Script
───────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navigation: scroll class ── */
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Navigation: active link ── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── Mobile hamburger ── */
  const hamburger = document.querySelector('.nav-hamburger');
  const navLinks  = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  /* ── Scroll reveal ── */
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => revealObserver.observe(el));
  }

  /* ── Booking page: read URL param for selected drip ── */
  const dripInfoEl = document.getElementById('selected-drip-info');
  if (dripInfoEl) {
    const params = new URLSearchParams(window.location.search);
    const drip   = params.get('drip');
    if (drip) {
      const drips = {
        'foundation':  { name: 'The Foundation',      price: '$99',  duration: '30 min', category: 'Hydration' },
        'immunity':    { name: 'The Immunity Shield',  price: '$149', duration: '45 min', category: 'Immunity' },
        'energize':    { name: 'The Energize',         price: '$159', duration: '45 min', category: 'Energy' },
        'radiance':    { name: 'The Radiance',         price: '$179', duration: '60 min', category: 'Beauty' },
        'athlete':     { name: 'The Athlete',          price: '$169', duration: '45 min', category: 'Performance' },
        'recovery':    { name: 'The Recovery',         price: '$189', duration: '45 min', category: 'Recovery' },
        'clarity':     { name: 'The Clarity',          price: '$229', duration: '60-90 min', category: 'Cognitive' },
        'myers':       { name: 'The Myers Classic',    price: '$139', duration: '45 min', category: 'Wellness' },
      };
      const selected = drips[drip];
      if (selected) {
        dripInfoEl.innerHTML = `
          <p class="section-label">${selected.category}</p>
          <h3 class="selected-drip-name">${selected.name}</h3>
          <div class="selected-drip-meta">
            <span class="selected-drip-price">${selected.price}</span>
            <span class="selected-drip-duration">${selected.duration} session</span>
          </div>
        `;
        const pageTitle = document.querySelector('.booking-hero-headline');
        if (pageTitle) pageTitle.textContent = 'Book Your Session';
      }
    }
  }

  /* ── Services: FAQ accordion ── */
  document.querySelectorAll('.faq-item').forEach(item => {
    const trigger = item.querySelector('.faq-question');
    const answer  = item.querySelector('.faq-answer');
    if (trigger && answer) {
      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item.open').forEach(openItem => {
          openItem.classList.remove('open');
          const a = openItem.querySelector('.faq-answer');
          if (a) a.style.maxHeight = '0';
        });
        if (!isOpen) {
          item.classList.add('open');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    }
  });

  /* ── Number counter animation ── */
  const counters = document.querySelectorAll('.count-up');
  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el      = entry.target;
          const target  = parseFloat(el.dataset.target);
          const suffix  = el.dataset.suffix || '';
          const prefix  = el.dataset.prefix || '';
          const dec     = el.dataset.dec ? parseInt(el.dataset.dec) : 0;
          const duration = 1600;
          const startTime = performance.now();

          const tick = (now) => {
            const elapsed  = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased    = 1 - Math.pow(1 - progress, 3);
            const current  = target * eased;
            el.textContent = prefix + current.toFixed(dec) + suffix;
            if (progress < 1) requestAnimationFrame(tick);
          };

          requestAnimationFrame(tick);
          counterObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(el => counterObserver.observe(el));
  }

});
