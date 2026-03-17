// ===== HOME PAGE SPECIFIC JS =====

// 1. SKU code animation (replaces binary)
function randomSKU() {
  var prefixes = ['LC', 'EL', 'DR', 'GC', 'CH', 'AR', 'YS', 'TF'];
  var prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  return prefix + '-' + Math.floor(Math.random() * 9000 + 1000);
}
function updateSKU() {
  document.querySelectorAll('.sku-item').forEach(function(item) {
    item.textContent = randomSKU();
  });
}
setInterval(updateSKU, 2000);

// 2. Inventory dot color cycling
function updateDots() {
  var colors = ['#4CAF50', '#FFC107', '#8b8b8b'];
  document.querySelectorAll('.stats-item .dot').forEach(function(dot) {
    if (Math.random() < 0.15) {
      dot.style.background = colors[Math.floor(Math.random() * 3)];
    }
  });
}
setInterval(updateDots, 3000);

// 3. Hero Slider (background + text + tabs)
(function() {
  var slides = document.querySelectorAll('.hero-slide');
  var texts = document.querySelectorAll('.hero-text__slide');
  var btns = document.querySelectorAll('[data-slide-btn]');
  if (!slides.length || !btns.length) return;

  var current = 0;
  var total = slides.length;
  var interval = 6000;
  var timer = null;

  function goTo(index) {
    // Deactivate current
    slides[current].classList.remove('is-active');
    var outMedia = slides[current].querySelector('img') || slides[current].querySelector('video');
    if (outMedia) outMedia.style.transform = 'scale(1)';
    var outVideo = slides[current].querySelector('video');
    if (outVideo) { outVideo.pause(); outVideo.currentTime = 0; }
    btns[current].classList.remove('is-active');
    if (texts[current]) texts[current].classList.remove('is-active');

    current = index % total;

    // Activate new
    slides[current].classList.add('is-active');
    var inVideo = slides[current].querySelector('video');
    if (inVideo) inVideo.play();
    btns[current].classList.add('is-active');
    if (texts[current]) texts[current].classList.add('is-active');
  }

  function next() {
    goTo(current + 1);
  }

  function startAutoplay() {
    clearInterval(timer);
    timer = setInterval(next, interval);
  }

  btns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      var idx = parseInt(btn.getAttribute('data-slide-btn'), 10);
      if (idx === current) return;
      goTo(idx);
      startAutoplay();
    });
  });

  startAutoplay();
})();

// 4. (bestSellers uses CSS marquee — no JS stagger needed)

// 5. Init ring progress (set CSS vars for stroke-dashoffset)
document.querySelectorAll('.ring-fill').forEach(function(circle) {
  var percent = parseFloat(circle.getAttribute('data-percent')) || 0;
  var circumference = 326.7; // 2 * PI * 52
  var offset = circumference - (circumference * percent / 100);
  circle.parentElement.parentElement.style.setProperty('--ring-offset', offset);
});

// Stagger trustedBy rings
document.querySelectorAll('.trustedBy-ring').forEach(function(ring, i) {
  ring.style.animationDelay = (i * 0.2) + 's';
});

// Stagger trustedBy partners
document.querySelectorAll('.trustedBy-partner').forEach(function(p, i) {
  p.style.opacity = '0';
  p.style.transform = 'translateY(20px)';
  p.style.transition = 'opacity 0.6s ease ' + (i * 0.1) + 's, transform 0.6s ease ' + (i * 0.1) + 's, padding 0.3s ease, color 0.3s ease, border-color 0.3s ease';
});

// 6. Reveal partner list on scroll
(function() {
  var partners = document.querySelector('.trustedBy-partners');
  if (!partners) return;
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        partners.querySelectorAll('.trustedBy-partner').forEach(function(p) {
          p.style.opacity = '1';
          p.style.transform = 'translateY(0)';
        });
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  obs.observe(partners);
})();

// 7. Stagger stats items (hero)
var statsTitle = document.querySelector('.stats-title');
if (statsTitle) statsTitle.style.animationDelay = '1s';
document.querySelectorAll('.stats-item').forEach(function(item, i) {
  item.style.animationDelay = (1 + (i + 1) * 0.04) + 's';
});

// 5. Stagger news items
document.querySelectorAll('.news-item').forEach(function(item, i) {
  var baseDelay = i * 0.25;
  item.querySelectorAll('.news-item__line').forEach(function(line, li) {
    line.style.animationDelay = (baseDelay + li * 0.06) + 's';
  });
  var title = item.querySelector('.news-title');
  var desc = item.querySelector('.news-description');
  if (title) title.style.animationDelay = baseDelay + 's';
  if (desc) desc.style.animationDelay = (baseDelay + 0.1) + 's';
});

// 6. Initialize shared modules
initFormTitleSplit();
initContactInfoStagger();
initCountUp();
initHeaderColorSwitch();
initPageLoad('.heroHome');
initScrollObserver([
  '.news-item',
  '.brandMarquee',
  '.pullupSlider-title',
  '.pullupSlider-item',
  '.bestSellers-title',
  '.advantages-title',
  '.stats-panel',
  '.advantage-item',
  '.trustedBy-title',
  '.trustedBy-ring',
  '.trustedBy-partners',
  '.process-title',
  '.process-step',
  '.process-step__connector',
  '.sticky-panel',
  '.insight-item',
  '.form-title',
  '.email-content',
  '.contact-info',
  '.footer-block'
]);
