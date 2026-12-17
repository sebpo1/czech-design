/* Demo 3: layout (header with mega panels, announcement, footer) and page renderers. */
(function () {
  const { D, esc, img, fmtDate, dateParts, param, news, newsWithImg, articles, find, search, bodyHTML } = CZ;
  const { NAV, icon } = UI;
  const S = D.site;
  const page = document.body.dataset.page;
  const mark = `<svg viewBox="0 0 46 46" aria-hidden="true"><rect width="46" height="23" fill="#fff"/><rect y="23" width="46" height="23" fill="#d7141a"/><path d="M0 0l23 23L0 46z" fill="#11457e"/><rect x=".5" y=".5" width="45" height="45" rx="11.5" fill="none" stroke="#dde5ef"/></svg>`;
  const promoImg = { about: 'news-1276', services: 'news-2659', trade: 'news-3329', discover: 'news-2389' };

  /* ---------- Layout ---------- */
  const navHTML = NAV.map((n) => {
    if (!n.children) return `<li><a class="${n.page === page ? 'cur' : ''}" href="${n.href}">${n.label}</a></li>`;
    return `<li><button type="button" aria-expanded="false" class="${n.page === page ? 'cur' : ''}">${n.label}${icon('caret')}</button>
      <div class="megapanel"><div class="wrap"><div><h3>${n.label}</h3><ul>${n.children.map((c) => `<li><a href="${c.href}">${c.label}${icon('arrow').replace('<svg', '<svg style="width:16px;height:16px"')}</a></li>`).join('')}</ul></div>
      <a class="promo" href="${n.href}"><img src="${img('assets/img/' + promoImg[n.page] + '.jpg')}" alt="" loading="lazy"><div>Explore ${n.label.toLowerCase()}<span>Go to section ${icon('arrow')}</span></div></a></div></div></li>`;
  }).join('');
  const latest = newsWithImg[0];

  document.getElementById('site-header').outerHTML = `
  <header class="header"><div class="wrap header-top">
    <a class="logo" href="index.html"><span class="mark">${mark}</span><span><b>Czech Republic</b><small>Honorary Consulate &middot; Dhaka</small></span></a>
    <ul class="mainnav" id="mainnav">${navHTML}</ul>
    <div class="header-cta">
      <span class="phone">${icon('phone')} ${S.tel[0]}</span>
      <button class="round" id="searchBtn" aria-label="Search">${icon('search')}</button>
      <a class="btn btn--line" href="contact.html">Contact</a>
      <a class="btn btn--red" href="services.html#register">Register</a>
      <button class="round burger" id="burger" aria-label="Menu">${icon('menu')}</button>
    </div></div>
    <div class="searchpanel" id="searchpanel"><div class="wrap"><form action="news.html"><input name="q" placeholder="Search news, services and resources…" aria-label="Search"><button class="btn btn--blue">${icon('search')} Search</button></form></div></div>
  </header>
  ${page === 'home' ? `<div class="announce"><a href="post.html?type=news&id=${latest.id}"><b>New</b><span>${esc(latest.title)}</span>${icon('arrow')}</a></div>` : ''}`;

  document.getElementById('site-footer').outerHTML = `
  <footer class="footer"><div class="wrap"><div class="footer-grid">
    <div><a class="logo" href="index.html"><span class="mark">${mark}</span><span><b>Czech Republic</b><small>Honorary Consulate &middot; Dhaka</small></span></a>
      <p style="margin-top:20px">An extended information desk of the Embassy of the Czech Republic in New Delhi, serving Bangladesh since 2014.</p>
      <div class="socials"><a href="${S.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon('facebook')}</a><a href="${S.twitter}" target="_blank" rel="noopener" aria-label="X / Twitter">${icon('twitter')}</a><a href="${S.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${icon('linkedin')}</a></div></div>
    <div><h4>Quick links</h4><ul><li><a href="about.html">About us</a></li><li><a href="services.html">Consular services</a></li><li><a href="news.html">News & events</a></li><li><a href="post.html?type=article&id=2444">Basic Czech phrases</a></li><li><a href="contact.html">Contact</a></li></ul></div>
    <div><h4>Bangladesh</h4><p>${S.address.join('<br>')}</p><p>${S.tel[0]}<br><a href="mailto:${S.email[1]}">${S.email[1]}</a></p></div>
    <div><h4>Czech Embassy</h4><p>Embassy of the Czech Republic in New Delhi, with consular jurisdiction over India, Bangladesh, Bhutan, the Maldives, Nepal and Sri Lanka.</p><p><a href="${S.embassy}" target="_blank" rel="noopener">Visit the embassy website &rarr;</a></p></div>
  </div>
  <div class="footer-bottom"><span>&copy; ${new Date().getFullYear()} Honorary Consulate of the Czech Republic in Dhaka</span><span>Design preview, demo 3</span></div></div></footer>`;

  const nav = document.getElementById('mainnav');
  nav.querySelectorAll('li > button').forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation();
    const li = b.parentElement;
    const open = !li.classList.contains('open');
    nav.querySelectorAll('li.open').forEach((x) => { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
    li.classList.toggle('open', open);
    b.setAttribute('aria-expanded', open);
  }));
  document.addEventListener('click', (e) => { if (!e.target.closest('.megapanel')) nav.querySelectorAll('li.open').forEach((x) => x.classList.remove('open')); });
  const burger = document.getElementById('burger');
  burger.onclick = () => {
    const open = nav.classList.toggle('mobile');
    burger.innerHTML = icon(open ? 'close' : 'menu');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    document.body.style.overflow = open ? 'hidden' : '';
  };
  /* Fit the header to the real available width: hide phone, then Contact, then switch to the menu button */
  const headerEl = document.querySelector('.header');
  const headerTop = headerEl.querySelector('.header-top');
  const overflows = (row) => {
    const edge = row.getBoundingClientRect().right - parseFloat(getComputedStyle(row).paddingRight);
    return [...row.children].some((c) => c.offsetParent && c.getBoundingClientRect().right > edge + 0.5);
  };
  const fitHeader = () => {
    const wasOpen = nav.classList.contains('mobile');
    nav.classList.remove('mobile');
    headerEl.classList.remove('no-phone', 'no-contact', 'compact');
    for (const c of ['no-phone', 'no-contact', 'compact']) {
      if (!overflows(headerTop)) break;
      headerEl.classList.add(c);
    }
    if (wasOpen && headerEl.classList.contains('compact')) nav.classList.add('mobile');
    else if (wasOpen) { burger.innerHTML = icon('menu'); document.body.style.overflow = ''; }
  };
  let fitRaf;
  addEventListener('resize', () => { cancelAnimationFrame(fitRaf); fitRaf = requestAnimationFrame(fitHeader); });
  addEventListener('load', fitHeader);
  document.fonts && document.fonts.ready.then(fitHeader);
  fitHeader();
  const sp = document.getElementById('searchpanel');
  document.getElementById('searchBtn').onclick = () => { sp.classList.toggle('open') && sp.querySelector('input').focus(); };
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { sp.classList.remove('open'); nav.querySelectorAll('li.open').forEach((x) => x.classList.remove('open')); } });

  /* ---------- Shared bits ---------- */
  const category = (t) => /delegation|trade|business|investment|economy|fmcg|industry/i.test(t) ? 'Trade' : /defence|army|arms|air chief|secretary/i.test(t) ? 'Defence' : /day|anniversary|celebrat|festival|revolution|dinner|reception|night/i.test(t) ? 'Celebration' : /award|golf|cup|fifa/i.test(t) ? 'Community' : 'Diplomacy';
  const ncard = (n, type = 'news') => `<a class="ncard" href="post.html?type=${type}&id=${n.id}" data-reveal>
    <div class="ph">${n.image ? `<img src="${img(n.image)}" alt="" loading="lazy">` : '<div class="noimg">CZ · BD</div>'}</div>
    <div class="body"><span class="cat">${type === 'news' ? category(n.title) : 'Resource'}</span><h3>${esc(n.title)}</h3>${n.date ? `<time>${fmtDate(n.date)}</time>` : ''}</div></a>`;
  const phero = (title, crumbs, sub = '') => `<section class="phero"><div class="wrap"><nav class="crumbs"><a href="index.html">Home</a>${crumbs.map((c) => `<span>/</span>${c}`).join('')}</nav><h1>${esc(title)}</h1>${sub}</div></section>`;
  const aside = () => `<aside>
    <div class="aside-card blue"><h4>Need help?</h4><p>Call ${S.tel[0]} or email <a href="mailto:${S.email[0]}" style="color:#fff">${S.email[0]}</a></p><a class="btn btn--white" href="contact.html">Contact us</a></div>
    <div class="aside-card"><h4>Latest news</h4><ul>${news.slice(0, 5).map((n) => `<li><a href="post.html?type=news&id=${n.id}">${esc(n.title)}</a></li>`).join('')}</ul></div>
    <div class="aside-card"><h4>Explore</h4><ul>${articles.slice(0, 8).map((a) => `<li><a href="post.html?type=article&id=${a.id}">${esc(a.title)}</a></li>`).join('')}</ul></div></aside>`;
  const main = document.getElementById('main');

  /* Key national days (recurring, factual) */
  const KEY_DATES = [
    { m: 1, d: 1, t: 'Restoration Day of the Independent Czech State', c: 'cz' },
    { m: 2, d: 21, t: 'International Mother Language Day', c: 'bd' },
    { m: 3, d: 26, t: 'Independence Day of Bangladesh', c: 'bd' },
    { m: 5, d: 8, t: 'Liberation Day', c: 'cz' },
    { m: 7, d: 5, t: 'Saints Cyril and Methodius Day', c: 'cz' },
    { m: 9, d: 28, t: 'Czech Statehood Day', c: 'cz' },
    { m: 10, d: 28, t: 'Independent Czechoslovak State Day (National Day)', c: 'cz' },
    { m: 11, d: 17, t: 'Struggle for Freedom and Democracy Day', c: 'cz' },
    { m: 12, d: 16, t: 'Victory Day of Bangladesh', c: 'bd' },
  ];

  const pages = {
    home() {
      // key dates
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const up = KEY_DATES.map((k) => {
        let dt = new Date(now.getFullYear(), k.m - 1, k.d);
        if (dt < today) dt = new Date(now.getFullYear() + 1, k.m - 1, k.d);
        return { ...k, dt };
      }).sort((a, b) => a.dt - b.dt).slice(0, 5);
      document.getElementById('dates').innerHTML = up.map((k) => {
        const iso = k.dt.getFullYear() + '-' + String(k.m).padStart(2, '0') + '-' + String(k.d).padStart(2, '0');
        const p = dateParts(iso);
        return `<div class="date-row"><div class="d"><b>${p.day}</b><small>${p.mon}</small></div><div><h4>${k.t}</h4><p>${k.dt.toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p></div><span class="tag ${k.c}">${k.c === 'cz' ? 'Czech Republic' : 'Bangladesh'}</span></div>`;
      }).join('');
      const target = CZ.nextNationalDay();
      const cd = document.getElementById('cd');
      const tick = () => {
        let s = Math.max(0, Math.floor((target - new Date()) / 1000));
        const v = [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
        cd.innerHTML = v.map((x, i) => `<div><b>${String(x).padStart(2, '0')}</b><small>${['Days', 'Hours', 'Mins', 'Secs'][i]}</small></div>`).join('');
      };
      tick(); setInterval(tick, 1000);
      document.getElementById('cdYear').textContent = target.getFullYear();

      // help finder
      const PATHS = {
        citizen: [['Register with the consulate', 'services.html#register'], ['Register on DROZD', S.drozd], ['Contact the consulate', 'contact.html'], ['Notices', 'services.html#notices']],
        traveller: [['Visa information', 'services.html#visa'], ['Tourism in the Czech Republic', 'post.html?type=article&id=36'], ['About the Czech Republic', 'post.html?type=article&id=30'], ['Basic Czech phrases', 'post.html?type=article&id=2444']],
        business: [['Investment in the Czech Republic', 'post.html?type=article&id=32'], ['Bilateral trade statistics', 'post.html?type=article&id=1583'], ['Trade & commerce in Bangladesh', 'post.html?type=article&id=35'], ['Bilateral agreement', 'post.html?type=article&id=2432']],
        student: [['Visa information', 'services.html#visa'], ['About the Czech Republic', 'post.html?type=article&id=30'], ['Basic Czech phrases', 'post.html?type=article&id=2444'], ['Contact the consulate', 'contact.html']],
        media: [['Latest news & events', 'news.html'], ['About the Honorary Consul', 'about.html#message'], ['Czech–Bangladesh relations', 'post.html?type=article&id=23'], ['Press contact', 'contact.html']],
      };
      const sel = document.getElementById('who');
      const res = document.getElementById('whoResults');
      const show = () => { res.innerHTML = PATHS[sel.value].map(([l, h]) => `<a href="${h}"${h.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${l}${icon('arrow')}</a>`).join(''); };
      sel.onchange = show; show();

      // stories
      CZ.slider(document.getElementById('stories'), { auto: 8000 });

      // news
      document.getElementById('cards').innerHTML = newsWithImg.slice(0, 3).map((n) => ncard(n)).join('');
    },

    news() {
      const q = param('q');
      const years = [...new Set(news.map((n) => n.date.slice(0, 4)))];
      main.innerHTML = phero(q ? `Results for “${q}”` : 'News & events', ['News & events'], '<p>Visits, delegations, celebrations and community activities.</p>') +
        `<section class="section" style="padding-top:56px"><div class="wrap">${q ? '' : `<div class="chips" id="chips"><button class="on" data-y="all">All</button>${years.map((y) => `<button data-y="${y}">${y}</button>`).join('')}</div>`}
        <div class="cards" id="grid"></div><p style="text-align:center;margin-top:44px"><button class="btn btn--line" id="more">Load more</button></p></div></section>`;
      let list = q ? search(q) : news;
      let shown = 12;
      const grid = document.getElementById('grid');
      const more = document.getElementById('more');
      const render = () => { grid.innerHTML = list.length ? list.slice(0, shown).map((n) => ncard(n, n.type || 'news')).join('') : '<p>No results found.</p>'; more.hidden = shown >= list.length; CZ.reveal(); };
      more.onclick = () => { shown += 9; render(); };
      document.getElementById('chips')?.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        document.querySelectorAll('#chips button').forEach((x) => x.classList.toggle('on', x === b));
        list = b.dataset.y === 'all' ? news : news.filter((n) => n.date.startsWith(b.dataset.y)); shown = 12; render();
      });
      render();
    },

    post() {
      const type = param('type') === 'article' ? 'article' : 'news';
      const item = find(type, param('id')) || news[0];
      document.title = item.title + ' | Honorary Consulate of the Czech Republic';
      main.innerHTML = phero(item.title, [type === 'news' ? '<a href="news.html">News & events</a>' : 'Resources'], item.date ? `<p>${fmtDate(item.date)} &middot; ${category(item.title)}</p>` : '') +
        `<div class="wrap inner"><article class="prose">${item.image ? `<figure><img src="${img(item.image)}" alt=""></figure>` : ''}${bodyHTML(item.body)}
        <p style="margin-top:36px"><a class="btn btn--line" style="text-decoration:none" href="${type === 'news' ? 'news.html' : 'index.html'}">${icon('arrowLeft')} Back</a></p></article>${aside()}</div>`;
    },

    about() {
      const m = D.message;
      main.innerHTML = phero('About the consulate', ['About'], '<p>Honorary Consulate of the Czech Republic in Dhaka, Bangladesh.</p>') +
        `<div class="wrap inner"><div class="prose">
          <section id="consulate"><figure><img src="${img('assets/img/news-1276.jpg')}" alt="Office inauguration of the Honorary Consulate"></figure>
          <p class="lead">${esc(D.aboutConsulate[0])}</p><h2>Our services</h2>
          <ul class="checks">${D.aboutConsulate.filter((p) => /^(Facilitate|Promote|Provide|Responds)/.test(p)).map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
          <p>${esc(D.aboutConsulate[D.aboutConsulate.length - 1])}</p></section>
          <section id="message"><h2>${esc(m.title)}</h2><figure><img src="${img(m.image)}" alt="${esc(S.consul)}"></figure>${m.body.map((p) => `<p>${esc(p)}</p>`).join('')}</section>
        </div>${aside()}</div>`;
    },

    services() {
      const visa = articles.find((a) => String(a.id) === '2424');
      main.innerHTML = phero('Consular services', ['Consular services'], '<p>Visa information, registration and notices for Czech citizens and travellers.</p>') +
        `<div class="wrap inner"><div class="prose">
          <section id="notices">${D.notices.map((n) => `<div class="notice-card"><h3>${esc(n.title)}</h3>${n.body.map((p) => `<p>${CZ.linkify(p)}</p>`).join('')}</div>`).join('')}</section>
          <section id="visa"><h2>Visa information</h2>${bodyHTML(visa.body)}</section>
          <section id="register"><h2>Register with the consulate</h2>${bodyHTML(D.registration)}
          <p><a class="btn btn--red" style="text-decoration:none;color:#fff" href="${S.drozd}" target="_blank" rel="noopener">Register on DROZD ${icon('arrow')}</a></p></section>
        </div>${aside()}</div>`;
    },

    contact() {
      main.innerHTML = phero('Contact us', ['Contact'], '<p>We are happy to help with consular, business and travel enquiries.</p>') +
        `<div class="wrap contact-cols"><div><span class="label">Get in touch</span><h2 style="font-size:40px;margin-top:10px">Visit or call the consulate</h2>
          <div class="cinfo">
            <div>${icon('pin')}<h4>Address</h4><p>${S.address.join('<br>')}</p></div>
            <div>${icon('phone')}<h4>Telephone</h4><p>${S.tel.join('<br>')}<br>Consul: ${S.telConsul}</p></div>
            <div>${icon('mail')}<h4>Email</h4><p>${S.email.map((e) => `<a href="mailto:${e}">${e}</a>`).join('<br>')}</p></div>
            <div>${icon('fax')}<h4>Fax</h4><p>${S.fax}</p></div>
          </div></div>
          <form class="cform" id="form"><h3 style="font-size:28px">Send us a message</h3>
            <div class="two"><label>Name<input required></label><label>Email<input type="email" required></label></div>
            <div class="two"><label>Phone<input></label><label>I am a…<select><option>Czech citizen</option><option>Traveller</option><option>Business</option><option>Student</option><option>Media</option></select></label></div>
            <label>Message<textarea rows="6" required></textarea></label>
            <button class="btn btn--blue" type="submit">Send message ${icon('arrow')}</button><p class="form-msg" id="formMsg" hidden></p></form></div>`;
      CZ.demoForm(document.getElementById('form'), document.getElementById('formMsg'));
    },
  };

  pages[page] && pages[page]();
  CZ.countUp();
  CZ.reveal();
})();
