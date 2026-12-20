document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('nav-open');
    });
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
});
