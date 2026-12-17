/* Shared navigation structure, icons and flags for the three demos. */
(function () {
  const a = (id) => `post.html?type=article&id=${id}`;
  const NAV = [
    { label: 'Home', href: 'index.html', page: 'home' },
    {
      label: 'About', href: 'about.html', page: 'about',
      children: [
        { label: 'The Honorary Consulate', href: 'about.html#consulate' },
        { label: 'Message from the Honorary Consul', href: 'about.html#message' },
        { label: 'Czech–Bangladesh Relations', href: a(23) },
      ],
    },
    {
      label: 'Consular Services', href: 'services.html', page: 'services',
      children: [
        { label: 'Visa Information', href: 'services.html#visa' },
        { label: 'Register with the Consulate', href: 'services.html#register' },
        { label: 'Notices', href: 'services.html#notices' },
        { label: 'Local Ministries Links', href: a(1837) },
      ],
    },
    {
      label: 'Trade & Investment', href: a(32), page: 'trade',
      children: [
        { label: 'Investment in the Czech Republic', href: a(32) },
        { label: 'Bangladesh, an Investment Landscape', href: a(33) },
        { label: 'Trade & Commerce in the Czech Republic', href: a(34) },
        { label: 'Trade & Commerce in Bangladesh', href: a(35) },
        { label: 'Bilateral Trade Statistics', href: a(1583) },
        { label: 'Bilateral Agreement', href: a(2432) },
      ],
    },
    {
      label: 'Discover', href: a(30), page: 'discover',
      children: [
        { label: 'About the Czech Republic', href: a(30) },
        { label: 'About Bangladesh', href: a(31) },
        { label: 'Tourism in the Czech Republic', href: a(36) },
        { label: 'Tourism in Bangladesh', href: a(37) },
        { label: 'Historic & Heritage Sites', href: a(1492) },
        { label: 'Basic Czech Phrases', href: a(2444) },
      ],
    },
    { label: 'News & Events', href: 'news.html', page: 'news' },
    { label: 'Contact', href: 'contact.html', page: 'contact' },
  ];

  const s = (p, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${p}</svg>`;
  const ICONS = {
    arrow: s('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    arrowLeft: s('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
    caret: s('<path d="M6 9l6 6 6-6"/>'),
    search: s('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),
    close: s('<path d="M6 6l12 12M18 6L6 18"/>'),
    menu: s('<path d="M4 7h16M4 12h16M4 17h16"/>'),
    globe: s('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>'),
    briefcase: s('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 13h18"/>'),
    plane: s('<path d="M10.5 13.5L3 11l1.5-1.5 7.5 1 4-4a2.1 2.1 0 013 3l-4 4 1 7.5L15.5 22l-2.5-7.5"/>'),
    passport: s('<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/>'),
    users: s('<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0112 0"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2A5 5 0 0121 19"/>'),
    handshake: s('<path d="M2 11l4-4 4 2 3-2 3 1 6 4"/><path d="M6 7l-4 8 4 3 4-1 3 2 3-1 4-4-3-3"/><path d="M10 15l2 2M12 13l2 2"/>'),
    chat: s('<path d="M4 5h16v11H8l-4 4z"/><path d="M8 10h8M8 13h5"/>'),
    calendar: s('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
    clipboard: s('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>'),
    chart: s('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
    doc: s('<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>'),
    link: s('<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>'),
    pin: s('<path d="M12 21s-7-6.3-7-12a7 7 0 0114 0c0 5.7-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>'),
    phone: s('<path d="M5 3h4l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z"/>'),
    mail: s('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
    fax: s('<rect x="6" y="3" width="12" height="6"/><rect x="3" y="9" width="18" height="9" rx="2"/><rect x="7" y="15" width="10" height="6"/>'),
    clock: s('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    alert: s('<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>'),
    landmark: s('<path d="M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M2 10l10-7 10 7z"/>'),
    mountain: s('<path d="M3 20l6-10 4 6 3-4 5 8z"/><circle cx="17" cy="6" r="2"/>'),
    book: s('<path d="M4 4h6a3 3 0 013 3v13a2 2 0 00-2-2H4zM20 4h-6a3 3 0 00-3 3"/><path d="M20 4v14h-7"/>'),
    play: s('<circle cx="12" cy="12" r="9"/><path d="M10 8.5l5 3.5-5 3.5z"/>'),
    up: s('<path d="M12 19V5M6 11l6-6 6 6"/>'),
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 00-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z"/></svg>',
    twitter: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 9h4v12H4zM6 3a2.2 2.2 0 110 4.4A2.2 2.2 0 016 3zM10 9h3.8v1.7c.6-1 1.9-2 3.9-2 4 0 4.3 2.6 4.3 6V21h-4v-5.5c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V21h-4z"/></svg>',
  };

  const FLAGS = {
    cz: '<svg viewBox="0 0 30 20" aria-label="Czech Republic flag" role="img"><rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#d7141a"/><path d="M0 0l15 10L0 20z" fill="#11457e"/></svg>',
    bd: '<svg viewBox="0 0 30 20" aria-label="Bangladesh flag" role="img"><rect width="30" height="20" fill="#006a4e"/><circle cx="13.5" cy="10" r="6" fill="#f42a41"/></svg>',
  };

  window.UI = { NAV, ICONS, FLAGS, icon: (n) => ICONS[n] || '' };
})();
