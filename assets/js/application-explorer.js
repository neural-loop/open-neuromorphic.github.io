import { onReady, getElementByHash } from './ui-core.js';

const initApplicationExplorer = () => {
  const tableWrap = document.getElementById('app-explorer-table-wrap');
  const searchInput = document.getElementById('app-explorer-search');
  const countEl = document.getElementById('app-explorer-count');
  const resetBtn = document.getElementById('app-explorer-reset');
  const emptyEl = document.getElementById('app-explorer-empty');
  const maturityBtns = Array.from(document.querySelectorAll('.app-maturity-btn'));
  const clusterBtns = Array.from(document.querySelectorAll('.app-cluster-btn'));

  if (!tableWrap) return;
  const rows = Array.from(tableWrap.querySelectorAll('tbody tr'));
  if (!rows.length) return;

  const totalCount = rows.length;
  let activeMaturity = 'all';
  let activeCluster = 'all';
  let searchQuery = '';

  const rowData = rows.map((row) => {
    const clusterCell = row.cells[2];
    const clusterText = clusterCell ? clusterCell.textContent.trim() : '';
    const maturityEl = row.querySelector('[data-maturity-group]');
    const maturityAttr = maturityEl ? (maturityEl.getAttribute('data-maturity-group') || '') : '';
    const maturityTokens = maturityAttr.split(/\s+/).filter(Boolean);
    const searchable = row.textContent.toLowerCase();
    return { row, clusterText, maturityTokens, searchable };
  });

  const setActiveButton = (buttons, attrName, value) => {
    buttons.forEach((btn) => {
      const isMatch = btn.getAttribute(attrName) === value;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });
  };

  const applyFilters = () => {
    const q = searchQuery.trim().toLowerCase();
    let visible = 0;

    rowData.forEach((item) => {
      const matchMaturity = activeMaturity === 'all' || item.maturityTokens.includes(activeMaturity);
      const matchCluster = activeCluster === 'all' || item.clusterText === activeCluster;
      const matchQuery = !q || item.searchable.includes(q);
      const show = matchMaturity && matchCluster && matchQuery;
      item.row.hidden = !show;
      if (show) visible += 1;
    });

    const isFiltered = activeMaturity !== 'all' || activeCluster !== 'all' || q.length > 0;
    if (countEl) {
      countEl.textContent = isFiltered
        ? `Showing ${visible} of ${totalCount} application verticals`
        : `Showing all ${totalCount} application verticals`;
    }
    if (emptyEl) {
      emptyEl.classList.toggle('hidden', visible > 0);
    }
    if (resetBtn) {
      resetBtn.classList.toggle('hidden', !isFiltered);
    }
  };

  const resetFilters = () => {
    activeMaturity = 'all';
    activeCluster = 'all';
    searchQuery = '';
    if (searchInput) searchInput.value = '';
    setActiveButton(maturityBtns, 'data-filter-maturity', 'all');
    setActiveButton(clusterBtns, 'data-filter-cluster', 'all');
    applyFilters();
  };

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

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      applyFilters();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', resetFilters);
  }

  tableWrap.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    const target = getElementByHash(href);
    if (!target) return;
    e.preventDefault();
    const headerEl = document.querySelector('header');
    const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 80;
    const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 20;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
    history.pushState(null, null, href);
  });

  applyFilters();
};

onReady(initApplicationExplorer);
