(() => {
  'use strict';

  const base = document.body.dataset.docsBase || './';

  // ── 1. Mobile sidebar drawer ──────────────────────────────────────────────
  const menuBtn = document.getElementById('docs-menu-btn');
  const sidebar = document.getElementById('docs-sidebar');
  const scrim = document.getElementById('docs-scrim');
  const setDrawer = (open) => {
    if (!sidebar || !scrim) return;
    sidebar.classList.toggle('open', open);
    scrim.classList.toggle('open', open);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', String(open));
  };
  menuBtn?.addEventListener('click', () => setDrawer(!sidebar?.classList.contains('open')));
  scrim?.addEventListener('click', () => setDrawer(false));

  // ── 2. Right-column TOC scroll spy ────────────────────────────────────────
  const tocLinks = Array.from(document.querySelectorAll('.docs-toc-link'));
  if (tocLinks.length) {
    const sections = tocLinks
      .map((a) => document.getElementById(a.getAttribute('href').slice(1)))
      .filter(Boolean);
    const setActive = (id) => {
      tocLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
    };
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-84px 0px -65% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    if (sections[0]) setActive(sections[0].id);
  }

  // ── 3. Global cross-doc instant search (/) ────────────────────────────────
  const searchInput = document.getElementById('docs-search');
  const searchResults = document.getElementById('docs-search-results');
  const index = Array.isArray(window.PF_DOCS_INDEX) ? window.PF_DOCS_INDEX : [];

  const norm = (s) =>
    String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const renderSearch = (rawQuery) => {
    if (!searchResults) return;
    const q = norm(rawQuery.trim());
    if (!q) {
      searchResults.classList.remove('open');
      searchResults.innerHTML = '';
      return;
    }
    const tokens = q.split(/\s+/).filter(Boolean);
    const scored = [];
    for (const item of index) {
      const hay = norm(`${item.module} ${item.title} ${item.keywords || ''} ${item.desc || ''}`);
      if (!tokens.every((t) => hay.includes(t))) continue;
      let score = 1;
      if (norm(item.title).includes(q)) score += 6;
      if (norm(item.module).includes(q)) score += 3;
      if (norm(item.keywords || '').includes(q)) score += 2;
      scored.push({ item, score });
    }
    scored.sort((a, b) => b.score - a.score);
    const top = scored.slice(0, 10);
    if (!top.length) {
      searchResults.innerHTML = `<div class="docs-search-empty">No encontramos resultados para «${rawQuery.replace(/[<>&"]/g, '')}». Prueba con «kanban», «reserva», «google sheets» o «cuotas».</div>`;
    } else {
      searchResults.innerHTML = top
        .map(
          ({ item }) => `
        <a class="docs-search-item" href="${base}${item.url}">
          <div class="docs-search-item-mod">${item.module}</div>
          <div class="docs-search-item-title">${item.title}</div>
          <div class="docs-search-item-desc">${item.desc}</div>
        </a>`
        )
        .join('');
    }
    searchResults.classList.add('open');
  };

  searchInput?.addEventListener('input', (e) => renderSearch(e.target.value));
  searchInput?.addEventListener('focus', (e) => {
    if (e.target.value.trim()) renderSearch(e.target.value);
  });
  document.addEventListener('click', (e) => {
    if (!searchResults || !searchInput) return;
    if (!searchResults.contains(e.target) && e.target !== searchInput) {
      searchResults.classList.remove('open');
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
      e.preventDefault();
      searchInput?.focus();
    } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      searchInput?.focus();
    } else if (e.key === 'Escape') {
      searchResults?.classList.remove('open');
      closeLightbox();
      setDrawer(false);
    }
  });

  // ── 4. Screenshot Lightbox (click any real capture to zoom) ───────────────
  const lightbox = document.getElementById('docs-lightbox');
  const lbImg = document.getElementById('docs-lightbox-img');
  const lbCap = document.getElementById('docs-lightbox-cap');
  const lbClose = document.getElementById('docs-lightbox-close');

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.doc-shot-img-wrap').forEach((btn) => {
    btn.addEventListener('click', () => {
      const img = btn.querySelector('img');
      const cap = btn.closest('figure')?.querySelector('figcaption')?.textContent || img?.alt || '';
      if (!lightbox || !lbImg || !img) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      if (lbCap) lbCap.textContent = cap;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
  lbClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // ── 5. Generic Tabs (API examples, Industry switcher, Store modes) ────────
  document.querySelectorAll('[data-tabs]').forEach((group) => {
    const btns = group.querySelectorAll('[data-tab-btn]');
    const panels = group.querySelectorAll('[data-tab-panel]');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tabBtn;
        btns.forEach((b) => {
          const on = b.dataset.tabBtn === target;
          b.classList.toggle('active', on);
          b.setAttribute('aria-selected', String(on));
        });
        panels.forEach((p) => p.classList.toggle('active', p.dataset.tabPanel === target));
      });
    });
  });

  // ── 6. Copy code buttons ──────────────────────────────────────────────────
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const code = btn.parentElement?.querySelector('pre code')?.textContent || '';
      try {
        await navigator.clipboard.writeText(code);
        const orig = btn.textContent;
        btn.textContent = 'Copiado';
        setTimeout(() => { btn.textContent = orig; }, 1600);
      } catch {
        btn.textContent = 'Error';
      }
    });
  });
})();
