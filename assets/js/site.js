/* ehsanmadadi.com — header state, mobile menu and current-section highlight. */
(function () {
  'use strict';
  var header = document.querySelector('[data-header]');
  var toggle = document.querySelector('[data-nav-toggle]');
  var root = document.documentElement;
  if (!header || !toggle) return;

  // Solid header once the page scrolls past the top of the hero.
  var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 24); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu.
  var setOpen = function (open) {
    root.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  };
  toggle.addEventListener('click', function () { setOpen(!root.classList.contains('nav-open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  Array.prototype.forEach.call(document.querySelectorAll('.site-nav a'), function (a) {
    a.addEventListener('click', function () { setOpen(false); });
  });

  // Underline the menu item of the section in view.
  if (!('IntersectionObserver' in window)) return;
  var links = {};
  Array.prototype.forEach.call(document.querySelectorAll('.site-nav a[href^="#"]'), function (a) {
    links[a.getAttribute('href').slice(1)] = a;
  });
  var current = null;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      if (current) current.classList.remove('is-active');
      current = links[e.target.id] || null;
      if (current) current.classList.add('is-active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(links).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) io.observe(el);
  });
  var top = document.getElementById('top');
  if (top) new IntersectionObserver(function (e) {
    if (e[0].isIntersecting && current) { current.classList.remove('is-active'); current = null; }
  }, { rootMargin: '-45% 0px -50% 0px' }).observe(top);
})();
