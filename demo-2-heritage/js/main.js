/* Demo 2: layout (utility bar, header, off-canvas menu, footer) and page renderers. */
(function () {
  const { D, esc, img, fmtDate, param, news, newsWithImg, articles, find, search, bodyHTML, facts } = CZ;
  const { NAV, icon } = UI;
  const S = D.site;
  const page = document.body.dataset.page;
  const crest = `<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 3l24 8v18c0 15-10 24-24 28C16 53 6 44 6 29V11z" fill="#13294b"/><path d="M30 9l18 6v14c0 11-7.5 18.5-18 21.5C19.5 47.5 12 40 12 29V15z" fill="#fff"/><path d="M12 29h36c0 11-7.5 18.5-18 21.5C19.5 47.5 12 40 12 29z" fill="#c8102e"/><path d="M12 15l18 14-18 0z" fill="#11457e"/></svg>`;

  /* ---------- Layout ---------- */
  const megaItems = NAV.map((n) => n.children
    ? `<details${n.page === page ? ' open' : ''}><summary>${n.label}${icon('caret')}</summary><ul>
        <li><a href="${n.href}">${n.label} overview</a></li>${n.children.map((c) => `<li><a href="${c.href}">${c.label}</a></li>`).join('')}</ul></details>`
    : `<a class="single" href="${n.href}">${n.label}${icon('arrow').replace('<svg', '<svg style="width:22px;height:22px"')}</a>`).join('');

  document.getElementById('site-header').outerHTML = `
  <a class="skip" href="#main">Skip to content</a>
  <div class="utility"><div class="wrap">
    <span>Honorary Consulate of the Czech Republic in Bangladesh</span>
    <nav aria-label="Audience">
      <a href="services.html">Czech citizens</a>
      <a class="opt" href="post.html?type=article&id=32">Businesses</a>
      <a class="opt" href="news.html">Media</a>
      <a class="opt" href="${S.embassy}" target="_blank" rel="noopener">Embassy in New Delhi</a>
    </nav>
  </div></div>
  <header class="header"><div class="wrap">
    <a class="logo" href="index.html"><span class="crest">${crest}</span><span class="name"><b>Czech Republic</b><span>Honorary Consulate &middot; Dhaka</span></span></a>
    <div class="header-tools">
      <button class="tool" id="searchToggle" aria-expanded="false">${icon('search')}<span class="lbl">Search</span></button>
      <button class="tool" id="menuOpen" aria-expanded="false">${icon('menu')}<span class="lbl">Menu</span></button>
    </div>
  </div></header>
  <div class="searchbar" id="searchbar"><div class="wrap"><form action="news.html"><label class="skip" for="q">Search</label>
    <input id="q" name="q" placeholder="Search news, services and resources"><button class="btn" type="submit">${icon('search')} Search</button></form></div></div>
  <div class="mega" id="mega" aria-hidden="true"><div class="shade" data-close></div>
    <nav class="panel" aria-label="Main">
      <button class="tool close" data-close>${icon('close')}<span>Close</span></button>
      ${megaItems}
      <div class="contact-mini"><p><strong style="color:#fff">Visit us</strong><br>${S.address.join(', ')}</p><p>${S.tel[0]} &middot; ${S.email[0]}</p></div>
    </nav></div>`;

  document.getElementById('site-footer').outerHTML = `
  <button class="to-top" id="toTop" aria-label="Back to top">${icon('up')}</button>
  <footer class="footer"><div class="wrap">
    <div class="footer-cols">
      <div><h4>Quick links</h4><ul><li><a href="services.html#visa">Visa information</a></li><li><a href="services.html#register">Register with the consulate</a></li><li><a href="news.html">News & events</a></li><li><a href="contact.html">Contact us</a></li></ul></div>
      <div><h4>Resources</h4><ul><li><a href="post.html?type=article&id=32">Investment in Czechia</a></li><li><a href="post.html?type=article&id=1583">Trade statistics</a></li><li><a href="post.html?type=article&id=30">About the Czech Republic</a></li><li><a href="post.html?type=article&id=2444">Basic Czech phrases</a></li></ul></div>
      <div><h4>Follow us</h4><div class="social"><a href="${S.facebook}" target="_blank" rel="noopener">${icon('facebook')} Facebook</a><a href="${S.twitter}" target="_blank" rel="noopener">${icon('twitter')} X / Twitter</a><a href="${S.linkedin}" target="_blank" rel="noopener">${icon('linkedin')} LinkedIn</a></div></div>
      <div><h4>Contact</h4><p>${S.address.join('<br>')}</p><p>Tel: ${S.tel[0]}<br><a href="mailto:${S.email[0]}">${S.email[0]}</a></p></div>
    </div>
    <div class="legal"><span>&copy; ${new Date().getFullYear()} Honorary Consulate of the Czech Republic in Dhaka</span>
      <nav><a href="contact.html">Accessibility</a><a href="contact.html">Privacy</a><a href="${S.drozd}" target="_blank" rel="noopener">DROZD</a><span>Design preview, demo 2</span></nav></div>
  </div></footer>`;

  const mega = document.getElementById('mega');
  const setMenu = (open) => { mega.classList.toggle('is-open', open); document.body.classList.toggle('menu-open', open); mega.setAttribute('aria-hidden', !open); };
  document.getElementById('menuOpen').onclick = () => setMenu(true);
  mega.querySelectorAll('[data-close]').forEach((b) => (b.onclick = () => setMenu(false)));
  const sb = document.getElementById('searchbar');
  document.getElementById('searchToggle').onclick = (e) => { const o = sb.classList.toggle('is-open'); e.currentTarget.setAttribute('aria-expanded', o); o && sb.querySelector('input').focus(); };
  addEventListener('keydown', (e) => e.key === 'Escape' && (setMenu(false), sb.classList.remove('is-open')));
  const toTop = document.getElementById('toTop');
  addEventListener('scroll', () => toTop.classList.toggle('show', scrollY > 700), { passive: true });
  toTop.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

  /* ---------- Shared bits ---------- */
  const newsCard = (n, type = 'news') => `
    <a class="news-card" href="post.html?type=${type}&id=${n.id}" data-reveal>
      <div class="ph">${n.image ? `<img src="${img(n.image)}" alt="" loading="lazy">` : `<div class="noimg">CZ &middot; BD</div>`}</div>
      <div class="txt">${n.date ? `<time>${fmtDate(n.date)}</time>` : ''}<h3>${esc(n.title)}</h3>${n.excerpt ? `<p>${esc(n.excerpt)}</p>` : ''}</div></a>`;
  const head = (title, crumbs, meta = '') => `<section class="page-head"><div class="wrap">
    <nav class="crumbs"><a href="index.html">Home</a> &rsaquo; ${crumbs.join(' &rsaquo; ')}</nav><h1>${esc(title)}</h1>${meta}</div></section>`;
  const sideNav = (title, links, current) => `<aside class="side-nav"><h4>${title}</h4><ul>${links.map((l) => `<li><a class="${l.href === current ? 'on' : ''}" href="${l.href}">${l.label}</a></li>`).join('')}</ul>
    <h4>Latest news</h4><ul>${news.slice(0, 4).map((n) => `<li><a href="post.html?type=news&id=${n.id}">${esc(n.title)}</a></li>`).join('')}</ul></aside>`;
  const sectionOf = (href) => NAV.find((n) => n.children && n.children.some((c) => c.href === href));
  const main = document.getElementById('main');

  const pages = {
    home() {
      document.getElementById('facts').innerHTML = [
        ...facts.map((f) => `<div class="fact"><strong data-count="${f.value}" data-prefix="${f.prefix || ''}" data-suffix="${f.suffix || ''}" data-decimals="${f.decimals || 0}">${f.prefix || ''}${f.value}${f.suffix || ''}</strong><p>${f.label}</p><small>${f.note}</small></div>`),
        `<div class="fact"><strong>2019</strong><p>Agreement on Trade Promotion and Economic Cooperation signed</p><small>21 May 2019</small></div>`,
        `<div class="fact"><strong>2004</strong><p>The Czech Republic joined the European Union</p><small>Investment in the Czech Republic</small></div>`,
      ].join('');
      document.getElementById('newsTrack').innerHTML = newsWithImg.slice(0, 9).map((n) => newsCard(n)).join('');
      document.querySelectorAll('.scroller').forEach(CZ.scroller);
    },

    news() {
      const q = param('q');
      const years = [...new Set(news.map((n) => n.date.slice(0, 4)))];
      main.innerHTML = head(q ? `Search results for “${q}”` : 'News and events', ['News and events']) +
        `<section class="section" style="padding-top:48px"><div class="wrap">
        ${q ? '' : `<div class="year-tabs" id="tabs"><button class="on" data-y="all">All years</button>${years.map((y) => `<button data-y="${y}">${y}</button>`).join('')}</div>`}
        <div class="news-grid" id="grid"></div>
        <p style="text-align:center;margin-top:48px"><button class="btn btn--outline" id="more">Show more news</button></p></div></section>`;
      let list = q ? search(q) : news;
      let shown = 12;
      const grid = document.getElementById('grid');
      const more = document.getElementById('more');
      const render = () => {
        grid.innerHTML = list.length ? list.slice(0, shown).map((n) => newsCard(n, n.type || 'news')).join('') : '<p>No results found.</p>';
        more.hidden = shown >= list.length;
        CZ.reveal();
      };
      more.onclick = () => { shown += 9; render(); };
      document.getElementById('tabs')?.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        document.querySelectorAll('#tabs button').forEach((x) => x.classList.toggle('on', x === b));
        list = b.dataset.y === 'all' ? news : news.filter((n) => n.date.startsWith(b.dataset.y));
        shown = 12; render();
      });
      render();
    },

    post() {
      const type = param('type') === 'article' ? 'article' : 'news';
      const item = find(type, param('id')) || news[0];
      const href = `post.html?type=article&id=${item.id}`;
      const sec = type === 'article' ? sectionOf(href) : null;
      document.title = item.title + ' | Honorary Consulate of the Czech Republic';
      const crumbs = type === 'news' ? ['<a href="news.html">News and events</a>'] : [sec ? `<a href="${sec.href}">${sec.label}</a>` : 'Resources'];
      main.innerHTML = head(item.title, crumbs, item.date ? `<p class="meta">Published ${fmtDate(item.date)}</p>` : '') +
        `<div class="wrap layout">${sec ? sideNav(sec.label, sec.children, href) : sideNav('News and events', [{ label: 'All news', href: 'news.html' }, { label: 'Contact the press office', href: 'contact.html' }], '')}
        <article class="prose">${item.image ? `<figure><img src="${img(item.image)}" alt=""></figure>` : ''}${bodyHTML(item.body)}
        <p style="margin-top:40px"><a class="text-link" href="${type === 'news' ? 'news.html' : 'index.html'}">${icon('arrowLeft')} Back</a></p></article></div>`;
    },

    about() {
      const m = D.message;
      const sec = NAV.find((n) => n.page === 'about');
      main.innerHTML = head('About the Honorary Consulate', ['About']) +
        `<div class="wrap layout">${sideNav('About', sec.children, '')}
        <div class="prose"><figure><img src="${img('assets/img/news-1276.jpg')}" alt="Office inauguration ceremony of the Honorary Consulate in Dhaka"></figure>
          <section id="consulate"><p class="lead">${esc(D.aboutConsulate[0])}</p>
          <h2>What the consulate does</h2><ul>${D.aboutConsulate.filter((p) => /^(Facilitate|Promote|Provide|Responds)/.test(p)).map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
          <p>${esc(D.aboutConsulate[D.aboutConsulate.length - 1])}</p></section>
          <section id="message"><h2>${esc(m.title)}</h2><figure><img src="${img(m.image)}" alt="${esc(S.consul)}"></figure>
          ${m.body.map((p, i) => i === 0 ? `<p class="lead">${esc(p)}</p>` : `<p>${esc(p)}</p>`).join('')}</section></div></div>`;
    },

    services() {
      const visa = articles.find((a) => String(a.id) === '2424');
      const sec = NAV.find((n) => n.page === 'services');
      main.innerHTML = head('Consular services', ['Consular services']) +
        `<div class="wrap layout">${sideNav('Consular services', sec.children, '')}
        <div class="prose">
          <section id="notices"><h2 style="margin-top:0">Notices</h2>${D.notices.map((n) => `<div class="callout"><h3>${esc(n.title)}</h3>${n.body.map((p) => `<p>${CZ.linkify(p)}</p>`).join('')}</div>`).join('')}</section>
          <section id="visa"><h2>Visa information</h2>${bodyHTML(visa.body)}</section>
          <section id="register"><h2>Register with the consulate</h2>${bodyHTML(D.registration)}
          <p><a class="btn" style="color:#fff" href="${S.drozd}" target="_blank" rel="noopener">Register on DROZD ${icon('arrow')}</a></p></section>
        </div></div>`;
    },

    contact() {
      main.innerHTML = head('Contact us', ['Contact']) +
        `<div class="wrap contact-wrap"><div>
          <h2>Honorary Consulate of the Czech Republic</h2>
          <div class="c-item">${icon('pin')}<div><h3>Address</h3><p>${S.address.join('<br>')}</p></div></div>
          <div class="c-item">${icon('phone')}<div><h3>Telephone</h3><p>${S.tel.join('<br>')}<br>Honorary Consul: ${S.telConsul}</p></div></div>
          <div class="c-item">${icon('fax')}<div><h3>Fax</h3><p>${S.fax}</p></div></div>
          <div class="c-item">${icon('mail')}<div><h3>Email</h3><p>${S.email.map((e) => `<a href="mailto:${e}">${e}</a>`).join('<br>')}</p></div></div>
        </div>
        <form class="form" id="form"><h2>Send an enquiry</h2>
          <label>Your name<input required></label><label>Email address<input type="email" required></label>
          <label>Topic<select><option>Consular assistance</option><option>Business and trade</option><option>Travel and tourism</option><option>Other</option></select></label>
          <label>Your message<textarea rows="6" required></textarea></label>
          <button class="btn" type="submit">Send enquiry ${icon('arrow')}</button><p class="form-msg" id="formMsg" hidden></p></form></div>`;
      CZ.demoForm(document.getElementById('form'), document.getElementById('formMsg'));
    },
  };

  pages[page] && pages[page]();
  CZ.countUp();
  CZ.reveal();
})();
