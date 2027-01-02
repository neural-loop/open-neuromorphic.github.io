import { onReady, getElementByHash } from './ui-core.js';

const getHeaderOffset = () => {
  const headerEl = document.querySelector('header');
  const clusterBar = document.getElementById('apps-cluster-bar');
  const headerH = headerEl ? headerEl.getBoundingClientRect().height : 72;
  let barH = 0;
  if (clusterBar) {
    const rect = clusterBar.getBoundingClientRect();
    if (rect.top <= headerH + 24) {
      barH = rect.height;
    } else {
      barH = rect.height;
    }
  }
  return Math.round(headerH + barH + 14);
};

const smoothScrollTo = (target, hash) => {
  if (!target) return;
  const hiddenPanel = target.closest('.apps-framing-tabs__panel[hidden]');
  if (hiddenPanel) {
    const tabId = hiddenPanel.getAttribute('aria-labelledby');
    const tabBtn = tabId ? document.getElementById(tabId) : null;
    if (tabBtn) tabBtn.click();
  }
  const scrollTarget = (target.matches('h2.part-banner__title, h3.vertical-panel__title')
    ? target.closest('.part-banner, .vertical-panel')
    : null) || target;
  const headerEl = document.querySelector('header');
  const clusterBar = document.getElementById('apps-cluster-bar');
  const headerH = headerEl ? headerEl.getBoundingClientRect().height : 72;
  const targetDocTop = scrollTarget.getBoundingClientRect().top + window.scrollY;
  const firstPart = document.querySelector('.part-banner');
  const firstPartDocTop = firstPart ? firstPart.getBoundingClientRect().top + window.scrollY : Infinity;
  const barH = clusterBar && targetDocTop >= firstPartDocTop - 10 ? clusterBar.getBoundingClientRect().height : 0;
  let subnavH = 0;
  if (window.innerWidth >= 1024 && target.tagName === 'H4') {
    const subnav = target.closest('.vertical-panel')?.querySelector('.vertical-subnav');
    if (subnav) subnavH = subnav.getBoundingClientRect().height;
  }
  const isFootnoteTarget = target.id && (target.id.startsWith('fn:') || target.id.startsWith('fnref:'));
  const offset = Math.round(headerH + barH + subnavH + (isFootnoteTarget ? 28 : 16));
  const top = targetDocTop - offset;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
  if (hash) {
    history.pushState(null, null, hash);
  }
};

let activeHighlightTimer = null;
const flashReferenceTarget = (target) => {
  if (!target) return;
  document.querySelectorAll('.is-fn-highlight').forEach((el) => {
    el.classList.remove('is-fn-highlight');
  });
  if (activeHighlightTimer) {
    clearTimeout(activeHighlightTimer);
    activeHighlightTimer = null;
  }
  if (target.hidden) {
    target.hidden = false;
  }
  void target.offsetWidth;
  target.classList.add('is-fn-highlight');
  activeHighlightTimer = setTimeout(() => {
    target.classList.remove('is-fn-highlight');
    activeHighlightTimer = null;
  }, 2600);
};

const collectSiblingsUntil = (startEl, stopPredicate) => {
  const nodes = [];
  let cur = startEl.nextElementSibling;
  while (cur && !stopPredicate(cur)) {
    nodes.push(cur);
    cur = cur.nextElementSibling;
  }
  return nodes;
};

const findById = (root, id) => {
  if (!root || !id) return null;
  return Array.from(root.querySelectorAll('h2[id]')).find((h) => h.id === id) || null;
};

const formatSubnavLabel = (rawText) => {
  const clean = rawText.trim();
  const numMatch = clean.match(/^(\d+\.\d+)\s+(.*)$/);
  const prefix = numMatch ? `${numMatch[1]} ` : '';
  const body = numMatch ? numMatch[2] : clean;
  if (clean.length <= 44) return clean;
  const colonIdx = body.indexOf(':');
  if (colonIdx > 4 && colonIdx <= 40) {
    return `${prefix}${body.slice(0, colonIdx).trim()}`;
  }
  const parenIdx = body.indexOf('(');
  if (parenIdx > 8 && parenIdx <= 38) {
    return `${prefix}${body.slice(0, parenIdx).trim()}`;
  }
  const ampIdx = body.indexOf(' & ');
  if (ampIdx > 8 && ampIdx <= 36) {
    return `${prefix}${body.slice(0, ampIdx).trim()}`;
  }
  const maxBody = 36;
  const sliced = body.slice(0, maxBody);
  const lastSpace = sliced.lastIndexOf(' ');
  const trimmed = lastSpace > 12 ? sliced.slice(0, lastSpace) : sliced;
  return `${prefix}${trimmed.replace(/[,;:\s]+$/, '')}…`;
};

const initFramingTabs = (article) => {
  if (!article) return null;
  const heading = findById(article, 'how-to-read');
  if (!heading) return null;

  const isStopNode = (el) => el.tagName === 'H2' || el.id === 'apps-cluster-bar';
  const sectionNodes = collectSiblingsUntil(heading, isStopNode);
  const introNodes = [];
  const groups = [];
  let current = null;

  sectionNodes.forEach((node) => {
    if (node.tagName === 'H3') {
      current = { heading: node, title: node.textContent.trim(), nodes: [] };
      groups.push(current);
    } else if (current) {
      current.nodes.push(node);
    } else {
      introNodes.push(node);
    }
  });

  if (groups.length < 2) return null;

  const shortLabels = {
    'Core Value Proposition': 'Core Value',
    'Architectural Families, Substrates & Boundaries': 'Substrates & Boundaries',
    'Hardware & Open-Ecosystem Landscape (as of January 2027)': 'Hardware Landscape (Jan 2027)',
    'Maturity Signals & Open-License Reference Policy': 'Maturity & Open Licenses',
  };

  const supportsUntilFound = 'onbeforematch' in HTMLElement.prototype;
  const deck = document.createElement('div');
  deck.className = 'apps-framing-tabs not-prose';

  const tablist = document.createElement('div');
  tablist.className = 'apps-framing-tabs__list';
  tablist.setAttribute('role', 'tablist');
  tablist.setAttribute('aria-label', 'How to read this guide');

  const panelHost = document.createElement('div');
  panelHost.className = 'apps-framing-tabs__panels';

  const tabs = [];
  const panels = [];

  const selectTab = (idx, focusTab = false) => {
    if (idx < 0 || idx >= tabs.length) return;
    tabs.forEach((tab, i) => {
      const selected = i === idx;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.tabIndex = selected ? 0 : -1;
      if (selected) {
        if (focusTab) tab.focus();
        if (tab.scrollIntoView) {
          tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
      }
    });
    panels.forEach((panel, i) => {
      const selected = i === idx;
      if (selected) {
        panel.removeAttribute('hidden');
        panel.setAttribute('tabindex', '0');
      } else {
        panel.setAttribute('hidden', supportsUntilFound ? 'until-found' : '');
        panel.removeAttribute('tabindex');
      }
    });
  };

  groups.forEach((group, idx) => {
    const tabId = `apps-framing-tab-${idx}`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = tabId;
    btn.className = 'apps-framing-tabs__tab';
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
    btn.tabIndex = idx === 0 ? 0 : -1;
    btn.textContent = shortLabels[group.title] || group.title;

    const panel = document.createElement('div');
    panel.className = 'apps-framing-tabs__panel';
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tabId);
    if (idx === 0) {
      panel.setAttribute('tabindex', '0');
    } else {
      panel.setAttribute('hidden', supportsUntilFound ? 'until-found' : '');
    }

    const inner = document.createElement('div');
    inner.className = 'apps-framing-tabs__inner content';
    const subHeading = group.heading;
    subHeading.classList.add('apps-framing-tabs__heading');
    inner.appendChild(subHeading);
    group.nodes.forEach((n) => inner.appendChild(n));
    panel.appendChild(inner);

    btn.addEventListener('click', () => selectTab(idx, false));
    panel.addEventListener('beforematch', () => selectTab(idx, false));

    tablist.appendChild(btn);
    panelHost.appendChild(panel);
    tabs.push(btn);
    panels.push(panel);
  });

  tablist.addEventListener('keydown', (e) => {
    const currentIdx = tabs.indexOf(document.activeElement);
    if (currentIdx === -1) return;
    let nextIdx = -1;
    if (e.key === 'ArrowRight') nextIdx = (currentIdx + 1) % tabs.length;
    if (e.key === 'ArrowLeft') nextIdx = (currentIdx - 1 + tabs.length) % tabs.length;
    if (e.key === 'Home') nextIdx = 0;
    if (e.key === 'End') nextIdx = tabs.length - 1;
    if (nextIdx !== -1) {
      e.preventDefault();
      selectTab(nextIdx, true);
    }
  });

  deck.appendChild(tablist);
  deck.appendChild(panelHost);
  const anchorNode = introNodes.length ? introNodes[introNodes.length - 1] : heading;
  anchorNode.insertAdjacentElement('afterend', deck);
  return { selectTab, heading };
};

const initVerticalPanels = (article) => {
  const verticalMap = new Map();
  if (!article) return verticalMap;

  const partHeadings = Array.from(article.querySelectorAll('h2')).filter((h) => /^Part\s+[IVX]+:/i.test(h.textContent.trim()));
  partHeadings.forEach((h2) => {
    h2.setAttribute('tabindex', '-1');
    const introNodes = collectSiblingsUntil(h2, (el) => el.tagName === 'H2' || el.tagName === 'H3' || el.tagName === 'HR');
    const banner = document.createElement('div');
    banner.className = 'part-banner';
    const text = h2.textContent.trim();
    const match = text.match(/^(Part\s+[IVX]+):\s*(.+)$/i);
    if (match) {
      const kicker = document.createElement('p');
      kicker.className = 'part-banner__kicker not-prose';
      kicker.textContent = match[1];
      h2.parentNode.insertBefore(banner, h2);
      banner.appendChild(kicker);
      h2.textContent = match[2];
      h2.classList.add('part-banner__title');
      banner.appendChild(h2);
    } else {
      h2.parentNode.insertBefore(banner, h2);
      banner.appendChild(h2);
    }
    introNodes.forEach((node) => {
      if (node.tagName === 'P') {
        node.classList.add('part-banner__intro');
        banner.appendChild(node);
      } else {
        banner.after(node);
      }
    });
  });

  const refsHeading = findById(article, 'references');
  if (refsHeading) refsHeading.setAttribute('tabindex', '-1');

  const verticalHeadings = Array.from(article.querySelectorAll('h3')).filter((h3) => /^\d+\.\s+/.test(h3.textContent.trim()));

  verticalHeadings.forEach((h3) => {
    const rawTitle = h3.textContent.trim();
    const numMatch = rawTitle.match(/^(\d+)\.\s+(.+)$/);
    if (!numMatch) return;
    const num = numMatch[1];
    const cleanTitle = numMatch[2];
    const id = h3.id || `vertical-${num}`;
    h3.setAttribute('tabindex', '-1');

    const contentNodes = collectSiblingsUntil(h3, (el) => el.tagName === 'H2' || el.tagName === 'H3' || el.tagName === 'HR' || el.classList.contains('part-banner'));
    const panel = document.createElement('section');
    panel.className = 'vertical-panel';
    panel.id = `${id}-panel`;
    panel.setAttribute('aria-labelledby', id);
    panel.setAttribute('data-vertical-id', id);

    const head = document.createElement('div');
    head.className = 'vertical-panel__head';

    const titleWrap = document.createElement('div');
    titleWrap.className = 'vertical-panel__title-wrap';

    const numBadge = document.createElement('span');
    numBadge.className = 'vertical-panel__num not-prose';
    numBadge.textContent = num.padStart(2, '0');

    h3.before(panel);
    h3.classList.add('vertical-panel__title');
    h3.textContent = cleanTitle;

    const actionsWrap = document.createElement('div');
    actionsWrap.className = 'vertical-panel__actions not-prose';

    const switchBtn = document.createElement('button');
    switchBtn.type = 'button';
    switchBtn.className = 'vertical-panel__switch';
    switchBtn.setAttribute('data-open-quick-matrix', '');
    switchBtn.setAttribute('aria-haspopup', 'dialog');
    switchBtn.textContent = '⊞ All 24';

    const backLink = document.createElement('a');
    backLink.href = '#summary-table';
    backLink.className = 'vertical-panel__back !no-underline';
    backLink.textContent = '↑ Top';

    actionsWrap.appendChild(switchBtn);
    actionsWrap.appendChild(backLink);

    titleWrap.appendChild(numBadge);
    titleWrap.appendChild(h3);
    head.appendChild(titleWrap);
    head.appendChild(actionsWrap);
    panel.appendChild(head);

    const body = document.createElement('div');
    body.className = 'vertical-panel__body';
    let metaCard = null;
    contentNodes.forEach((node) => {
      if (!metaCard && node.classList.contains('vertical-meta-card')) {
        metaCard = node;
        panel.appendChild(node);
      } else {
        body.appendChild(node);
      }
    });

    const subHeadings = Array.from(body.querySelectorAll('h4')).filter((h4) => h4.id);
    if (subHeadings.length >= 2) {
      const subNav = document.createElement('nav');
      subNav.className = 'vertical-subnav not-prose';
      subNav.setAttribute('aria-label', `${cleanTitle} subsections`);
      subHeadings.forEach((h4) => {
        const pill = document.createElement('a');
        pill.href = `#${h4.id}`;
        pill.className = 'vertical-subnav__pill';
        const fullLabel = h4.textContent.trim();
        pill.textContent = formatSubnavLabel(fullLabel);
        if (pill.textContent !== fullLabel) {
          pill.title = fullLabel;
        }
        subNav.appendChild(pill);
      });
      if (metaCard) {
        metaCard.after(subNav);
      } else {
        head.after(subNav);
      }
    }

    Array.from(body.querySelectorAll('h4, h5')).forEach((subH) => {
      const next = subH.nextElementSibling;
      if (!next) return;
      let pillEl = null;
      let removeHost = null;
      if (next.classList.contains('maturity-pill')) {
        pillEl = next;
      } else if (next.tagName === 'P') {
        const onlyChild = next.children.length === 1 ? next.firstElementChild : null;
        if (onlyChild && onlyChild.classList.contains('maturity-pill') && next.textContent.trim() === onlyChild.textContent.trim()) {
          pillEl = onlyChild;
          removeHost = next;
        }
      }
      if (!pillEl) return;
      const row = document.createElement('div');
      row.className = 'vertical-subheading-row';
      subH.before(row);
      row.appendChild(subH);
      row.appendChild(document.createTextNode(' '));
      row.appendChild(pillEl);
      if (removeHost) removeHost.remove();
    });

    panel.appendChild(body);

    const metaText = metaCard ? metaCard.textContent.toLowerCase() : '';
    verticalMap.set(id, { num, title: cleanTitle, metaText, panel, heading: h3 });
  });

  return verticalMap;
};

const classifySubstrates = (text) => {
  const t = text.toLowerCase();
  const tokens = new Set();
  if (/digital\s+(?:spiking|snn)|loihi|spinnaker|akida|xylo|pulsar|online-trained snn|hyper-heuristic snn|population-coded snn|embedded digital snn|async wireless/.test(t)) {
    tokens.add('digital-snn');
  }
  if (/mixed-signal|analog\s+spiking|dynap-se|brainscales|rolls/.test(t)) {
    tokens.add('mixed-signal');
  }
  if (/event\s+(?:vision|camera|sensor)|dvs|davis|imx636|imx637|aeveon|cni|silicon\s+cochlea|electronic-nose|egofet|chemosensor/.test(t)) {
    tokens.add('event-vision');
  }
  if (/aimc|memrist|oxram|rram|oect|fefet|crossbar|reservoir computing/.test(t)) {
    tokens.add('aimc');
  }
  if (/photon|optical\s+signal|optical-electrical|rf-photonic|spikehero|wdm/.test(t)) {
    tokens.add('photonic');
  }
  if (/analog\s+non-spiking|analogml|aml100|nasp|vibrosense/.test(t)) {
    tokens.add('analog-non-spiking');
  }
  return Array.from(tokens);
};

const initClusterBar = () => {
  const bar = document.getElementById('apps-cluster-bar');
  if (!bar) return;
  const pillsWrap = bar.querySelector('.apps-cluster-bar__pills');
  const pills = Array.from(bar.querySelectorAll('.apps-cluster-pill'));
  if (!pills.length) return;

  const sections = pills
    .map((pill) => {
      const id = pill.getAttribute('data-cluster-target');
      const el = id ? document.getElementById(id) : null;
      return el ? { pill, id, el } : null;
    })
    .filter(Boolean);

  if (!sections.length) return;

  const topOffset = parseFloat(getComputedStyle(bar).top) || 72;
  if ('IntersectionObserver' in window) {
    const stuckObserver = new IntersectionObserver(
      ([entry]) => {
        bar.classList.toggle('is-stuck', entry.intersectionRatio < 1 && entry.boundingClientRect.top <= topOffset + 4);
      },
      { threshold: [1], rootMargin: `-${Math.round(topOffset) + 1}px 0px 0px 0px` },
    );
    stuckObserver.observe(bar);
  }

  let lastActiveId = null;
  const setActive = (activeId) => {
    if (activeId === lastActiveId) return;
    lastActiveId = activeId;
    sections.forEach(({ pill, id }) => {
      const isMatch = id === activeId;
      pill.classList.toggle('is-active', isMatch);
      pill.setAttribute('aria-current', isMatch ? 'true' : 'false');
      if (isMatch && pillsWrap && pillsWrap.scrollWidth > pillsWrap.clientWidth + 4) {
        const targetLeft = pill.offsetLeft - pillsWrap.clientWidth / 2 + pill.offsetWidth / 2;
        pillsWrap.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
      }
    });
  };

  let ticking = false;
  const update = () => {
    const line = window.scrollY + getHeaderOffset() + 56;
    let activeId = null;
    sections.forEach(({ id, el }) => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (top <= line) activeId = id;
    });
    setActive(activeId);
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
};

const initSubnavStickyAndSpy = () => {
  const subnavs = Array.from(document.querySelectorAll('.vertical-subnav'));
  if (!subnavs.length) return;

  const getStickyTop = () => {
    const headerEl = document.querySelector('header');
    const clusterBar = document.getElementById('apps-cluster-bar');
    const headerH = headerEl ? headerEl.getBoundingClientRect().height : 72;
    const barH = clusterBar ? clusterBar.getBoundingClientRect().height : 0;
    return Math.round(headerH + barH - 1);
  };

  const syncOffsetVar = () => {
    document.documentElement.style.setProperty('--apps-subnav-top', `${getStickyTop()}px`);
  };

  const navEntries = subnavs
    .map((nav) => {
      const panel = nav.closest('.vertical-panel');
      const pills = Array.from(nav.querySelectorAll('.vertical-subnav__pill'));
      const targets = pills
        .map((pill) => {
          const href = pill.getAttribute('href') || '';
          const el = href.startsWith('#') ? document.getElementById(href.slice(1)) : null;
          return el ? { pill, el } : null;
        })
        .filter(Boolean);
      return panel && targets.length ? { nav, panel, pills, targets, activeEl: null } : null;
    })
    .filter(Boolean);

  if (!navEntries.length) return;

  let ticking = false;
  const update = () => {
    const isDesktop = window.innerWidth >= 1024;
    const stickyTop = getStickyTop();

    navEntries.forEach((entry) => {
      const navRect = entry.nav.getBoundingClientRect();
      const panelRect = entry.panel.getBoundingClientRect();
      const stuck = isDesktop && navRect.top <= stickyTop + 2 && panelRect.bottom > stickyTop + navRect.height;
      entry.nav.classList.toggle('is-stuck', stuck);

      const spyLine = window.scrollY + stickyTop + navRect.height + 36;
      const inView = isDesktop && panelRect.top <= spyLine - window.scrollY && panelRect.bottom >= stickyTop + 40;
      let nextActiveEl = null;
      if (inView) {
        nextActiveEl = entry.targets[0].el;
        entry.targets.forEach((t) => {
          const top = t.el.getBoundingClientRect().top + window.scrollY;
          if (top <= spyLine) nextActiveEl = t.el;
        });
      }
      if (entry.activeEl !== nextActiveEl) {
        entry.activeEl = nextActiveEl;
        entry.targets.forEach((t) => {
          const match = Boolean(nextActiveEl && t.el === nextActiveEl);
          t.pill.classList.toggle('is-active', match);
          t.pill.setAttribute('aria-current', match ? 'true' : 'false');
        });
      }
    });
    ticking = false;
  };

  syncOffsetVar();
  window.addEventListener('resize', () => {
    syncOffsetVar();
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
};

const initQuickMatrixDialog = (rowData, verticalMap) => {
  const dialog = document.getElementById('apps-quick-matrix-dialog');
  const bodyEl = document.getElementById('apps-quick-matrix-body');
  const searchEl = document.getElementById('apps-quick-matrix-search');
  const countEl = document.getElementById('apps-quick-matrix-count');
  const closeBtn = document.getElementById('apps-quick-matrix-close');
  const topLink = document.getElementById('apps-quick-matrix-top-link');
  const openBtn = document.getElementById('apps-open-quick-matrix');
  if (!dialog || !bodyEl || !rowData.length) return;

  const filterBtns = Array.from(dialog.querySelectorAll('[data-quick-maturity]'));
  const clusterOrder = [
    { key: 'Biomedical & Healthcare', roman: 'I', label: 'Biomedical & Healthcare' },
    { key: 'Sensing, Edge & Photonics', roman: 'II', label: 'Sensing, Edge & Photonic Platforms' },
    { key: 'Autonomy & Mobility', roman: 'III', label: 'Robotics, Space & Autonomous Mobility' },
    { key: 'Science, Math & Brain-Scale', roman: 'IV', label: 'Science, Brain-Scale & Next-Gen AI' },
    { key: 'Industrial, Grid & Environment', roman: 'V', label: 'Industrial, Energy Grids & Environment' },
    { key: 'Security, Hazard & Finance', roman: 'VI', label: 'Cybersecurity, Defense, Hazard & Finance' },
  ];

  const quickItems = [];
  const clusterSections = [];

  clusterOrder.forEach((cluster) => {
    const matching = rowData.filter((r) => r.clusterText === cluster.key);
    if (!matching.length) return;

    const groupEl = document.createElement('section');
    groupEl.className = 'apps-quick-group';

    const groupHead = document.createElement('h3');
    groupHead.className = 'apps-quick-group__title';
    groupHead.textContent = `Part ${cluster.roman} · ${cluster.label}`;
    groupEl.appendChild(groupHead);

    const grid = document.createElement('div');
    grid.className = 'apps-quick-group__grid';

    matching.forEach((item) => {
      const link = document.createElement('a');
      link.href = item.href;
      link.className = 'apps-quick-item !no-underline';
      link.setAttribute('data-target-id', item.targetId);

      const topRow = document.createElement('div');
      topRow.className = 'apps-quick-item__top';

      const numBadge = document.createElement('span');
      numBadge.className = 'apps-quick-item__num';
      numBadge.textContent = item.numText.padStart(2, '0');
      topRow.appendChild(numBadge);

      const statusWrap = document.createElement('div');
      statusWrap.className = 'apps-quick-item__badges';

      const currentBadge = document.createElement('span');
      currentBadge.className = 'apps-quick-item__current';
      currentBadge.textContent = 'Reading now';
      currentBadge.hidden = true;
      statusWrap.appendChild(currentBadge);

      if (item.maturityClone) {
        statusWrap.appendChild(item.maturityClone.cloneNode(true));
      }
      topRow.appendChild(statusWrap);

      const titleEl = document.createElement('p');
      titleEl.className = 'apps-quick-item__title';
      titleEl.textContent = item.titleText;

      const summaryEl = document.createElement('p');
      summaryEl.className = 'apps-quick-item__summary';
      summaryEl.textContent = item.maturePlain;

      link.appendChild(topRow);
      link.appendChild(titleEl);
      if (item.maturePlain) link.appendChild(summaryEl);

      link.addEventListener('click', (e) => {
        const target = getElementByHash(item.href);
        if (!target) return;
        e.preventDefault();
        closeDialog();
        smoothScrollTo(target, item.href);
      });

      grid.appendChild(link);
      quickItems.push({ el: link, currentBadge, item, groupEl });
    });

    groupEl.appendChild(grid);
    bodyEl.appendChild(groupEl);
    clusterSections.push({ groupEl, items: quickItems.filter((qi) => qi.groupEl === groupEl) });
  });

  let quickMaturity = 'all';
  let quickQuery = '';
  let lastOpener = openBtn;

  const applyQuickFilter = () => {
    const q = quickQuery.trim().toLowerCase();
    let shown = 0;
    quickItems.forEach((qi) => {
      const matchM = quickMaturity === 'all' || qi.item.maturityTokens.includes(quickMaturity);
      const matchQ = !q || qi.item.searchable.includes(q);
      const visible = matchM && matchQ;
      qi.el.hidden = !visible;
      if (visible) shown += 1;
    });
    clusterSections.forEach((sec) => {
      const anyVisible = sec.items.some((qi) => !qi.el.hidden);
      sec.groupEl.hidden = !anyVisible;
    });
    if (countEl) {
      const filtered = quickMaturity !== 'all' || q.length > 0;
      countEl.textContent = filtered
        ? `Showing ${shown} of ${quickItems.length} verticals`
        : `${quickItems.length} verticals across 6 domain clusters`;
    }
  };

  const detectCurrentVerticalId = () => {
    const line = window.scrollY + getHeaderOffset() + 100;
    let currentId = null;
    verticalMap.forEach((info, id) => {
      const top = info.panel.getBoundingClientRect().top + window.scrollY;
      const bottom = top + info.panel.getBoundingClientRect().height;
      if (top <= line && bottom >= window.scrollY + 80) {
        currentId = id;
      }
    });
    return currentId;
  };

  const openDialog = (opener) => {
    lastOpener = opener || document.activeElement;
    const currentId = detectCurrentVerticalId();
    quickItems.forEach((qi) => {
      const isCurrent = Boolean(currentId && qi.item.targetId === currentId);
      qi.el.classList.toggle('is-current', isCurrent);
      qi.currentBadge.hidden = !isCurrent;
    });
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    if (searchEl && window.innerWidth >= 640) {
      searchEl.focus();
      searchEl.select();
    }
  };

  const closeDialog = () => {
    if (typeof dialog.close === 'function') {
      if (dialog.open) dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
    if (lastOpener && typeof lastOpener.focus === 'function') {
      lastOpener.focus({ preventScroll: true });
    }
  };

  document.querySelectorAll('[data-open-quick-matrix]').forEach((btn) => {
    btn.addEventListener('click', () => openDialog(btn));
  });

  if (closeBtn) closeBtn.addEventListener('click', closeDialog);

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) {
      closeDialog();
    }
  });

  if (topLink) {
    topLink.addEventListener('click', (e) => {
      const target = getElementByHash('#summary-table');
      if (!target) return;
      e.preventDefault();
      closeDialog();
      smoothScrollTo(target, '#summary-table');
    });
  }

  if (searchEl) {
    searchEl.addEventListener('input', (e) => {
      quickQuery = e.target.value || '';
      applyQuickFilter();
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-quick-maturity') || 'all';
      quickMaturity = quickMaturity === val && val !== 'all' ? 'all' : val;
      filterBtns.forEach((b) => {
        const active = b.getAttribute('data-quick-maturity') === quickMaturity;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      applyQuickFilter();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = document.activeElement ? document.activeElement.tagName : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (document.activeElement && document.activeElement.isContentEditable)) {
      return;
    }
    if (e.key === 'm' || e.key === 'M') {
      e.preventDefault();
      if (dialog.open) {
        closeDialog();
      } else {
        openDialog(document.activeElement);
      }
    }
  });
};

const initFootnotePopovers = (article) => {
  if (!article) return;
  const footnotesWrap = article.querySelector('.footnotes');
  if (!footnotesWrap) return;

  const fnItems = Array.from(footnotesWrap.querySelectorAll('ol > li[id^="fn:"]'));
  if (!fnItems.length) return;

  const fnMap = new Map();
  fnItems.forEach((li) => {
    const clone = li.cloneNode(true);
    clone.querySelectorAll('a[role="doc-backlink"]').forEach((b) => b.remove());
    fnMap.set(li.id, clone.innerHTML.trim());
  });

  const refsHeading = findById(article, 'references');
  if (refsHeading) {
    const filterWrap = document.createElement('div');
    filterWrap.className = 'refs-filter-bar not-prose';
    const input = document.createElement('input');
    input.type = 'search';
    input.name = 'references_filter';
    input.className = 'refs-filter-bar__input';
    input.placeholder = `Filter all ${fnItems.length} references by author, year, venue, or license (e.g. Loihi, 2026, Frontiers, arXiv)...`;
    input.setAttribute('aria-label', 'Filter selected references');
    const status = document.createElement('span');
    status.className = 'refs-filter-bar__count';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    status.textContent = `${fnItems.length} references`;

    input.addEventListener('input', () => {
      const q = (input.value || '').trim().toLowerCase();
      let shown = 0;
      fnItems.forEach((li) => {
        const match = !q || li.textContent.toLowerCase().includes(q);
        li.hidden = !match;
        if (match) shown += 1;
      });
      status.textContent = q ? `Showing ${shown} of ${fnItems.length}` : `${fnItems.length} references`;
    });

    filterWrap.appendChild(input);
    filterWrap.appendChild(status);
    footnotesWrap.insertAdjacentElement('beforebegin', filterWrap);

    const asideSource = document.getElementById('apps-refs-aside-source');
    const asideStack = asideSource ? asideSource.firstElementChild : null;
    if (asideStack) {
      const refsNodes = collectSiblingsUntil(refsHeading, (el) => el.tagName === 'H2');
      const grid = document.createElement('div');
      grid.className = 'apps-refs-layout';

      const mainCol = document.createElement('div');
      mainCol.className = 'apps-refs-layout__main min-w-0';

      const sideCol = document.createElement('aside');
      sideCol.className = 'apps-refs-layout__aside min-w-0';
      sideCol.setAttribute('aria-label', 'Guide curation and community feedback');

      refsHeading.before(grid);
      mainCol.appendChild(refsHeading);
      refsNodes.forEach((n) => mainCol.appendChild(n));
      sideCol.appendChild(asideStack);
      asideSource.remove();

      grid.appendChild(mainCol);
      grid.appendChild(sideCol);
    }
  }

  const hasNativePopover = Object.hasOwn(HTMLElement.prototype, 'popover');
  const popover = document.createElement('div');
  popover.id = 'footnote-hovercard';
  popover.className = 'footnote-popover not-prose';
  popover.setAttribute('role', 'tooltip');
  if (hasNativePopover) {
    popover.setAttribute('popover', 'hint');
  } else {
    popover.hidden = true;
  }

  const header = document.createElement('div');
  header.className = 'footnote-popover__header';
  const badge = document.createElement('span');
  badge.className = 'footnote-popover__badge';
  const jumpLink = document.createElement('a');
  jumpLink.className = 'footnote-popover__jump';
  jumpLink.textContent = 'View in References ↓';
  header.appendChild(badge);
  header.appendChild(jumpLink);

  const body = document.createElement('div');
  body.className = 'footnote-popover__body';
  popover.appendChild(header);
  popover.appendChild(body);
  document.body.appendChild(popover);

  let hideTimer = null;
  let showTimer = null;
  let activeTrigger = null;

  const positionPopover = (trigger) => {
    const rect = trigger.getBoundingClientRect();
    const popW = Math.min(420, window.innerWidth - 24);
    popover.style.maxWidth = `${popW}px`;
    const popH = popover.offsetHeight || 120;
    const gap = 8;
    let top = rect.bottom + gap;
    if (top + popH > window.innerHeight - 12 && rect.top - popH - gap > 12) {
      top = rect.top - popH - gap;
    }
    let left = rect.left;
    if (left + popW > window.innerWidth - 12) {
      left = Math.max(12, window.innerWidth - popW - 12);
    }
    popover.style.top = `${Math.max(12, top)}px`;
    popover.style.left = `${Math.max(12, left)}px`;
  };

  const hidePopover = () => {
    clearTimeout(showTimer);
    clearTimeout(hideTimer);
    if (hasNativePopover) {
      try {
        if (popover.matches(':popover-open')) popover.hidePopover();
      } catch (e) {
        popover.hidden = true;
      }
    } else {
      popover.hidden = true;
    }
    activeTrigger = null;
  };

  const showPopover = (trigger) => {
    const href = trigger.getAttribute('href') || '';
    const fnId = href.replace(/^#/, '');
    const html = fnMap.get(fnId);
    if (!html) return;

    const num = trigger.textContent.trim();
    badge.textContent = `Reference [${num}]`;
    jumpLink.href = href;
    body.innerHTML = html;
    activeTrigger = trigger;

    if (hasNativePopover) {
      try {
        if (!popover.matches(':popover-open')) popover.showPopover();
      } catch (e) {
        popover.hidden = false;
      }
    } else {
      popover.hidden = false;
    }
    positionPopover(trigger);
  };

  const scheduleHide = () => {
    clearTimeout(showTimer);
    hideTimer = setTimeout(hidePopover, 180);
  };

  popover.addEventListener('mouseenter', () => clearTimeout(hideTimer));
  popover.addEventListener('mouseleave', scheduleHide);
  jumpLink.addEventListener('click', (e) => {
    const href = jumpLink.getAttribute('href');
    const target = getElementByHash(href);
    if (target) {
      e.preventDefault();
      hidePopover();
      smoothScrollTo(target, href);
      flashReferenceTarget(target);
    }
  });

  const triggers = Array.from(article.querySelectorAll('a[role="doc-noteref"]'));
  triggers.forEach((a) => {
    const href = a.getAttribute('href') || '';
    if (!fnMap.has(href.replace(/^#/, ''))) return;
    a.setAttribute('aria-describedby', 'footnote-hovercard');
    a.addEventListener('mouseenter', () => {
      clearTimeout(hideTimer);
      clearTimeout(showTimer);
      showTimer = setTimeout(() => showPopover(a), 140);
    });
    a.addEventListener('mouseleave', scheduleHide);
    a.addEventListener('focus', () => {
      clearTimeout(hideTimer);
      showPopover(a);
    });
    a.addEventListener('blur', scheduleHide);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeTrigger) {
      hidePopover();
    }
  });

  window.addEventListener('scroll', () => {
    if (activeTrigger) positionPopover(activeTrigger);
  }, { passive: true });
};

const initApplicationExplorer = () => {
  const article = document.getElementById('apps-guide-article');
  const framingApi = initFramingTabs(article);
  const verticalMap = initVerticalPanels(article);
  initClusterBar();
  initSubnavStickyAndSpy();
  initFootnotePopovers(article);

  const tableWrap = document.getElementById('app-explorer-table-wrap');
  const cardsWrap = document.getElementById('app-explorer-cards-wrap');
  const searchInput = document.getElementById('app-explorer-search');
  const countEl = document.getElementById('app-explorer-count');
  const resetBtn = document.getElementById('app-explorer-reset');
  const emptyEl = document.getElementById('app-explorer-empty');
  const maturityBtns = Array.from(document.querySelectorAll('.app-maturity-btn'));
  const clusterBtns = Array.from(document.querySelectorAll('.app-cluster-btn'));
  const substrateBtns = Array.from(document.querySelectorAll('.app-substrate-btn'));
  const viewBtns = Array.from(document.querySelectorAll('.app-view-btn'));
  const kpiBtns = Array.from(document.querySelectorAll('[data-kpi-action]'));

  if (!tableWrap) return;
  const rows = Array.from(tableWrap.querySelectorAll('tbody tr'));
  if (!rows.length) return;

  const totalCount = rows.length;
  const params = new URLSearchParams(window.location.search);
  let activeMaturity = params.get('maturity') || 'all';
  let activeCluster = params.get('cluster') || 'all';
  let activeSubstrate = params.get('substrate') || 'all';
  let searchQuery = params.get('q') || '';
  const explicitViewParam = params.get('view');
  let activeView = explicitViewParam === 'table' ? 'table' : 'cards';

  const rowData = rows.map((row) => {
    const numCell = row.cells[0];
    const titleCell = row.cells[1];
    const clusterCell = row.cells[2];
    const maturityCell = row.cells[3];
    const matureCell = row.cells[4];
    const frontierCell = row.cells[5];

    const numText = numCell ? numCell.textContent.trim() : '';
    if (numCell && numText) {
      numCell.innerHTML = `<span class="app-explorer__row-num">${numText.padStart(2, '0')}</span>`;
    }

    const linkEl = titleCell ? titleCell.querySelector('a[href^="#"]') : null;
    const href = linkEl ? linkEl.getAttribute('href') : '#summary-table';
    const targetId = href.replace(/^#/, '');
    const titleText = titleCell ? titleCell.textContent.trim() : '';
    const clusterText = clusterCell ? clusterCell.textContent.trim() : '';
    const maturityEl = row.querySelector('[data-maturity-group]');
    const maturityAttr = maturityEl ? (maturityEl.getAttribute('data-maturity-group') || '') : '';
    const maturityTokens = decodeURIComponent(maturityAttr).split(/[\s,]+/).filter(Boolean);
    const maturityClone = maturityCell && maturityCell.firstElementChild ? maturityCell.firstElementChild.cloneNode(true) : null;
    const maturePlain = matureCell ? matureCell.textContent.trim() : '';
    const verticalInfo = verticalMap.get(targetId);
    const substrateText = `${row.textContent} ${verticalInfo ? verticalInfo.metaText : ''}`;
    const substrateTokens = classifySubstrates(substrateText);
    const searchable = `${row.textContent} ${verticalInfo ? verticalInfo.metaText : ''}`.toLowerCase();

    row.classList.add('app-explorer__row');
    row.addEventListener('click', (e) => {
      if (e.target.closest('a, button, [data-glossary-term]')) return;
      const target = getElementByHash(href);
      if (target) smoothScrollTo(target, href);
    });

    let card = null;
    if (cardsWrap) {
      card = document.createElement('a');
      card.href = href;
      card.className = 'app-explorer-card !no-underline';
      const top = document.createElement('div');
      top.className = 'app-explorer-card__top';
      const numBadge = document.createElement('span');
      numBadge.className = 'app-explorer-card__num';
      numBadge.textContent = numText.padStart(2, '0');
      top.appendChild(numBadge);
      if (maturityClone) {
        top.appendChild(maturityClone.cloneNode(true));
      }

      const heading = document.createElement('p');
      heading.className = 'app-explorer-card__title';
      heading.textContent = titleText;

      const clusterBadge = document.createElement('p');
      clusterBadge.className = 'app-explorer-card__cluster';
      clusterBadge.textContent = clusterText;

      const body = document.createElement('div');
      body.className = 'app-explorer-card__details';
      if (matureCell) {
        const p1 = document.createElement('p');
        p1.innerHTML = `<strong>Most mature:</strong> ${matureCell.innerHTML}`;
        body.appendChild(p1);
      }
      if (frontierCell) {
        const p2 = document.createElement('p');
        p2.innerHTML = `<strong>Frontiers:</strong> ${frontierCell.innerHTML}`;
        body.appendChild(p2);
      }

      card.appendChild(top);
      card.appendChild(heading);
      card.appendChild(clusterBadge);
      card.appendChild(body);
      cardsWrap.appendChild(card);
    }

    return {
      row,
      card,
      numText,
      href,
      targetId,
      titleText,
      clusterText,
      maturityTokens,
      maturityClone,
      maturePlain,
      substrateTokens,
      searchable,
    };
  });

  initQuickMatrixDialog(rowData, verticalMap);

  const setActiveButton = (buttons, attrName, value) => {
    buttons.forEach((btn) => {
      const isMatch = btn.getAttribute(attrName) === value;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });
  };

  const syncUrl = () => {
    const next = new URLSearchParams();
    if (activeMaturity !== 'all') next.set('maturity', activeMaturity);
    if (activeCluster !== 'all') next.set('cluster', activeCluster);
    if (activeSubstrate !== 'all') next.set('substrate', activeSubstrate);
    if (searchQuery.trim()) next.set('q', searchQuery.trim());
    if (activeView === 'table') next.set('view', 'table');
    const qs = next.toString();
    const targetUrl = `${window.location.pathname}${qs ? `?${qs}` : ''}${window.location.hash}`;
    history.replaceState(null, null, targetUrl);
  };

  const applyView = () => {
    const isCards = activeView === 'cards' && Boolean(cardsWrap);
    tableWrap.hidden = isCards;
    if (cardsWrap) cardsWrap.hidden = !isCards;
    setActiveButton(viewBtns, 'data-view-mode', isCards ? 'cards' : 'table');
  };

  const applyFilters = (shouldSync = true) => {
    const q = searchQuery.trim().toLowerCase();
    let visible = 0;

    rowData.forEach((item) => {
      const matchMaturity = activeMaturity === 'all' || item.maturityTokens.includes(activeMaturity);
      const matchCluster = activeCluster === 'all' || item.clusterText === activeCluster;
      const matchSubstrate = activeSubstrate === 'all' || item.substrateTokens.includes(activeSubstrate);
      const matchQuery = !q || item.searchable.includes(q);
      const show = matchMaturity && matchCluster && matchSubstrate && matchQuery;
      item.row.hidden = !show;
      if (item.card) item.card.hidden = !show;
      if (show) visible += 1;
    });

    const isFiltered = activeMaturity !== 'all' || activeCluster !== 'all' || activeSubstrate !== 'all' || q.length > 0;
    if (countEl) {
      countEl.textContent = isFiltered
        ? `Showing ${visible} of ${totalCount} application verticals`
        : `Showing all ${totalCount} application verticals · Click any vertical to jump to its deep dive`;
    }
    if (emptyEl) emptyEl.classList.toggle('hidden', visible > 0);
    if (resetBtn) resetBtn.classList.toggle('hidden', !isFiltered);
    if (shouldSync) syncUrl();
  };

  const resetFilters = () => {
    activeMaturity = 'all';
    activeCluster = 'all';
    activeSubstrate = 'all';
    searchQuery = '';
    if (searchInput) searchInput.value = '';
    setActiveButton(maturityBtns, 'data-filter-maturity', 'all');
    setActiveButton(clusterBtns, 'data-filter-cluster', 'all');
    setActiveButton(substrateBtns, 'data-filter-substrate', 'all');
    applyFilters();
  };

  if (searchInput && searchQuery) searchInput.value = searchQuery;
  setActiveButton(maturityBtns, 'data-filter-maturity', activeMaturity);
  setActiveButton(clusterBtns, 'data-filter-cluster', activeCluster);
  setActiveButton(substrateBtns, 'data-filter-substrate', activeSubstrate);

  maturityBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-filter-maturity') || 'all';
      activeMaturity = activeMaturity === val && val !== 'all' ? 'all' : val;
      setActiveButton(maturityBtns, 'data-filter-maturity', activeMaturity);
      applyFilters();
    });
  });

  clusterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-filter-cluster') || 'all';
      activeCluster = activeCluster === val && val !== 'all' ? 'all' : val;
      setActiveButton(clusterBtns, 'data-filter-cluster', activeCluster);
      applyFilters();
    });
  });

  substrateBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.getAttribute('data-filter-substrate') || 'all';
      activeSubstrate = activeSubstrate === val && val !== 'all' ? 'all' : val;
      setActiveButton(substrateBtns, 'data-filter-substrate', activeSubstrate);
      applyFilters();
    });
  });

  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeView = btn.getAttribute('data-view-mode') || 'cards';
      applyView();
      syncUrl();
    });
  });

  kpiBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-kpi-action') || '';
      if (action.startsWith('tab:')) {
        const tabIdx = parseInt(action.split(':')[1] || '0', 10);
        if (framingApi && Number.isFinite(tabIdx)) {
          framingApi.selectTab(tabIdx, false);
          smoothScrollTo(framingApi.heading, '#how-to-read');
        }
        return;
      }
      if (action === 'reset') {
        resetFilters();
      } else if (action.startsWith('maturity:')) {
        activeMaturity = action.split(':')[1] || 'all';
        activeCluster = 'all';
        activeSubstrate = 'all';
        setActiveButton(maturityBtns, 'data-filter-maturity', activeMaturity);
        setActiveButton(clusterBtns, 'data-filter-cluster', 'all');
        setActiveButton(substrateBtns, 'data-filter-substrate', 'all');
        applyFilters();
      }
      const target = findById(article, 'summary-table');
      if (target) smoothScrollTo(target, '#summary-table');
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      applyFilters();
    });
  }

  if (resetBtn) resetBtn.addEventListener('click', resetFilters);

  const wireSmoothHashLinks = (container) => {
    if (!container) return;
    container.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      const target = getElementByHash(href);
      if (!target) return;
      e.preventDefault();
      if (link.matches('a[role="doc-noteref"]')) {
        const pop = document.getElementById('footnote-hovercard');
        if (pop) {
          if (Object.hasOwn(HTMLElement.prototype, 'popover')) {
            try {
              if (pop.matches(':popover-open')) pop.hidePopover();
            } catch (err) {
              pop.hidden = true;
            }
          } else {
            pop.hidden = true;
          }
        }
      }
      smoothScrollTo(target, href);
      if (href.startsWith('#fn:') || href.startsWith('#fnref:')) {
        flashReferenceTarget(target);
      }
    });
  };

  wireSmoothHashLinks(document.querySelector('.apps-command-header'));
  wireSmoothHashLinks(article);

  if (window.location.hash && (window.location.hash.startsWith('#fn:') || window.location.hash.startsWith('#fnref:'))) {
    const hashTarget = getElementByHash(window.location.hash);
    if (hashTarget) {
      requestAnimationFrame(() => {
        smoothScrollTo(hashTarget, window.location.hash);
        flashReferenceTarget(hashTarget);
      });
    }
  }

  applyView();
  applyFilters(false);
};

onReady(initApplicationExplorer);
