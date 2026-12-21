/* ═══════════════════════════════════════════════════════════
   PerfectFlow — Landing · i18n (ES / EN)
   Auto-detects ?lang=en|es, saved preference, or browser language.
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const EN = {
    title: 'PerfectFlow — All-in-One CRM, ERP & Automation for Growing Businesses',
    desc: 'PerfectFlow connects CRM, sales, finance, and inventory with 200+ tools like Twilio, Mailjet, and Stripe. Every module included from $99.99/mo — choose your capacity, not your features.',
    nav: ['Modules', 'Integrations', 'Stories', 'Pricing'],
    ctaDemo: 'Book a demo',
    heroBadge: 'AI-powered · the future of your business',
    heroTitle: 'Stop losing sales to <span class="hl-light">operational chaos</span>',
    heroSub: 'Bring order to your business and take back control. PerfectFlow centralizes sales, inventory, billing, and customers in one place — automating repetitive work with real-time visibility from any device.',
    heroCta1: 'See pricing & plans',
    heroCta2: 'Explore modules',
    heroNote: 'Join 500+ businesses already running smoothly on PerfectFlow',
    eyebrows: [
      'How plans work',
      'Modules',
      'Why teams switch',
      'Native integrations',
      'No-code automation',
      'Customer stories',
      'Pricing',
    ],
    sectionTitles: [
      'Pick your size, <span class="hl">not your features.</span>',
      'A system that grows <span class="hl">with your business</span>',
      'Your competitors are automating. <span class="hl">Are you?</span>',
      'Your favorite tools. <span class="hl">Connected.</span>',
      'Let your business <span class="hl">run itself</span>',
      'Businesses that already <span class="hl">transformed their ops</span>',
      'Pay <span class="hl">only for what you need</span>',
    ],
    sectionLeads: [
      'Every plan includes the complete platform. The only difference is how many people use it and how much work you automate. As you grow, upgrade your plan — never migrate systems.',
      'Turn on the modules you need today. Scale when you are ready without switching platforms. Cloud-native, accessible from anywhere.',
      'While you juggle spreadsheets and WhatsApp, others are closing faster, collecting on time, and deciding with real data.',
      'Stop copying data between tools. PerfectFlow talks to your bank, store, customers, and accountant.',
      'Connect triggers and actions in minutes. When a new order arrives, PerfectFlow can charge it, notify the customer on WhatsApp, send the invoice, and update stock automatically.',
      'Every plan includes the full platform. Pick how many users and active automations you need. No fine print — switch plans anytime.',
    ],
    products: [
      {
        tag: 'Included in every plan',
        name: 'The complete platform, from day one',
        desc: 'No locked modules or paywalled features. Whichever plan you choose, you get <strong>the entire system</strong> ready to configure.',
        list: [
          'CRM, scheduling & 360° customer profile',
          'Sales, quotes & point of sale',
          'Inventory, warehouses & traceability',
          'Finance, invoicing & collections',
          'No-code automation engine',
          'Real-time reports & KPIs',
        ],
        cta: 'Explore modules',
      },
      {
        ribbon: 'What scales',
        tag: 'Capacity',
        name: 'Pay for how much you use',
        desc: 'The only difference between plans is <strong>team size and automation volume</strong>. Start lean and scale whenever your team or volume demands it.',
        list: [
          'Team members with system access',
          'Active automations running in parallel',
          'Branches, registers & warehouses',
          'Support & onboarding tier',
          'Upgrade or downgrade anytime, zero migration',
        ],
        cta: 'See plans & pricing',
      },
    ],
    modules: [
      ['CRM & Scheduling', '360° customer profile with purchase history, messages, and documents. Built-in booking with automatic reminders.'],
      ['Sales & Point of Sale', 'From quote to close. Multi-register POS with multi-branch, multi-currency support, and shift closing.'],
      ['Finance & Billing', 'Invoicing, accounts receivable, partial payments, and automatic overdue follow-ups.'],
      ['Inventory & Warehouses', 'Real-time stock with full traceability. Multi-warehouse, reorder alerts, and stock transfers.'],
      ['Automation', 'Invoices sent automatically, payment reminders on schedule, and stock updated on every sale. Zero manual work.'],
      ['Reports', 'Know what you sold, who owes you, and your real margin. Live KPIs to make data-backed decisions.'],
    ],
    benefits: [
      ['Guided setup assistant', 'No 200-page manuals. Answer a few questions after signup and PerfectFlow builds your CRM tailored to your workflow.'],
      ['Eliminate manual work', 'Invoices go out by themselves. Collections follow up automatically. Stock updates the moment you sell.'],
      ['Total visibility, always', 'Know exactly what you sold, who owes you, what is in stock, and how profitable you are — in real time.'],
      ['Connects with everything', 'WhatsApp, Stripe, email, your store, and the tools you already use. Synced with zero double data entry.'],
      ['Built around your workflow', 'You do not adapt to the software. Custom fields, stages, and workflows adapt to how your business actually runs.'],
      ['Support that responds', 'Real humans, in English or Spanish, in your time zone. No endless ticket queues.'],
    ],
    integPlaceholder: 'Search an integration… (e.g. Twilio, Stripe, Slack)',
    integEmpty: 'We did not find that integration… yet. Reach out and we can connect it.',
    integMore: 'Using something not listed here? <a href="#contacto">Let us know</a> — we connect via webhooks or native integrations.',
    autoList: ['Visual drag-and-drop workflows', 'Real-time triggers', 'Ready-to-use templates'],
    autoCta: 'See plans & get started',
    flowNodes: ['New sale', 'WhatsApp customer', 'Invoice via Mailjet', 'Update stock'],
    stats: ['Active businesses', 'Countries across the Americas', 'Guaranteed uptime', 'Available integrations'],
    priceToggleMonth: 'Monthly',
    priceToggleYear: 'Annual <em>2 months free</em>',
    period: '/mo',
    plans: [
      {
        name: 'Essential',
        tagline: 'Get started and bring order to your ops',
        billedMonth: 'Billed monthly · cancel anytime',
        billedYear: 'Billed annually ($999.99/yr) · 2 months free',
        note: 'Everything you need to move out of spreadsheets and WhatsApp.',
        cta: 'Get started',
        features: [
          '<strong>2 users</strong>',
          '<span><strong>10 active</strong> automations</span>',
          '1 branch · 1 register',
          'Complete platform included',
          'Essential integrations',
          'Email support',
        ],
      },
      {
        badge: 'Most popular',
        name: 'Professional',
        tagline: 'For teams already selling seriously',
        billedMonth: 'Billed monthly · cancel anytime',
        billedYear: 'Billed annually ($1,999.99/yr) · 2 months free',
        note: 'Double the price, ten times the capacity. Where the system starts working for you.',
        cta: 'Get started',
        features: [
          '<strong>20 users</strong>',
          '<span><strong>100 active</strong> automations</span>',
          'Up to 3 branches · multi-register',
          '200+ integrations (Twilio, Mailjet, Stripe…)',
          'Roles, permissions & advanced reports',
          'Guided migration & onboarding',
          'Priority support',
        ],
      },
      {
        name: 'Enterprise',
        tagline: 'For large operations',
        billedMonth: 'Billed monthly · cancel anytime',
        billedYear: 'Billed annually ($4,499.99/yr) · 2 months free',
        note: 'No ceilings: your entire company inside and fully automated.',
        cta: 'Get started',
        features: [
          '<strong>Unlimited users</strong>',
          '<strong>Unlimited automations</strong>',
          'Unlimited branches & warehouses',
          'Multi-currency & consolidated view',
          '99.9% SLA & dedicated infrastructure',
          'Dedicated account manager',
        ],
      },
      {
        name: 'Custom',
        tagline: 'Need something tailored?',
        customPrice: "Let's talk",
        billed: 'We scope it together',
        note: 'Tell us how your company operates and we will build the exact scope with you.',
        cta: "Let's talk",
        features: [
          'Everything in Enterprise',
          'Custom features & integrations',
          'Industry-specific workflows',
          'Hands-on complex migrations',
        ],
      },
    ],
    pricingFoot: 'Prices in USD. Every plan includes the full platform — only capacity changes. After checkout, your workspace is provisioned automatically and you receive a setup link by email. Need a custom plan? <a href="#contacto">Let\'s talk</a>.',
    ctaFinalTitle: 'How much is <span class="hl-light">operational chaos</span> costing you?',
    ctaFinalText: 'Every week without automation means lost deals, missed follow-ups, and hours spent on work software should handle.',
    ctaFinalBtn1: 'Book a demo (30 min)',
    ctaFinalBtn2: 'Chat on WhatsApp',
    ctaFinalNote: 'No commitment · Fast response · Real humans, no bots',
    footerTagline: 'CRM, ERP & Automation for growing businesses. Connect, automate, and scale.',
    footerCols: ['Product', 'Company', 'Legal'],
    footerLinks: [
      ['Modules', 'Integrations', 'Pricing', 'Plans'],
      ['About us', 'Blog', 'Contact', 'Support'],
      ['Terms', 'Privacy', 'Security'],
    ],
    footerCopy: '© <span data-year-now>2026</span> Code Flakes LLC — PerfectFlow. Built for growing businesses.',
    cookieText: 'We use cookies to improve your experience. By continuing, you accept our <button type="button" data-modal-open="privacy-modal">privacy policy</button>.',
    cookieAccept: 'Accept',
  };

  function detectLang() {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get('lang') || '').toLowerCase();
    if (q === 'en' || q === 'es') return q;
    try {
      const saved = localStorage.getItem('pf_lang');
      if (saved === 'en' || saved === 'es') return saved;
    } catch (_) {}
    const browser = (navigator.language || 'es').toLowerCase();
    return browser.startsWith('es') ? 'es' : 'en';
  }

  function applyEnglish() {
    document.documentElement.lang = 'en';
    document.title = EN.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', EN.desc);

    // Header & nav
    const navLinks = document.querySelectorAll('#nav .nav__link');
    navLinks.forEach((el, i) => { if (EN.nav[i]) el.textContent = EN.nav[i]; });
    const navCtaMobile = document.querySelector('.nav__cta--mobile');
    if (navCtaMobile) navCtaMobile.textContent = EN.ctaDemo;
    const headerPriceLink = document.querySelector('.header__actions .nav__link');
    if (headerPriceLink) headerPriceLink.textContent = EN.nav[3];
    const headerDemoBtn = document.querySelector('.header__actions .btn--primary');
    if (headerDemoBtn) headerDemoBtn.textContent = EN.ctaDemo;

    // Hero
    const badge = document.querySelector('.hero .badge');
    if (badge) {
      const spark = badge.querySelector('.badge__spark');
      const arrow = badge.querySelector('.badge__arrow');
      badge.textContent = '';
      if (spark) badge.appendChild(spark);
      badge.appendChild(document.createTextNode(' ' + EN.heroBadge + ' '));
      if (arrow) badge.appendChild(arrow);
    }
    const heroTitle = document.querySelector('.hero__title');
    if (heroTitle) heroTitle.innerHTML = EN.heroTitle;
    const heroSub = document.querySelector('.hero__subtitle');
    if (heroSub) heroSub.textContent = EN.heroSub;
    const heroBtns = document.querySelectorAll('.hero__actions .btn');
    if (heroBtns[0]) { heroBtns[0].textContent = EN.heroCta1; heroBtns[0].setAttribute('href', '#precios'); }
    if (heroBtns[1]) heroBtns[1].textContent = EN.heroCta2;
    const heroNote = document.querySelector('.hero__note');
    if (heroNote) heroNote.textContent = EN.heroNote;

    // Section headers
    document.querySelectorAll('main .eyebrow').forEach((el, i) => {
      if (EN.eyebrows[i]) el.textContent = EN.eyebrows[i];
    });
    document.querySelectorAll('main .section__title').forEach((el, i) => {
      if (EN.sectionTitles[i]) el.innerHTML = EN.sectionTitles[i];
    });
    document.querySelectorAll('main .section__lead').forEach((el, i) => {
      if (EN.sectionLeads[i]) el.textContent = EN.sectionLeads[i];
    });

    // Products
    document.querySelectorAll('#productos .product').forEach((card, i) => {
      const p = EN.products[i];
      if (!p) return;
      const ribbon = card.querySelector('.product__ribbon');
      if (ribbon && p.ribbon) ribbon.textContent = p.ribbon;
      const tag = card.querySelector('.product__tag');
      if (tag) tag.textContent = p.tag;
      const name = card.querySelector('.product__name');
      if (name) name.textContent = p.name;
      const desc = card.querySelector('.product__desc');
      if (desc) desc.innerHTML = p.desc;
      card.querySelectorAll('.product__list li').forEach((li, j) => {
        if (p.list[j]) li.innerHTML = '<span class="check">✓</span> ' + p.list[j];
      });
      const cta = card.querySelector('.btn');
      if (cta) cta.textContent = p.cta;
    });

    // Modules & Benefits cards
    document.querySelectorAll('#modulos .card').forEach((card, i) => {
      const m = EN.modules[i];
      if (!m) return;
      card.querySelector('.card__title').textContent = m[0];
      card.querySelector('.card__text').textContent = m[1];
    });
    document.querySelectorAll('#beneficios .card').forEach((card, i) => {
      const b = EN.benefits[i];
      if (!b) return;
      card.querySelector('.card__title').textContent = b[0];
      card.querySelector('.card__text').textContent = b[1];
    });

    // Integrations
    const integSearch = document.getElementById('integSearch');
    if (integSearch) integSearch.placeholder = EN.integPlaceholder;
    const integEmpty = document.getElementById('integEmpty');
    if (integEmpty) integEmpty.textContent = EN.integEmpty;
    const integMore = document.querySelector('.integ-more');
    if (integMore) integMore.innerHTML = EN.integMore;

    // Automation
    document.querySelectorAll('.split__list li').forEach((li, i) => {
      if (EN.autoList[i]) li.innerHTML = '<span class="check">✓</span> ' + EN.autoList[i];
    });
    const autoCta = document.querySelector('.split__text .btn');
    if (autoCta) autoCta.textContent = EN.autoCta;
    document.querySelectorAll('.flow__label').forEach((el, i) => {
      if (EN.flowNodes[i]) el.textContent = EN.flowNodes[i];
    });

    // Stats
    document.querySelectorAll('.stat__label').forEach((el, i) => {
      if (EN.stats[i]) el.textContent = EN.stats[i];
    });

    // Pricing
    const optMonth = document.querySelector('.price-toggle__opt[data-cycle="month"]');
    const optYear = document.querySelector('.price-toggle__opt[data-cycle="year"]');
    if (optMonth) optMonth.textContent = EN.priceToggleMonth;
    if (optYear) optYear.innerHTML = EN.priceToggleYear;
    document.querySelectorAll('.plan__period').forEach((el) => { el.textContent = EN.period; });

    const isYear = document.getElementById('priceSwitch')?.classList.contains('year');
    document.querySelectorAll('#precios .plan').forEach((card, i) => {
      const p = EN.plans[i];
      if (!p) return;
      const badgeEl = card.querySelector('.plan__badge');
      if (badgeEl && p.badge) badgeEl.textContent = p.badge;
      card.querySelector('.plan__name').textContent = p.name;
      card.querySelector('.plan__tagline').textContent = p.tagline;
      const customPrice = card.querySelector('.plan__custom');
      if (customPrice && p.customPrice) customPrice.textContent = p.customPrice;
      const billedEl = card.querySelector('.plan__billed');
      if (billedEl) {
        if (p.billedMonth) {
          billedEl.dataset.month = p.billedMonth;
          billedEl.dataset.year = p.billedYear;
          billedEl.textContent = isYear ? p.billedYear : p.billedMonth;
        } else if (p.billed) {
          billedEl.textContent = p.billed;
        }
      }
      card.querySelector('.plan__note').textContent = p.note;
      const cta = card.querySelector('.btn');
      if (cta) {
        cta.textContent = p.cta;
        if (cta.hasAttribute('data-cycle-cta')) {
          cta.dataset.labelMonth = p.cta;
          cta.dataset.labelYear = p.cta;
        }
      }
      card.querySelectorAll('.plan__features li').forEach((li, j) => {
        if (p.features[j]) li.innerHTML = '<span class="check">✓</span> ' + p.features[j];
      });
    });

    const pricingFoot = document.querySelector('.pricing__foot');
    if (pricingFoot) pricingFoot.innerHTML = EN.pricingFoot;

    // Final CTA
    const ctaTitle = document.querySelector('.cta-final__title');
    if (ctaTitle) ctaTitle.innerHTML = EN.ctaFinalTitle;
    const ctaText = document.querySelector('.cta-final__text');
    if (ctaText) ctaText.textContent = EN.ctaFinalText;
    const ctaBtns = document.querySelectorAll('.cta-final .btn');
    if (ctaBtns[0]) ctaBtns[0].textContent = EN.ctaFinalBtn1;
    if (ctaBtns[1]) ctaBtns[1].textContent = EN.ctaFinalBtn2;
    const ctaNote = document.querySelector('.cta-final__note');
    if (ctaNote) ctaNote.textContent = EN.ctaFinalNote;

    // Footer & Cookie banner
    const footerTag = document.querySelector('.footer__tagline');
    if (footerTag) footerTag.textContent = EN.footerTagline;
    document.querySelectorAll('.footer__col').forEach((col, i) => {
      const h4 = col.querySelector('h4');
      if (h4 && EN.footerCols[i]) h4.textContent = EN.footerCols[i];
      col.querySelectorAll('a').forEach((a, j) => {
        if (EN.footerLinks[i] && EN.footerLinks[i][j]) a.textContent = EN.footerLinks[i][j];
      });
    });
    const footerCopy = document.querySelector('.footer__bottom p');
    if (footerCopy) footerCopy.innerHTML = EN.footerCopy;
    const cookieText = document.querySelector('.cookies__text');
    if (cookieText) cookieText.innerHTML = EN.cookieText;
    const acceptCookies = document.getElementById('acceptCookies');
    if (acceptCookies) acceptCookies.textContent = EN.cookieAccept;
  }

  function updateToggleUI(lang) {
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const active = btn.dataset.langBtn === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  const currentLang = detectLang();
  if (currentLang === 'en') applyEnglish();
  updateToggleUI(currentLang);

  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.langBtn;
      if (next === currentLang) return;
      try { localStorage.setItem('pf_lang', next); } catch (_) {}
      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.location.href = url.toString();
    });
  });
})();
