// ===== UTILITIES =====
function splitChars(el) {
  var text = el.textContent;
  el.innerHTML = '';
  for (var i = 0; i < text.length; i++) {
    var span = document.createElement('span');
    span.className = text[i] === ' ' ? 'char char-space' : 'char';
    span.textContent = text[i] === ' ' ? '\u00A0' : text[i];
    el.appendChild(span);
  }
}

// ===== SPLIT CTA FORM TITLE INTO CHARS =====
function initFormTitleSplit() {
  var formTitle = document.querySelector('.form-title');
  if (!formTitle) return;
  formTitle.querySelectorAll('span:not(.-slash)').forEach(splitChars);
  var slash = formTitle.querySelector('.-slash');
  if (slash) splitChars(slash);
  formTitle.querySelectorAll('.char').forEach(function(c, i) {
    c.style.animationDelay = (i * 0.025) + 's';
  });
}

// ===== STAGGER CONTACT-INFO ITEMS =====
function initContactInfoStagger() {
  var contactInfo = document.querySelector('.contact-info');
  if (!contactInfo) return;
  var label = contactInfo.querySelector('.info-label');
  if (label) label.style.animationDelay = '0s';
  contactInfo.querySelectorAll('.info-item').forEach(function(item, i) {
    item.style.animationDelay = ((i + 1) * 0.06) + 's';
  });
}

// ===== COUNT-UP ANIMATION =====
function initCountUp() {
  var counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      var target = parseInt(el.getAttribute('data-count'), 10);
      var suffix = el.getAttribute('data-suffix') || '';
      var duration = 2000;
      var startTime = null;
      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target).toLocaleString() + (progress < 1 ? '' : suffix);
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      observer.unobserve(el);
    });
  }, { threshold: 0.3 });
  counters.forEach(function(c) { observer.observe(c); });
}

// ===== PAGE LOAD SEQUENCE =====
function initPageLoad(heroSelector) {
  window.addEventListener('load', function() {
    var loader = document.getElementById('loader');
    var header = document.querySelector('.header');
    var hero = document.querySelector(heroSelector);

    setTimeout(function() {
      loader.classList.add('is-done');
    }, 200);

    setTimeout(function() {
      if (header) header.classList.add('is-visible');
      if (hero) hero.classList.add('is-loaded');
    }, 600);

    setTimeout(function() {
      loader.style.display = 'none';
      if (header) header.classList.add('is-ready');
    }, 2200);
  });
}

// ===== HEADER SCROLL BEHAVIOR =====
function initHeaderColorSwitch() {
  var header = document.querySelector('.header');
  if (!header) return;

  var lastScrollY = 0;
  var threshold = 100;
  var ticking = false;

  function onScroll() {
    var y = window.scrollY;

    if (y > threshold) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }

    if (y > lastScrollY && y > threshold) {
      header.classList.add('is-hidden');
    } else {
      header.classList.remove('is-hidden');
    }

    lastScrollY = y;
    ticking = false;
  }

  window.addEventListener('scroll', function() {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  // Detect light sections to flip header text dark
  var lightSections = document.querySelectorAll('.pullupSlider, .advantagesBlock .advantages-grid');
  if (!lightSections.length) return;

  var activeLight = new Set();
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) activeLight.add(e.target);
      else activeLight.delete(e.target);
    });
    if (activeLight.size > 0 && !header.classList.contains('is-scrolled')) {
      header.classList.add('header-dark');
    } else {
      header.classList.remove('header-dark');
    }
  }, { rootMargin: '0px 0px -90% 0px', threshold: 0 });

  lightSections.forEach(function(s) { obs.observe(s); });
}

// ===== SCROLL-TRIGGERED OBSERVER =====
function initScrollObserver(selectors) {
  var scrollObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        scrollObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -5% 0px' });

  document.querySelectorAll(selectors.join(',')).forEach(function(el) {
    scrollObserver.observe(el);
  });
}
