(() => {
  'use strict';
  const PHONE = '919715286630';
  const DIR = 'https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent('Sri Murugan Driving School, Door No. 381, Covai Main Road, Karamadai, Coimbatore, Tamil Nadu 641104');
  const WA = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent('Hello, I would like to know about driving classes.');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Contact links
  $$('[data-dir]').forEach(a => { a.href = DIR; a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-wa]').forEach(a => { a.href = WA; a.target = '_blank'; a.rel = 'noopener'; });
  $('#yr').textContent = new Date().getFullYear();

  // Navbar compact + mobile menu
  const nav = $('#nav'), burger = $('#burger'), menu = $('#menu');
  const onScroll = () => nav.classList.toggle('sm', scrollY > 40);
  const setMenu = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.matches('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Parallax
  const par = $$('[data-parallax]');
  const onParallax = () => {
    if (reduce) return;
    par.forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      el.style.transform = `translate3d(0,${(-r.top * el.dataset.parallax).toFixed(1)}px,0)`;
    });
  };
  let tick = false;
  addEventListener('scroll', () => {
    if (tick) return; tick = true;
    requestAnimationFrame(() => { onScroll(); onParallax(); tick = false; });
  }, { passive: true });
  onScroll();

  // Counters
  const count = el => {
    const end = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0;
    if (reduce) return;
    const t0 = performance.now(), dur = 1400;
    const step = t => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = (end * (1 - Math.pow(1 - p, 3))).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // Reveal on scroll
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
    }), { threshold: .15 });
    $$('.reveal').forEach(el => io.observe(el));
    const co = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { count(e.target); co.unobserve(e.target); }
    }), { threshold: .6 });
    $$('[data-count]').forEach(el => co.observe(el));
  } else {
    $$('.reveal').forEach(el => el.classList.add('in'));
  }
})();
