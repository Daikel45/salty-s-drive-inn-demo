// Salty's Drive Inn demo — small, own script. No outside code.
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Phone menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { btn.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { btn.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); }
    });
  }

  // First screen comes in step by step
  requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.add('ready'); }); });

  // Parts appear while scrolling
  var items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }
  // Safety: never leave anything hidden
  setTimeout(function () { items.forEach(function (el) { el.classList.add('in'); }); }, 4000);

  // Phone call bar: shows after the first screen, hides near the closing call band and footer
  var bar = document.querySelector('.callbar');
  var top = document.querySelector('.hero, .page-hero');
  if (bar && top) {
    if (!('IntersectionObserver' in window)) {
      bar.classList.add('show');
    } else {
      var topSeen = true, endSeen = false;
      var update = function () { bar.classList.toggle('show', !topSeen && !endSeen); };
      new IntersectionObserver(function (en) { topSeen = en[0].isIntersecting; update(); }, { threshold: 0 }).observe(top);
      var ends = document.querySelectorAll('.cta, .callout, .site-foot');
      var seen = new Map();
      var io2 = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { seen.set(e.target, e.isIntersecting); });
        endSeen = false; seen.forEach(function (v) { if (v) endSeen = true; });
        update();
      }, { threshold: 0 });
      ends.forEach(function (el) { io2.observe(el); });
    }
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
