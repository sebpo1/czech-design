/* Shared helpers for all three static demos. Content comes from data.js (exported from WordPress). */
(function () {
  const D = window.SITE_DATA;
  const ROOT = '../'; // demos live one folder below html-demo/

  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const img = (p, fallback) => (p ? ROOT + p : fallback ? ROOT + fallback : '');
  const fmtDate = (iso, short) => {
    const [y, m, d] = iso.split('-').map(Number);
    return short ? `${d} ${MONTHS[m - 1].slice(0, 3)} ${y}` : `${d} ${MONTHS[m - 1]} ${y}`;
  };
  const dateParts = (iso) => {
    const [y, m, d] = iso.split('-').map(Number);
    return { day: String(d).padStart(2, '0'), mon: MONTHS[m - 1].slice(0, 3), year: y };
  };
  const param = (k) => new URLSearchParams(location.search).get(k);

  const linkify = (text) =>
    esc(text).replace(/(https?:\/\/[^\s)]+)/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u.length > 60 ? u.slice(0, 57) + '…' : u}</a>`);

  const news = D.news;
  const newsWithImg = news.filter((n) => n.image);
  const articles = D.articles;

  function find(type, id) {
    const list = type === 'article' ? articles : news;
    return list.find((x) => String(x.id) === String(id));
  }

  function search(q) {
    q = q.toLowerCase().trim();
    if (!q) return [];
    const hit = (x) => (x.title + ' ' + x.body.join(' ')).toLowerCase().includes(q);
    return [
      ...news.filter(hit).map((x) => ({ ...x, type: 'news' })),
      ...articles.filter(hit).map((x) => ({ ...x, type: 'article' })),
    ];
  }

  function bodyHTML(paras) {
    return paras
      .map((p) => {
        if (/^[A-Z][A-Z &,\-]{6,}$/.test(p) || (p.length < 60 && !/[.!?:]$/.test(p))) return `<h3>${esc(p)}</h3>`;
        return `<p>${linkify(p)}</p>`;
      })
      .join('');
  }

  /* Facts used in stats rows: all taken from the site's own content */
  const facts = [
    { value: 2014, label: 'Honorary Consul appointed', note: '16 July 2014' },
    { value: 2015, label: 'Consulate office opened in Dhaka', note: '21 April 2015' },
    { value: 350.6, prefix: 'US$ ', suffix: 'M', decimals: 1, label: 'Bangladesh exports to Czech Republic', note: 'FY 2016-17, EPB' },
    { value: 6, label: 'Countries served by the Czech Embassy in New Delhi', note: 'incl. Bangladesh' },
  ];

  /* No animation for reduced-motion users or ?static previews */
  const STILL = matchMedia('(prefers-reduced-motion: reduce)').matches || new URLSearchParams(location.search).has('static');
  if (STILL) document.documentElement.classList.add('still');

  /* Count-up animation for [data-count] */
  function countUp(root) {
    const els = (root || document).querySelectorAll('[data-count]');
    if (STILL) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        io.unobserve(el);
        const end = parseFloat(el.dataset.count);
        const dec = parseInt(el.dataset.decimals || '0', 10);
        const isYear = end > 1900 && end < 2100 && !dec;
        const start = isYear ? end - 40 : 0;
        const t0 = performance.now();
        const dur = 1400;
        const tick = (t) => {
          const k = Math.min(1, (t - t0) / dur);
          const v = start + (end - start) * (1 - Math.pow(1 - k, 3));
          el.textContent = (el.dataset.prefix || '') + v.toFixed(dec) + (el.dataset.suffix || '');
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.4 });
    els.forEach((el) => io.observe(el));
  }

  /* Reveal-on-scroll for [data-reveal] */
  function reveal() {
    if (STILL) { document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
  }

  /* Next Czech National Day (28 October) for countdowns */
  function nextNationalDay() {
    const now = new Date();
    let d = new Date(now.getFullYear(), 9, 28, 18, 0, 0);
    if (d < now) d = new Date(now.getFullYear() + 1, 9, 28, 18, 0, 0);
    return d;
  }

  /* Simple slider: container with .slide children, prev/next buttons, dots */
  function slider(el, { auto = 6000 } = {}) {
    if (!el) return;
    const slides = el.querySelectorAll('.slide');
    const dots = el.querySelector('.slider-dots');
    let i = 0;
    let timer;
    if (dots) dots.innerHTML = [...slides].map((_, k) => `<button aria-label="Slide ${k + 1}"></button>`).join('');
    const go = (n) => {
      slides[i].classList.remove('is-active');
      dots && dots.children[i].classList.remove('is-active');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('is-active');
      dots && dots.children[i].classList.add('is-active');
    };
    const restart = () => {
      clearInterval(timer);
      if (auto) timer = setInterval(() => go(i + 1), auto);
    };
    el.querySelector('.slider-prev')?.addEventListener('click', () => { go(i - 1); restart(); });
    el.querySelector('.slider-next')?.addEventListener('click', () => { go(i + 1); restart(); });
    dots && [...dots.children].forEach((b, k) => b.addEventListener('click', () => { go(k); restart(); }));
    slides[0].classList.add('is-active');
    dots && dots.children[0].classList.add('is-active');
    restart();
  }

  /* Horizontal scroller with prev/next buttons */
  function scroller(wrap) {
    if (!wrap) return;
    const track = wrap.querySelector('.scroller-track');
    const step = () => track.clientWidth * 0.8;
    wrap.querySelector('.scroller-prev')?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    wrap.querySelector('.scroller-next')?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  }

  /* Demo contact form: never sends anything */
  function demoForm(form, msgEl) {
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      msgEl.textContent = 'Thank you. This is a design preview, so the message was not sent.';
      msgEl.hidden = false;
      form.reset();
    });
  }

  window.CZ = { D, ROOT, esc, img, fmtDate, dateParts, param, linkify, news, newsWithImg, articles, find, search, bodyHTML, facts, countUp, reveal, nextNationalDay, slider, scroller, demoForm };
})();
