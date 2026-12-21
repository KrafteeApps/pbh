document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.setAttribute('aria-expanded', 'false');
    const setNav = (open) => {
      nav.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.innerHTML = open ? '&#10005;' : '&#9776;';
    };
    toggle.addEventListener('click', (e) => { e.stopPropagation(); setNav(!nav.classList.contains('nav-open')); });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setNav(false)));
    document.addEventListener('click', (e) => { if (!nav.contains(e.target)) setNav(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setNav(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 780) setNav(false); });
  }

  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach((item) => {
    const q = item.querySelector('.faq-q');
    if (!q) return;
    q.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach((el) => el.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });

  // Menu gallery lightbox
  const cards = Array.from(document.querySelectorAll('.gallery-card'));
  const lb = document.getElementById('lightbox');
  if (cards.length && lb) {
    let idx = 0;
    const lbImg = lb.querySelector('img');
    const lbTitle = lb.querySelector('h3');
    const lbSub = lb.querySelector('.gallery-sub');
    const lbText = lb.querySelector('.lightbox-text p');
    const show = (i) => {
      idx = (i + cards.length) % cards.length;
      const c = cards[idx];
      const img = c.querySelector('img');
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbTitle.textContent = c.querySelector('h4').textContent;
      lbSub.textContent = c.querySelector('.gallery-sub').textContent;
      lbText.innerHTML = c.querySelector('p').innerHTML;
    };
    const open = (i) => { show(i); lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; };
    const close = () => { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; };
    cards.forEach((c, i) => {
      c.addEventListener('click', () => open(i));
      c.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); } });
    });
    lb.querySelector('.lightbox-close').addEventListener('click', close);
    lb.querySelector('.lightbox-prev').addEventListener('click', () => show(idx - 1));
    lb.querySelector('.lightbox-next').addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    });
  }

  // Homepage bread slideshow
  const slideEls = Array.from(document.querySelectorAll('.hero-slides .slide'));
  if (slideEls.length) {
    const dotsWrap = document.querySelector('.slide-dots');
    const titleEl = document.getElementById('slideTitle');
    const subEl = document.getElementById('slideSub');
    const pauseBtn = document.getElementById('slidePause');
    const hero = document.querySelector('.hero-slides');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cur = 0, timer = null, playing = true;
    const dots = slideEls.map((s, i) => {
      const d = document.createElement('button');
      d.type = 'button'; d.setAttribute('aria-label', 'Show slide ' + (i + 1) + ': ' + s.dataset.title);
      d.addEventListener('click', () => { go(i); restart(); });
      dotsWrap.appendChild(d);
      return d;
    });
    function go(i) {
      cur = (i + slideEls.length) % slideEls.length;
      slideEls.forEach((s, k) => s.classList.toggle('is-active', k === cur));
      dots.forEach((d, k) => d.classList.toggle('is-active', k === cur));
      titleEl.textContent = slideEls[cur].dataset.title;
      subEl.textContent = slideEls[cur].dataset.sub;
    }
    function start() { stop(); if (playing) timer = setInterval(() => go(cur + 1), 5500); }
    function stop() { clearInterval(timer); timer = null; }
    function restart() { start(); }
    document.getElementById('slidePrev').addEventListener('click', () => { go(cur - 1); restart(); });
    document.getElementById('slideNext').addEventListener('click', () => { go(cur + 1); restart(); });
    pauseBtn.addEventListener('click', () => {
      playing = !playing;
      pauseBtn.innerHTML = playing ? '&#10074;&#10074;' : '&#9654;';
      pauseBtn.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
      playing ? start() : stop();
    });
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', () => { if (playing) start(); });
    let sx = null;
    hero.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) { go(cur + (dx < 0 ? 1 : -1)); restart(); }
      sx = null;
    }, { passive: true });
    go(0);
    start();
  }
});
