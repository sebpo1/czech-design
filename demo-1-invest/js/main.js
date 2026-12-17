/* Demo 1: layout (top bar, header, footer, search) and page renderers. */
(function () {
  const { D, esc, img, fmtDate, dateParts, param, news, newsWithImg, articles, find, search, bodyHTML } = CZ;
  const { NAV, icon, FLAGS } = UI;
  const S = D.site;
  const page = document.body.dataset.page;

  /* ---------- Layout ---------- */
  const navHTML = NAV.map((n) => {
    const cur = n.page === page ? ' is-current' : '';
    if (!n.children) return `<li><a class="${cur}" href="${n.href}">${n.label}</a></li>`;
    return `<li><a class="${cur}" href="${n.href}" aria-haspopup="true">${n.label}<span class="caret">${icon('caret')}</span></a>
      <ul>${n.children.map((c) => `<li><a href="${c.href}">${c.label}</a></li>`).join('')}</ul></li>`;
  }).join('');

  document.getElementById('site-header').outerHTML = `
  <div class="topbar"><div class="wrap">
    <span>Honorary Consulate of the Czech Republic &middot; Dhaka, Bangladesh</span>
    <nav aria-label="Utility">
      <a class="hide-sm" href="${S.embassy}" target="_blank" rel="noopener">Embassy in New Delhi</a>
      <a class="hide-sm" href="${S.drozd}" target="_blank" rel="noopener">DROZD Registration</a>
      <a href="tel:${S.tel[0]}">${S.tel[0]}</a>
      <span class="flags">${FLAGS.cz}${FLAGS.bd}</span>
    </nav>
  </div></div>
  <header class="header" id="header"><div class="wrap">
    <a class="brand" href="index.html"><img src="${img(D.images.logo)}" alt="Honorary Consulate of the Czech Republic in Dhaka"></a>
    <ul class="nav" id="nav">${navHTML}</ul>
    <div class="header-actions">
      <button class="icon-btn" id="openSearch" aria-label="Search">${icon('search')}</button>
      <a class="btn btn--red" href="services.html#register">Register</a>
      <button class="icon-btn menu-toggle" id="menuToggle" aria-label="Menu">${icon('menu')}</button>
    </div>
  </div></header>
  <div class="search-overlay" id="search" role="dialog" aria-label="Search">
    <button class="close" id="closeSearch" aria-label="Close search">${icon('close')}</button>
    <form action="news.html"><input name="q" placeholder="Search news & resources…" autocomplete="off"><button aria-label="Search">${icon('search')}</button></form>
  </div>`;

  document.getElementById('site-footer').outerHTML = `
  <footer class="footer"><div class="wrap">
    <div class="footer-grid">
      <div>
        <div class="wordmark"><span>Czech Republic</span>Honorary Consulate in Dhaka</div>
        <p>${esc(D.welcome.slice(0, 190))}…</p>
        <div class="socials">
          <a href="${S.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon('facebook')}</a>
          <a href="${S.twitter}" target="_blank" rel="noopener" aria-label="X / Twitter">${icon('twitter')}</a>
          <a href="${S.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${icon('linkedin')}</a>
        </div>
      </div>
      <div><h4>Consulate</h4><ul>
        <li><a href="about.html">About the Consulate</a></li><li><a href="about.html#message">Honorary Consul</a></li>
        <li><a href="services.html">Consular Services</a></li><li><a href="news.html">News & Events</a></li><li><a href="contact.html">Contact</a></li></ul></div>
      <div><h4>Resources</h4><ul>
        <li><a href="post.html?type=article&id=32">Investment</a></li><li><a href="post.html?type=article&id=1583">Trade Statistics</a></li>
        <li><a href="post.html?type=article&id=36">Tourism</a></li><li><a href="post.html?type=article&id=2444">Basic Czech Phrases</a></li><li><a href="${S.drozd}" target="_blank" rel="noopener">DROZD</a></li></ul></div>
      <div><h4>Visit us</h4>
        <p>${S.address.join('<br>')}</p>
        <p>Tel: ${S.tel.join(', ')}<br>Fax: ${S.fax}<br><a href="mailto:${S.email[0]}">${S.email[0]}</a></p></div>
    </div>
    <div class="footer-bottom"><span>&copy; ${new Date().getFullYear()} Honorary Consulate of the Czech Republic in Dhaka.</span><span>Design preview, demo 1</span></div>
  </div><div class="flag-rule"></div></footer>`;

  const header = document.getElementById('header');
  addEventListener('scroll', () => header.classList.toggle('is-scrolled', scrollY > 10), { passive: true });
  const searchEl = document.getElementById('search');
  document.getElementById('openSearch').onclick = () => { searchEl.classList.add('is-open'); searchEl.querySelector('input').focus(); };
  document.getElementById('closeSearch').onclick = () => searchEl.classList.remove('is-open');
  addEventListener('keydown', (e) => e.key === 'Escape' && searchEl.classList.remove('is-open'));
  const navEl = document.getElementById('nav');
  const toggle = document.getElementById('menuToggle');
  const setMenu = (open) => {
    navEl.classList.toggle('is-open', open);
    navEl.style.top = open ? header.getBoundingClientRect().bottom + 'px' : '';
    toggle.innerHTML = icon(open ? 'close' : 'menu');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    document.body.style.overflow = open ? 'hidden' : '';
  };
  toggle.onclick = () => setMenu(!navEl.classList.contains('is-open'));

  /* Fit the header to the real available width: hide Register, then switch to the menu button */
  const headerRow = header.querySelector('.wrap');
  const overflows = (row) => {
    const edge = row.getBoundingClientRect().right - parseFloat(getComputedStyle(row).paddingRight);
    return [...row.children].some((c) => c.offsetParent && c.getBoundingClientRect().right > edge + 0.5);
  };
  const fitHeader = () => {
    const wasOpen = navEl.classList.contains('is-open');
    navEl.classList.remove('is-open');
    header.classList.remove('no-cta', 'compact');
    for (const c of ['no-cta', 'compact']) {
      if (!overflows(headerRow)) break;
      header.classList.add(c);
    }
    if (wasOpen) setMenu(header.classList.contains('compact'));
  };
  let fitRaf;
  addEventListener('resize', () => { cancelAnimationFrame(fitRaf); fitRaf = requestAnimationFrame(fitHeader); });
  addEventListener('load', fitHeader);
  document.fonts && document.fonts.ready.then(fitHeader);
  fitHeader();

  /* ---------- Shared bits ---------- */
  const card = (n, type = 'news') => {
    const dp = n.date ? dateParts(n.date) : null;
    return `<a class="card" href="post.html?type=${type}&id=${n.id}" data-reveal>
      <div class="thumb">${n.image ? `<img src="${img(n.image)}" alt="" loading="lazy">` : `<div class="placeholder-thumb">CZ · BD</div>`}
      ${dp ? `<div class="date-badge"><b>${dp.day}</b><small>${dp.mon} ${dp.year}</small></div>` : ''}</div>
      <div class="body"><h3>${esc(n.title)}</h3>${n.excerpt ? `<p>${esc(n.excerpt)}</p>` : ''}<span class="link-arrow">Read more ${icon('arrow')}</span></div></a>`;
  };
  const pageHero = (title, crumbs, image, extra = '') => `
    <section class="page-hero">${image ? `<img src="${img(image)}" alt="">` : ''}
      <div class="wrap"><nav class="crumbs"><a href="index.html">Home</a>${crumbs.map((c) => `<span>/</span>${c}`).join('')}</nav>
      <h1>${esc(title)}</h1>${extra}</div></section>`;
  const sidebar = () => `<aside>
    <div class="side-box dark"><h4>Need assistance?</h4><p>Czech citizens in Bangladesh can contact the consulate for help and information.</p>
      <p><strong style="color:#fff">${S.tel[0]}</strong><br>${S.email[0]}</p><a class="btn btn--red" href="contact.html">Contact us ${icon('arrow')}</a></div>
    <div class="side-box"><h4>Latest news</h4><ul>${news.slice(0, 5).map((n) => `<li><a href="post.html?type=news&id=${n.id}">${esc(n.title)}</a></li>`).join('')}</ul></div>
    <div class="side-box"><h4>Resources</h4><ul>${articles.slice(0, 8).map((a) => `<li><a href="post.html?type=article&id=${a.id}">${esc(a.title)}</a></li>`).join('')}</ul></div>
  </aside>`;
  const main = document.getElementById('main');

  /* ---------- Pages ---------- */
  const pages = {
    home() {
      // latest news block
      const [f, ...rest] = newsWithImg;
      document.getElementById('newsFeature').outerHTML = `
        <a class="news-feature" href="post.html?type=news&id=${f.id}" data-reveal>
          <img src="${img(f.image)}" alt=""><div class="txt"><span class="tag">${fmtDate(f.date)}</span><h3>${esc(f.title)}</h3><p>${esc(f.excerpt)}</p></div></a>`;
      document.getElementById('newsList').innerHTML = rest.slice(0, 4).map((n) => `
        <a class="news-item" href="post.html?type=news&id=${n.id}"><img src="${img(n.image)}" alt="" loading="lazy">
        <div><time>${fmtDate(n.date, true)}</time><h4>${esc(n.title)}</h4></div></a>`).join('');
      CZ.slider(document.querySelector('.hero'), { auto: 6500 });
      // duplicate marquee for seamless loop
      const mt = document.querySelector('.marquee-track');
      mt.innerHTML += mt.innerHTML;
    },

    news() {
      const q = param('q');
      const years = [...new Set(news.map((n) => n.date.slice(0, 4)))];
      main.innerHTML = pageHero(q ? `Search: “${q}”` : 'News & Events', ['News & Events'], 'assets/img/news-2524.jpg',
        `<p style="max-width:640px;color:#dfe5ee;font-size:19px">Diplomatic visits, business delegations, cultural celebrations and community activities of the Honorary Consulate.</p>`) +
        `<section class="section"><div class="wrap">
          ${q ? '' : `<div class="filters" id="filters"><button class="is-active" data-y="all">All</button>${years.map((y) => `<button data-y="${y}">${y}</button>`).join('')}</div>`}
          <div class="card-grid" id="grid"></div><div class="load-more"><button class="btn btn--line" id="more">Load more ${icon('arrow')}</button></div></div></section>`;
      let list = q ? search(q) : news;
      let shown = 12;
      const grid = document.getElementById('grid');
      const more = document.getElementById('more');
      const render = () => {
        grid.innerHTML = list.length ? list.slice(0, shown).map((n) => card(n, n.type || 'news')).join('') : `<p>No results found. Try another word.</p>`;
        more.parentElement.hidden = shown >= list.length;
        CZ.reveal();
      };
      more.onclick = () => { shown += 9; render(); };
      document.getElementById('filters')?.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        document.querySelectorAll('#filters button').forEach((x) => x.classList.toggle('is-active', x === b));
        list = b.dataset.y === 'all' ? news : news.filter((n) => n.date.startsWith(b.dataset.y));
        shown = 12; render();
      });
      render();
    },

    post() {
      const type = param('type') === 'article' ? 'article' : 'news';
      const item = find(type, param('id')) || news[0];
      const crumbs = type === 'news' ? ['<a href="news.html">News & Events</a>'] : ['Resources'];
      const meta = item.date ? `<div class="post-meta"><span>${fmtDate(item.date)}</span><span>Honorary Consulate, Dhaka</span></div>` : '';
      document.title = item.title + ' | Honorary Consulate of the Czech Republic';
      main.innerHTML = pageHero(item.title, crumbs, item.image || 'assets/img/news-2805.jpg', meta) +
        `<div class="wrap page-body"><article class="prose">
          ${item.image ? `<figure><img src="${img(item.image)}" alt=""></figure>` : ''}
          ${bodyHTML(item.body)}
          <p style="margin-top:40px"><a class="btn btn--line" href="${type === 'news' ? 'news.html' : 'index.html'}" style="text-decoration:none">${icon('arrowLeft')} Back</a></p>
        </article>${sidebar()}</div>`;
    },

    about() {
      const m = D.message;
      main.innerHTML = pageHero('About the Consulate', ['About'], 'assets/img/news-1276.jpg') +
        `<div class="wrap page-body"><div class="prose">
          <section id="consulate"><span class="eyebrow">The Honorary Consulate</span>
          <h2>Serving Czech citizens and partners in Bangladesh</h2>
          <p class="lead">${esc(D.aboutConsulate[0])}</p>
          ${D.aboutConsulate.slice(1).map((p) => /provides the following/.test(p) ? `<p>${esc(p)}</p>` : '').join('')}
          <ul class="ticks">${D.aboutConsulate.filter((p) => /^(Facilitate|Promote|Provide|Responds)/.test(p)).map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
          <p>${esc(D.aboutConsulate[D.aboutConsulate.length - 1])}</p></section>
          <section id="message" style="margin-top:64px"><span class="eyebrow">Message</span><h2>${esc(m.title)}</h2>
          <figure><img src="${img(m.image)}" alt="${esc(S.consul)}"></figure>
          ${m.body.map((p) => `<p>${esc(p)}</p>`).join('')}</section>
        </div>${sidebar()}</div>`;
    },

    services() {
      const visa = articles.find((a) => String(a.id) === "2424");
      main.innerHTML = pageHero('Consular Services', ['Consular Services'], 'assets/img/news-2659.jpg') +
        `<div class="wrap page-body"><div class="prose">
          <section id="notices"><span class="eyebrow">Notices</span><h2>Important information</h2>
          ${D.notices.map((n) => `<div class="notice" style="margin-bottom:16px">${icon('alert')}<div><strong>${esc(n.title)}</strong>${n.body.map((p) => `<p>${CZ.linkify(p)}</p>`).join('')}</div></div>`).join('')}</section>
          <section id="visa" style="margin-top:64px"><span class="eyebrow">Visa</span><h2>Visa information</h2>${bodyHTML(visa.body)}</section>
          <section id="register" style="margin-top:64px"><span class="eyebrow">Registration</span><h2>Register with the Consulate</h2>
          ${bodyHTML(D.registration)}
          <p><a class="btn btn--red" style="text-decoration:none;color:#fff" href="${S.drozd}" target="_blank" rel="noopener">Register on DROZD ${icon('arrow')}</a></p></section>
        </div>${sidebar()}</div>`;
    },

    contact() {
      main.innerHTML = pageHero('Contact the Consulate', ['Contact'], 'assets/img/news-2805.jpg') +
        `<div class="wrap contact-grid"><div>
          <span class="eyebrow">Get in touch</span><h2 style="font-size:48px;text-transform:uppercase;font-weight:800">We are here to help</h2>
          <div class="contact-card">${icon('pin')}<div><h4>Address</h4><p>${S.address.join('<br>')}</p></div></div>
          <div class="contact-card">${icon('phone')}<div><h4>Telephone</h4><p>${S.tel.join('<br>')}<br>Honorary Consul: ${S.telConsul}</p></div></div>
          <div class="contact-card">${icon('fax')}<div><h4>Fax</h4><p>${S.fax}</p></div></div>
          <div class="contact-card">${icon('mail')}<div><h4>Email</h4><p>${S.email.map((e) => `<a href="mailto:${e}">${e}</a>`).join('<br>')}</p></div></div>
          ${D.images.map1 ? `<img class="map-img" src="${img(D.images.map1)}" alt="Location map of Monem Business District">` : ''}
        </div>
        <form class="form" id="form"><h3>Send a message</h3>
          <div class="row"><label>Full name<input required name="name"></label><label>Email<input required type="email" name="email"></label></div>
          <div class="row"><label>Phone<input name="phone"></label><label>Subject<select name="subject"><option>General enquiry</option><option>Consular assistance</option><option>Trade & investment</option><option>Media</option></select></label></div>
          <label>Message<textarea rows="6" required name="message"></textarea></label>
          <button class="btn btn--red" type="submit">Send message ${icon('arrow')}</button>
          <p class="form-msg" id="formMsg" hidden></p></form></div>`;
      CZ.demoForm(document.getElementById('form'), document.getElementById('formMsg'));
    },
  };

  pages[page] && pages[page]();
  CZ.countUp();
  CZ.reveal();
})();
