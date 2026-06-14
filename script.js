 /* ============================================================
   DRISHYAAM SIGNAGE PVT. LTD. – script.js v3.0
   Complete, production-ready JavaScript
   ============================================================ */
'use strict';

/* ── PAGE LOADER ── dismiss after assets ready ── */
(function initLoader() {
  const loader = document.getElementById('pageLoader');
  if (!loader) return;
  const hide = () => {
    loader.classList.add('hidden');
    setTimeout(() => { loader.style.display = 'none'; }, 600);
  }; 
  if (document.readyState === 'complete') {
    setTimeout(hide, 1600);
  } else {
    window.addEventListener('load', () => setTimeout(hide, 1600));
  }
  // Safety fallback – never block page more than 3.5s
  setTimeout(hide, 3500);
})();

document.addEventListener('DOMContentLoaded', () => {
  // Fire data loading — never block UI init
  loadDynamicData().catch(function(){});

  initCursorGlow();
  initNavbar();
  initMobileMenu();
  initSmoothScroll();
  initScrollReveal();
  initHeroReveal();
  initParticles();
  initCounters();
  initHeroSlider();
  initFeaturedSlider();
  initGalleryFilter();
  initLightbox();
  initContactForm();
  initActiveNavLink();
  initFloatingBtns();
  initBackToTop();
  initTouchHover();
  initEnquiryModal();
  initProductDetailModal();
  initReviewSlider();
  initPageTransition();
  initScrollPerformance();
});

/* ── CURSOR GLOW ── */
function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow || window.innerWidth < 1024) { if (glow) glow.style.display = 'none'; return; }
  let raf;
  document.addEventListener('mousemove', e => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      glow.style.left = e.clientX + 'px';
      glow.style.top  = e.clientY + 'px';
    });
  });
}

/* ── SCROLL PERFORMANCE – pause decorative animations during scroll ── */
function initScrollPerformance() {
  const id = 'spCSS';
  if (!document.getElementById(id)) {
    const s = document.createElement('style');
    s.id = id;
    s.textContent = 'html.is-scrolling .hero-overlay::before,html.is-scrolling .hero-mini-card,html.is-scrolling .ring,html.is-scrolling .hero-card-shine,html.is-scrolling .hero-particles>div{animation-play-state:paused!important;-webkit-animation-play-state:paused!important}';
    document.head.appendChild(s);
  }
  let timer;
  const pause = () => {
    document.documentElement.classList.add('is-scrolling');
    clearTimeout(timer);
    timer = setTimeout(() => document.documentElement.classList.remove('is-scrolling'), 200);
  };
  window.addEventListener('scroll', pause, { passive: true });
}

/* ── NAVBAR ── */
function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  const hero = document.querySelector('.hero');
  let ticking = false;
  const tick = () => {
    if (!ticking) return;
    if (!hero) { nav.classList.add('scrolled'); ticking = false; return; }
    const progress = -hero.getBoundingClientRect().top / hero.offsetHeight;
    nav.classList.toggle('scrolled', progress > 0.25);
    ticking = false;
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(tick); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  ticking = true; tick();
}

/* ── MOBILE MENU ── */
function initMobileMenu() {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('navMenu');
  if (!btn || !menu) return;

  const close = () => {
    btn.classList.remove('open');
    menu.classList.remove('open');
    document.body.style.overflow = '';
  };

  btn.addEventListener('click', e => {
    e.stopPropagation();
    const isOpen = menu.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  menu.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', close));
  document.addEventListener('click', e => {
    if (!btn.contains(e.target) && !menu.contains(e.target)) close();
  });
}

/* ── SMOOTH SCROLL ── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const navH = (document.getElementById('navbar')?.offsetHeight || 75) + 8;
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.pageYOffset - navH,
        behavior: 'smooth'
      });
    });
  });
}

/* ── SCROLL REVEAL ── */
function initScrollReveal() {
  const selectors = '[data-reveal], .service-card, .product-card, .gallery-item, .why-item';
  const elements  = document.querySelectorAll(selectors);
  if (!elements.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el    = entry.target;
      const delay = parseInt(el.dataset.delay || 0, 10);
      setTimeout(() => el.classList.add('revealed'), delay);
      io.unobserve(el);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });

  elements.forEach(el => io.observe(el));
}

/* ── HERO REVEAL ── */
function initHeroReveal() {
  setTimeout(() => document.querySelector('.hero-content')?.classList.add('revealed'), 1700);
  setTimeout(() => document.querySelector('.hero-visual')?.classList.add('revealed'),  1900);
}

/* ── PARTICLES ── */
function initParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;

  // inject keyframes once
  if (!document.getElementById('particleKF')) {
    const s = document.createElement('style');
    s.id = 'particleKF';
    s.textContent = `
      @keyframes particleRise {
        0%   { transform:translateY(0)      scale(1);   opacity:0   }
        10%  { opacity:1 }
        90%  { opacity:.35 }
        100% { transform:translateY(-100vh) scale(.4);  opacity:0   }
      }`;
    document.head.appendChild(s);
  }

  for (let i = 0; i < 26; i++) {
    const p    = document.createElement('div');
    const size = Math.random() * 3.5 + 1;
    const dur  = Math.random() * 14 + 10;
    const del  = Math.random() * 8;
    p.style.cssText = [
      'position:absolute',
      `width:${size}px`,
      `height:${size}px`,
      'border-radius:50%',
      `background:rgba(255,122,0,${(Math.random() * .3 + .07).toFixed(2)})`,
      `left:${(Math.random() * 100).toFixed(1)}%`,
      'bottom:-10px',
      `animation:particleRise ${dur.toFixed(1)}s linear ${del.toFixed(1)}s infinite`,
      'pointer-events:none'
    ].join(';');
    container.appendChild(p);
  }
}

/* ── COUNTERS ── */
function initCounters() {
  const animate = (els) => {
    els.forEach(el => {
      const target = parseInt(el.dataset.target, 10);
      if (isNaN(target)) return;
      const dur    = 2000;
      const start  = performance.now();
      const tick   = now => {
        const p    = Math.min((now - start) / dur, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(ease * target);
        if (p < 1) requestAnimationFrame(tick);
        else       el.textContent = target;
      };
      requestAnimationFrame(tick);
    });
  };

  // Hero stats — start after loader
  const heroCounters = document.querySelectorAll('.hero-stats .count[data-target]');
  if (heroCounters.length) setTimeout(() => animate(heroCounters), 2200);
}

/* ── HERO IMAGE SLIDER (Swiper.js) ── */
function initHeroSlider() {
  if (typeof Swiper === 'undefined') return;
  var container = document.querySelector('.hero-slider.swiper');
  if (!container) return;

  // If already initialized, destroy first
  if (container.swiper) container.swiper.destroy(true, true);

  var swiper = new Swiper(container, {
    loop: true,
    autoplay: {
      delay: 1200,
      disableOnInteraction: false,
      pauseOnMouseEnter: true
    },
    speed: 600,
    grabCursor: true,
    slidesPerView: 1,
    spaceBetween: 0,
    pagination: {
      el: '.hero-slider-pagination',
      clickable: true
    },
    observer: true,
    observeParents: true,
    watchSlidesProgress: true,
    preventClicks: true,
    preventClicksPropagation: true
  });
}

/* ── OFFER SLIDER NAVIGATION ── */
function initFeaturedSlider() {
  const wrap = document.querySelector('.featured-slider-wrap');
  const track = document.querySelector('.featured-track');
  const dots = document.querySelectorAll('.featured-dots .dot');
  if (!wrap || !track || !dots.length) return;

  const cards = track.querySelectorAll('.featured-card');

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      if (cards[i]) {
        cards[i].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
      }
    });
  });

  let ticking = false;
  wrap.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const wrapRect = wrap.getBoundingClientRect();
        let activeIdx = 0;
        const centerX = wrapRect.left + wrapRect.width / 2;
        cards.forEach((card, i) => {
          const cardRect = card.getBoundingClientRect();
          if (cardRect.left <= centerX && cardRect.right >= centerX) {
            activeIdx = i;
          }
        });
        dots.forEach((d, i) => d.classList.toggle('active', i === activeIdx));
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ── GALLERY FILTER ── */
function initGalleryFilter() {
  const btns  = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.gallery-item');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      items.forEach(item => {
        const show = filter === 'all' || item.dataset.category === filter;
        item.style.display = show ? '' : 'none';
        if (show) {
          item.classList.remove('revealed');
          requestAnimationFrame(() =>
            setTimeout(() => item.classList.add('revealed'), 60)
          );
        }
      });
    });
  });
}

/* ── REVIEWS SLIDER (Swiper.js) ── */
function initReviewSlider() {
  if (typeof Swiper === 'undefined') return;
  var container = document.querySelector('.reviews-slider.swiper');
  if (!container) return;

  if (container.swiper) container.swiper.destroy(true, true);

  var swiper = new Swiper(container, {
    loop: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true
    },
    speed: 500,
    grabCursor: true,
    slidesPerView: 3,
    spaceBetween: 24,
    pagination: {
      el: '.reviews-pagination',
      clickable: true
    },
    breakpoints: {
      1199: { slidesPerView: 2, spaceBetween: 20 },
      767:  { slidesPerView: 1, spaceBetween: 16 },
      0:    { slidesPerView: 1, spaceBetween: 12 }
    },
    observer: true,
    observeParents: true,
    watchSlidesProgress: true,
    preventClicks: true,
    preventClicksPropagation: true
  });
}

/* ── LIGHTBOX ── */
function initLightbox() {
  const box      = document.getElementById('lightbox');
  const inner    = document.getElementById('lightboxInner');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn  = document.getElementById('lightboxPrev');
  const nextBtn  = document.getElementById('lightboxNext');
  const counter  = document.getElementById('lightboxCounter');
  if (!box || !inner || !closeBtn) return;

  const items = document.querySelectorAll('.gallery-item');
  if (!items.length) return;

  let currentIndex = -1;
  let touchStartX = 0;
  let touchEndX = 0;

  const getImages = () => {
    return Array.from(items).map(item => {
      const img = item.querySelector('img');
      return { src: img ? img.src : '', alt: img ? img.alt : '' };
    });
  };

  const open = index => {
    const images = getImages();
    if (index < 0 || index >= images.length) return;
    currentIndex = index;
    const img = images[index];
    inner.innerHTML = `<img src="${img.src}" alt="${img.alt || ''}" style="width:100%;border-radius:16px;"/>`;
    if (counter) counter.textContent = `${index + 1} / ${images.length}`;
    box.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    box.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => { inner.innerHTML = ''; }, 400);
  };

  const goTo = index => {
    const images = getImages();
    if (index >= 0 && index < images.length) open(index);
  };

  const goNext = () => goTo(currentIndex + 1);
  const goPrev = () => goTo(currentIndex - 1);

  items.forEach((item, i) => item.addEventListener('click', () => open(i)));

  closeBtn.addEventListener('click', close);
  box.addEventListener('click', e => { if (e.target === box) close(); });
  document.addEventListener('keydown', e => {
    if (!box.classList.contains('active')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') { e.preventDefault(); goNext(); }
    if (e.key === 'ArrowLeft')  { e.preventDefault(); goPrev(); }
  });

  if (prevBtn) prevBtn.addEventListener('click', e => { e.stopPropagation(); goPrev(); });
  if (nextBtn) nextBtn.addEventListener('click', e => { e.stopPropagation(); goNext(); });

  box.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
  box.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) { if (diff > 0) goNext(); else goPrev(); }
  }, { passive: true });
}

/* ── CONTACT FORM ── */
function initContactForm() {
  const form    = document.getElementById('inquiryForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  const $ = id => document.getElementById(id);

  const setErr = (fieldId, errId, msg) => {
    const f = $(fieldId); const e = $(errId);
    if (f) f.style.borderColor = 'rgba(255,100,100,.6)';
    if (e) e.textContent = msg;
  };
  const clearErr = (fieldId, errId) => {
    const f = $(fieldId); const e = $(errId);
    if (f) f.style.borderColor = '';
    if (e) e.textContent = '';
  };

  // live clear on input
  [['fname','fNameErr'],['fphone','fPhoneErr'],['fservice','fServiceErr']].forEach(([f, e]) => {
    const el = $(f);
    if (el) el.addEventListener('input', () => clearErr(f, e));
    if (el) el.addEventListener('change', () => clearErr(f, e));
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    const name    = $('fname')?.value.trim()    || '';
    const phone   = $('fphone')?.value.trim()   || '';
    const service = $('fservice')?.value        || '';
    const email   = $('femail')?.value.trim()   || 'Not provided';
    const message = $('fmessage')?.value.trim() || 'No additional message';

    if (name.length < 2)                       { setErr('fname',    'fNameErr',    'Please enter your full name.');    valid = false; } else clearErr('fname','fNameErr');
    if (!/^[+\d\s\-(.)]{7,15}$/.test(phone))  { setErr('fphone',   'fPhoneErr',   'Enter a valid phone number.');     valid = false; } else clearErr('fphone','fPhoneErr');
    if (!service)                              { setErr('fservice', 'fServiceErr', 'Please select a service.');        valid = false; } else clearErr('fservice','fServiceErr');

    if (!valid) return;

    const submitBtn = form.querySelector('.btn-submit');
    if (!submitBtn) return;
    submitBtn.disabled  = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';

    setTimeout(() => {
      const waMsg = encodeURIComponent(
        `Hello Drishyaam Signage! 🙏\n\n` +
        `*Name:* ${name}\n*Phone:* ${phone}\n*Email:* ${email}\n` +
        `*Service:* ${service}\n*Message:* ${message}\n\n` +
        `Kindly share a quote. Thank you!`
      );
      const waURL = `https://wa.me/${window.whatsappNumber || '917972231388'}?text=${waMsg}`;

      form.reset();
      submitBtn.disabled  = false;
      submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Inquiry';

      if (success) {
        success.classList.add('show');
        setTimeout(() => success.classList.remove('show'), 7000);
      }

      // Redirect to WhatsApp
      setTimeout(() => window.open(waURL, '_blank'), 900);
    }, 1400);
  });
}

/* ── ACTIVE NAV LINK ── */
function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-link');
  if (!sections.length || !links.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l =>
          l.classList.toggle('active', l.getAttribute('href') === `#${entry.target.id}`)
        );
      }
    });
  }, { threshold: 0.3, rootMargin: '-70px 0px 0px 0px' });

  sections.forEach(s => io.observe(s));
}

/* ── FLOATING BUTTONS (WhatsApp / Call) ── */
function initFloatingBtns() {
  const wrapper = document.querySelector('.floating-buttons');
  if (!wrapper) return;
  let ticking = false;
  const toggle = () => {
    if (!ticking) return;
    wrapper.classList.toggle('visible', window.scrollY > 300);
    ticking = false;
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(toggle); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  ticking = true; toggle();
}

/* ── BACK TO TOP ── */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  let ticking = false;
  const toggle = () => {
    if (!ticking) return;
    btn.classList.toggle('visible', window.scrollY > 500);
    ticking = false;
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(toggle); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  ticking = true; toggle();
  btn.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ═══════════════ ENQUIRY MODAL (popup on current page) ═══════════════ */
function initEnquiryModal() {
  var modal = document.getElementById('enquiryModal');
  var form  = document.getElementById('enqFormModal');

  /* ── helpers ── */
  function $(id) { return document.getElementById(id); }

  function showErr(fieldId, errId, msg) {
    var f = $(fieldId), e = $(errId);
    var parent = f ? f.closest('.enq-field') : null;
    if (parent) parent.classList.add('input-error');
    if (e) { e.textContent = msg; e.classList.add('show'); }
  }

  function clearErr(fieldId, errId) {
    var f = $(fieldId), e = $(errId);
    var parent = f ? f.closest('.enq-field') : null;
    if (parent) parent.classList.remove('input-error');
    if (e) { e.textContent = ''; e.classList.remove('show'); }
  }

  function clearAllErr() {
    ['enqName','enqPhone','enqService'].forEach(function(id) {
      clearErr(id, id + 'Err');
    });
  }

  function closeEnquiry() {
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = ''; 
    clearAllErr();
  }

  /* ── open modal on inquire button click ── */
  document.addEventListener('click', function(e) {
    var btn = e.target.closest('.inquire-btn');
    if (!btn) return;
    e.preventDefault();
    var product = '';
    var card = btn.closest('.product-card');
    if (card) {
      var h3 = card.querySelector('h3');
      if (h3) product = h3.textContent;
    }
    if (!product && btn.dataset.product) {
      product = btn.dataset.product;
    }
    var pdm = document.getElementById('productDetailModal');
    if (pdm) pdm.classList.remove('active');
    var serviceField = $('enqService');
    if (serviceField) serviceField.value = product;
    var msgField = $('enqMsg');
    if (msgField && product) {
      msgField.value = 'Hi, I would like more details about ' + product + '.';
    }
    if (modal) {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
      var nameField = $('enqName');
      if (nameField) setTimeout(function() { nameField.focus(); }, 300);
    } else {
      /* fallback: modal not found — scroll to contact */
      var contactSec = document.getElementById('contact');
      if (contactSec) {
        var sel = document.getElementById('fservice');
        if (sel && product) {
          for (var i = 0; i < sel.options.length; i++) {
            if (sel.options[i].text.toLowerCase() === product.toLowerCase()) {
              sel.value = sel.options[i].value; break;
            }
          }
        }
        contactSec.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(function() {
          var nameInput = document.getElementById('fname');
          if (nameInput) nameInput.focus();
        }, 800);
      }
    }
  });

  if (!modal || !form) return;

  /* ── close triggers ── */
  modal.addEventListener('click', function(e) {
    if (e.target === modal) closeEnquiry();
  });
  var cb = modal.querySelector('.enq-close-btn');
  if (cb) cb.addEventListener('click', closeEnquiry);
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeEnquiry();
  });

  /* ── live clear on input ── */
  function addLiveClear(fieldId, errId) {
    var el = $(fieldId);
    if (el) el.addEventListener('input', function() { clearErr(fieldId, errId); });
  }
  addLiveClear('enqName','enqNameErr');
  addLiveClear('enqPhone','enqPhoneErr');

  /* ── phone: digits only ── */
  var phoneInput = $('enqPhone');
  if (phoneInput) {
    phoneInput.addEventListener('input', function() {
      this.value = this.value.replace(/\D/g, '');
    });
  }

  /* ── form submit ── */
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    clearAllErr();

    var name    = ($('enqName')    || {}).value || '';
    var phone   = ($('enqPhone')   || {}).value || '';
    var email   = ($('enqEmail')   || {}).value || '';
    var service = ($('enqService') || {}).value || '';
    var msg     = ($('enqMsg')     || {}).value || '';

    var valid = true;
    if (name.length < 2)                { showErr('enqName','enqNameErr','Please enter your full name.'); valid = false; }
    if (!/^\d{10}$/.test(phone))        { showErr('enqPhone','enqPhoneErr','Enter a valid 10-digit mobile number.'); valid = false; }
    if (!service)                       { showErr('enqService','',''); valid = false; }
    if (!valid) return;

    var waMsg =
      'Hello, I am interested in your service.\n\n' +
      'Name: ' + name + '\n' +
      'Phone Number: ' + phone + '\n' +
      'Email: ' + (email || 'Not provided') + '\n\n' +
      'Selected Service: ' + service + '\n\n' +
      'Message:\n' + (msg || 'Not provided') + '\n\n' +
      'Please contact me with more details.';

    var btn = form.querySelector('.btn-submit');
    if (!btn) return;
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Opening WhatsApp...';

    setTimeout(function() {
      window.open('https://wa.me/' + (window.whatsappNumber || '917972231388') + '?text=' + encodeURIComponent(waMsg), '_blank');
      closeEnquiry();
      btn.disabled = false;
      btn.innerHTML = '<i class="fab fa-whatsapp"></i> Send Enquiry';
    }, 600);
  });

}


/* ═══════════════ PRODUCT DETAIL MODAL — scroll-snap slider ═══════════════ */
function initProductDetailModal() {
  var pdm = document.getElementById('productDetailModal');
  var slider = document.getElementById('pdmSlider');
  var track = document.getElementById('pdmSliderTrack');
  if (!pdm || !slider || !track) return;

  var slideCount = 0, autoTimer = null, resumeTimer = null;
  var autoScrolling = false, autoScrollTimer = null;
  var jumping = false;
  var preloaded = [];

  function stopAuto() {
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
  }

  function startAuto() {
    stopAuto();
    if (slideCount < 2) return;
    autoTimer = setInterval(function() {
      if (slideCount < 2) return;
      autoScrolling = true;
      slider.scrollBy({ left: slider.offsetWidth, behavior: 'smooth' });
      if (autoScrollTimer) clearTimeout(autoScrollTimer);
      autoScrollTimer = setTimeout(function() { autoScrolling = false; }, 500);
    }, 3000);
  }

  function preloadImages(images) {
    preloaded = [];
    for (var pi = 0; pi < images.length; pi++) {
      var img = new Image();
      img.src = images[pi];
      preloaded.push(img);
    }
  }

  function initSlider(images) {
    stopAuto();
    if (resumeTimer) { clearTimeout(resumeTimer); resumeTimer = null; }
    if (autoScrollTimer) { clearTimeout(autoScrollTimer); autoScrollTimer = null; }
    autoScrolling = false;

    slideCount = images.length;
    if (slideCount < 1) { track.innerHTML = ''; return; }

    preloadImages(images);

    var html = '';
    if (slideCount > 1) {
      html += '<div class="pdm-slide"><img src="' + images[slideCount - 1] + '" alt="" draggable="false"/></div>';
    }
    for (var i = 0; i < slideCount; i++) {
      html += '<div class="pdm-slide"><img src="' + images[i] + '" alt="" draggable="false"/></div>';
    }
    if (slideCount > 1) {
      html += '<div class="pdm-slide"><img src="' + images[0] + '" alt="" draggable="false"/></div>';
    }
    track.innerHTML = html;

    if (slideCount > 1) {
      slider.scrollLeft = slider.offsetWidth;
    } else {
      slider.scrollLeft = 0;
    }

    startAuto();

    // Create page dots
    var dotsHtml = '';
    for (var d = 0; d < slideCount; d++) {
      dotsHtml += '<span class="pdm-dot' + (d === 0 ? ' active' : '') + '"></span>';
    }
    var dc = document.getElementById('pdmDots');
    if (dc) dc.innerHTML = dotsHtml;
  }

  /* ── infinite loop via scroll detection ── */
  function onScroll() {
    if (jumping || slideCount < 2) return;
    var slides = track.querySelectorAll('.pdm-slide');
    if (!slides.length) return;
    var slideW = slides[0].offsetWidth;
    if (!slideW) return;

    if (slider.scrollLeft <= 2) {
      jumping = true;
      slider.style.scrollSnapType = 'none';
      slider.scrollLeft = slideCount * slideW;
      slider.style.scrollSnapType = '';
      jumping = false;
    } else if (slider.scrollLeft >= (slideCount + 1) * slideW - 2) {
      jumping = true;
      slider.style.scrollSnapType = 'none';
      slider.scrollLeft = slideW;
      slider.style.scrollSnapType = '';
      jumping = false;
    }

    // Update page dots
    var rawIdx = Math.round(slider.scrollLeft / slideW) - 1;
    var dotIdx = rawIdx < 0 ? slideCount - 1 : (rawIdx >= slideCount ? 0 : rawIdx);
    var dots = document.querySelectorAll('.pdm-dot');
    for (var di = 0; di < dots.length; di++) {
      dots[di].classList.toggle('active', di === dotIdx);
    }

    if (!autoScrolling) {
      stopAuto();
      if (resumeTimer) { clearTimeout(resumeTimer); resumeTimer = null; }
      resumeTimer = setTimeout(function() { startAuto(); }, 5000);
    }
  }

  slider.addEventListener('scroll', onScroll, { passive: true });

  /* ── arrow nav ── */
  function userInteracted() {
    stopAuto();
    if (resumeTimer) { clearTimeout(resumeTimer); resumeTimer = null; }
    resumeTimer = setTimeout(function() { startAuto(); }, 5000);
  }
  var arrowL = pdm.querySelector('.pdm-arrow-left');
  var arrowR = pdm.querySelector('.pdm-arrow-right');
  function goPrev() {
    if (slideCount < 2) return;
    userInteracted();
    slider.scrollBy({ left: -slider.offsetWidth, behavior: 'smooth' });
  }
  function goNext() {
    if (slideCount < 2) return;
    userInteracted();
    slider.scrollBy({ left: slider.offsetWidth, behavior: 'smooth' });
  }
  if (arrowL) arrowL.addEventListener('click', goPrev);
  if (arrowR) arrowR.addEventListener('click', goNext);

  /* ── open ── */
  document.addEventListener('click', function(e) {
    var btn = e.target.closest('.detail-btn');
    if (!btn || !pdm) return;
    e.preventDefault();
    var card = btn.closest('.product-card');
    if (!card) return;
    var img = card.querySelector('.product-img-wrap img');
    var cat = card.querySelector('.product-cat');
    var h3  = card.querySelector('h3');
    var desc = card.querySelector('.product-info > p');
    var tags = card.querySelectorAll('.product-tags span');
    var src = img ? img.src : '';
    var alt = h3 ? h3.textContent : 'Product';
    initSlider([src, src, src]);
    document.getElementById('pdmCat').innerHTML = cat ? cat.innerHTML : '';
    document.getElementById('pdmTitle').textContent = alt;
    document.getElementById('pdmDesc').textContent = desc ? desc.textContent : '';
    var list = document.getElementById('pdmFeatures');
    list.innerHTML = '';
    tags.forEach(function(t) {
      var li = document.createElement('li');
      li.textContent = t.textContent;
      list.appendChild(li);
    });
    var inquiryBtn = document.getElementById('pdmInquiryBtn');
    if (inquiryBtn) inquiryBtn.dataset.product = alt;
    pdm.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  /* ── close ── */
  function closePD() {
    pdm.classList.remove('active');
    document.body.style.overflow = '';
    stopAuto();
    if (resumeTimer) { clearTimeout(resumeTimer); resumeTimer = null; }
  }
  var cb = pdm.querySelector('.pdm-close-btn');
  if (cb) cb.addEventListener('click', closePD);
  pdm.addEventListener('click', function(e) { if (e.target === pdm) closePD(); });
  document.addEventListener('keydown', function(e) {
    if (!pdm.classList.contains('active')) return;
    if (e.key === 'Escape') closePD();
    if (e.key === 'ArrowLeft') { e.preventDefault(); goPrev(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); goNext(); }
  });
}


 /* ═══════════════ TOUCH HOVER — mobile hover simulation ═══════════════ */
function initTouchHover() {
  if (initTouchHover._done) return;
  if (!('ontouchstart' in window) && !navigator.maxTouchPoints) return;
  initTouchHover._done = true;

  var cls = 'touch-hover';

  function clearHover() {
    document.querySelectorAll('.' + cls).forEach(function(el) { el.classList.remove(cls); });
  }

  document.addEventListener('touchstart', function(e) {
    clearHover();
    var t = e.touches[0];
    var el = document.elementFromPoint(t.clientX, t.clientY);
    if (el && el.classList) el.classList.add(cls);
  }, { passive: true });

  document.addEventListener('touchmove', function(e) {
    clearHover();
    var t = e.touches[0];
    var el = document.elementFromPoint(t.clientX, t.clientY);
    if (el && el.classList) el.classList.add(cls);
  }, { passive: true });

  document.addEventListener('touchend', function() {
    var t = setTimeout(function() {
      clearHover();
    }, 400);
  }, { passive: true });

  document.addEventListener('touchcancel', clearHover, { passive: true });
  window.addEventListener('scroll', clearHover, { passive: true });
  window.addEventListener('resize', clearHover, { passive: true });
}

/* ═══════════════ PAGE TRANSITION (products → home, no refresh) ═══════════════ */
function initPageTransition() {
  if (!document.querySelector('.products-page-nav')) return;

  var links = document.querySelectorAll(
    '.back-home-link, .nav-logo[href="index.html"], .products-footer a[href="index.html"]'
  );

  links.forEach(function(link) {
    link.addEventListener('click', function(e) {
      var href = this.getAttribute('href');
      if (href === 'index.html') {
        e.preventDefault();
        transitionTo('index.html');
      }
    });
  });
}

function transitionTo(url) {
  document.body.style.transition = 'opacity .25s ease';
  document.body.style.opacity = '0';

  fetch(url)
    .then(function(r) { if (!r.ok) throw new Error(); return r.text(); })
    .then(function(html) {
      var parser = new DOMParser();
      var doc = parser.parseFromString(html, 'text/html');
      if (!doc.body) throw new Error();

      setTimeout(function() {
        try {
          document.title = doc.querySelector('title')?.textContent || '';
          document.body.innerHTML = doc.body.innerHTML;
          document.body.style.opacity = '1';
          reInit();
        } catch(e) {
          window.location.href = url;
        }
      }, 250);
    })
    .catch(function() {
      document.body.style.opacity = '1';
      window.location.href = url;
    });
}

function reInit() {
  [initCursorGlow, initNavbar, initMobileMenu, initSmoothScroll,
   initScrollReveal, initHeroReveal, initParticles, initCounters,
   initHeroSlider, initFeaturedSlider, initGalleryFilter, initLightbox,
   initContactForm, initActiveNavLink, initFloatingBtns, initBackToTop,
   initTouchHover, initEnquiryModal, initPageTransition, initScrollPerformance
  ].forEach(function(fn) { if (typeof fn === 'function') fn(); });
  window.dispatchEvent(new Event('scroll'));
}

/* ═══════════════ DYNAMIC DATA LOADER ═══════════════ */
/* Loads saved JSON data from admin into the frontend   */
/* ===================================================== */

function getApiBase() {
  var path = window.location.pathname;
  var base = '';
  if (path.indexOf('/admin/') !== -1) {
    base = '../';
  }
  return base;
}

function fetchJSON(url, ms) {
  ms = ms || 4000;
  return new Promise(function(resolve) {
    var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var id = setTimeout(function() {
      if (controller) controller.abort();
      resolve(null);
    }, ms);
    var opts = { method:'GET' };
    if (controller) opts.signal = controller.signal;
    fetch(url, opts)
      .then(function(r) { clearTimeout(id); return r.json().catch(function(){ return null; }); })
      .then(resolve)
      .catch(function() { clearTimeout(id); resolve(null); });
  });
}

async function loadDynamicData() {
  var base = getApiBase();
  var hero, products, feed, contact;

  hero = await fetchJSON(base + 'api/hero.php');
  if (hero && hero.badge) updateHeroSection(hero);

  products = await fetchJSON(base + 'api/products.php');
  if (products && products.length) updateProductsGrid(products);

  feed = await fetchJSON(base + 'api/feed.php');
  if (feed && feed.length) updateFeedGrid(feed);

  contact = await fetchJSON(base + 'api/contact.php');
  if (contact && contact.phone_primary) updateContactSection(contact);
}

function updateHeroSection(data) {
  var badge = document.querySelector('.hero-badge span');
  if (badge && data.badge) badge.textContent = data.badge;

  var titleLine1 = document.querySelector('.title-line');
  var titleHighlight = document.querySelector('.title-highlight');
  if (titleLine1 && data.title_line1) titleLine1.textContent = data.title_line1;
  if (titleHighlight && data.title_line2) titleHighlight.textContent = data.title_line2;

  var subtitle = document.querySelector('.hero-subtitle');
  if (subtitle && data.subtitle) subtitle.textContent = data.subtitle;

  var btns = document.querySelectorAll('.hero-actions .btn');
  if (btns.length >= 2) {
    if (data.btn1_text) btns[0].innerHTML = '<i class="fas fa-paper-plane"></i> ' + data.btn1_text;
    if (data.btn1_link) btns[0].href = data.btn1_link;
    if (data.btn2_text) btns[1].innerHTML = '<i class="fab fa-whatsapp"></i> ' + data.btn2_text;
    if (data.btn2_link) btns[1].href = data.btn2_link;
  }

  var chipsContainer = document.querySelector('.hero-chips');
  if (chipsContainer && data.chips && data.chips.length) {
    chipsContainer.innerHTML = data.chips.map(function(c) {
      return '<span class="chip"><i class="fas fa-check-circle"></i> ' + c + '</span>';
    }).join('');
  }

  var bgImage = document.querySelector('.hero-bg-image');
  if (bgImage && data.bg_image) {
    bgImage.style.backgroundImage = "url('" + data.bg_image + "')";
  }

  // Slider images
  var sliderWrapper = document.querySelector('.hero-slider.swiper .swiper-wrapper');
  if (sliderWrapper && data.slider_images && data.slider_images.length) {
    sliderWrapper.innerHTML = data.slider_images.map(function(img, i) {
      var loading = i === 0 ? 'eager' : 'lazy';
      return '<div class="swiper-slide hero-slide"><img src="' + img + '" alt="Slide ' + (i+1) + '" loading="' + loading + '"/></div>';
    }).join('');
    // Re-init Swiper after changing slides
    var sliderContainer = document.querySelector('.hero-slider.swiper');
    if (sliderContainer && sliderContainer.swiper) {
      sliderContainer.swiper.destroy(true, true);
    }
    initHeroSlider();
  }

  // Stats - update counter targets
  var statItems = document.querySelectorAll('.stat-item');
  if (data.stats && data.stats.length) {
    statItems.forEach(function(item, i) {
      if (data.stats[i]) {
        var countEl = item.querySelector('.count');
        var labelEl = item.querySelector('.stat-lbl');
        var plusEl = item.querySelector('.stat-plus');
        if (countEl) {
          countEl.dataset.target = data.stats[i].value;
          countEl.textContent = '0';
        }
        if (labelEl) labelEl.textContent = data.stats[i].label;
        if (plusEl) plusEl.textContent = data.stats[i].suffix || '+';
      }
    });
  }
}

function updateProductsGrid(products) {
  var grid = document.querySelector('.products-grid');
  if (!grid) return;

  // Check if on products.html (has products-page-grid class parent)
  var isProductsPage = document.querySelector('.products-page-grid') !== null;

  // Only update if there are saved products
  if (!products || !products.length) return;

  var badgeMap = { 'best seller': 'Best Seller', 'popular': 'popular', 'eco': 'new-badge', 'new': 'new-badge', 'premium': 'premium', 'trending': 'new-badge' };

  function badgeClass(b) {
    if (!b) return '';
    var key = b.toLowerCase();
    for (var k in badgeMap) {
      if (key.indexOf(k) !== -1) return badgeMap[k];
    }
    return '';
  }

  // Only display up to 6 products on homepage, all on products page
  var displayProducts = isProductsPage ? products : products.slice(0, 6);

  grid.innerHTML = displayProducts.map(function(p) {
    var badgeHtml = p.badge ? '<span class="product-badge ' + badgeClass(p.badge) + '">' + p.badge + '</span>' : '';
    var tagsHtml = (p.tags && p.tags.length) ? p.tags.map(function(t) { return '<span>' + t + '</span>'; }).join('') : '';
    return '<div class="product-card revealed">' +
      '<div class="product-img-wrap">' +
        '<img src="' + (p.image || '') + '" alt="' + (p.title || '') + '" loading="lazy"/>' +

        badgeHtml +
        '<div class="product-shine"></div>' +
      '</div>' +
      '<div class="product-info">' +
        '<span class="product-cat"><i class="fas fa-circle-dot"></i> ' + (p.category || '') + '</span>' +
        '<h3>' + (p.title || '') + '</h3>' +
        '<p>' + (p.description || '') + '</p>' +
        '<div class="product-tags">' + tagsHtml + '</div>' +
        '<a class="btn btn-sm-white detail-btn product-card-btn">More Details <i class="fas fa-arrow-right"></i></a>' +
      '</div>' +
    '</div>';
  }).join('');
}

function updateFeedGrid(feed) {
  var grid = document.querySelector('.sfp-grid');
  if (!grid || !feed || !feed.length) return;

  grid.innerHTML = feed.map(function(f) {
    var label = f.title || 'Post';
    return '<div class="sfp-item">' +
      '<img src="' + (f.image || '') + '" alt="' + label + '" loading="lazy"/>' +
      '<div class="sfp-overlay"><i class="fab fa-instagram"></i><span>' + label + '</span></div>' +
    '</div>';
  }).join('');
}

function updateContactSection(data) {
  // Store globally for dynamic form redirections
  if (data.whatsapp) {
    window.whatsappNumber = data.whatsapp.replace(/[\s\-\+\(\)]/g, '');
  }
  if (data.phone_primary) {
    window.primaryPhone = data.phone_primary;
  }

  // Update ALL phone numbers on the page (direct cards, floating buttons, footer contacts)
  var phoneLinks = document.querySelectorAll('a[href^="tel:"]');
  phoneLinks.forEach(function(a) {
    var href = a.getAttribute('href');
    if (data.phone_primary && (href.indexOf('7972231388') !== -1 || a.closest('.cip-item') || a.closest('.call-btn') || a.closest('.footer-contact'))) {
      var cleanNum = data.phone_primary.replace(/[\s\-\+\(\)]/g, '');
      a.href = 'tel:+' + cleanNum;
      var strong = a.querySelector('strong');
      if (strong) {
        strong.textContent = data.phone_primary;
      } else if (a.children.length === 0) {
        a.textContent = data.phone_primary;
      }
    } else if (data.phone_secondary && href.indexOf('9175580099') !== -1) {
      var cleanNum = data.phone_secondary.replace(/[\s\-\+\(\)]/g, '');
      a.href = 'tel:+' + cleanNum;
      var strong = a.querySelector('strong');
      if (strong) {
        strong.textContent = data.phone_secondary;
      } else if (a.children.length === 0) {
        a.textContent = data.phone_secondary;
      }
    }
  });

  // Update ALL WhatsApp links on the page (direct cards, navbar CTA, floating buttons, footer links, forms)
  var waItems = document.querySelectorAll('a[href*="wa.me"]');
  waItems.forEach(function(a) {
    if (data.whatsapp) {
      var cleanNum = data.whatsapp.replace(/[\s\-\+\(\)]/g, '');
      var oldHref = a.getAttribute('href');
      var textParam = '';
      var queryIdx = oldHref.indexOf('?');
      if (queryIdx !== -1) {
        textParam = oldHref.substring(queryIdx);
      }
      a.href = 'https://wa.me/' + cleanNum + textParam;
      var strong = a.querySelector('strong');
      if (strong) {
        strong.textContent = data.whatsapp;
      } else if (a.children.length === 0) {
        a.textContent = data.whatsapp;
      }
    }
  });

  // Update community QR codes on the page
  var qrImages = document.querySelectorAll('img[src*="qrserver.com/v1/create-qr-code"]');
  qrImages.forEach(function(img) {
    if (data.whatsapp) {
      var cleanNum = data.whatsapp.replace(/[\s\-\+\(\)]/g, '');
      img.src = 'https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=' + encodeURIComponent('https://wa.me/' + cleanNum);
    }
  });

  // Update ALL Email links on the page
  var mailItems = document.querySelectorAll('a[href^="mailto:"]');
  mailItems.forEach(function(a) {
    if (data.email) {
      a.href = 'mailto:' + data.email;
      var strong = a.querySelector('strong');
      if (strong) {
        strong.textContent = data.email;
      } else if (a.children.length === 0) {
        a.textContent = data.email;
      }
    }
  });

  // Update ALL address text blocks
  var addrItems = document.querySelectorAll('.cip-item .cip-text strong, .footer-contact span');
  addrItems.forEach(function(s) {
    if (data.address) {
      s.textContent = data.address;
    }
  });

  // Map embed
  var mapIframe = document.querySelector('.cip-map iframe');
  if (mapIframe && data.map_embed) {
    mapIframe.src = data.map_embed;
  }

  // Social links
  if (data.social) {
    var socLinks = document.querySelectorAll('.cip-soc-icons a');
    socLinks.forEach(function(a) {
      var icon = a.querySelector('i');
      if (!icon) return;
      var cls = icon.className;
      if (cls.indexOf('instagram') !== -1 && data.social.instagram) a.href = data.social.instagram;
      else if (cls.indexOf('facebook') !== -1 && data.social.facebook) a.href = data.social.facebook;
      else if (cls.indexOf('linkedin') !== -1 && data.social.linkedin) a.href = data.social.linkedin;
      else if (cls.indexOf('whatsapp') !== -1 && data.social.whatsapp) a.href = data.social.whatsapp;
    });

    // Footer social links
    var footerSocLinks = document.querySelectorAll('.footer-social a');
    footerSocLinks.forEach(function(a) {
      var icon = a.querySelector('i');
      if (!icon) return;
      var cls = icon.className;
      if (cls.indexOf('instagram') !== -1 && data.social.instagram) a.href = data.social.instagram;
      else if (cls.indexOf('facebook') !== -1 && data.social.facebook) a.href = data.social.facebook;
      else if (cls.indexOf('linkedin') !== -1 && data.social.linkedin) a.href = data.social.linkedin;
      else if (cls.indexOf('whatsapp') !== -1 && data.social.whatsapp) a.href = data.social.whatsapp;
    });
  }
}

