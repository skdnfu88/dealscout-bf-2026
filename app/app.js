import { DEALS, CATEGORIES, STORES, SIGNALS } from './deals.js';

const money = (n) => '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const since = (iso) => {
  const t = Date.now() - new Date(iso).getTime();
  const h = Math.floor(t / 3600_000);
  if (h < 1) return 'just now';
  if (h < 24) return h + 'h ago';
  return Math.floor(h / 24) + 'd ago';
};

const state = {
  q: '', category: '', store: '', signal: '', minDiscount: 0, sort: 'discount-desc',
};

function compare(a, b) {
  switch (state.sort) {
    case 'discount-desc': return b.discountPct - a.discountPct;
    case 'discount-asc':  return a.discountPct - b.discountPct;
    case 'price-asc':     return a.price - b.price;
    case 'price-desc':    return b.price - a.price;
    case 'recent':        return new Date(b.checkedAt) - new Date(a.checkedAt);
    case 'signal':
      const order = { 'new-low': 0, strong: 1, routine: 2, inflated: 3 };
      return order[a.signal] - order[b.signal] || b.discountPct - a.discountPct;
  }
  return 0;
}

function filtered() {
  const q = state.q.trim().toLowerCase();
  return DEALS.filter(d => {
    if (state.category && d.category !== state.category) return false;
    if (state.store    && d.store    !== state.store) return false;
    if (state.signal   && d.signal   !== state.signal) return false;
    if (d.discountPct < state.minDiscount) return false;
    if (q && !(d.title + ' ' + d.brand + ' ' + d.store).toLowerCase().includes(q)) return false;
    return true;
  }).sort(compare);
}

function signalMeta(key) { return SIGNALS.find(s => s.key === key) || SIGNALS[2]; }

function renderCards(list) {
  if (!list.length) return `<div class="empty">No deals match. Try widening the filters.</div>`;
  return list.map(d => {
    const sig = signalMeta(d.signal);
    return `<article class="deal">
      <div class="deal-top">
        <span class="deal-cat">${esc(d.category)}</span>
        <span class="deal-store">${esc(d.store)}</span>
      </div>
      <div>
        <h3 class="deal-title">${esc(d.title)}</h3>
        <div class="deal-brand">${esc(d.brand)}</div>
      </div>
      <div class="deal-prices">
        <span class="deal-price">${money(d.price)}</span>
        <span class="deal-was">${money(d.was)}</span>
        <span class="deal-off">-${d.discountPct}%</span>
      </div>
      <div class="deal-signal ${esc(d.signal)}">
        <div>
          <span class="sig-label">${sig.label}:</span>
          <span class="sig-why">${esc(d.signalWhy)}</span>
        </div>
      </div>
      <a class="deal-cta" href="${esc(d.url)}" target="_blank" rel="noopener noreferrer">Go to ${esc(d.store)} →</a>
      <div class="deal-meta">
        <span>checked ${since(d.checkedAt)}</span>
        <span title="${esc(d.source)}">via ${esc(d.source.split(' ').slice(0, 3).join(' '))}…</span>
      </div>
    </article>`;
  }).join('');
}

function headerStats() {
  const total = DEALS.length;
  const avg = Math.round(DEALS.reduce((s, d) => s + d.discountPct, 0) / total);
  const newLows = DEALS.filter(d => d.signal === 'new-low').length;
  const saved = DEALS.reduce((s, d) => s + (d.was - d.price), 0);
  return `
    <div class="header-stat"><strong>${total}</strong>deals checked</div>
    <div class="header-stat acc"><strong>${avg}%</strong>avg discount</div>
    <div class="header-stat"><strong>${newLows}</strong>flagged "new low"</div>
    <div class="header-stat"><strong>${money(saved)}</strong>off list, combined</div>
    <div class="header-stat"><strong>${new Set(DEALS.map(d => d.store)).size}</strong>stores</div>
  `;
}

function renderSignalChips() {
  const all = { key: '', label: `All signals`, color: '#8b95a7' };
  return [all, ...SIGNALS].map(s => `
    <span class="chip clickable ${state.signal === s.key ? 'active' : ''}" data-sig="${esc(s.key)}">
      <span class="dot" style="background:${s.color}"></span>${esc(s.label)}
    </span>
  `).join('');
}

function render() {
  document.getElementById('header-stats').innerHTML = headerStats();
  document.getElementById('signal-chips').innerHTML = renderSignalChips();
  const list = filtered();
  document.getElementById('result-count').innerHTML = `<strong>${list.length}</strong> of ${DEALS.length} deals`;
  document.getElementById('deals').innerHTML = renderCards(list);
}

function selectOptions(items, current) {
  return ['<option value="">All</option>', ...items.map(x => `<option value="${esc(x)}" ${current === x ? 'selected' : ''}>${esc(x)}</option>`)].join('');
}

function mount() {
  document.getElementById('cat').innerHTML = selectOptions(CATEGORIES, state.category);
  document.getElementById('store').innerHTML = selectOptions(STORES, state.store);
  document.getElementById('min-disc').innerHTML = [0, 20, 30, 40, 50, 60].map(v => `<option value="${v}">${v === 0 ? 'Any' : v + '% +'}</option>`).join('');

  document.getElementById('q').addEventListener('input', e => { state.q = e.target.value; render(); });
  document.getElementById('cat').addEventListener('change', e => { state.category = e.target.value; render(); });
  document.getElementById('store').addEventListener('change', e => { state.store = e.target.value; render(); });
  document.getElementById('min-disc').addEventListener('change', e => { state.minDiscount = +e.target.value; render(); });
  document.getElementById('sort').addEventListener('change', e => { state.sort = e.target.value; render(); });

  document.getElementById('signal-chips').addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    state.signal = chip.dataset.sig === state.signal ? '' : chip.dataset.sig;
    render();
  });

  render();
}

document.addEventListener('DOMContentLoaded', mount);
