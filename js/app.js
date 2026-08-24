/* ServiceOps clone — app shell, router and page renderers */

/* ----- generic UI icons (chrome bits not in the FA module set) -----------
   Each carries width/height="16" as a default; CSS rules override per-context.
   (Presentation attributes have lowest priority, so author CSS always wins.) */
const S = 'width="16" height="16"';
const UI = {
  chevDown:  `<svg ${S} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>`,
  chevRight: `<svg ${S} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>`,
  chevLeft:  `<svg ${S} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 6l-6 6 6 6"/></svg>`,
  refresh:   `<svg ${S} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 4v6h-6"/><path d="M1 20v-6h6"/><path d="M3.5 9a9 9 0 0114.85-3.36L23 10M1 14l4.65 4.36A9 9 0 0020.5 15"/></svg>`,
  filter:    `<svg ${S} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>`,
  download:  `<svg ${S} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  exportf:   `<svg ${S} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>`,
  kebab:     `<svg ${S} viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>`,
  info:      `<svg ${S} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
  clock:     `<svg ${S} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  search:    `<svg ${S} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  folder:    `<svg ${S} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>`,
  trash:     `<svg ${S} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>`,
  pin:       `<svg ${S} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="17" x2="12" y2="22"/><path d="M5 17h14l-1.5-9H6.5L5 17z"/><path d="M9 8V3h6v5"/></svg>`,
  hamburger: `<svg ${S} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
  columns:   `<svg ${S} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>`,
  skipFirst: `<svg ${S} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="11 17 6 12 11 7"/><polyline points="18 17 13 12 18 7"/></svg>`,
  skipLast:  `<svg ${S} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="13 17 18 12 13 7"/><polyline points="6 17 11 12 6 7"/></svg>`,
  plusBox:   `<svg ${S} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
};
const icon = (name) => (typeof ICONS !== 'undefined' && ICONS[name]) || '';

/* --------------------------------------------------------------- state ---- */
const State = { dashboard: 'Vulnerability Dashboard', reqPage: 1, reportCat: 'Request', approvalTab: 'Pending', epTab: 'vulnerabilities' };

/* ------------------------------------------------------------- helpers ---- */
function routeToKey(hash) {
  if (hash.indexOf('#/bom') === 0) return 'bom';
  if (hash.indexOf('#/asset') === 0) return 'asset';
  if (hash.indexOf('#/vulnerability') === 0 || hash.indexOf('#/computer') === 0) return 'vulnerability';
  if (hash.indexOf('#/patch') === 0) return 'patch';
  if (hash.indexOf('#/deployment') === 0) return 'deployment';
  const map = {
    '#/dashboard': 'dashboard', '#/t/request': 'request', '#/t/problem': 'problem',
    '#/t/change': 'change', '#/t/release': 'release', '#/cmdb/cmdb': 'cmdb',
    '#/project': 'project', '#/knowledge': 'knowledge', '#/reports': 'reports',
    '#/my-approval': 'approval', '#/my-tasks': 'tasks',
  };
  return map[hash] || null;
}

function closeMenus() { document.querySelectorAll('.menu, .toast').forEach(m => m.remove()); }
document.addEventListener('click', (e) => {
  // close open menus on an outside click — but NOT toasts (a toast triggered by
  // this very click would otherwise be removed on the same event's bubble).
  if (!e.target.closest('.menu') && !e.target.closest('[data-menu-trigger]')) {
    document.querySelectorAll('.menu').forEach(m => m.remove());
  }
});

function toast(title, body) {
  closeMenus();
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<div style="width:18px">${UI.info}</div><div><div class="t-title">${title}</div><div>${body || ''}</div></div><button class="t-close">&times;</button>`;
  document.body.appendChild(t);
  t.querySelector('.t-close').onclick = () => t.remove();
  setTimeout(() => t.remove(), 4200);
}

/* --------------------------------------------------------------- shell ---- */
function renderShell() {
  const railItems = NAV.map(n => {
    const newDot = n.isNew ? '<span class="rail-new"></span>' : '';
    if (n.flyout) {
      const links = `<div class="rf-title">${n.label}${n.isNew ? ' <span class="rf-new">New</span>' : ''}</div>` +
        n.flyout.map(f => `<a class="rf-link" href="${f.route}">${f.label}</a>`).join('');
      return `<div class="rail-wrap">
        <a class="rail-item" data-key="${n.key}" href="${n.route}" title="${n.label}">${icon(n.icon)}${newDot}</a>
        <div class="rail-flyout">${links}</div>
      </div>`;
    }
    return `<a class="rail-item" data-key="${n.key}" href="${n.route}" title="${n.label}">${icon(n.icon)}<span class="tip">${n.label}</span></a>`;
  }).join('');

  document.getElementById('root').innerHTML = `
    <div class="app">
      <header class="header">
        <button class="hamburger" title="Menu">${UI.hamburger}</button>
        <img class="brand-logo" src="assets/logo.png" alt="motadata"/>
        <div class="header-spacer"></div>
        <div class="header-actions">
          <button class="icon-btn create" data-act="create" title="Create">${icon('plus')}</button>
          <button class="icon-btn" data-act="calendar" title="Calendar">${icon('calendar')}</button>
          <button class="icon-btn" data-act="bell" title="Notifications">${icon('bell')}</button>
          <button class="icon-btn" data-act="history" title="History">${icon('history')}</button>
          <button class="icon-btn" data-act="admin" title="Admin">${icon('cog')}</button>
          <button class="icon-btn" data-act="keyboard" title="Shortcuts">${icon('keyboard')}</button>
          <div class="avatar" title="${USER.name} (${USER.login})">${USER.initials}</div>
        </div>
      </header>
      <nav class="rail">${railItems}</nav>
      <main class="main" id="view"></main>
    </div>`;

  // header actions
  document.querySelector('[data-act="calendar"]').onclick = () => location.hash = '#/calendar';
  document.querySelector('[data-act="admin"]').onclick = () => location.hash = '#/admin';
  document.querySelector('[data-act="bell"]').onclick = () => toast('Notifications', 'You have no new notifications.');
  document.querySelector('[data-act="history"]').onclick = () => toast('History', 'No recently viewed items.');
  document.querySelector('[data-act="keyboard"]').onclick = () => toast('Keyboard Shortcuts', 'Press ? to view shortcuts.');
  document.querySelector('.hamburger').onclick = () => document.querySelector('.app').classList.toggle('rail-collapsed');
  document.querySelector('[data-act="create"]').onclick = (e) => {
    e.stopPropagation(); closeMenus();
    const btn = e.currentTarget; const r = btn.getBoundingClientRect();
    const m = document.createElement('div'); m.className = 'menu';
    m.style.top = (r.bottom + 6) + 'px'; m.style.right = '16px'; m.style.minWidth = '200px';
    m.innerHTML = ['New Request','New Problem','New Change','New Release','New Project','New Asset']
      .map(x => `<div class="menu-item">${x}</div>`).join('');
    document.body.appendChild(m);
    m.querySelectorAll('.menu-item').forEach(it => it.onclick = () => { toast('Create', it.textContent + ' — form would open here.'); });
  };
}

function setActiveRail(key) {
  document.querySelectorAll('.rail-item').forEach(a => a.classList.toggle('active', a.dataset.key === key));
}

/* ----------------------------------------------------------- charts ------- */
function pieSVG(data) {
  const W = 330, H = 250, cx = W / 2, cy = H / 2, r = 70;
  const total = data.reduce((s, d) => s + d.value, 0);
  let ang = -Math.PI / 2;
  const slices = [], labels = [];
  const active = data.filter(d => d.value > 0);
  active.forEach((d) => {
    const frac = d.value / total;
    const a2 = ang + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(ang), y1 = cy + r * Math.sin(ang);
    const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    if (active.length === 1) {
      slices.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${d.color}"/>`);
    } else {
      slices.push(`<path d="M${cx} ${cy} L${x1.toFixed(2)} ${y1.toFixed(2)} A${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${d.color}"/>`);
    }
    // leader line + outside label
    const mid = (ang + a2) / 2;
    const right = Math.cos(mid) >= 0;
    const lx = cx + r * Math.cos(mid), ly = cy + r * Math.sin(mid);
    const ex = cx + (r + 16) * Math.cos(mid), ey = cy + (r + 16) * Math.sin(mid);
    const hx = ex + (right ? 14 : -14);
    const tx = hx + (right ? 3 : -3);
    const pct = (frac * 100).toFixed(1);
    if (frac > 0.015) {
      labels.push(`<polyline points="${lx.toFixed(1)},${ly.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)} ${hx.toFixed(1)},${ey.toFixed(1)}" fill="none" stroke="#c5d0dd" stroke-width="1"/>`);
      labels.push(`<text x="${tx.toFixed(1)}" y="${(ey + 3).toFixed(1)}" font-size="9" fill="#7b8fa5" text-anchor="${right ? 'start' : 'end'}">${d.name}: ${d.value} (${pct}%)</text>`);
    }
    ang = a2;
  });
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" preserveAspectRatio="xMidYMid meet" style="max-width:330px;overflow:visible">${slices.join('')}${labels.join('')}</svg>`;
}

function legend(data) {
  return `<div class="legend">${data.map(d => `<span class="legend-item"><span class="legend-swatch" style="background:${d.color}"></span>${d.name}</span>`).join('')}</div>`;
}

/* ----------------------------------------------------------- PAGES --------- */
const Pages = {};

Pages.dashboard = (view) => {
  const isVuln = State.dashboard.toLowerCase().includes('vulnerability');
  view.innerHTML = `
    <div class="page">
      <div class="page-head">
        <span class="page-title">Dashboard</span>
        <button class="dd-trigger" data-menu-trigger="dash">${State.dashboard} <span class="chev">${UI.chevDown}</span></button>
        <div class="spacer"></div>
        <span class="muted" style="margin-right:8px">${DATE_RANGE}</span>
        <button class="btn-icon-sq" title="Filter">${UI.filter}</button>
        <button class="btn-icon-sq" title="Refresh">${UI.refresh}</button>
        <button class="btn btn-primary" style="margin:0 4px">Manage Dashboard</button>
        <button class="btn-icon-sq" title="Download">${UI.download}</button>
        <button class="btn-icon-sq" title="Export">${UI.exportf}</button>
        <button class="btn-icon-sq" title="More">${UI.kebab}</button>
      </div>
      <div class="trial-banner">${UI.info}<span>Your trial will expire in 23 days.</span><button class="close">&times;</button></div>
      <div class="dash-body">${isVuln ? vulnDashboard() : otherDashboard()}</div>
    </div>`;

  view.querySelector('.trial-banner .close').onclick = (e) => e.currentTarget.closest('.trial-banner').remove();
  view.querySelector('[data-menu-trigger="dash"]').onclick = (e) => {
    e.stopPropagation(); closeMenus();
    const r = e.currentTarget.getBoundingClientRect();
    const m = document.createElement('div'); m.className = 'menu';
    m.style.top = (r.bottom + 6) + 'px'; m.style.left = r.left + 'px';
    const seen = new Set();
    const list = DASHBOARDS.filter(d => { if (seen.has(d)) return false; seen.add(d); return true; });
    m.innerHTML = `<input class="search" placeholder="Search"/>` + list.map(d =>
      `<div class="menu-item ${d === State.dashboard ? 'active' : ''}" data-d="${d}">${d}<span class="pin">${UI.pin}</span></div>`).join('');
    document.body.appendChild(m);
    m.querySelector('.search').onclick = (ev) => ev.stopPropagation();
    m.querySelector('.search').oninput = (ev) => {
      const q = ev.target.value.toLowerCase();
      m.querySelectorAll('.menu-item').forEach(it => it.style.display = it.dataset.d.toLowerCase().includes(q) ? '' : 'none');
    };
    m.querySelectorAll('.menu-item').forEach(it => it.onclick = () => { State.dashboard = it.dataset.d; closeMenus(); Pages.dashboard(view); });
  };
};

function vulnDashboard() {
  const kpis = KPIS.map(k => `
    <div class="kpi-card">
      <div class="tools">${UI.refresh}${UI.info}</div>
      <div class="kpi-value">${k.value}</div>
      <div class="kpi-label">${k.label}</div>
    </div>`).join('');
  return `
    <div class="kpi-grid">${kpis}</div>
    <div class="widget-grid">
      <div class="widget">
        <div class="widget-head"><span class="widget-title">Severity Wise Active Vulnerabilities</span><span class="tools">${UI.refresh}${UI.info}</span></div>
        <div class="chart-wrap">${pieSVG(SEVERITY)}</div>
        ${legend(SEVERITY)}
      </div>
      <div class="widget">
        <div class="widget-head"><span class="widget-title">Weekly Vulnerability Detection Report</span><span class="tools">${UI.refresh}${UI.info}</span></div>
        <div class="chart-wrap"><div class="no-data">${UI.info} No Data Found</div></div>
      </div>
      <div class="widget">
        <div class="widget-head"><span class="widget-title">Fixable vs Non-Fixable Vulnerabilities</span><span class="tools">${UI.refresh}${UI.info}</span></div>
        <div class="chart-wrap">${pieSVG(FIXABLE)}</div>
        ${legend(FIXABLE)}
      </div>
    </div>`;
}

function otherDashboard() {
  const d = (typeof DASH_DATA !== 'undefined') && DASH_DATA[State.dashboard];
  if (!d) return `<div class="widget" style="min-height:420px"><div class="chart-wrap"><div class="no-data">${UI.info} No widgets configured for ${State.dashboard}.</div></div></div>`;
  const kpis = d.kpis.map(k => `
    <div class="kpi-card"><div class="tools">${UI.refresh}${UI.info}</div><div class="kpi-value">${k.value}</div><div class="kpi-label">${k.label}</div></div>`).join('');
  const charts = d.charts.map(c => `
    <div class="widget">
      <div class="widget-head"><span class="widget-title">${c.title}</span><span class="tools">${UI.refresh}${UI.info}</span></div>
      <div class="chart-wrap">${c.type === 'pie' ? pieSVG(c.data) : barSVG(c.data)}</div>
      ${c.type === 'pie' ? legend(c.data) : ''}
    </div>`).join('');
  return `<div class="kpi-grid">${kpis}</div><div class="widget-grid">${charts}</div>`;
}

/* ---- horizontal bar chart (for the Asset dashboard) ---- */
function barSVG(data) {
  const sum = data.reduce((s, d) => s + d.value, 0) || 1;
  const max = Math.max(...data.map(d => d.value), 1);
  const rowH = 40, W = 560, labelW = 130, barMax = 300, H = data.length * rowH + 20;
  const rows = data.map((d, i) => {
    const y = i * rowH + 24, w = Math.max(d.value > 0 ? 3 : 0, (d.value / max) * barMax);
    const pct = ((d.value / sum) * 100).toFixed(1);
    return `<text x="${labelW - 8}" y="${y + 4}" font-size="11" fill="#7b8fa5" text-anchor="end">${d.name}</text>
      <rect x="${labelW}" y="${y - 10}" width="${w}" height="20" rx="2" fill="var(--brand)"/>
      ${d.value > 0 ? `<text x="${labelW + w + 8}" y="${y + 4}" font-size="11" fill="#364658">${d.value} (${pct}%)</text>` : ''}`;
  }).join('');
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:${W}px">${rows}</svg>`;
}

/* ---- generic list view (entity-aware pagination + clickable rows) ---- */
function listView(view, opts) {
  const { title, filterLabel, chip, columns, rows, renderRow, total, paginate,
    entity = 'Requests', page = 1, onPage, createLabel } = opts;
  const head = columns.map(c => `<th>${c}<span class="sort">▲▼</span></th>`).join('');
  const body = rows.length
    ? rows.map(renderRow).join('')
    : `<tr><td colspan="${columns.length}"><div class="empty">${UI.info} No Data Found</div></td></tr>`;
  view.innerHTML = `
    <div class="page white">
      <div class="page-head">
        <span class="page-title">${title}</span>
        ${filterLabel ? `<button class="dd-trigger" style="font-size:13px">${filterLabel} <span class="chev">${UI.chevDown}</span></button>` : ''}
        <div class="spacer"></div>
        ${createLabel ? `<button class="btn btn-primary" style="margin-right:6px">${createLabel}</button>` : ''}
        <button class="btn-icon-sq" title="Refresh">${UI.refresh}</button>
        <button class="btn-icon-sq" title="Columns">${UI.columns}</button>
        <button class="btn-icon-sq" title="More">${UI.kebab}</button>
      </div>
      <div class="filter-bar">
        <span class="chip"><span class="star">★</span>${chip}<span class="x">×</span></span>
        <input class="search-inline" placeholder="Select field or enter a keyword to search..."/>
      </div>
      <div class="tbl-wrap"><table class="list"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>
      ${paginate ? paginationBar(total, entity, page) : ''}
    </div>`;
  // clickable rows (navigation)
  view.querySelectorAll('tr[data-nav]').forEach(tr => tr.onclick = () => { location.hash = tr.dataset.nav; });
  if (paginate) wirePagination(view, total, page, onPage);
}

function paginationBar(total, entity, cur) {
  const per = 25, pages = Math.max(1, Math.ceil(total / per));
  let btns = '';
  for (let p = 1; p <= Math.min(pages, 8); p++) btns += `<button class="pg-btn ${p === cur ? 'active' : ''}" data-pg="${p}">${p}</button>`;
  if (pages > 8) btns += `<span style="padding:0 6px;color:var(--text-3)">…</span><button class="pg-btn" data-pg="${pages}">${pages}</button>`;
  const from = total ? (cur - 1) * per + 1 : 0, to = Math.min(cur * per, total);
  return `
    <div class="pagination">
      <button class="pg-btn" data-pg="first" ${cur === 1 ? 'disabled' : ''}>${UI.skipFirst}</button>
      <button class="pg-btn" data-pg="prev" ${cur === 1 ? 'disabled' : ''}>${UI.chevLeft}</button>
      ${btns}
      <button class="pg-btn" data-pg="next" ${cur === pages ? 'disabled' : ''}>${UI.chevRight}</button>
      <button class="pg-btn" data-pg="last" ${cur === pages ? 'disabled' : ''}>${UI.skipLast}</button>
      <select class="pg-select"><option>25</option><option>50</option><option>100</option></select>
      <span>Items Per Page</span>
      <span class="pg-right">Showing ${from}-${to} of ${total} ${entity}</span>
    </div>`;
}
function wirePagination(view, total, cur, onPage) {
  if (!onPage) return;                                  // cosmetic paging for sampled lists
  const pages = Math.max(1, Math.ceil(total / 25));
  view.querySelectorAll('[data-pg]').forEach(b => b.onclick = () => {
    const v = b.dataset.pg;
    let p = cur;
    if (v === 'first') p = 1; else if (v === 'prev') p = Math.max(1, cur - 1);
    else if (v === 'next') p = Math.min(pages, cur + 1); else if (v === 'last') p = pages;
    else p = +v;
    onPage(p);
  });
}

const prioClass = (p) => p.toLowerCase();
const duebyClass = (p) => (p === 'Urgent' ? 'danger' : p === 'High' ? 'warn' : '');
const sevClass = (s) => ({ Critical: 'urgent', High: 'high', Important: 'high', Medium: 'medium', Moderate: 'medium', Low: 'low', Unspecified: '' }[s] || '');

Pages.request = (view) => {
  const per = 25, start = (State.reqPage - 1) * per;
  const rows = REQUESTS.slice(start, start + per);
  listView(view, {
    title: 'Requests', filterLabel: 'All Open Requests', chip: 'Status Not In Closed',
    entity: 'Requests', total: REQUESTS.length, page: State.reqPage, paginate: true,
    onPage: (p) => { State.reqPage = p; Pages.request(view); },
    columns: ['Subject', 'Requester', 'Created Date', 'Assignee', 'Status', 'Priority', 'Due By Status'],
    rows,
    renderRow: (r) => `
      <tr>
        <td class="subject-cell"><span class="sub-id">${r.id}</span><span class="sub-text">${r.subject}</span></td>
        <td>${r.requester}</td>
        <td class="muted">${r.created}</td>
        <td class="muted">${r.assignee}</td>
        <td><span class="status open"><span class="dot"></span>${r.status}</span></td>
        <td><span class="prio ${prioClass(r.priority)}"><span class="dot"></span>${r.priority}</span></td>
        <td><span class="dueby ${duebyClass(r.priority)}">${UI.clock}${r.dueby}</span></td>
      </tr>`,
  });
};

const emptyList = (view, o) => listView(view, { ...o, rows: [], renderRow: () => '', paginate: false });

Pages.problem = (v) => emptyList(v, { title: 'Problems', filterLabel: 'All Open Problems', chip: 'Status Not In Closed',
  columns: ['Subject', 'Requester', 'Created Date', 'Assignee', 'Status', 'Priority'] });
Pages.change = (v) => emptyList(v, { title: 'Changes', filterLabel: 'All Open Changes', chip: 'Status Not In Close: Closed',
  columns: ['Subject', 'Requester', 'Created Date', 'Assignee', 'Status', 'Priority', 'Change Type', 'Change Risk'] });
Pages.release = (v) => emptyList(v, { title: 'Releases', filterLabel: 'All Open Releases', chip: 'Status Not In Close: Closed',
  columns: ['Subject', 'Requester', 'Created Date', 'Assignee', 'Status', 'Priority', 'Release Type', 'Release Risk'] });
Pages.project = (v) => emptyList(v, { title: 'Projects', filterLabel: 'All Open Projects', chip: 'Status Not In Cancelled, Closed',
  columns: ['Name', 'Status', 'Priority', 'Owner', 'Project Start Date', 'Project End Date', 'Due By', 'Tasks', 'Milestones', 'Completion (%)'] });
Pages.tasks = (v) => emptyList(v, { title: 'Tasks', filterLabel: 'All Open Tasks', chip: 'Status Not In Not Started, Closed',
  columns: ['Subject', 'Reference', 'Task Type', 'Status', 'Priority', 'Due By Status', 'Action'] });
const SEV_PILL = {
  Critical: ['#fdecea', '#f04e3e'], High: ['#fdf0e3', '#f58518'], Important: ['#fdf0e3', '#f58518'],
  Medium: ['#fdf6e0', '#b9820a'], Moderate: ['#fdf6e0', '#b9820a'], Low: ['#eef7e2', '#5ea915'], Unspecified: ['#eef2f6', '#7b8fa5'],
};
const sevBadge = (s) => { const [bg, fg] = SEV_PILL[s] || SEV_PILL.Unspecified; return `<span style="background:${bg};color:${fg};border-radius:4px;padding:2px 9px;font-size:11px;font-weight:500">${s}</span>`; };
const ubPill = (u) => u === '---' ? '<span class="muted">---</span>' : `<span style="background:var(--hover-bg);border-radius:6px;padding:2px 9px;font-size:11px">${u}</span>`;
const MONO = "font-family:'IBM Plex Mono',ui-monospace,monospace";
const originBadge = (o) => o === 'SBOM Import'
  ? '<span class="sbom-badge">SBOM Import</span>'
  : '<span class="muted">Discovered</span>';
const sbomTag = (title) => `<span class="sbom-tag" title="${title || 'Introduced by an SBOM component'}">SBOM</span>`;
const ORIGIN_PILL = { 'Open-source': ['#eef7e2', '#5ea915'], 'Proprietary': ['#e1f4fb', '#0089c2'], 'Third-party': ['#fdf0e3', '#f58518'] };
const originSrcPill = (o) => { const [bg, fg] = ORIGIN_PILL[o] || ['#eef2f6', '#7b8fa5']; return `<span style="background:${bg};color:${fg};border-radius:4px;padding:1px 8px;font-size:10.5px;font-weight:500">${o}</span>`; };

/* ---- Assets ---- */
Pages.asset = (view) => listView(view, {
  title: 'Hardware Assets', filterLabel: 'All Hardware IT Assets', chip: 'Asset Type: Hardware',
  entity: 'Hardware Asset', total: HARDWARE_ASSETS.length, paginate: true,
  columns: ['ID', 'Name', 'Asset Type', 'Status', 'Host Name', 'IP Address', 'Used By'],
  rows: HARDWARE_ASSETS,
  renderRow: (a) => `<tr>
    <td><span class="id-pill">${a.id}</span></td>
    <td><span class="status"><span class="dot" style="background:${a.dot}"></span></span>${a.name}</td>
    <td>${a.type}</td>
    <td><span class="status"><span class="dot" style="background:var(--success)"></span>In Use</span></td>
    <td class="muted">${a.host}</td>
    <td class="muted">${a.ip}</td>
    <td>${ubPill(a.usedBy)}</td>
  </tr>`,
});
Pages.assetSoftware = (view) => listView(view, {
  title: 'Software Assets', filterLabel: 'All Software IT Assets', chip: 'Asset Type: Software',
  entity: 'Software Asset', total: SOFTWARE_TOTAL, page: 1, paginate: true,
  columns: ['ID', 'Name', 'Version', 'Software Type', 'Origin', 'License', 'PURL'],
  rows: SOFTWARE_ASSETS,
  renderRow: (s) => `<tr data-nav="#/asset/software/${s.id}" style="cursor:pointer">
    <td><span class="id-pill">${s.id}</span></td>
    <td><span class="status"><span class="dot" style="background:var(--success)"></span></span>${s.name}${s.sbom ? sbomTag('Pushed from ' + s.purl) : ''}</td>
    <td class="muted">${s.version}</td>
    <td>${s.softwareType}</td>
    <td>${originBadge(s.origin)}</td>
    <td>${s.license === '—' ? '<span class="muted">—</span>' : s.license}</td>
    <td><span class="purl-cell" title="${s.purl}">${s.purl}</span></td>
  </tr>`,
});

/* ---- Software Asset detail — the SBOM → asset-cycle seam ---- */
Pages.softwareDetail = (view, id) => {
  if (!id || !id.trim()) { location.hash = '#/asset/software'; return; }
  const c = SBOM_COMPONENTS_BY_ID[id];
  const s = SOFTWARE_BY_ID[id] || {};
  const prop = (l, v) => `<div style="min-width:0"><div style="font-size:11px;color:var(--text-3)">${l}</div><div style="font-size:13px;margin-top:3px;word-break:break-word">${v}</div></div>`;
  if (!c) {
    // discovered (non-SBOM) software — basic detail
    view.innerHTML = `
      <div class="page white">
        <div class="page-head" style="gap:10px">
          <button class="btn-icon-sq" data-nav="#/asset/software">${UI.chevLeft}</button>
          <span class="id-pill">${s.id || id}</span>
          <span class="page-title" style="font-size:16px">${s.name || id}</span>
          <div class="spacer"></div>
        </div>
        <div class="prop-grid" style="padding:18px">
          ${prop('Version', s.version || '—')}${prop('Software Type', s.softwareType || '—')}
          ${prop('Origin', originBadge(s.origin || 'Discovered'))}${prop('License', s.license || '—')}
        </div>
        <div class="empty" style="min-height:200px">${UI.info} Discovered by the endpoint agent — no SBOM provenance recorded.</div>
      </div>`;
    view.querySelectorAll('[data-nav]').forEach(el => el.onclick = (e) => { e.stopPropagation(); location.hash = el.dataset.nav; });
    return;
  }
  const ep = (typeof ENDPOINTS_BY_ID !== 'undefined' && ENDPOINTS_BY_ID[c.endpoint]) || {};
  const cveRows = c.cves.map(v => `<tr>
    <td><span class="id-pill">${v.cveId}</span></td>
    <td>${v.desc}</td>
    <td>${sevBadge(v.severity)}</td>
    <td>${v.cvss}</td>
    <td>${v.exploit}</td>
  </tr>`).join('');
  view.innerHTML = `
    <div class="page white" style="overflow:auto">
      <div class="page-head" style="gap:10px">
        <button class="btn-icon-sq" data-nav="#/asset/software">${UI.chevLeft}</button>
        <span class="id-pill">${c.id}</span>
        <span class="page-title" style="font-size:16px;${MONO}">${c.name}</span>
        <span style="background:var(--hover-bg);border-radius:4px;padding:2px 8px;font-size:12px">${c.version}</span>
        ${originBadge('SBOM Import')}
        <div class="spacer"></div>
        <button class="btn btn-primary" data-nav="#/computer/${c.endpoint}">View on endpoint ${c.endpoint} ${UI.chevRight}</button>
      </div>

      <div class="sbom-banner">
        ${UI.info}<span>Ingested from SBOM <b>${c.sbomSource}</b> and attached to the asset cycle via <b>parentAssetId = ${c.parentAsset}</b>. Motadata's vulnerability engine then matched the CVEs below.</span>
      </div>

      <div class="prop-grid" style="padding:6px 18px 14px">
        ${prop('Origin', originBadge('SBOM Import'))}
        ${prop('License', c.license)}
        ${prop('Ecosystem', c.eco)}
        ${prop('SBOM Source', c.sbomSource)}
        ${prop('Parent Asset', `${c.parentAsset} · ${c.host}`)}
        ${prop('Configuration Item', c.ci)}
        ${prop('Endpoint', `<a class="fade-link" data-nav="#/computer/${c.endpoint}" style="cursor:pointer">${c.endpoint}</a>`)}
        ${prop('Used By', ep.user || '—')}
      </div>

      <div style="padding:0 18px 8px;display:flex;gap:10px;flex-wrap:wrap">
        <span class="code-line" style="display:inline-flex;align-items:center;gap:8px;background:var(--hover-bg);border:1px solid var(--border);border-radius:6px;padding:5px 10px;${MONO};font-size:11.5px;color:var(--text-2)"><span class="muted">purl</span> ${c.purl}</span>
        <span class="code-line" style="display:inline-flex;align-items:center;gap:8px;background:var(--hover-bg);border:1px solid var(--border);border-radius:6px;padding:5px 10px;${MONO};font-size:11.5px;color:var(--text-2)"><span class="muted">sha-256</span> ${c.sha}</span>
      </div>

      <div class="section-title" style="padding:10px 18px 0">Vulnerabilities introduced by this component (${c.cves.length})</div>
      <div style="font-size:12px;color:var(--text-2);padding:2px 18px 8px">These flow to endpoint <b>${c.endpoint}</b> (${c.host}) and into its patch &amp; remediation queue.</div>
      <div class="tbl-wrap" style="padding:0 8px">
        <table class="list">
          <thead><tr><th>CVE ID</th><th>Description</th><th>Severity</th><th>CVSS 3.1</th><th>Exploit Status</th></tr></thead>
          <tbody>${cveRows}</tbody>
        </table>
      </div>
    </div>`;
  view.querySelectorAll('[data-nav]').forEach(el => el.onclick = (e) => { e.stopPropagation(); location.hash = el.dataset.nav; });
};
Pages.assetNonit = (v) => emptyList(v, { title: 'Non-IT Assets', filterLabel: 'All Non-IT Assets', chip: 'Status Not In Retired',
  columns: ['ID', 'Name', 'Asset Type', 'Status', 'Used By', 'Location', 'Assigned Date'] });
Pages.assetConsumable = (v) => emptyList(v, { title: 'Consumable Assets', filterLabel: 'All Consumable Assets', chip: 'Status Not In Retired',
  columns: ['ID', 'Name', 'Asset Type', 'Status', 'Available Quantity', 'Location'] });

/* ---- Vulnerability ---- */
Pages.vulnerability = (view) => listView(view, {
  title: 'Detected CVEs', filterLabel: 'Detected Vulnerabilities', chip: 'Status: Active',
  entity: 'Detected CVEs', total: DETECTED_CVES_TOTAL, page: 1, paginate: true,
  columns: ['CVE ID', 'Description', 'Severity', 'CWE ID', 'Impacted Endpoints', 'Patch Availability', 'CVSS 3.1 Score', 'Exploit Status', 'Published'],
  rows: DETECTED_CVES,
  renderRow: (c) => `<tr>
    <td><span class="id-pill">${c.cveId}</span></td>
    <td>${c.description}</td>
    <td>${sevBadge(c.severity)}</td>
    <td class="muted">${c.cwe}</td>
    <td>${c.endpoints}</td>
    <td>${c.patch}</td>
    <td>${c.cvss}</td>
    <td>${c.exploit}</td>
    <td class="muted">${c.published}</td>
  </tr>`,
});
function endpointsList(view) {
  listView(view, {
    title: 'Endpoints', filterLabel: 'All Endpoints', chip: 'Scope: All', entity: 'Endpoints',
    total: ENDPOINTS.length, paginate: true,
    columns: ['ID', 'Host Name', 'IP Address', 'OS Name', 'Architecture', 'OS Version', 'Total Vulnerabilities', 'Reboot Required', 'Remote Office', 'OS Vulnerabilities'],
    rows: ENDPOINTS,
    renderRow: (e) => `<tr data-nav="#/computer/${e.id}" style="cursor:pointer">
      <td><span class="id-pill">${e.id}</span></td>
      <td><span class="status"><span class="dot" style="background:var(--success)"></span></span>${e.host}</td>
      <td class="muted">${e.ip}</td>
      <td>${e.os}</td>
      <td>${e.arch}</td>
      <td class="muted">${e.osVer}</td>
      <td style="font-weight:600">${e.totalVuln}</td>
      <td>No</td>
      <td>${ubPill('Local Office')}</td>
      <td>${e.osVuln}</td>
    </tr>`,
  });
}
Pages.vulnEndpoints = endpointsList;
Pages.patchEndpoints = endpointsList;

/* ---- Patch ---- */
Pages.patch = (view) => listView(view, {
  title: 'Patches', filterLabel: 'Missing Patches', chip: 'Status: Missing', createLabel: 'Create Patch',
  entity: 'Patches', total: PATCHES_TOTAL, page: 1, paginate: true,
  columns: ['Patch ID', 'Name', 'Severity', 'Release Date', 'Missing Endpoint', 'Installed Endpoint'],
  rows: PATCHES,
  renderRow: (p) => `<tr>
    <td><span class="id-pill">${p.id}</span></td>
    <td>${p.name}</td>
    <td><span class="status"><span class="dot" style="background:${p.severity === 'Critical' ? 'var(--prio-urgent)' : p.severity === 'Important' ? 'var(--prio-high)' : 'var(--text-2)'}"></span>${p.severity}</span></td>
    <td class="muted">${p.releaseDate}</td>
    <td>${p.missing}</td>
    <td>${p.installed}</td>
  </tr>`,
});
Pages.deployment = (v) => emptyList(v, { title: 'Deployments', filterLabel: 'All Deployments', chip: 'Status Not In Completed',
  columns: ['Name', 'Package', 'Target', 'Status', 'Scheduled', 'Created By'] });

/* ---- Endpoint detail (the unified Asset ↔ CI ↔ Agent showcase) ---- */
// Host-global scan excludes (patterns skipped everywhere on the host — the DATA_DIRS equivalent
// from process_bom). Kept per endpoint, seeded with OS-appropriate defaults on first view.
const HOST_EXCLUDES = {};
function defaultExcludes(e) {
  const common = ['**/logs', '**/temp', '**/cache', '**/node_modules', '**/*.log', '**/*.tmp'];
  return /windows/i.test(e.os || '')
    ? common.concat(['C:\\Windows\\Temp', 'C:\\pagefile.sys'])
    : common.concat(['/proc', '/sys', '/var/log', '/mnt']);
}
// ===================== Living-SBOM version compare (GitHub-PR-style) =====================
const SCP_STATUS = {
  added:     { label: 'Added',     dot: '#2da44e', sign: '+' },
  updated:   { label: 'Updated',   dot: '#d4a72c', sign: '~' },
  removed:   { label: 'Removed',   dot: '#cf222e', sign: '−' },
  unchanged: { label: 'Unchanged', dot: '#afb8c1', sign: '' },
};
function scpSemver(from, to) {
  const a = String(from).split('.').map(n => parseInt(n, 10) || 0), b = String(to).split('.').map(n => parseInt(n, 10) || 0);
  if (a[0] !== b[0]) return 'major';
  if ((a[1] || 0) !== (b[1] || 0)) return 'minor';
  return 'patch';
}
function scpVer(oldV, newV) {
  const a = String(oldV).split('.'), b = String(newV).split('.');
  const hl = (arr, other) => arr.map((s, i) => s !== other[i] ? `<b class="scp-hl">${s}</b>` : s).join('.');
  return `<span class="scp-vo">${hl(a, b)}</span><span class="scp-va">→</span><span class="scp-vn">${hl(b, a)}</span>`;
}
function scpImpact(r) {
  if (r.status === 'added') return 'New dependency introduced in this version.' + (r.vulns.length ? ` Ships with ${r.vulns.length} known CVE(s) — review before rollout.` : '');
  if (r.status === 'removed') return 'Dependency removed — no longer part of the SBOM.';
  if (r.status === 'updated') return `${r.bump.charAt(0).toUpperCase() + r.bump.slice(1)} version update (${r.oldV} → ${r.newV}).` + (r.bump === 'major' ? ' Potential breaking changes — verify before rollout.' : '') + (r.vulns.length ? ` ${r.vulns.length} known CVE(s) affect this component.` : '');
  return 'No change between the selected versions.';
}
function scpInjectStyle() {
  if (document.getElementById('scp-style')) return;
  const s = document.createElement('style'); s.id = 'scp-style';
  s.textContent = `
  .sbom-compare{position:fixed;inset:0;background:rgba(27,31,36,.5);z-index:400;display:flex;align-items:center;justify-content:center;padding:24px}
  .scp-panel{background:#fff;width:min(1120px,96vw);height:min(880px,94vh);border-radius:14px;box-shadow:0 16px 50px rgba(0,0,0,.28);display:flex;flex-direction:column;overflow:hidden;font-size:13px;color:#1f2328}
  .scp-head{padding:16px 20px 14px;border-bottom:1px solid #d0d7de}
  .scp-head-top{display:flex;align-items:center;gap:14px;margin-bottom:14px}
  .scp-title{font-size:17px;font-weight:600;letter-spacing:-.01em}
  .scp-title .scp-sub{font-size:12px;color:#656d76;font-weight:400;margin-left:8px}
  .scp-verpick{display:flex;align-items:center;gap:6px}.scp-verpick select{height:30px;border:1px solid #d0d7de;border-radius:6px;padding:0 8px;font-size:12.5px;background:#f6f8fa;font-weight:600}
  .scp-va2{color:#656d76}
  .scp-close{margin-left:auto;background:none;border:none;font-size:18px;color:#656d76;cursor:pointer;line-height:1;padding:4px}.scp-close:hover{color:#1f2328}
  .scp-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
  .scp-card{border:1px solid #d0d7de;border-radius:10px;padding:10px 14px;display:flex;flex-direction:column;gap:2px;position:relative;overflow:hidden}
  .scp-card:before{content:'';position:absolute;left:0;top:0;bottom:0;width:4px}
  .scp-card-added:before{background:#2da44e}.scp-card-updated:before{background:#d4a72c}.scp-card-removed:before{background:#cf222e}.scp-card-unchanged:before{background:#afb8c1}
  .scp-card-n{font-size:22px;font-weight:700;letter-spacing:-.02em}
  .scp-card-l{font-size:11.5px;color:#656d76;display:flex;align-items:center;gap:6px}.scp-card-l .dot{width:8px;height:8px;border-radius:50%;display:inline-block}
  .scp-card-p{font-size:11px;color:#8c959f;font-variant-numeric:tabular-nums}
  .scp-toolbar{display:flex;align-items:center;gap:8px;padding:10px 20px;border-bottom:1px solid #d0d7de;background:#f6f8fa;flex-wrap:wrap}
  .scp-search{flex:1;min-width:160px;height:32px;border:1px solid #d0d7de;border-radius:6px;padding:0 10px;font-size:13px}
  .scp-toolbar select{height:32px;border:1px solid #d0d7de;border-radius:6px;padding:0 8px;font-size:12.5px;background:#fff}
  .scp-toggle{height:32px;border:1px solid #d0d7de;border-radius:6px;padding:0 10px;font-size:12.5px;background:#fff;cursor:pointer;color:#57606a}.scp-toggle.on{background:#0969da;border-color:#0969da;color:#fff}
  .scp-body{flex:1;overflow:auto;padding:16px 20px;background:#f6f8fa}
  .scp-group{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#656d76;margin:8px 2px 8px;display:flex;align-items:center;gap:8px}.scp-group .cnt{background:#eaeef2;border-radius:20px;padding:1px 8px;font-size:11px}
  .scp-item{background:#fff;border:1px solid #d0d7de;border-radius:8px;margin-bottom:8px;position:relative;overflow:hidden;transition:box-shadow .12s}.scp-item:hover{box-shadow:0 2px 8px rgba(0,0,0,.07)}
  .scp-item:before{content:'';position:absolute;left:0;top:0;bottom:0;width:4px;z-index:1}
  .scp-item.added:before{background:#2da44e}.scp-item.updated:before{background:#d4a72c}.scp-item.removed:before{background:#cf222e}.scp-item.unchanged:before{background:#d0d7de}
  .scp-main{display:flex;align-items:center;gap:9px;padding:11px 14px 11px 18px;cursor:pointer}
  .scp-chev{color:#8c959f;transition:transform .12s;font-size:10px}.scp-item.open .scp-chev{transform:rotate(90deg)}
  .scp-sign{font-weight:800;width:10px;text-align:center}.scp-item.added .scp-sign{color:#2da44e}.scp-item.updated .scp-sign{color:#bf8700}.scp-item.removed .scp-sign{color:#cf222e}
  .scp-name{font-weight:600;font-family:ui-monospace,Menlo,monospace;font-size:12.5px}
  .scp-badge{font-size:10.5px;padding:1px 7px;border-radius:20px;border:1px solid #d0d7de;color:#57606a;white-space:nowrap}
  .scp-b-added{background:#dafbe1;border-color:#aceebb;color:#1a7f37}.scp-b-updated{background:#fff8c5;border-color:#eac54f;color:#7d5e00}.scp-b-removed{background:#ffebe9;border-color:#ffc1bc;color:#cf222e}.scp-b-unchanged{background:#eaeef2;color:#57606a}
  .scp-sem-major{background:#ffebe9;border-color:#ffc1bc;color:#cf222e;font-weight:700}.scp-sem-minor{background:#fff8c5;border-color:#eac54f;color:#7d5e00}.scp-sem-patch{background:#ddf4ff;border-color:#b6e3ff;color:#0969da}
  .scp-eco{text-transform:capitalize}.scp-break{background:#cf222e;border-color:#cf222e;color:#fff;font-weight:700}.scp-vuln{background:#ffebe9;border-color:#ffc1bc;color:#cf222e;font-weight:600}
  .scp-spacer{flex:1}
  .scp-ver{font-family:ui-monospace,Menlo,monospace;font-size:12px;display:flex;align-items:center;gap:8px;white-space:nowrap}
  .scp-vo{color:#8c959f;text-decoration:line-through;text-decoration-color:#d0d7de}.scp-va{color:#8c959f}.scp-vn{color:#1a7f37;font-weight:600}
  .scp-hl{background:#fff8c5;border-radius:3px;padding:0 2px;color:#7d5e00}
  .scp-detail{border-top:1px solid #eaeef2;padding:12px 16px 14px 18px;background:#f6f8fa}
  .scp-meta{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px 18px;margin-bottom:10px}
  .scp-k{font-size:10.5px;color:#8c959f;text-transform:uppercase;letter-spacing:.03em;display:block;margin-bottom:2px}
  .scp-v{font-size:12px;word-break:break-word}.scp-vv{font-family:ui-monospace,Menlo,monospace}
  .scp-vulns{margin-bottom:10px}.scp-cve{font-size:12px;padding:2px 0}
  .scp-sev{font-size:10px;font-weight:700;padding:1px 6px;border-radius:4px;margin-right:6px;color:#fff}
  .scp-sev-critical{background:#cf222e}.scp-sev-high{background:#e8590c}.scp-sev-medium{background:#d4a72c}.scp-sev-low{background:#57606a}
  .scp-impact{font-size:12px;color:#57606a;background:#fff;border:1px solid #d0d7de;border-radius:6px;padding:8px 11px}
  .scp-empty{text-align:center;color:#8c959f;padding:44px 20px;font-size:13px}
  @media(max-width:760px){.scp-cards{grid-template-columns:repeat(2,1fr)}.scp-ver{display:none}}`;
  document.head.appendChild(s);
}
function openSbomCompare(e, fromV, toV) {
  scpInjectStyle();
  document.querySelectorAll('.sbom-compare').forEach(x => x.remove());
  const meta = (typeof ENDPOINT_SBOM_META !== 'undefined') ? ENDPOINT_SBOM_META : { versions: [] };
  const snaps = (typeof ENDPOINT_SBOM_SNAPSHOTS !== 'undefined') ? ENDPOINT_SBOM_SNAPSHOTS : {};
  const cmeta = (typeof SBOM_COMPONENT_META !== 'undefined') ? SBOM_COMPONENT_META : {};
  const cvuln = (typeof SBOM_COMPONENT_VULNS !== 'undefined') ? SBOM_COMPONENT_VULNS : {};
  const vNums = meta.versions.map(v => v.v);
  const st = { from: fromV, to: toV, search: '', type: '', eco: '', sort: 'name', onlyChanges: true, secOnly: false, expanded: new Set() };
  const ov = document.createElement('div'); ov.className = 'sbom-compare'; document.body.appendChild(ov);
  ov.onclick = (ev) => { if (ev.target === ov) ov.remove(); };

  function rowsFor() {
    const A = snaps[st.from] || {}, B = snaps[st.to] || {};
    return [...new Set([...Object.keys(A), ...Object.keys(B)])].map(name => {
      const inA = name in A, inB = name in B;
      const status = (inA && inB) ? (A[name] === B[name] ? 'unchanged' : 'updated') : inB ? 'added' : 'removed';
      const md = cmeta[name] || { eco: '', license: '', origin: '', type: 'library', purl: '' };
      return { name, status, oldV: A[name] || '', newV: B[name] || '', eco: md.eco, license: md.license, origin: md.origin, type: md.type, purl: md.purl, vulns: cvuln[name] || [], bump: status === 'updated' ? scpSemver(A[name], B[name]) : '' };
    });
  }
  function apply(rows) {
    let r = rows.slice();
    if (st.onlyChanges) r = r.filter(x => x.status !== 'unchanged');
    if (st.type) r = r.filter(x => x.status === st.type);
    if (st.eco) r = r.filter(x => x.eco === st.eco);
    if (st.secOnly) r = r.filter(x => x.vulns.length);
    if (st.search) { const q = st.search.toLowerCase(); r = r.filter(x => (x.name + ' ' + (x.purl || '')).toLowerCase().includes(q)); }
    r.sort((a, b) => st.sort === 'ecosystem' ? (a.eco || '').localeCompare(b.eco || '') || a.name.localeCompare(b.name)
      : st.sort === 'version' ? String(b.newV || b.oldV).localeCompare(String(a.newV || a.oldV))
      : st.sort === 'severity' ? (b.vulns.length - a.vulns.length) || a.name.localeCompare(b.name)
      : a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
    return r;
  }
  function itemHtml(r) {
    const s = SCP_STATUS[r.status];
    const ver = r.status === 'updated' ? scpVer(r.oldV, r.newV) : r.status === 'added' ? `<span class="scp-vn">${r.newV || ''}</span>` : `<span class="scp-vo">${r.oldV || ''}</span>`;
    const badges = [`<span class="scp-badge scp-b-${r.status}">${s.label}</span>`,
      r.bump ? `<span class="scp-badge scp-sem-${r.bump}">${r.bump}</span>` : '',
      r.bump === 'major' ? `<span class="scp-badge scp-break">breaking</span>` : '',
      r.eco ? `<span class="scp-badge scp-eco">${r.eco}</span>` : '',
      r.license ? `<span class="scp-badge">${r.license}</span>` : '',
      r.vulns.length ? `<span class="scp-badge scp-vuln">▲ ${r.vulns.length} CVE</span>` : ''].join('');
    const open = st.expanded.has(r.name);
    const detail = open ? `<div class="scp-detail">
      <div class="scp-meta">
        <div><span class="scp-k">PURL</span><span class="scp-v scp-vv">${r.purl || '—'}</span></div>
        <div><span class="scp-k">Ecosystem</span><span class="scp-v" style="text-transform:capitalize">${r.eco || '—'}</span></div>
        <div><span class="scp-k">License</span><span class="scp-v">${r.license || '—'}</span></div>
        <div><span class="scp-k">Origin</span><span class="scp-v">${r.origin || '—'}</span></div>
        <div><span class="scp-k">Component type</span><span class="scp-v" style="text-transform:capitalize">${r.type || '—'}</span></div>
        ${r.status === 'updated' ? `<div><span class="scp-k">Version change</span><span class="scp-v scp-vv">${r.oldV} → ${r.newV} · ${r.bump}</span></div>` : ''}
      </div>
      ${r.vulns.length ? `<div class="scp-vulns"><span class="scp-k">Vulnerabilities (${r.vulns.length})</span>${r.vulns.map(v => `<div class="scp-cve"><span class="scp-sev scp-sev-${v.sev.toLowerCase()}">${v.sev}</span><b>${v.cve}</b> · CVSS ${v.cvss}</div>`).join('')}</div>` : ''}
      <div class="scp-impact">${scpImpact(r)}</div></div>` : '';
    return `<div class="scp-item ${r.status}${open ? ' open' : ''}"><div class="scp-main" data-exp="${r.name}">
      <span class="scp-chev">▶</span><span class="scp-sign">${s.sign}</span><span class="scp-name">${r.name}</span>${badges}
      <span class="scp-spacer"></span><span class="scp-ver">${ver}</span></div>${detail}</div>`;
  }
  function group(status, rows) {
    const items = rows.filter(r => r.status === status);
    if (!items.length) return '';
    const s = SCP_STATUS[status];
    return `<div class="scp-group"><span style="width:9px;height:9px;border-radius:50%;background:${s.dot};display:inline-block"></span>${s.label}<span class="cnt">${items.length}</span></div>${items.map(itemHtml).join('')}`;
  }
  function bodyHtml() {
    const shown = apply(rowsFor());
    if (!shown.length) return `<div class="scp-empty">No components match the current filters.</div>`;
    return ['updated', 'added', 'removed', 'unchanged'].map(s => group(s, shown)).join('');
  }
  function card(status, n, total) {
    const s = SCP_STATUS[status];
    return `<div class="scp-card scp-card-${status}"><div class="scp-card-n">${n}</div><div class="scp-card-l"><span class="dot" style="background:${s.dot}"></span>${s.label}</div><div class="scp-card-p">${total ? Math.round(n / total * 100) : 0}%</div></div>`;
  }
  function wireBody() {
    ov.querySelectorAll('[data-exp]').forEach(el => el.onclick = () => { const n = el.dataset.exp; st.expanded.has(n) ? st.expanded.delete(n) : st.expanded.add(n); renderBody(); });
  }
  function renderBody() { ov.querySelector('[data-cmp-body]').innerHTML = bodyHtml(); wireBody(); }
  function render() {
    const all = rowsFor();
    const counts = { added: 0, updated: 0, removed: 0, unchanged: 0 }; all.forEach(r => counts[r.status]++);
    const total = all.length;
    const ecos = [...new Set(all.map(r => r.eco).filter(Boolean))].sort();
    const vOpt = (sel) => vNums.map(n => `<option value="${n}" ${n === sel ? 'selected' : ''}>v${n}</option>`).join('');
    ov.innerHTML = `<div class="scp-panel">
      <div class="scp-head">
        <div class="scp-head-top">
          <div class="scp-title">Compare Versions<span class="scp-sub">${e.host}</span></div>
          <div class="scp-verpick"><select data-cmp-from>${vOpt(st.from)}</select><span class="scp-va2">→</span><select data-cmp-to>${vOpt(st.to)}</select></div>
          <button class="scp-close" data-cmp-close>✕</button>
        </div>
        <div class="scp-cards">${card('added', counts.added, total)}${card('updated', counts.updated, total)}${card('removed', counts.removed, total)}${card('unchanged', counts.unchanged, total)}</div>
      </div>
      <div class="scp-toolbar">
        <input class="scp-search" data-cmp-search placeholder="Search components…" value="${st.search}">
        <select data-cmp-type><option value="">All changes</option><option value="added">Added</option><option value="updated">Updated</option><option value="removed">Removed</option></select>
        <select data-cmp-eco><option value="">All ecosystems</option>${ecos.map(x => `<option value="${x}">${x}</option>`).join('')}</select>
        <select data-cmp-sort><option value="name">Sort: Name</option><option value="severity">Sort: Severity</option><option value="version">Sort: Version</option><option value="ecosystem">Sort: Ecosystem</option></select>
        <button class="scp-toggle ${st.onlyChanges ? 'on' : ''}" data-cmp-onlych>Only changes</button>
        <button class="scp-toggle ${st.secOnly ? 'on' : ''}" data-cmp-sec>Security only</button>
      </div>
      <div class="scp-body" data-cmp-body>${bodyHtml()}</div></div>`;
    ov.querySelector('[data-cmp-type]').value = st.type;
    ov.querySelector('[data-cmp-eco]').value = st.eco;
    ov.querySelector('[data-cmp-sort]').value = st.sort;
    ov.querySelector('[data-cmp-close]').onclick = () => ov.remove();
    ov.querySelector('[data-cmp-from]').onchange = (ev) => { st.from = +ev.target.value; render(); };
    ov.querySelector('[data-cmp-to]').onchange = (ev) => { st.to = +ev.target.value; render(); };
    const se = ov.querySelector('[data-cmp-search]'); se.oninput = () => { st.search = se.value; renderBody(); };
    ov.querySelector('[data-cmp-type]').onchange = (ev) => { st.type = ev.target.value; renderBody(); };
    ov.querySelector('[data-cmp-eco]').onchange = (ev) => { st.eco = ev.target.value; renderBody(); };
    ov.querySelector('[data-cmp-sort]').onchange = (ev) => { st.sort = ev.target.value; renderBody(); };
    ov.querySelector('[data-cmp-onlych]').onclick = (ev) => { st.onlyChanges = !st.onlyChanges; ev.currentTarget.classList.toggle('on', st.onlyChanges); renderBody(); };
    ov.querySelector('[data-cmp-sec]').onclick = (ev) => { st.secOnly = !st.secOnly; ev.currentTarget.classList.toggle('on', st.secOnly); renderBody(); };
    wireBody();
  }
  render();
}

/* ---- CBOM compare (living-CBOM version diff) — reuses the .scp-* overlay styling ---- */
function cbomQuantumVuln(a) { return /(RSA|ECC|ECDSA|ECDHE|ECDH|DSA|DH)/i.test(a) && !/(ML-KEM|ML-DSA|SLH-DSA|PQC|hybrid)/i.test(a); }
function cbomHashRisk(a) { if (/MD5|MD2|RC4|SSLv3|SSLv2/i.test(a)) return 'HIGH'; if (/(SHA-?1\b|3DES|\bDES\b)/i.test(a)) return 'MEDIUM'; return 'LOW'; }
function cbomBump(oldA, newA) {
  const pqc = s => /(ML-KEM|ML-DSA|SLH-DSA|PQC)/i.test(s);
  if (pqc(newA) && !pqc(oldA)) return 'modernized';
  const rank = { LOW: 0, MEDIUM: 1, HIGH: 2 };
  const rd = rank[cbomHashRisk(newA)] - rank[cbomHashRisk(oldA)];
  if (rd < 0) return 'hardened'; if (rd > 0) return 'weakened';
  const size = s => { const m = String(s).match(/(\d{3,5})/); return m ? +m[1] : 0; };
  const tls = s => { const m = String(s).match(/TLS\s*([\d.]+)/i); return m ? parseFloat(m[1]) : 0; };
  if (size(newA) > size(oldA) || tls(newA) > tls(oldA)) return 'hardened';
  if (size(newA) < size(oldA) || (tls(newA) && tls(newA) < tls(oldA))) return 'weakened';
  return 'changed';
}
function cbomImpact(r) {
  if (r.status === 'added') return (cbomQuantumVuln(r.newV) ? 'New quantum-vulnerable asset introduced — track against the 2030 RSA/ECC deadline.' : 'New cryptographic asset introduced.') + (cbomHashRisk(r.newV) !== 'LOW' ? ` Uses a weak/legacy algorithm (${r.newV}) — remediate.` : '');
  if (r.status === 'removed') return `Cryptographic asset removed / decommissioned (was ${r.oldV}).` + (cbomHashRisk(r.oldV) !== 'LOW' ? ' A weak/legacy algorithm was retired — risk reduced.' : '');
  if (r.status === 'updated') return `Algorithm changed ${r.oldV} → ${r.newV} (${r.bump}).` + (r.bump === 'modernized' ? ' Migrated to a post-quantum algorithm.' : r.bump === 'hardened' ? ' Cryptographic strength increased.' : r.bump === 'weakened' ? ' Strength reduced — review.' : '');
  return 'No change between the selected versions.';
}
function openCbomCompare(e, prod, fromV, toV) {
  scpInjectStyle();
  document.querySelectorAll('.sbom-compare').forEach(x => x.remove());
  const pc = (typeof PRODUCT_CBOM !== 'undefined' && prod && PRODUCT_CBOM[prod.id]) ? PRODUCT_CBOM[prod.id] : { versions: [], snapshots: {} };
  const ameta = (typeof CBOM_ASSET_META !== 'undefined') ? CBOM_ASSET_META : {};
  const vNums = pc.versions.map(v => v.v);
  const st = { from: fromV, to: toV, search: '', type: '', sort: 'name', onlyChanges: true, qOnly: false, expanded: new Set() };
  const ov = document.createElement('div'); ov.className = 'sbom-compare'; document.body.appendChild(ov);
  ov.onclick = (ev) => { if (ev.target === ov) ov.remove(); };
  const BUMP_CLS = { hardened: 'scp-sem-patch', modernized: 'scp-b-added', weakened: 'scp-break', changed: 'scp-b-unchanged' };

  function rowsFor() {
    const A = pc.snapshots[st.from] || {}, B = pc.snapshots[st.to] || {};
    return [...new Set([...Object.keys(A), ...Object.keys(B)])].map(name => {
      const inA = name in A, inB = name in B;
      const status = (inA && inB) ? (A[name] === B[name] ? 'unchanged' : 'updated') : inB ? 'added' : 'removed';
      const md = ameta[name] || { type: 'algorithm', location: '', expiry: '' };
      const cur = B[name] || A[name] || '';
      return { name, status, oldV: A[name] || '', newV: B[name] || '', type: md.type, location: md.location, expiry: md.expiry,
        qv: cbomQuantumVuln(cur), risk: cbomHashRisk(cur), bump: status === 'updated' ? cbomBump(A[name], B[name]) : '' };
    });
  }
  function apply(rows) {
    let r = rows.slice();
    if (st.onlyChanges) r = r.filter(x => x.status !== 'unchanged');
    if (st.type) r = r.filter(x => x.type === st.type);
    if (st.qOnly) r = r.filter(x => x.qv);
    if (st.search) { const q = st.search.toLowerCase(); r = r.filter(x => (x.name + ' ' + x.oldV + ' ' + x.newV).toLowerCase().includes(q)); }
    r.sort((a, b) => st.sort === 'type' ? (a.type || '').localeCompare(b.type || '') || a.name.localeCompare(b.name)
      : st.sort === 'risk' ? ({ HIGH: 0, MEDIUM: 1, LOW: 2 }[a.risk] - { HIGH: 0, MEDIUM: 1, LOW: 2 }[b.risk]) || a.name.localeCompare(b.name)
      : a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
    return r;
  }
  function itemHtml(r) {
    const s = SCP_STATUS[r.status];
    const ver = r.status === 'updated' ? `<span class="scp-vo">${r.oldV}</span><span class="scp-va">→</span><span class="scp-vn">${r.newV}</span>`
      : r.status === 'added' ? `<span class="scp-vn">${r.newV}</span>` : `<span class="scp-vo">${r.oldV}</span>`;
    const riskBadge = r.risk === 'HIGH' ? '<span class="scp-badge scp-break">legacy-hash: high</span>' : r.risk === 'MEDIUM' ? '<span class="scp-badge scp-sem-minor">legacy-hash: med</span>' : '';
    const badges = [`<span class="scp-badge scp-b-${r.status}">${s.label}</span>`,
      r.bump ? `<span class="scp-badge ${BUMP_CLS[r.bump] || 'scp-b-unchanged'}">${r.bump}</span>` : '',
      `<span class="scp-badge ${r.qv ? 'scp-vuln' : 'scp-b-added'}">${r.qv ? '▲ pre-2030' : '✓ PQC-safe'}</span>`,
      riskBadge,
      r.type ? `<span class="scp-badge scp-eco">${r.type}</span>` : ''].join('');
    const open = st.expanded.has(r.name);
    const detail = open ? `<div class="scp-detail">
      <div class="scp-meta">
        <div><span class="scp-k">Asset type</span><span class="scp-v" style="text-transform:capitalize">${r.type || '—'}</span></div>
        <div><span class="scp-k">Location / path</span><span class="scp-v scp-vv">${r.location || '—'}</span></div>
        <div><span class="scp-k">Expiry</span><span class="scp-v">${r.expiry || '—'}</span></div>
        <div><span class="scp-k">Quantum status</span><span class="scp-v">${r.qv ? 'Quantum-vulnerable (RSA/ECC) — pre-2030 track' : 'PQC-safe'}</span></div>
        <div><span class="scp-k">Legacy-hash risk</span><span class="scp-v">${r.risk}</span></div>
        ${r.status === 'updated' ? `<div><span class="scp-k">Algorithm change</span><span class="scp-v scp-vv">${r.oldV} → ${r.newV} · ${r.bump}</span></div>` : ''}
      </div>
      <div class="scp-impact">${cbomImpact(r)}</div></div>` : '';
    return `<div class="scp-item ${r.status}${open ? ' open' : ''}"><div class="scp-main" data-exp="${r.name}">
      <span class="scp-chev">▶</span><span class="scp-sign">${s.sign}</span><span class="scp-name">${r.name}</span>${badges}
      <span class="scp-spacer"></span><span class="scp-ver">${ver}</span></div>${detail}</div>`;
  }
  function group(status, rows) {
    const items = rows.filter(r => r.status === status);
    if (!items.length) return '';
    const s = SCP_STATUS[status];
    return `<div class="scp-group"><span style="width:9px;height:9px;border-radius:50%;background:${s.dot};display:inline-block"></span>${s.label}<span class="cnt">${items.length}</span></div>${items.map(itemHtml).join('')}`;
  }
  function bodyHtml() {
    const shown = apply(rowsFor());
    if (!shown.length) return `<div class="scp-empty">No cryptographic assets match the current filters.</div>`;
    return ['updated', 'added', 'removed', 'unchanged'].map(s => group(s, shown)).join('');
  }
  function card(status, n, total) {
    const s = SCP_STATUS[status];
    return `<div class="scp-card scp-card-${status}"><div class="scp-card-n">${n}</div><div class="scp-card-l"><span class="dot" style="background:${s.dot}"></span>${s.label}</div><div class="scp-card-p">${total ? Math.round(n / total * 100) : 0}%</div></div>`;
  }
  function wireBody() { ov.querySelectorAll('[data-exp]').forEach(el => el.onclick = () => { const n = el.dataset.exp; st.expanded.has(n) ? st.expanded.delete(n) : st.expanded.add(n); renderBody(); }); }
  function renderBody() { ov.querySelector('[data-cmp-body]').innerHTML = bodyHtml(); wireBody(); }
  function render() {
    const all = rowsFor();
    const counts = { added: 0, updated: 0, removed: 0, unchanged: 0 }; all.forEach(r => counts[r.status]++);
    const total = all.length;
    const types = [...new Set(all.map(r => r.type).filter(Boolean))].sort();
    const vOpt = (sel) => vNums.map(n => `<option value="${n}" ${n === sel ? 'selected' : ''}>v${n}</option>`).join('');
    ov.innerHTML = `<div class="scp-panel">
      <div class="scp-head">
        <div class="scp-head-top">
          <div class="scp-title">Compare Crypto Versions<span class="scp-sub">${prod ? prod.name : e.host} · CBOM</span></div>
          <div class="scp-verpick"><select data-cmp-from>${vOpt(st.from)}</select><span class="scp-va2">→</span><select data-cmp-to>${vOpt(st.to)}</select></div>
          <button class="scp-close" data-cmp-close>✕</button>
        </div>
        <div class="scp-cards">${card('added', counts.added, total)}${card('updated', counts.updated, total)}${card('removed', counts.removed, total)}${card('unchanged', counts.unchanged, total)}</div>
      </div>
      <div class="scp-toolbar">
        <input class="scp-search" data-cmp-search placeholder="Search crypto assets…" value="${st.search}">
        <select data-cmp-type><option value="">All types</option>${types.map(x => `<option value="${x}">${x}</option>`).join('')}</select>
        <select data-cmp-sort><option value="name">Sort: Name</option><option value="risk">Sort: Risk</option><option value="type">Sort: Type</option></select>
        <button class="scp-toggle ${st.onlyChanges ? 'on' : ''}" data-cmp-onlych>Only changes</button>
        <button class="scp-toggle ${st.qOnly ? 'on' : ''}" data-cmp-q>Quantum-vulnerable only</button>
      </div>
      <div class="scp-body" data-cmp-body>${bodyHtml()}</div></div>`;
    ov.querySelector('[data-cmp-type]').value = st.type;
    ov.querySelector('[data-cmp-sort]').value = st.sort;
    ov.querySelector('[data-cmp-close]').onclick = () => ov.remove();
    ov.querySelector('[data-cmp-from]').onchange = (ev) => { st.from = +ev.target.value; render(); };
    ov.querySelector('[data-cmp-to]').onchange = (ev) => { st.to = +ev.target.value; render(); };
    const se = ov.querySelector('[data-cmp-search]'); se.oninput = () => { st.search = se.value; renderBody(); };
    ov.querySelector('[data-cmp-type]').onchange = (ev) => { st.type = ev.target.value; renderBody(); };
    ov.querySelector('[data-cmp-sort]').onchange = (ev) => { st.sort = ev.target.value; renderBody(); };
    ov.querySelector('[data-cmp-onlych]').onclick = (ev) => { st.onlyChanges = !st.onlyChanges; ev.currentTarget.classList.toggle('on', st.onlyChanges); renderBody(); };
    ov.querySelector('[data-cmp-q]').onclick = (ev) => { st.qOnly = !st.qOnly; ev.currentTarget.classList.toggle('on', st.qOnly); renderBody(); };
    wireBody();
  }
  render();
}

/* ---- AI BOM compare (living-AIBOM version diff) — reuses .scp-* overlay + SBOM semver ---- */
const AI_PROV_CLS = { Verified: 'scp-b-added', Internal: 'scp-b-unchanged', Unverified: 'scp-vuln' };
function aibomImpact(r) {
  if (r.status === 'added') return (r.type === 'model' ? 'New AI/ML model introduced.' : r.type === 'dataset' ? 'New dataset introduced.' : 'New ML component introduced.') + (r.licenseRisk === 'HIGH' ? ` Restrictive license (${r.license}) — confirm usage rights before production.` : r.licenseRisk === 'MEDIUM' ? ` License (${r.license}) needs review.` : '') + (r.provenance === 'Unverified' ? ' Provenance is unverified — a supply-chain risk.' : '');
  if (r.status === 'removed') return `Component removed / retired (was v${r.oldV}).`;
  if (r.status === 'updated') return `${r.bump.charAt(0).toUpperCase() + r.bump.slice(1)} version update (${r.oldV} → ${r.newV}).` + (r.bump === 'major' ? ' Potential breaking behaviour — re-validate model outputs.' : '') + (r.type === 'model' ? ' Re-run evaluation before rollout.' : '');
  return 'No change between the selected versions.';
}
function openAibomCompare(e, prod, fromV, toV) {
  scpInjectStyle();
  document.querySelectorAll('.sbom-compare').forEach(x => x.remove());
  const pa = (typeof PRODUCT_AIBOM !== 'undefined' && prod && PRODUCT_AIBOM[prod.id]) ? PRODUCT_AIBOM[prod.id] : { versions: [], snapshots: {} };
  const ameta = (typeof AI_ASSET_META !== 'undefined') ? AI_ASSET_META : {};
  const vNums = pa.versions.map(v => v.v);
  const st = { from: fromV, to: toV, search: '', type: '', sort: 'name', onlyChanges: true, licOnly: false, expanded: new Set() };
  const ov = document.createElement('div'); ov.className = 'sbom-compare'; document.body.appendChild(ov);
  ov.onclick = (ev) => { if (ev.target === ov) ov.remove(); };

  function rowsFor() {
    const A = pa.snapshots[st.from] || {}, B = pa.snapshots[st.to] || {};
    return [...new Set([...Object.keys(A), ...Object.keys(B)])].map(name => {
      const inA = name in A, inB = name in B;
      const status = (inA && inB) ? (A[name] === B[name] ? 'unchanged' : 'updated') : inB ? 'added' : 'removed';
      const md = ameta[name] || { type: 'model', modelType: '', provider: '', license: '', provenance: 'Internal', licenseRisk: 'LOW', location: '' };
      return { name, status, oldV: A[name] || '', newV: B[name] || '', type: md.type, modelType: md.modelType, provider: md.provider, license: md.license,
        provenance: md.provenance, licenseRisk: md.licenseRisk, location: md.location, bump: status === 'updated' ? scpSemver(A[name], B[name]) : '' };
    });
  }
  function apply(rows) {
    let r = rows.slice();
    if (st.onlyChanges) r = r.filter(x => x.status !== 'unchanged');
    if (st.type) r = r.filter(x => x.type === st.type);
    if (st.licOnly) r = r.filter(x => x.licenseRisk !== 'LOW' || x.provenance === 'Unverified');
    if (st.search) { const q = st.search.toLowerCase(); r = r.filter(x => (x.name + ' ' + (x.provider || '') + ' ' + (x.license || '')).toLowerCase().includes(q)); }
    r.sort((a, b) => st.sort === 'type' ? (a.type || '').localeCompare(b.type || '') || a.name.localeCompare(b.name)
      : st.sort === 'license' ? ({ HIGH: 0, MEDIUM: 1, LOW: 2 }[a.licenseRisk] - { HIGH: 0, MEDIUM: 1, LOW: 2 }[b.licenseRisk]) || a.name.localeCompare(b.name)
      : a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
    return r;
  }
  function itemHtml(r) {
    const s = SCP_STATUS[r.status];
    const ver = r.status === 'updated' ? scpVer(r.oldV, r.newV) : r.status === 'added' ? `<span class="scp-vn">${r.newV || ''}</span>` : `<span class="scp-vo">${r.oldV || ''}</span>`;
    const licBadge = r.licenseRisk === 'HIGH' ? '<span class="scp-badge scp-break">license: high</span>' : r.licenseRisk === 'MEDIUM' ? '<span class="scp-badge scp-sem-minor">license: med</span>' : '';
    const badges = [`<span class="scp-badge scp-b-${r.status}">${s.label}</span>`,
      r.bump ? `<span class="scp-badge scp-sem-${r.bump}">${r.bump}</span>` : '',
      r.bump === 'major' ? `<span class="scp-badge scp-break">re-validate</span>` : '',
      `<span class="scp-badge scp-eco">${r.type}</span>`,
      `<span class="scp-badge ${AI_PROV_CLS[r.provenance] || 'scp-b-unchanged'}">${r.provenance}</span>`,
      licBadge].join('');
    const open = st.expanded.has(r.name);
    const detail = open ? `<div class="scp-detail">
      <div class="scp-meta">
        <div><span class="scp-k">Kind</span><span class="scp-v" style="text-transform:capitalize">${r.type} · ${r.modelType || '—'}</span></div>
        <div><span class="scp-k">Provider / source</span><span class="scp-v">${r.provider || '—'}</span></div>
        <div><span class="scp-k">License</span><span class="scp-v">${r.license || '—'}</span></div>
        <div><span class="scp-k">Provenance</span><span class="scp-v">${r.provenance || '—'}</span></div>
        <div><span class="scp-k">License risk</span><span class="scp-v">${r.licenseRisk}</span></div>
        <div><span class="scp-k">Location / path</span><span class="scp-v scp-vv">${r.location || '—'}</span></div>
        ${r.status === 'updated' ? `<div><span class="scp-k">Version change</span><span class="scp-v scp-vv">${r.oldV} → ${r.newV} · ${r.bump}</span></div>` : ''}
      </div>
      <div class="scp-impact">${aibomImpact(r)}</div></div>` : '';
    return `<div class="scp-item ${r.status}${open ? ' open' : ''}"><div class="scp-main" data-exp="${r.name}">
      <span class="scp-chev">▶</span><span class="scp-sign">${s.sign}</span><span class="scp-name">${r.name}</span>${badges}
      <span class="scp-spacer"></span><span class="scp-ver">${ver}</span></div>${detail}</div>`;
  }
  function group(status, rows) {
    const items = rows.filter(r => r.status === status);
    if (!items.length) return '';
    const s = SCP_STATUS[status];
    return `<div class="scp-group"><span style="width:9px;height:9px;border-radius:50%;background:${s.dot};display:inline-block"></span>${s.label}<span class="cnt">${items.length}</span></div>${items.map(itemHtml).join('')}`;
  }
  function bodyHtml() {
    const shown = apply(rowsFor());
    if (!shown.length) return `<div class="scp-empty">No AI/ML components match the current filters.</div>`;
    return ['updated', 'added', 'removed', 'unchanged'].map(s => group(s, shown)).join('');
  }
  function card(status, n, total) {
    const s = SCP_STATUS[status];
    return `<div class="scp-card scp-card-${status}"><div class="scp-card-n">${n}</div><div class="scp-card-l"><span class="dot" style="background:${s.dot}"></span>${s.label}</div><div class="scp-card-p">${total ? Math.round(n / total * 100) : 0}%</div></div>`;
  }
  function wireBody() { ov.querySelectorAll('[data-exp]').forEach(el => el.onclick = () => { const n = el.dataset.exp; st.expanded.has(n) ? st.expanded.delete(n) : st.expanded.add(n); renderBody(); }); }
  function renderBody() { ov.querySelector('[data-cmp-body]').innerHTML = bodyHtml(); wireBody(); }
  function render() {
    const all = rowsFor();
    const counts = { added: 0, updated: 0, removed: 0, unchanged: 0 }; all.forEach(r => counts[r.status]++);
    const total = all.length;
    const types = [...new Set(all.map(r => r.type).filter(Boolean))].sort();
    const vOpt = (sel) => vNums.map(n => `<option value="${n}" ${n === sel ? 'selected' : ''}>v${n}</option>`).join('');
    ov.innerHTML = `<div class="scp-panel">
      <div class="scp-head">
        <div class="scp-head-top">
          <div class="scp-title">Compare AI Versions<span class="scp-sub">${prod ? prod.name : e.host} · AI BOM</span></div>
          <div class="scp-verpick"><select data-cmp-from>${vOpt(st.from)}</select><span class="scp-va2">→</span><select data-cmp-to>${vOpt(st.to)}</select></div>
          <button class="scp-close" data-cmp-close>✕</button>
        </div>
        <div class="scp-cards">${card('added', counts.added, total)}${card('updated', counts.updated, total)}${card('removed', counts.removed, total)}${card('unchanged', counts.unchanged, total)}</div>
      </div>
      <div class="scp-toolbar">
        <input class="scp-search" data-cmp-search placeholder="Search models, datasets, frameworks…" value="${st.search}">
        <select data-cmp-type><option value="">All kinds</option>${types.map(x => `<option value="${x}">${x}</option>`).join('')}</select>
        <select data-cmp-sort><option value="name">Sort: Name</option><option value="license">Sort: License risk</option><option value="type">Sort: Kind</option></select>
        <button class="scp-toggle ${st.onlyChanges ? 'on' : ''}" data-cmp-onlych>Only changes</button>
        <button class="scp-toggle ${st.licOnly ? 'on' : ''}" data-cmp-lic>License / provenance flags</button>
      </div>
      <div class="scp-body" data-cmp-body>${bodyHtml()}</div></div>`;
    ov.querySelector('[data-cmp-type]').value = st.type;
    ov.querySelector('[data-cmp-sort]').value = st.sort;
    ov.querySelector('[data-cmp-close]').onclick = () => ov.remove();
    ov.querySelector('[data-cmp-from]').onchange = (ev) => { st.from = +ev.target.value; render(); };
    ov.querySelector('[data-cmp-to]').onchange = (ev) => { st.to = +ev.target.value; render(); };
    const se = ov.querySelector('[data-cmp-search]'); se.oninput = () => { st.search = se.value; renderBody(); };
    ov.querySelector('[data-cmp-type]').onchange = (ev) => { st.type = ev.target.value; renderBody(); };
    ov.querySelector('[data-cmp-sort]').onchange = (ev) => { st.sort = ev.target.value; renderBody(); };
    ov.querySelector('[data-cmp-onlych]').onclick = (ev) => { st.onlyChanges = !st.onlyChanges; ev.currentTarget.classList.toggle('on', st.onlyChanges); renderBody(); };
    ov.querySelector('[data-cmp-lic]').onclick = (ev) => { st.licOnly = !st.licOnly; ev.currentTarget.classList.toggle('on', st.licOnly); renderBody(); };
    wireBody();
  }
  render();
}
Pages.endpointDetail = (view, id) => {
  const e = ENDPOINTS_BY_ID[id] || ENDPOINTS[0];
  // SBOM & CBOM live under one scalable "BOM" tab (AI BOM lands here next). Accept the
  // legacy per-type tab keys as aliases so existing deep-links (Open BOM, product rows,
  // vuln→SBOM) still land on the right sub-view without touching their call sites.
  if (State.epTab === 'sbom' || State.epTab === 'cbom' || State.epTab === 'aibom') { State.bomSub = State.epTab; State.epTab = 'bom'; }
  const tab = State.epTab || 'vulnerabilities';
  const prop = (l, v) => `<div style="min-width:0"><div style="font-size:11px;color:var(--text-3)">${l}</div><div style="font-size:13px;margin-top:3px;word-break:break-word">${v}</div></div>`;
  const info = (l, v) => `<div style="margin-bottom:13px"><div style="font-size:11px;color:var(--text-3)">${l}</div><div style="font-size:12.5px;margin-top:2px">${v}</div></div>`;

  // ---- Vulnerabilities tab ----
  const sbomComps = (typeof SBOM_COMPONENTS !== 'undefined' ? SBOM_COMPONENTS : []).filter(c => c.endpoint === e.id);
  const sbomCveRows = sbomComps.flatMap(c => c.cves.map(v => `<tr class="row-link" data-nav="#/bom/finding" title="Open the supply-chain finding for ${v.cveId}">
    <td><span class="id-pill">${v.cveId}</span>${sbomTag('From SBOM component ' + c.name + ' ' + c.version + ' — opens its BOM finding')}<span class="muted" style="font-size:10.5px;margin-left:6px">→ finding</span></td>
    <td>${v.desc} <span class="muted" style="font-size:11px">· via </span><span class="link" data-nav="#/asset/software/${c.id}" style="font-size:11px" title="View the software component">${c.name} ${c.version}</span></td>
    <td>${v.exploit}</td><td>${sevBadge(v.severity)}</td><td>Analyzed</td><td>Software</td><td>Yes</td>
  </tr>`)).join('');
  const cveRows = sbomCveRows + DETECTED_CVES.slice(0, 10).map(c => `<tr>
    <td><span class="id-pill">${c.cveId}</span></td><td>${c.description}</td><td>${c.exploit}</td>
    <td>${sevBadge(c.severity)}</td><td>Analyzed</td><td>OS</td><td>${c.patch}</td>
  </tr>`).join('');
  const vulnPane = `
    <div style="display:flex;gap:6px;padding:10px 18px 0"><span class="chip" style="background:var(--brand-soft,#e1f4fb);border-color:var(--brand);color:var(--brand-alt)">Approved</span><span class="chip">Declined</span></div>
    ${sbomComps.length ? `<div class="sbom-banner" style="margin:10px 18px 0">${UI.info}<span><b>${sbomComps.length} software components</b> on this endpoint were ingested from an SBOM — the CVEs they introduce are tagged ${sbomTag()} and <b>map to their supply-chain finding</b> (click a row → BOM finding); the component name links to the software asset.</span></div>` : ''}
    <div class="tbl-wrap" style="padding:0 6px"><table class="list">
      <thead><tr><th>CVE ID</th><th>Description</th><th>Exploit Status</th><th>Severity</th><th>Status</th><th>Vulnerability Type</th><th>Patch</th></tr></thead>
      <tbody>${cveRows}</tbody>
    </table></div>`;

  // ---- SBOM tab (FR-2: asset-native generation; product-scoped) ----
  const m = ENDPOINT_SBOM_META;
  const epProds = (typeof ENDPOINT_PRODUCTS !== 'undefined' && ENDPOINT_PRODUCTS[e.id]) || [];
  const selProd = epProds.find(p => p.id === State.epProduct) || epProds[0] || null;
  const pFmt = selProd ? selProd.format : m.format, pGen = selProd ? selProd.gen : m.generated;
  const pComps = selProd ? selProd.comps : m.total, pVer = selProd ? selProd.ver : m.version;
  const verChips = m.versions.map((v, i) => `<span style="border:1px solid var(--border);border-radius:8px;padding:6px 11px;font-size:11.5px;${i === 0 ? 'border-color:var(--sbom);background:var(--sbom-bg)' : ''}"><b>v${v.v}</b> · ${v.when} <span class="muted">· ${v.note}</span></span>`).join('');
  const compRows = ENDPOINT_SBOM_COMPONENTS.map(c => `<tr>
    <td><span style="${MONO};font-weight:500">${c.name}</span></td>
    <td class="muted">${c.version}</td>
    <td style="text-transform:capitalize">${c.type}</td>
    <td style="text-transform:capitalize">${c.eco}</td>
    <td><span class="purl-cell" title="${c.purl}">${c.purl}</span></td>
    <td>${c.license}</td>
    <td>${originSrcPill(c.origin)}</td>
  </tr>`).join('');
  const prodSwitcher = epProds.length ? `
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <span class="muted" style="font-size:11.5px">${epProds.length > 1 ? epProds.length + ' products on this host — pick one:' : 'Product:'}</span>
        ${epProds.map(p => `<span data-prod-sw="${p.id}" style="cursor:pointer;border:1px solid ${selProd && p.id === selProd.id ? 'var(--sbom)' : 'var(--border)'};background:${selProd && p.id === selProd.id ? 'var(--sbom-bg)' : '#fff'};border-radius:8px;padding:5px 11px;font-size:11.5px;font-weight:${selProd && p.id === selProd.id ? '600' : '400'}">${p.name}${p.version && p.version !== '—' ? ' <span class="muted" style="font-weight:400">' + p.version + '</span>' : ''}${p.findings ? ' <span style="color:var(--prio-high)">· ' + p.findings + '</span>' : ''}</span>`).join('')}
      </div>` : '';
  // ---- living-SBOM version compare (full diff opens in an overlay) ----
  const vNums = m.versions.map(x => x.v);
  const cmpFrom = vNums[1] || vNums[0], cmpTo = vNums[0];
  const sbomPane = `
    <div style="padding:6px 18px 14px">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap">
        <span class="section-title" style="margin:0">${selProd ? selProd.name + ' — SBOM' : 'Component SBOM'}</span>
        <span class="sbom-badge">${pFmt}</span>
        <div class="spacer" style="flex:1"></div>
        <button class="btn-outline btn" data-act="dl-cdx">${UI.download} CycloneDX</button>
        <button class="btn-outline btn" data-act="dl-spdx">${UI.download} SPDX</button>
        <button class="btn btn-primary" data-act="gen-sbom">${UI.refresh} Re-scan components</button>
      </div>
      <div class="sbom-banner" style="margin:0 0 14px">${UI.info}<span><b>Generated on this endpoint by the ServiceOps agent</b> (${m.tool}) — asset-native, no external scanner.${selProd ? ' Scoped to product <b>' + selProd.name + (selProd.version && selProd.version !== '—' ? ' ' + selProd.version : '') + '</b> — co-located products keep separate SBOMs.' : ''} Auto-linked to <b>${e.ci}</b> + its mapped services, and signed (${m.signer}).</span></div>
      <div class="prop-grid" style="margin-bottom:16px">
        ${prop('Product', selProd ? selProd.name + (selProd.version && selProd.version !== '—' ? ' · ' + selProd.version : '') : '—')}${prop('Format', pFmt)}${prop('Generated', pGen)}${prop('Version', 'v' + pVer + ' · living SBOM')}
        ${prop('Components', pComps)}${prop('Signed', '<span style="color:var(--sbom)">cosign ✓</span>')}${prop('CMDB link', e.asset + ' · ' + e.ci)}${prop('Resource throttle', 'Off-peak · ≤ 15% CPU')}
      </div>
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;flex-wrap:wrap">
        <span style="font-size:11px;color:var(--text-3);text-transform:uppercase;letter-spacing:.04em">Living SBOM — version history</span>
        <div class="spacer" style="flex:1"></div>
        <button class="btn-outline btn" data-act="open-compare" style="height:30px;font-size:12px">${UI.git || ''} Compare versions</button>
      </div>
      <div style="display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap">${verChips}</div>
      <div class="tbl-wrap"><table class="list">
        <thead><tr><th>Component</th><th>Version</th><th>Type</th><th>Ecosystem</th><th>PURL</th><th>License</th><th>Origin</th></tr></thead>
        <tbody>${compRows}</tbody>
      </table></div>
      <div class="muted" style="font-size:11.5px;padding:10px 2px">Showing ${ENDPOINT_SBOM_COMPONENTS.length} of ${pComps} components${selProd ? ' for ' + selProd.name : ''} · captures the CERT-In minimum elements (supplier, license, origin, direct + transitive dependencies, hash).</div>
    </div>`;

  // ---- CBOM (cryptographic BOM) — product-scoped, same product/path as the SBOM ----
  const cryptoAssets = (typeof ENDPOINT_CRYPTO_ASSETS !== 'undefined' && ENDPOINT_CRYPTO_ASSETS[e.id]) || [];
  const selCrypto = (typeof cryptoForProduct === 'function') ? cryptoForProduct(e.id, selProd ? selProd.id : null) : cryptoAssets;
  const CBOM_RISK_SEV = { HIGH: 'Critical', MEDIUM: 'Medium', LOW: 'Low' };
  const cQv = selCrypto.filter(a => a.quantumVulnerable).length;
  const pcbom = (typeof PRODUCT_CBOM !== 'undefined' && selProd && PRODUCT_CBOM[selProd.id]) ? PRODUCT_CBOM[selProd.id] : null;
  const cbomVersions = pcbom ? pcbom.versions : [{ v: selProd ? selProd.ver : 1, when: selProd ? selProd.gen : '—', note: 'current crypto scan' }];
  const cbomVerChips = cbomVersions.map((v, i) => `<span style="border:1px solid var(--border);border-radius:8px;padding:6px 11px;font-size:11.5px;${i === 0 ? 'border-color:var(--sbom);background:var(--sbom-bg)' : ''}"><b>v${v.v}</b> · ${v.when} <span class="muted">· ${v.note}</span></span>`).join('');
  const cbomCanCompare = !!(pcbom && pcbom.versions.length > 1);
  const cbomVNums = cbomVersions.map(x => x.v);
  const cbomCmpFrom = cbomVNums[1] || cbomVNums[0], cbomCmpTo = cbomVNums[0];
  const cbomRows = selCrypto.map(a => `<tr>
    <td><span style="${MONO};font-weight:500">${a.name}</span></td>
    <td style="text-transform:capitalize">${a.type}</td>
    <td class="cell-mono" style="${MONO};font-size:11.5px">${a.algorithm}</td>
    <td>${a.quantumVulnerable ? sevBadge('High') : sevBadge('Low')}<span class="muted" style="font-size:10.5px;margin-left:5px">${a.quantumVulnerable ? 'pre-2030 track' : 'PQC-safe'}</span></td>
    <td>${sevBadge(CBOM_RISK_SEV[a.risk] || 'Unspecified')}</td>
    <td class="muted" style="font-size:11.5px">${a.location}</td>
    <td class="muted">${a.expiry}</td>
  </tr>`).join('');
  const cbomPane = `
    <div style="padding:6px 18px 14px">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap">
        <span class="section-title" style="margin:0">${selProd ? selProd.name + ' — CBOM' : 'Cryptographic Bill of Materials'}</span>
        <span class="sbom-badge">CycloneDX 1.6 · filesystem scan</span>
        <div class="spacer" style="flex:1"></div>
        <button class="btn-outline btn" data-act="dl-cbom">${UI.download} CycloneDX CBOM</button>
        <button class="btn btn-primary" data-act="gen-cbom">${UI.refresh} Re-scan crypto assets</button>
      </div>
      <div class="sbom-banner" style="margin:0 0 14px">${UI.info}<span><b>Discovered on this endpoint by the ServiceOps agent</b> — certificates, TLS/protocol config and crypto-providing libraries${selProd ? ' under <b>' + selProd.name + '</b>’s path (<span style="' + MONO + '">' + (selProd.path || '/') + '</span>)' : ''}. Filesystem-based inventory, not a source-code decompile. <b>Quantum status</b> and legacy-hash <b>risk</b> are independent findings — a large RSA key can be quantum-vulnerable while carrying no legacy-hash risk, and vice versa.</span></div>
      <div class="prop-grid" style="margin-bottom:16px">
        ${prop('Product', selProd ? selProd.name + (selProd.version && selProd.version !== '—' ? ' · ' + selProd.version : '') : 'Host-level')}${prop('Path', selProd ? '<span style="' + MONO + '">' + (selProd.path || '/') + '</span>' : '—')}${prop('Crypto assets', selCrypto.length)}${prop('On pre-2030 track', cQv + ' of ' + selCrypto.length)}
        ${prop('Version', 'v' + (cbomVNums[0] || 1) + ' · living CBOM')}${prop('CMDB link', e.asset + ' · ' + e.ci)}${prop('Scan method', 'keytool + crypto-lib detection')}${prop('Signed', '<span style="color:var(--sbom)">cosign ✓</span>')}
      </div>
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;flex-wrap:wrap">
        <span style="font-size:11px;color:var(--text-3);text-transform:uppercase;letter-spacing:.04em">Living CBOM — version history</span>
        <div class="spacer" style="flex:1"></div>
        ${cbomCanCompare ? `<button class="btn-outline btn" data-act="open-cbom-compare" style="height:30px;font-size:12px">${UI.git || ''} Compare versions</button>` : `<span class="muted" style="font-size:11px">Single version — compare available after the next scan</span>`}
      </div>
      <div style="display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap">${cbomVerChips}</div>
      <div class="tbl-wrap"><table class="list">
        <thead><tr><th>Asset</th><th>Type</th><th>Algorithm</th><th>Quantum status</th><th>Risk</th><th>Location</th><th>Expiry</th></tr></thead>
        <tbody>${cbomRows || '<tr><td colspan="7" class="muted" style="padding:16px">No cryptographic assets discovered for this product.</td></tr>'}</tbody>
      </table></div>
      <div class="muted" style="font-size:11.5px;padding:10px 2px">Legacy-hash risk (MD5/SHA-1) and quantum-vulnerability (RSA/ECC/DH) are scored separately — see the banner above.</div>
    </div>`;

  // ---- AI BOM (AI/ML components) — product-scoped, same product/path as SBOM & CBOM ----
  const aiAssets = (typeof ENDPOINT_AI_ASSETS !== 'undefined' && ENDPOINT_AI_ASSETS[e.id]) || [];
  const selAi = (typeof aiForProduct === 'function') ? aiForProduct(e.id, selProd ? selProd.id : null) : aiAssets;
  const AI_LICRISK_SEV = { HIGH: 'Critical', MEDIUM: 'Medium', LOW: 'Low' };
  const aiProvBadge = (pv) => pv === 'Verified' ? '<span class="chip" style="background:#e7f6e7;border-color:#bfe3bf;color:#3c6b13">Verified</span>' : pv === 'Unverified' ? '<span class="chip" style="background:#fdecea;border-color:#f6c9c2;color:#c0392b">Unverified</span>' : '<span class="chip">Internal</span>';
  const aiModels = selAi.filter(a => a.type === 'model').length;
  const aiHighLic = selAi.filter(a => a.licenseRisk === 'HIGH').length;
  const paibom = (typeof PRODUCT_AIBOM !== 'undefined' && selProd && PRODUCT_AIBOM[selProd.id]) ? PRODUCT_AIBOM[selProd.id] : null;
  const aiVersions = paibom ? paibom.versions : [{ v: selProd ? selProd.ver : 1, when: selProd ? selProd.gen : '—', note: 'current AI scan' }];
  const aiVerChips = aiVersions.map((v, i) => `<span style="border:1px solid var(--border);border-radius:8px;padding:6px 11px;font-size:11.5px;${i === 0 ? 'border-color:var(--sbom);background:var(--sbom-bg)' : ''}"><b>v${v.v}</b> · ${v.when} <span class="muted">· ${v.note}</span></span>`).join('');
  const aiCanCompare = !!(paibom && paibom.versions.length > 1);
  const aiVNums = aiVersions.map(x => x.v);
  const aiCmpFrom = aiVNums[1] || aiVNums[0], aiCmpTo = aiVNums[0];
  const aiRows = selAi.map(a => `<tr>
    <td><span style="${MONO};font-weight:500">${a.name}</span></td>
    <td style="text-transform:capitalize">${a.type}<span class="muted" style="font-size:10.5px;display:block">${a.modelType || ''}</span></td>
    <td>${a.version === '—' ? '<span class="muted">—</span>' : `<span class="badge badge-neutral">${a.version}</span>`}</td>
    <td class="muted" style="font-size:11.5px">${a.provider}</td>
    <td>${a.license}</td>
    <td>${aiProvBadge(a.provenance)}</td>
    <td>${sevBadge(AI_LICRISK_SEV[a.licenseRisk] || 'Unspecified')}</td>
  </tr>`).join('');
  const aibomPane = `
    <div style="padding:6px 18px 14px">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap">
        <span class="section-title" style="margin:0">${selProd ? selProd.name + ' — AI BOM' : 'AI Bill of Materials'}</span>
        <span class="sbom-badge">CycloneDX 1.6 · ML-BOM</span>
        <div class="spacer" style="flex:1"></div>
        <button class="btn-outline btn" data-act="dl-aibom">${UI.download} Export AI BOM</button>
        <button class="btn btn-primary" data-act="gen-aibom">${UI.refresh} Re-scan AI components</button>
      </div>
      <div class="sbom-banner" style="margin:0 0 14px">${UI.info}<span><b>AI/ML components discovered by the ServiceOps agent</b> — models, datasets and ML frameworks${selProd ? ' under <b>' + selProd.name + '</b>’s path (<span style="' + MONO + '">' + (selProd.path || '/') + '</span>)' : ''}. <b>Provenance</b> (supply-chain trust) and <b>license risk</b> (usage restrictions) are independent findings — a well-trusted model can still carry a restrictive, non-commercial license, and vice versa.</span></div>
      <div class="prop-grid" style="margin-bottom:16px">
        ${prop('Product', selProd ? selProd.name + (selProd.version && selProd.version !== '—' ? ' · ' + selProd.version : '') : 'Host-level')}${prop('Path', selProd ? '<span style="' + MONO + '">' + (selProd.path || '/') + '</span>' : '—')}${prop('AI components', selAi.length)}${prop('Models', String(aiModels))}
        ${prop('License-flagged', aiHighLic + ' high-risk')}${prop('Version', 'v' + (aiVNums[0] || 1) + ' · living AI BOM')}${prop('CMDB link', e.asset + ' · ' + e.ci)}${prop('Signed', '<span style="color:var(--sbom)">cosign ✓</span>')}
      </div>
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;flex-wrap:wrap">
        <span style="font-size:11px;color:var(--text-3);text-transform:uppercase;letter-spacing:.04em">Living AI BOM — version history</span>
        <div class="spacer" style="flex:1"></div>
        ${aiCanCompare ? `<button class="btn-outline btn" data-act="open-aibom-compare" style="height:30px;font-size:12px">${UI.git || ''} Compare versions</button>` : `<span class="muted" style="font-size:11px">Single version — compare available after the next scan</span>`}
      </div>
      <div style="display:flex;gap:8px;margin-bottom:16px;flex-wrap:wrap">${aiVerChips}</div>
      <div class="tbl-wrap"><table class="list">
        <thead><tr><th>Component</th><th>Kind</th><th>Version</th><th>Provider / source</th><th>License</th><th>Provenance</th><th>License risk</th></tr></thead>
        <tbody>${aiRows || '<tr><td colspan="7" class="muted" style="padding:16px">No AI/ML components discovered for this product.</td></tr>'}</tbody>
      </table></div>
      <div class="muted" style="font-size:11.5px;padding:10px 2px">Provenance (supply-chain trust) and license risk (usage rights) are scored separately — see the banner above.</div>
    </div>`;

  // ---- Products & scan scopes tab (customer names each product + its path on THIS host; scan → per-product SBOM) ----
  const scopeProds = (typeof ENDPOINT_PRODUCTS !== 'undefined' && ENDPOINT_PRODUCTS[e.id]) || [];
  if (!HOST_EXCLUDES[e.id]) HOST_EXCLUDES[e.id] = defaultExcludes(e);
  const excludes = HOST_EXCLUDES[e.id];
  const scStat = (s) => s === 'generated'
    ? '<span class="chip" style="background:#e7f6e7;border-color:#bfe3bf;color:#3c6b13">Scanned</span>'
    : '<span class="chip" style="background:#fdf3e3;border-color:#f0d8a8;color:#8a5a12">Not scanned</span>';
  const scInS = 'height:34px;padding:0 9px;border:1px solid var(--border);border-radius:6px;font-size:12.5px;color:var(--text)';
  const scRows = scopeProds.length ? scopeProds.map((p, i) => `<tr>
      <td><span style="font-weight:600">${p.name}</span></td>
      <td class="muted">${p.version && p.version !== '—' ? p.version : '—'}</td>
      <td>${p.path ? `<span style="${MONO};font-size:11.5px">${p.path}</span>` : '<span class="muted">—</span>'}${p.exclude && p.exclude.length ? `<div class="muted" style="font-size:10.5px;margin-top:2px">− excl: ${p.exclude.join(', ')}</div>` : ''}</td>
      <td class="muted" style="font-size:11.5px">${p.manual ? 'manual entry' : 'agent · discovered'}</td>
      <td>${scStat(p.status)}${p.status === 'generated' ? ` <span class="muted" style="font-size:11px">· ${p.comps || 0} comps · ${p.gen || ''}</span>` : ''}</td>
      <td style="text-align:right"><span data-scope-del="${i}" title="Remove" style="cursor:pointer;color:var(--text-3);font-size:14px;padding:0 4px">✕</span></td>
    </tr>`).join('') : `<tr><td colspan="6" class="muted" style="padding:16px">No products defined yet — add one below, or Auto-detect from discovered software.</td></tr>`;
  const exclChips = excludes.map((x, i) => `<span class="chip" style="display:inline-flex;align-items:center;gap:6px;${MONO};font-size:11px">${x}<span data-excl-del="${i}" title="Remove" style="cursor:pointer;color:var(--text-3);font-family:inherit">✕</span></span>`).join('');
  const scopesPane = `
    <div style="padding:14px 18px">
      <div class="sbom-banner" style="margin:0 0 14px">${UI.info}<span>Define which <b>products</b> run on this host and <b>where they live</b> — paths are per-host, there's no fixed convention (e.g. <span style="${MONO}">C:\\Program Files\\Payments</span> or <span style="${MONO}">/opt/payments</span>). The agent scans each path and generates that product's SBOM; anything unlisted rolls up to <b>OS / base platform</b>.</span></div>
      <div class="tbl-wrap"><table class="list">
        <thead><tr><th>Product</th><th>Version</th><th>Path on this host</th><th>Source</th><th>Status</th><th></th></tr></thead>
        <tbody>${scRows}</tbody>
      </table></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:12px 2px 0">
        <input data-scope-name placeholder="Product name (e.g. Payments Web)" style="${scInS};flex:1;min-width:140px">
        <input data-scope-ver placeholder="Version" style="${scInS};width:80px">
        <input data-scope-path placeholder="Path — e.g. C:\\Program Files\\Payments   or   /opt/payments" style="${scInS};flex:2;min-width:200px">
        <input data-scope-excl placeholder="Exclude here (optional, comma-sep)" style="${scInS};flex:1;min-width:160px">
        <button class="btn btn-outline" data-scope-add>＋ Add product</button>
      </div>

      <div style="margin-top:18px">
        <div style="font-size:11px;color:var(--text-3);text-transform:uppercase;letter-spacing:.04em;margin-bottom:8px">Exclude paths <span style="text-transform:none;letter-spacing:0">— skipped everywhere on this host (glob patterns); applies to every product <b>and</b> the OS-base scan. Keeps runtime data/logs out and stops scans stalling.</span></div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
          ${exclChips}
          <input data-excl-input placeholder="Add pattern — e.g. **/logs, /data, C:\\...\\Temp" style="${scInS};min-width:230px">
          <button class="btn btn-outline" data-excl-add>＋ Add</button>
        </div>
      </div>

      <div style="display:flex;gap:8px;margin-top:18px;align-items:center">
        <button class="btn btn-outline" data-scope-auto>${UI.refresh} Auto-detect from discovered software</button>
        <div class="spacer" style="flex:1"></div>
        <button class="btn btn-primary" data-scope-scan>${UI.refresh} Run scan · ${scopeProds.length} scope${scopeProds.length === 1 ? '' : 's'} · ${excludes.length} exclude${excludes.length === 1 ? '' : 's'}</button>
      </div>
    </div>`;

  // ---- BOM tab: pick a PRODUCT first, then the bill-of-materials type (SBOM / CBOM / …) ----
  // Product is the primary axis — each product has its own SBOM and CBOM under its path.
  const bomSub = State.bomSub || (epProds.length ? 'sbom' : (cryptoAssets.length ? 'cbom' : 'sbom'));
  const BOM_TYPES = [
    { key: 'sbom', label: 'SBOM', count: selProd ? selProd.comps : m.total, sub: 'Software' },
    { key: 'cbom', label: 'CBOM', count: selCrypto.length, sub: 'Cryptographic' },
    { key: 'aibom', label: 'AI BOM', count: selAi.length, sub: 'AI / ML' },
    // more bill-of-materials types slot in here (same product-scoped shape)
  ];
  const bomSeg = BOM_TYPES.map(t => {
    const on = bomSub === t.key;
    return `<span data-bom-sub="${t.key}" title="${t.sub} Bill of Materials" style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:6px 14px;border-radius:7px;font-size:12.5px;font-weight:${on ? '600' : '400'};color:${on ? 'var(--brand-alt,#0089c2)' : 'var(--text-2)'};background:${on ? '#fff' : 'transparent'};box-shadow:${on ? '0 1px 2px rgba(16,42,67,.10)' : 'none'};transition:all .12s">${t.label}<span style="font-size:10.5px;color:${on ? 'var(--text-3)' : 'var(--text-4,#9fb0c0)'};font-weight:400">${t.count}</span></span>`;
  }).join('');
  const bomPane = `
    <div style="padding:14px 18px 0;display:flex;flex-direction:column;gap:11px">
      ${prodSwitcher || '<span class="muted" style="font-size:11.5px">Host-level scope — no product defined on this CI yet.</span>'}
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
        <div style="display:inline-flex;background:var(--hover-bg,#eef2f6);border-radius:9px;padding:3px;gap:2px">${bomSeg}</div>
        <span class="muted" style="font-size:11px">${selProd ? selProd.name + ' — one bill of materials per type: software, cryptographic, AI/ML.' : 'Software, cryptographic and AI/ML bills of materials.'}</span>
      </div>
    </div>
    ${bomSub === 'aibom' ? aibomPane : bomSub === 'cbom' ? cbomPane : sbomPane}`;

  const pane = tab === 'bom' ? bomPane : tab === 'scopes' ? scopesPane : tab === 'vulnerabilities' ? vulnPane
    : `<div class="empty" style="min-height:300px">${UI.info} No data found.</div>`;
  const TABS = [['vulnerabilities', 'Vulnerabilities'], ['bom', 'BOM'], ['scopes', 'Products & scan scopes'], ['patches', 'Patches'], ['installation', 'Installation'], ['notes', 'Notes'], ['audit', 'Audit Trail']];
  const tabsHtml = TABS.map(([k, l]) => `<div class="tab ${tab === k ? 'active' : ''}" data-tab="${k}" ${k === 'bom' ? 'title="Software (SBOM) & cryptographic (CBOM) bills of materials"' : ''}>${l}${k === 'bom' ? ' <span style="width:6px;height:6px;border-radius:50%;background:var(--sbom);display:inline-block"></span>' : ''}</div>`).join('');

  view.innerHTML = `
    <div class="page white" style="overflow:hidden">
      <div class="page-head" style="gap:10px">
        <button class="btn-icon-sq" data-nav="#/vulnerability/endpoint">${UI.chevLeft}</button>
        <span class="id-pill">${e.id}</span>
        <span class="page-title" style="font-size:16px">${e.host}</span>
        <span class="muted" style="font-size:12px">Tue, Jun 16, 2026 04:12 PM</span>
        <div class="spacer"></div>
        <button class="btn btn-primary">${UI.refresh} Scan Now</button>
      </div>
      <div style="display:grid;grid-template-columns:1fr 300px;flex:1;min-height:0">
        <div style="overflow:auto;border-right:1px solid var(--border)">
          <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:16px;padding:16px 18px;border-bottom:1px solid var(--border)">
            ${prop('System Health', '<span style="color:var(--success)">● Healthy</span>')}
            ${prop('Used By', e.user)}${prop('IP Address', e.ip)}${prop('Host Name', e.host)}${prop('Architecture', e.arch)}${prop('OS Name', e.os)}
          </div>
          <div class="tabs">${tabsHtml}</div>
          ${pane}
        </div>
        <div style="overflow:auto;padding:16px 18px;background:#fff">
          <div class="sublabel" style="margin-bottom:14px">Other Info</div>
          ${info('Asset ID', `<span class="id-pill">${e.asset}</span>`)}${info('CI ID', `<span class="id-pill">${e.ci}</span>`)}${info('Agent ID', `<span class="id-pill">${e.agent}</span>`)}
          ${info('Reboot Required', 'No')}${info('Agent Version', e.agentVer)}${info('MAC Address', e.mac)}${info('Domain Name', e.domain)}${info('Remote Office', 'Local Office')}${info('Last Logged In User', e.user)}${info('Language', 'English (United States)')}
          <div class="sublabel" style="margin:16px 0 12px">Scan Info</div>
          ${info('Patch Scan Date', 'Tue, Jun 16, 2026 08:33 AM · <span style="color:var(--warning)">In Progress</span>')}
          ${info('Vulnerability Scan Date', 'Sun, Jun 14, 2026 04:07 PM · <span style="color:var(--warning)">In Progress</span>')}
          ${info('SBOM (agent)', '<span style="color:var(--sbom)">v3 · current</span> · CycloneDX 1.6')}
        </div>
      </div>
    </div>`;
  view.querySelectorAll('[data-tab]').forEach(t => t.onclick = () => { State.epTab = t.dataset.tab; Pages.endpointDetail(view, id); });
  view.querySelectorAll('[data-bom-sub]').forEach(el => el.onclick = () => { State.bomSub = el.dataset.bomSub; Pages.endpointDetail(view, id); });
  view.querySelectorAll('[data-prod-sw]').forEach(el => el.onclick = () => { State.epProduct = el.dataset.prodSw; Pages.endpointDetail(view, id); });
  view.querySelectorAll('[data-nav]').forEach(el => el.onclick = (ev) => { ev.stopPropagation(); location.hash = el.dataset.nav; });
  const gen = view.querySelector('[data-act="gen-sbom"]');
  if (gen) gen.onclick = () => toast('Component scan queued', 'Agent SBOM regeneration scheduled (off-peak, ≤15% CPU). A new living-SBOM version appears when the scan completes.');
  view.querySelectorAll('[data-act="dl-cdx"],[data-act="dl-spdx"]').forEach(b => b.onclick = () => toast('Export', 'SBOM exported (' + (b.dataset.act === 'dl-cdx' ? 'CycloneDX 1.6' : 'SPDX 2.3') + ') — signed bundle.'));
  const genCbom = view.querySelector('[data-act="gen-cbom"]');
  if (genCbom) genCbom.onclick = () => toast('Crypto scan queued', 'Agent cryptographic-asset scan scheduled (off-peak). Certificates, algorithms and libraries are re-discovered from the filesystem.');
  const dlCbom = view.querySelector('[data-act="dl-cbom"]');
  if (dlCbom) dlCbom.onclick = () => toast('Export', 'CBOM exported (CycloneDX 1.6, cryptographic-asset components).');
  const genAibom = view.querySelector('[data-act="gen-aibom"]');
  if (genAibom) genAibom.onclick = () => toast('AI scan queued', 'Agent AI/ML-component scan scheduled (off-peak). Models, datasets and frameworks are re-discovered from the filesystem.');
  const dlAibom = view.querySelector('[data-act="dl-aibom"]');
  if (dlAibom) dlAibom.onclick = () => toast('Export', 'AI BOM exported (CycloneDX 1.6 ML-BOM — models, datasets, frameworks).');
  // living-SBOM version compare (opens the full GitHub-PR-style diff overlay)
  const cmpBtn = view.querySelector('[data-act="open-compare"]');
  if (cmpBtn) cmpBtn.onclick = () => openSbomCompare(e, cmpFrom, cmpTo);
  // living-CBOM version compare (same overlay, crypto-asset semantics), scoped to the selected product
  const cmpCbomBtn = view.querySelector('[data-act="open-cbom-compare"]');
  if (cmpCbomBtn) cmpCbomBtn.onclick = () => openCbomCompare(e, selProd, cbomCmpFrom, cbomCmpTo);
  // living-AIBOM version compare (same overlay, AI/ML semantics), scoped to the selected product
  const cmpAiBtn = view.querySelector('[data-act="open-aibom-compare"]');
  if (cmpAiBtn) cmpAiBtn.onclick = () => openAibomCompare(e, selProd, aiCmpFrom, aiCmpTo);

  // ---- Products & scan scopes: name + path per product, then scan → per-product SBOMs ----
  const scReload = () => Pages.endpointDetail(view, id);
  const scList = () => (ENDPOINT_PRODUCTS[e.id] = ENDPOINT_PRODUCTS[e.id] || []);
  const addB = view.querySelector('[data-scope-add]');
  if (addB) addB.onclick = () => {
    const nm = (view.querySelector('[data-scope-name]').value || '').trim();
    const pth = (view.querySelector('[data-scope-path]').value || '').trim();
    const vr = (view.querySelector('[data-scope-ver]').value || '').trim();
    const ex = (view.querySelector('[data-scope-excl]').value || '').trim();
    if (!nm || !pth) { toast('Missing info', 'Enter both a product name and its path on this host.'); return; }
    const l = scList();
    l.push({ id: 'APP-' + e.id + '-' + (l.length + 1), name: nm, version: vr || '—', status: 'pending', comps: 0, findings: 0, sources: [], format: '—', gen: '—', ver: 0, root: nm.toLowerCase().replace(/\s+/g, '-'), path: pth, manual: true, exclude: ex ? ex.split(',').map(s => s.trim()).filter(Boolean) : [] });
    scReload();
  };
  view.querySelectorAll('[data-scope-del]').forEach(x => x.onclick = () => { scList().splice(+x.dataset.scopeDel, 1); scReload(); });
  // host-global exclude patterns
  const exclAddB = view.querySelector('[data-excl-add]');
  const exclInput = view.querySelector('[data-excl-input]');
  const addExcl = () => { const v = (exclInput.value || '').trim(); if (!v) return; (HOST_EXCLUDES[e.id] = HOST_EXCLUDES[e.id] || []).push(v); scReload(); };
  if (exclAddB) exclAddB.onclick = addExcl;
  if (exclInput) exclInput.onkeydown = (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); addExcl(); } };
  view.querySelectorAll('[data-excl-del]').forEach(x => x.onclick = () => { (HOST_EXCLUDES[e.id] || []).splice(+x.dataset.exclDel, 1); scReload(); });
  const autoB = view.querySelector('[data-scope-auto]');
  if (autoB) autoB.onclick = () => {
    const l = scList();
    const proposals = [
      { name: 'ServiceOps Agent', version: e.agentVer || '8.7.408', path: 'C:\\Program Files\\ServiceOps\\Agent' },
      { name: 'OS / base platform', version: '—', path: 'C:\\Windows' },
    ];
    let n = 0;
    proposals.forEach(pr => { if (!l.some(p => p.name === pr.name)) { l.push({ id: 'APP-' + e.id + '-D' + (l.length + 1), name: pr.name, version: pr.version, status: 'pending', comps: 0, findings: 0, sources: [], format: '—', gen: '—', ver: 0, root: pr.name.toLowerCase().replace(/\s+/g, '-'), path: pr.path }); n++; } });
    toast(n ? 'Products proposed' : 'Nothing new', n ? (n + ' product(s) proposed from discovered software & services — review the paths, then Run scan.') : 'No new products beyond those already listed.');
    scReload();
  };
  const scanB = view.querySelector('[data-scope-scan]');
  if (scanB) scanB.onclick = () => {
    const l = scList();
    if (!l.length) { toast('No scan scopes', 'Add at least one product + path (or Auto-detect) before scanning.'); return; }
    const today = new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
    l.forEach(p => {
      p.comps = p.comps || (40 + (p.name ? p.name.length * 11 : 30));
      p.sources = (p.sources && p.sources.length) ? p.sources : ['agent'];
      p.format = (p.format && p.format !== '—') ? p.format : 'CycloneDX 1.6';
      p.status = 'generated'; p.gen = today; p.ver = (p.ver || 0) + 1;
    });
    toast('Scan complete', l.length + ' path(s) scanned on ' + e.host + ' (' + (HOST_EXCLUDES[e.id] || []).length + ' exclude patterns applied) → per-product SBOMs generated. See the SBOM tab or the BOM Inventory.');
    scReload();
  };
};

/* ---- CMDB ---- */
Pages.cmdb = (view) => {
  const tree = CMDB_TREE.map(t => `<div class="tree-node child">${UI.chevRight}${icon('cmdb')}<span>${t}</span></div>`).join('');
  const rows = CMDB_CIS.map(c => `
    <tr>
      <td><span class="id-pill">${c.id}</span></td>
      <td><span class="status open"><span class="dot" style="background:var(--success)"></span></span>${c.name}</td>
      <td>${c.type}</td>
      <td><span class="status"><span class="dot" style="background:var(--text-2)"></span>${c.status}</span></td>
      <td class="muted">${c.host}</td>
      <td class="muted">${c.ip}</td>
    </tr>`).join('');
  view.innerHTML = `
    <div class="page white">
      <div class="page-head"><span class="page-title">CMDB</span></div>
      <div class="split">
        <div class="split-left">
          <input class="tree-search" placeholder="Search"/>
          <div class="tree-node root">${UI.chevDown}${icon('cmdb')}<span>Base CI</span></div>
          ${tree}
        </div>
        <div class="split-right">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
            <span class="section-title" style="margin:0">Base CI</span>
            <button class="dd-trigger" style="font-size:13px">All CI <span class="chev">${UI.chevDown}</span></button>
            <div class="spacer" style="flex:1"></div>
            <button class="btn-icon-sq">${UI.exportf}</button>
            <button class="btn-icon-sq">${UI.download}</button>
            <button class="btn-icon-sq">${UI.refresh}</button>
            <button class="btn-icon-sq">${UI.columns}</button>
            <button class="btn-icon-sq">${UI.kebab}</button>
          </div>
          <input class="panel-search" placeholder="Select field or enter a keyword to search..."/>
          <table class="list">
            <thead><tr><th>ID</th><th>Name</th><th>CI Type</th><th>Status</th><th>Host Name</th><th>IP Address</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
          <div class="pagination"><button class="pg-btn active">1</button><select class="pg-select"><option>25</option></select><span>Items Per Page</span><span class="pg-right">Showing 1-2 of 2 CMDB</span></div>
        </div>
      </div>
    </div>`;
};

/* ---- Knowledge ---- */
Pages.knowledge = (view) => {
  const folders = KNOWLEDGE_FOLDERS.map(f => `
    <div class="folder">${f.trash ? UI.trash : UI.folder}<span>${f.label}</span>${f.count !== null ? `<span class="count">${f.count}</span>` : ''}</div>`).join('');
  const emptyTable = (t) => `
    <div class="section-title">${t}</div>
    <table class="list"><thead><tr><th>ID</th><th>Subject</th><th>Created Date</th><th>Actions</th></tr></thead>
    <tbody><tr><td colspan="4"><div class="empty" style="min-height:120px">${UI.info} No Data Found</div></td></tr></tbody></table>`;
  view.innerHTML = `
    <div class="page white">
      <div class="page-head"><span class="page-title">Knowledge</span><div class="spacer"></div><button class="btn btn-primary">Create</button></div>
      <div style="padding:14px 16px"><input class="panel-search" placeholder="Select field or enter a keyword to search..."/></div>
      <div class="split" style="border:0">
        <div class="split-left">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px"><span class="sublabel" style="margin:0">Folders</span><span style="color:var(--brand)">${UI.plusBox}</span></div>
          <input class="tree-search" placeholder="Search"/>
          ${folders}
        </div>
        <div class="split-right">${emptyTable('Most Read')}<div style="height:18px"></div>${emptyTable('Most Helpful')}</div>
      </div>
    </div>`;
};

/* ---- Reports (permission-limited, matches what pmg sees) ---- */
Pages.reports = (view) => {
  const links = REPORT_CATEGORIES.map(c => {
    const main = `<div class="report-link ${c.label === State.reportCat ? 'active' : ''}" data-cat="${c.label}">${icon(c.icon)}<span>${c.label}</span></div>`;
    const kids = (c.children || []).map(k => `<div class="report-link child">${icon('asset')}<span>${k}</span></div>`).join('');
    return main + kids;
  }).join('');
  view.innerHTML = `
    <div class="page white">
      <div class="page-head"><span class="page-title">Reports</span><div class="spacer"></div><button class="btn-outline btn">View History</button><button class="btn btn-primary" style="margin-left:6px">Create</button></div>
      <div style="display:flex;flex:1;min-height:0">
        <div class="reports-nav">${links}</div>
        <div style="flex:1;display:flex;flex-direction:column">
          <div style="padding:14px 18px"><div class="sublabel">${State.reportCat}</div>
            <div style="display:flex;gap:8px"><input class="panel-search" style="margin:0" placeholder="Search"/><button class="btn-icon-sq">${UI.filter}</button></div>
          </div>
          <div class="perm-error">${UI.info} You do not have permission to perform this operation.</div>
        </div>
      </div>
    </div>`;
  view.querySelectorAll('.report-link[data-cat]').forEach(l => l.onclick = () => { State.reportCat = l.dataset.cat; Pages.reports(view); toast('Error', 'You do not have permission to View ' + l.dataset.cat + ' Reports.'); });
};

/* ---- My Approvals ---- */
Pages.approval = (view) => {
  const tabs = APPROVAL_TABS.map(t => `<div class="tab ${t === State.approvalTab ? 'active' : ''}" data-tab="${t}">${t}</div>`).join('');
  view.innerHTML = `
    <div class="page white">
      <div class="page-head"><span class="page-title">My Approvals</span></div>
      <div class="tabs">${tabs}</div>
      <div class="tbl-wrap"><table class="list">
        <thead><tr><th>Name</th><th>Type</th><th>Requested By</th><th>Subject</th><th>Status</th><th>Created Date</th><th>Actions</th></tr></thead>
        <tbody><tr><td colspan="7"><div class="empty">${UI.info} No Data Found</div></td></tr></tbody>
      </table></div>
    </div>`;
  view.querySelectorAll('.tab').forEach(t => t.onclick = () => { State.approvalTab = t.dataset.tab; Pages.approval(view); });
};

/* ---- Calendar ---- */
Pages.calendar = (view) => {
  const hours = []; for (let h = 0; h < 24; h++) hours.push(h);
  const fmt = (h) => h === 0 ? '12am' : h < 12 ? h + 'am' : h === 12 ? '12pm' : (h - 12) + 'pm';
  const headCells = CALENDAR.days.map(d => `<div class="cal-day">${d.label}</div>`).join('');
  const rows = hours.map(h => {
    const cells = CALENDAR.days.map((d, di) => {
      const ev = CALENDAR.events.find(e => e.day === di && e.hour === h);
      const evHtml = ev ? `<div class="cal-event" style="background:${ev.color}">6:00pm ${ev.label}<span class="plus">+${ev.extra}</span></div>` : '';
      return `<div class="cal-cell">${evHtml}</div>`;
    }).join('');
    return `<div class="cal-row"><div class="cal-time">${fmt(h)}</div>${cells}</div>`;
  }).join('');
  view.innerHTML = `
    <div class="page white cal-page">
      <div class="tabs"><div class="tab active">Calendar</div><div class="tab">Technician Leave Calendar</div></div>
      <div class="cal-toolbar">
        <div class="spacer" style="flex:1"></div>
        <button class="btn-outline btn">${icon('request')} Request</button>
        <button class="btn-outline btn">${icon('approval')} Unassigned</button>
        <button class="btn-icon-sq">${UI.filter}</button>
      </div>
      <div class="cal-toolbar" style="padding-top:0">
        <div class="cal-nav"><button>${UI.chevLeft}</button><button>${UI.chevRight}</button></div>
        <button class="today-btn">Today</button>
        <div class="cal-title">${CALENDAR.title}</div>
        <div class="segmented"><button>Day</button><button class="active">Week</button><button>Month</button></div>
      </div>
      <div class="cal-grid">
        <div class="cal-head-row"><div class="cal-corner"></div>${headCells}</div>
        ${rows}
      </div>
    </div>`;
  // scroll to ~6am once laid out (so working hours + evening events are in view)
  const grid = view.querySelector('.cal-grid');
  if (grid) setTimeout(() => { grid.scrollTop = 276; }, 40);
};

/* ---- Admin ---- */
const ADM_ICONS = {
  agent: 'M4 4h16v16H4zM9 9h6v6H9zM9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3',
  endpoint: 'M3 4h18v12H3zM8 20h8M12 16v4',
  account: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2|M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  workflow: 'M6 3v12|M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM15 6a9 9 0 0 1-9 9',
  approval: 'M22 11.1V12a10 10 0 1 1-5.9-9.1M22 4 12 14.01l-3-3',
  bell: 'M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0',
  plug: 'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1',
  users: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2|M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
  lock: 'M5 11h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  org: 'M3 21h18M5 21V7l7-4 7 4v14M9 9h.01M9 13h.01M9 17h.01M15 9h.01M15 13h.01M15 17h.01',
  mail: 'M4 4h16v16H4zM22 6l-10 7L2 6',
  globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z',
  survey: 'M8 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 3h6a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM9 12l2 2 4-4',
  calendar: 'M4 5h16v16H4zM16 3v4M8 3v4M4 10h16',
  book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z',
  cmdb: 'M12 2c-4.4 0-8 1.3-8 3s3.6 3 8 3 8-1.3 8-3-3.6-3-8-3zM4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  discovery: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3',
  patch: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
  box: 'M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z|M3.3 7 12 12l8.7-5M12 22V12',
  sliders: 'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6',
  link: 'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1',
  server: 'M4 4h16v6H4zM4 14h16v6H4z|M7 7h.01M7 17h.01',
  activity: 'M22 12h-4l-3 9L9 3l-3 9H2',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  channel: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  chevR: 'M9 6l6 6-6 6', chevD: 'M6 9l6 6 6-6', chevL: 'M15 6l-6 6 6 6', search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3', ext: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3',
};
const ai = (n, s) => { const raw = ADM_ICONS[n] || ''; const paths = raw.split('|').map(d => `<path d="${d}"></path>`).join(''); const sz = s || 16; return `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`; };
function admInjectStyle() {
  if (document.getElementById('adm-style')) return;
  const s = document.createElement('style'); s.id = 'adm-style';
  s.textContent = `
  .adm{display:flex;height:100%;min-height:560px;background:#fff}
  .adm-nav{width:246px;flex-shrink:0;border-right:1px solid var(--border);padding:14px 10px;overflow:auto;background:#fbfcfd}
  .adm-back{display:flex;align-items:center;gap:6px;color:var(--text-2);font-size:12.5px;cursor:pointer;padding:4px 8px;margin-bottom:10px}.adm-back:hover{color:var(--brand-alt)}
  .adm-search{position:relative;margin-bottom:12px}.adm-search input{width:100%;height:34px;border:1px solid var(--border);border-radius:8px;padding:0 10px 0 30px;font-size:12.5px;background:#fff}
  .adm-search svg{position:absolute;left:9px;top:9px;color:var(--text-3)}
  .adm-nav-group{font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:var(--text-3);padding:12px 10px 5px}
  .adm-nav-item{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:8px;font-size:13px;color:var(--text);cursor:pointer;text-decoration:none}
  .adm-nav-item:hover{background:var(--hover-bg)}.adm-nav-item.active{background:var(--brand-soft,#e1f4fb);color:var(--brand-alt);font-weight:600}
  .adm-nav-item .chev{margin-left:auto;color:var(--text-3)}
  .adm-main{flex:1;min-width:0;overflow:auto;padding:22px 26px 60px}
  .adm-h1{font-size:19px;font-weight:600;letter-spacing:-.01em;margin:0 0 3px}
  .adm-sub{font-size:12.5px;color:var(--text-2);margin-bottom:22px}.adm-sub a{color:var(--brand-alt);cursor:pointer;text-decoration:none}.adm-sub a:hover{text-decoration:underline}
  .adm-flabel{font-size:13px;color:var(--text-2);margin:0 0 10px;font-family:ui-monospace,Menlo,monospace}
  .adm-freq{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:24px}
  .adm-tile{display:flex;gap:12px;align-items:flex-start;border:1px solid var(--border);border-radius:12px;padding:15px 16px;background:#fff;cursor:pointer;transition:border-color .12s,box-shadow .12s}
  .adm-tile:hover{border-color:var(--brand);box-shadow:0 2px 10px rgba(0,120,180,.08)}
  .adm-ico{width:34px;height:34px;border-radius:9px;background:var(--brand-soft,#e1f4fb);color:var(--brand-alt);display:flex;align-items:center;justify-content:center;flex-shrink:0}
  .adm-tname{font-size:13.5px;font-weight:600;margin-bottom:3px}.adm-tdesc{font-size:11.5px;color:var(--text-3);line-height:1.45}
  .adm-sec{border:1px solid var(--border);border-radius:12px;margin-bottom:14px;overflow:hidden;background:var(--surface-2,#f8fafb)}
  .adm-sec-head{display:flex;align-items:center;gap:12px;padding:16px 18px;cursor:pointer}
  .adm-sec-ico{width:34px;height:34px;border-radius:9px;background:#fff;border:1px solid var(--border);color:var(--brand-alt);display:flex;align-items:center;justify-content:center;flex-shrink:0}
  .adm-sname{font-size:15px;font-weight:600}.adm-sdesc{font-size:12px;color:var(--text-2);margin-top:2px}
  .adm-chev{margin-left:auto;color:var(--text-3);transition:transform .15s}.adm-sec.open .adm-chev{transform:rotate(180deg)}
  .adm-sec-body{display:none;padding:0 18px 18px}.adm-sec.open .adm-sec-body{display:block}
  .adm-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
  .adm-sec .adm-tile{background:#fff}
  .bsch-head{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:18px;flex-wrap:wrap}
  .bsch-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:18px}
  .bsch-kpi{border:1px solid var(--border);border-radius:10px;padding:12px 14px;background:#fff}
  .bsch-kpi .l{font-size:11.5px;color:var(--text-3);display:flex;align-items:center;gap:6px}.bsch-kpi .n{font-size:20px;font-weight:700;letter-spacing:-.02em;margin-top:6px}
  .bsch-sw{display:inline-block;width:34px;height:19px;border-radius:20px;background:#cbd5db;position:relative;cursor:pointer;transition:background .15s;vertical-align:middle;flex-shrink:0}
  .bsch-sw i{position:absolute;top:2px;left:2px;width:15px;height:15px;border-radius:50%;background:#fff;transition:left .15s}.bsch-sw.on{background:var(--brand)}.bsch-sw.on i{left:17px}
  .adm-card2{border:1px solid var(--border);border-radius:12px;margin-bottom:16px;overflow:hidden;background:#fff}
  .adm-card2-head{padding:12px 16px;font-weight:600;font-size:13.5px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:8px}
  .bsch-form{border:1px solid var(--brand);border-radius:12px;padding:16px;margin-bottom:16px;background:var(--surface-2,#f8fafb)}
  .bsch-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:12px}
  .bsch-f label{display:block;font-size:11px;color:var(--text-3);margin-bottom:4px}
  .bsch-f input,.bsch-f select{width:100%;height:34px;border:1px solid var(--border);border-radius:7px;padding:0 9px;font-size:12.5px;background:#fff;color:var(--text)}
  .bsch-modal{position:fixed;inset:0;background:rgba(20,33,45,.45);z-index:300;display:flex;align-items:center;justify-content:center;padding:24px}
  .bsch-mcard{background:#fff;width:min(700px,94vw);max-height:88vh;border-radius:14px;box-shadow:0 16px 50px rgba(0,0,0,.28);display:flex;flex-direction:column;overflow:hidden}
  .bsch-mhead{padding:14px 18px;border-bottom:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;font-size:14.5px}
  .bsch-mbody{padding:16px 18px;overflow:auto}
  .bsch-mfoot{padding:12px 18px;border-top:1px solid var(--border);display:flex;align-items:center;gap:10px}
  .bsch-mrow{display:grid;grid-template-columns:1.4fr 1fr 1.5fr 1.2fr;gap:10px}
  .bsch-devlist{border:1px solid var(--border);border-radius:10px;max-height:250px;overflow:auto;padding:4px}
  .dev-grouphead{display:flex;align-items:center;gap:8px;font-weight:600;font-size:12.5px;padding:8px 10px;background:var(--surface-2,#f8fafb);border-radius:7px;cursor:pointer;margin-top:2px}
  .bsch-fdd{background:#fff;border:1px solid var(--border);border-radius:8px;box-shadow:var(--shadow-pop);padding:6px;z-index:60}
  .bsch-fbox{display:flex;align-items:center;gap:8px;height:34px;border:1px solid var(--border);border-radius:7px;padding:0 10px;background:#fff;cursor:text}
  .bsch-fbox input{flex:1;min-width:0;border:none;background:none;font-size:12.5px;color:var(--text);height:100%;padding:0}
  .bsch-fbox input:disabled{cursor:pointer;pointer-events:none}.bsch-fbox input:focus{outline:none}
  .bsch-fbox svg{color:var(--text-3);flex-shrink:0}
  .bsch-linkbtn{font-size:12px;color:var(--brand-alt);cursor:pointer}.bsch-linkbtn:hover{text-decoration:underline}
  .ret-defsel{height:28px;border:1px solid var(--border);border-radius:6px;padding:0 6px;font-size:12.5px;background:#fff;color:var(--text)}
  @media(max-width:1100px){.adm-freq,.adm-cards,.bsch-kpis{grid-template-columns:repeat(2,1fr)}}
  @media(max-width:640px){.bsch-mrow{grid-template-columns:1fr 1fr}}`;
  document.head.appendChild(s);
}
Pages.admin = (view) => {
  admInjectStyle();
  const onSched = location.hash.indexOf('#/admin/bom-scheduler') === 0;
  const onRet = location.hash.indexOf('#/admin/bom-retention') === 0;
  const onLic = location.hash.indexOf('#/admin/bom-licensing') === 0;
  const onPortal = location.hash.indexOf('#/admin/support-portal') === 0;
  const onSub = onSched || onRet || onLic || onPortal;
  const tile = (c) => `<div class="adm-tile" ${c.route ? `data-navroute="${c.route}"` : `data-adm-item="${c.name}"`}><span class="adm-ico">${ai(c.icon, 18)}</span><div style="min-width:0"><div class="adm-tname">${c.name}</div><div class="adm-tdesc">${c.desc}</div></div></div>`;
  const navHtml = `<a class="adm-nav-item${onSub ? '' : ' active'}" data-navroute="#/admin">Overview</a>` + ADMIN.nav.map(g =>
    `<div class="adm-nav-group">${g.group}</div>` + g.items.map(it => {
      const active = (onPortal && it === 'Support Channels') || (onSub && !onPortal && it === 'BOM Management');
      return `<a class="adm-nav-item${active ? ' active' : ''}" data-navcat="${it}">${it}<span class="chev">${ai('chevR', 14)}</span></a>`;
    }).join('')).join('');
  const secHtml = ADMIN.categories.map(c => `
    <div class="adm-sec${c.open ? ' open' : ''}" data-sec="${c.name}">
      <div class="adm-sec-head" data-sectoggle="${c.name}">
        <span class="adm-sec-ico">${ai(c.icon, 18)}</span>
        <div style="min-width:0"><div class="adm-sname">${c.name}</div><div class="adm-sdesc">${c.desc}</div></div>
        <span class="adm-chev">${ai('chevD', 18)}</span>
      </div>
      <div class="adm-sec-body"><div class="adm-cards">${c.sub.map(tile).join('')}</div></div>
    </div>`).join('');
  const overviewMain = `
        <div class="adm-h1">Overview</div>
        <div class="adm-sub">Centralized hub to manage and configure all ITSM settings and modules. <a data-adm-guide>View Setup Guide ${ai('ext', 12)}</a></div>
        <div class="adm-flabel">frequently_used_modules</div>
        <div class="adm-freq">${ADMIN.freq.map(tile).join('')}</div>
        ${secHtml}`;
  view.innerHTML = `
    <div class="adm">
      <aside class="adm-nav">
        <div class="adm-back" data-nav="#/dashboard">${ai('chevL', 15)} Back to app</div>
        <div class="adm-search">${ai('search', 15)}<input data-adm-search placeholder="Search settings"></div>
        ${navHtml}
      </aside>
      ${onPortal
        ? `<div class="adm-portalhost"></div>`
        : `<div class="adm-main">${onSched ? schedulerMain() : onRet ? retentionMain() : onLic ? licensingMain() : overviewMain}</div>`}
    </div>`;

  // The Support Portal module owns its pane entirely — it needs the full
  // height for the layout canvas, so it renders flush rather than inside
  // the standard padded `.adm-main`.
  if (onPortal) {
    view.querySelector('[data-nav]').onclick = (e) => { e.stopPropagation(); location.hash = '#/dashboard'; };
    view.querySelectorAll('[data-navroute]').forEach(a => a.onclick = () => { location.hash = a.dataset.navroute; });
    view.querySelectorAll('[data-navcat]').forEach(a => a.onclick = () => { location.hash = '#/admin'; });
    PortalExperience.render(view.querySelector('.adm-portalhost'));
    return;
  }

  const main = view.querySelector('.adm-main');
  view.querySelector('[data-nav]').onclick = (e) => { e.stopPropagation(); location.hash = '#/dashboard'; };
  view.querySelectorAll('[data-navroute]').forEach(a => a.onclick = () => { location.hash = a.dataset.navroute; });
  view.querySelectorAll('[data-navcat]').forEach(a => a.onclick = () => {
    const cat = a.dataset.navcat;
    const sec = view.querySelector(`.adm-sec[data-sec="${cat}"]`);
    if (!sec) { location.hash = '#/admin'; return; }   // clicked from the scheduler page → back to overview
    view.querySelectorAll('.adm-nav-item').forEach(x => x.classList.remove('active')); a.classList.add('active');
    sec.classList.add('open'); sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  if (onSched) { wireScheduler(view); return; }
  if (onRet) { wireRetention(view); return; }
  if (onLic) { wireLicensing(view); return; }

  // ---- overview-only wiring ----
  const guide = view.querySelector('[data-adm-guide]'); if (guide) guide.onclick = () => toast('Setup Guide', 'Opening the ServiceOps setup guide (mock).');
  view.querySelectorAll('[data-sectoggle]').forEach(h => h.onclick = () => h.closest('.adm-sec').classList.toggle('open'));
  view.querySelectorAll('[data-adm-item]').forEach(t => t.onclick = () => toast(t.dataset.admItem, 'Opening “' + t.dataset.admItem + '” settings (mock).'));
  const q = view.querySelector('[data-adm-search]');
  q.oninput = () => {
    const s = q.value.trim().toLowerCase();
    view.querySelectorAll('.adm-sec').forEach(sec => {
      let any = false;
      sec.querySelectorAll('.adm-tile').forEach(t => {
        const hit = !s || t.textContent.toLowerCase().includes(s);
        t.style.display = hit ? '' : 'none'; if (hit) any = true;
      });
      const headHit = !s || sec.querySelector('.adm-sec-head').textContent.toLowerCase().includes(s);
      sec.style.display = (any || headHit) ? '' : 'none';
      if (s && (any || headHit)) sec.classList.add('open');
    });
    view.querySelectorAll('.adm-freq .adm-tile').forEach(t => { t.style.display = (!s || t.textContent.toLowerCase().includes(s)) ? '' : 'none'; });
  };
};

// ---- BOM Scheduler admin config page (rendered inside the admin shell) ----
// Devices come from the CMDB device tree, grouped by CI class so you can mass-select or pick machines.
function schedulerDevices() {
  const eps = (typeof ENDPOINTS !== 'undefined') ? ENDPOINTS : [];
  const groups = {};
  eps.forEach(e => { const g = e.ciType || 'Unclassified'; (groups[g] = groups[g] || []).push(e); });
  return groups;
}
// Every CI currently under one of these CMDB types — the live set a type-based schedule targets.
// Re-evaluated on every render, so a CI added later under an included type shows up with no edit.
function ciTypeMembers(ciTypes) {
  const eps = (typeof ENDPOINTS !== 'undefined') ? ENDPOINTS : [];
  return eps.filter(e => (ciTypes || []).includes(e.ciType));
}
// Resolve a {ciTypes, auto, ids} rule down to the actual device list right now — shared by
// BOM Scheduler schedules, BOM Retention rules and BOM Scopes, none of which this knows about.
// auto:true  → ids excludes a few out of everything matching (grows with the CMDB).
// auto:false → ids is the whole fixed set (does not grow — a deliberate hand-picked list).
// `pool` narrows the universe the rule resolves against (e.g. licensed CIs only); omitted,
// the universe is every endpoint under the rule's CI types.
function ciScope(s, pool) {
  const matching = pool ? pool.filter(e => (s.ciTypes || []).includes(e.ciType)) : ciTypeMembers(s.ciTypes);
  const ids = s.ids || [];
  const auto = s.auto !== false;
  const resolved = auto ? matching.filter(e => !ids.includes(e.id)) : matching.filter(e => ids.includes(e.id));
  return { count: resolved.length, ids: resolved.map(e => e.id), totalMatching: matching.length, types: s.ciTypes || [], auto, excluded: auto ? ids.length : 0 };
}
function schedulerMain() {
  const S = (typeof BOM_SCHEDULES !== 'undefined') ? BOM_SCHEDULES : [];
  const enabled = (typeof BOM_SCHED_ENABLED !== 'undefined') ? BOM_SCHED_ENABLED : true;
  const active = S.filter(s => s.on).length;
  const devices = (typeof ENDPOINTS !== 'undefined') ? ENDPOINTS.length : 8;
  const nextRun = S.filter(s => s.on).map(s => s.next).sort()[0] || '—';
  const kpi = (l, n, ic) => `<div class="bsch-kpi"><div class="l">${ai(ic, 14)} ${l}</div><div class="n">${n}</div></div>`;
  const sw = (id, on) => `<span class="bsch-sw${on ? ' on' : ''}" data-sw="${id}"><i></i></span>`;
  const rows = S.map(s => { const sc = ciScope(s); return `<tr${!s.on ? ' style="opacity:.55"' : ''}>
    <td><div style="font-weight:600">${s.name}</div><div class="muted" style="font-size:11px">${s.id}</div></td>
    <td>${sc.count} device${sc.count !== 1 ? 's' : ''}<div class="muted" style="font-size:11px">${sc.types.join(' · ') || '—'}${sc.auto ? (sc.excluded ? ' · ' + sc.excluded + ' excluded' : '') : ' · fixed list'}</div></td>
    <td>${s.freq}</td>
    <td><span style="${MONO};font-size:12px">${s.time}</span> <span class="muted" style="font-size:10.5px">${s.tz || ''}</span></td>
    <td><span class="chip">${s.format}</span></td>
    <td class="muted">${s.next}</td>
    <td>${sw(s.id, s.on)}</td>
    <td><div class="row gap6"><button class="btn btn-sm" data-run="${s.id}" title="Run now">${UI.refresh}</button><button class="btn btn-sm" data-edit="${s.id}">Edit</button><button class="btn btn-sm" data-del="${s.id}" title="Delete">✕</button></div></td>
  </tr>`; }).join('');
  return `
    <div class="bsch-head">
      <div><div class="adm-h1">BOM Scheduler</div><div class="adm-sub" style="margin:0">Auto-generate SBOMs for the selected CMDB devices on a schedule — the ServiceOps agent runs each one at the set time.</div></div>
      <div class="row gap12" style="align-items:center">
        <label class="row gap8" style="font-size:12.5px;cursor:pointer;white-space:nowrap">${sw('__global', enabled)} Scheduling ${enabled ? 'enabled' : 'paused'}</label>
        <button class="btn btn-primary" data-new-sch>${ai('calendar', 15)} New schedule</button>
      </div>
    </div>
    <div class="bsch-kpis">
      ${kpi('Active schedules', active + ' / ' + S.length, 'calendar')}
      ${kpi('Connected devices', String(devices), 'endpoint')}
      ${kpi('Next run', nextRun, 'workflow')}
      ${kpi('BOMs generated (30d)', '212', 'box')}
    </div>
    <div class="adm-card2"><div class="adm-card2-head">${ai('calendar', 15)} Schedules <span class="muted" style="font-weight:400;margin-left:4px">${S.length}</span></div>
      <div class="tbl-wrap"><table class="list"><thead><tr><th>Name</th><th>Devices</th><th>Frequency</th><th>Time</th><th>Format</th><th>Next run</th><th>Enabled</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>
    </div>`;
}
function wireScheduler(view) {
  const reload = () => Pages.admin(view);
  view.querySelectorAll('[data-sw]').forEach(el => el.onclick = (e) => {
    e.stopPropagation(); const id = el.dataset.sw;
    if (id === '__global') { BOM_SCHED_ENABLED = !BOM_SCHED_ENABLED; reload(); return; }
    const s = BOM_SCHEDULES.find(x => x.id === id); if (s) { s.on = !s.on; reload(); }
  });
  view.querySelectorAll('[data-run]').forEach(b => b.onclick = () => {
    const s = BOM_SCHEDULES.find(x => x.id === b.dataset.run);
    toast('BOM generation queued', 'Agent SBOM scan queued for ' + (s ? ciScope(s).count + ' device(s) in “' + s.name + '”' : 'the schedule') + ' — new living-SBOM versions appear when it completes.');
  });
  view.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { const i = BOM_SCHEDULES.findIndex(x => x.id === b.dataset.del); if (i >= 0) { BOM_SCHEDULES.splice(i, 1); reload(); } });
  view.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => { const s = BOM_SCHEDULES.find(x => x.id === b.dataset.edit); if (s) openScheduleEditor(view, s); });
  const newBtn = view.querySelector('[data-new-sch]'); if (newBtn) newBtn.onclick = () => openScheduleEditor(view, null);
}
// Shared CI-scope picker: CI-type multi-select + an "automatically include new CIs" toggle +
// bulk select-all/clear + a field-scoped search over a real, paginated table — so picking 3
// out of hundreds doesn't mean touching the other hundreds. Used by the BOM Scheduler, BOM
// Retention and BOM Scopes editors, which all resolve down to devices via the same
// {ciTypes,auto,ids} shape (see ciScope()). `existing` is any object already carrying that
// shape, or null/undefined. opts.pool: () => CI records — narrows the pickable universe
// (e.g. licensed CIs only); omitted, the universe is ENDPOINTS.
function createCiScopePicker(existing, opts) {
  const CTYPES = (typeof CMDB_TREE !== 'undefined' && CMDB_TREE.length) ? CMDB_TREE : Object.keys(schedulerDevices());
  const FIELDS = [{ key: 'id', label: 'ID' }, { key: 'host', label: 'Host name' }, { key: 'ciType', label: 'CI type' }, { key: 'ip', label: 'IP address' }, { key: 'os', label: 'OS name' }];
  const PAGE = 25;
  const poolFn = opts && opts.pool;
  const membersOf = (types) => poolFn ? poolFn().filter(e => (types || []).includes(e.ciType)) : ciTypeMembers(types);

  const selTypes = new Set(existing ? (existing.ciTypes || []) : []);
  let auto = existing ? (existing.auto !== false) : true;
  let fField = null, fText = '', fPage = 1;
  const currentMatching = () => membersOf([...selTypes]);
  let checked = new Set((() => {
    const matching = currentMatching();
    if (!existing) return matching.map(e => e.id);
    const ids = existing.ids || [];
    return existing.auto === false ? matching.filter(e => ids.includes(e.id)).map(e => e.id) : matching.filter(e => !ids.includes(e.id)).map(e => e.id);
  })());

  function filteredMatching() {
    const rows = currentMatching();
    if (!fField || !fText) return rows;
    const q = fText.toLowerCase();
    return rows.filter(e => String(e[fField] || '').toLowerCase().indexOf(q) > -1);
  }
  function pageRows() {
    const filtered = filteredMatching();
    const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
    if (fPage > pages) fPage = pages;
    return filtered.slice((fPage - 1) * PAGE, (fPage - 1) * PAGE + PAGE);
  }
  function typeRowsHtml() {
    return CTYPES.map(t => {
      const n = membersOf([t]).length;
      return `<label class="dev-grouphead" style="cursor:pointer;margin-top:3px">
        <input type="checkbox" data-ci-type="${t}"${selTypes.has(t) ? ' checked' : ''}>
        ${t} <span class="muted" style="font-weight:400">(${n} CI${n === 1 ? '' : 's'})</span>
      </label>`;
    }).join('');
  }

  return {
    typesSectionHtml() {
      return `
        <div style="margin:16px 0 6px"><label style="font-size:12px;color:var(--text-2);font-weight:600">CI types <span class="muted" style="font-weight:400">— from the CMDB; pick one or more</span></label></div>
        <div class="bsch-devlist" style="max-height:none">${typeRowsHtml()}</div>
        <div class="muted" style="font-size:11px;margin:6px 0 16px" data-type-summary></div>
      `;
    },
    scopeSectionHtml() {
      return `
        <div style="border-top:1px solid var(--border);padding-top:14px">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:10px;flex-wrap:wrap">
            <label style="font-size:12px;color:var(--text-2);font-weight:600">Fine-tune which CIs are included</label>
            <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text-2);cursor:pointer">
              <span class="bsch-sw${auto ? ' on' : ''}" data-ci-auto><i></i></span>
              Automatically include new CIs added later
            </label>
          </div>
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;flex-wrap:wrap">
            <a class="bsch-linkbtn" data-ci-selall>Select all matched</a>
            <span class="muted" style="font-size:11px">·</span>
            <a class="bsch-linkbtn" data-ci-clearall>Clear selection</a>
            <span style="flex:1"></span>
            <span class="muted" style="font-size:11.5px" data-ci-status></span>
          </div>
          <div style="position:relative;margin-bottom:8px">
            <div class="bsch-fbox" data-fb-box>
              <span data-fb-pill></span>
              <input type="text" data-fb-input placeholder="Select field to search…" disabled>
              ${UI.chevDown}
            </div>
            <div class="bsch-fdd" data-fb-dd style="position:absolute;top:calc(100% + 4px);left:0;width:190px;display:none">
              ${FIELDS.map(f => `<div class="menu-item" data-field="${f.key}">${f.label}</div>`).join('')}
            </div>
          </div>
          <div class="tbl-wrap" style="overflow-x:auto;border:1px solid var(--border);border-radius:10px"><table class="list">
            <thead><tr><th style="width:30px"><input type="checkbox" data-ci-headcb></th><th>Device</th><th>CI type</th><th>IP address</th></tr></thead>
            <tbody data-ci-tbody></tbody>
          </table></div>
          <div data-ci-pg></div>
          <div class="muted" style="font-size:11px;margin-top:8px" data-ci-note></div>
        </div>
      `;
    },
    // Call once after the modal HTML containing the sections above is in the DOM. Wires every
    // control and does the initial render. Returns a cleanup fn — call it from the modal's close().
    wire(ov) {
      const q = (s) => ov.querySelector(s);
      function refreshTypeSummary() {
        const n = currentMatching().length;
        q('[data-type-summary]').textContent = selTypes.size + ' type(s) selected · ' + n + ' CI' + (n === 1 ? '' : 's') + ' matched';
      }
      function renderCiTable() {
        const filtered = filteredMatching();
        const rows = pageRows();
        q('[data-ci-tbody]').innerHTML = rows.length ? rows.map(e => `<tr>
            <td><input type="checkbox" data-ci-row="${e.id}"${checked.has(e.id) ? ' checked' : ''}></td>
            <td><div style="font-weight:600">${e.host}</div><div class="muted" style="font-size:11px">${e.id} · ${e.os}</div></td>
            <td>${e.ciType}</td>
            <td>${e.ip}</td>
          </tr>`).join('') : `<tr><td colspan="4" class="muted" style="text-align:center;padding:16px">No CIs match.</td></tr>`;
        q('[data-ci-tbody]').querySelectorAll('[data-ci-row]').forEach(cb => cb.onchange = () => {
          cb.checked ? checked.add(cb.dataset.ciRow) : checked.delete(cb.dataset.ciRow);
          updateStatus(); updateHeadCb(rows);
        });
        q('[data-ci-pg]').innerHTML = paginationBar(filtered.length, 'CIs', fPage);
        wirePagination(q('[data-ci-pg]'), filtered.length, fPage, (p) => { fPage = p; renderCiTable(); });
        updateHeadCb(rows);
        updateStatus();
      }
      function updateHeadCb(rows) {
        const headCb = q('[data-ci-headcb]');
        if (!rows.length) { headCb.checked = false; headCb.indeterminate = false; return; }
        const n = rows.filter(e => checked.has(e.id)).length;
        headCb.checked = n === rows.length; headCb.indeterminate = n > 0 && n < rows.length;
      }
      function updateStatus() {
        const matching = currentMatching();
        const total = matching.length;
        const n = matching.filter(e => checked.has(e.id)).length;
        q('[data-ci-status]').innerHTML = '<b style="color:var(--text)">' + n + '</b> of <b style="color:var(--text)">' + total + '</b> included';
        const typesLabel = [...selTypes].join(' / ') || 'these types';
        const note = auto
          ? (n === total ? 'All ' + total + ' CIs are included — including any new CI added to ' + typesLabel + ' later.'
            : (total - n) + ' excluded. The rest stay included, and any new CI added to ' + typesLabel + ' later joins automatically.')
          : (n === 0 ? 'Nothing selected yet — search above and check the CIs you want.'
            : n + ' of ' + total + ' selected as a fixed list. New CIs won’t be added automatically — come back and check them in later.');
        q('[data-ci-note]').textContent = note;
      }
      function renderFieldPill() {
        const pill = q('[data-fb-pill]');
        pill.innerHTML = fField ? '<span class="chip">' + FIELDS.find(f => f.key === fField).label + '<span class="x" data-fb-clear>×</span></span>' : '';
        const x = pill.querySelector('[data-fb-clear]');
        if (x) x.onclick = (ev) => {
          ev.stopPropagation();
          fField = null; fText = ''; fPage = 1;
          const input = q('[data-fb-input]'); input.value = ''; input.disabled = true; input.placeholder = 'Select field to search…';
          renderFieldPill(); renderCiTable();
        };
      }
      function outsideClick(e) { const box = q('[data-fb-box]'); if (box && !box.parentElement.contains(e.target)) q('[data-fb-dd]').style.display = 'none'; }

      ov.querySelectorAll('[data-ci-type]').forEach(c => c.onchange = () => {
        const t = c.dataset.ciType;
        if (c.checked) { selTypes.add(t); membersOf([t]).forEach(e => checked.add(e.id)); }
        else { selTypes.delete(t); membersOf([t]).forEach(e => checked.delete(e.id)); }
        fPage = 1; refreshTypeSummary(); renderCiTable();
      });
      const autoSw = q('[data-ci-auto]');
      autoSw.onclick = () => { auto = !auto; autoSw.classList.toggle('on', auto); updateStatus(); };
      q('[data-ci-selall]').onclick = () => { currentMatching().forEach(e => checked.add(e.id)); auto = true; autoSw.classList.add('on'); renderCiTable(); };
      q('[data-ci-clearall]').onclick = () => { currentMatching().forEach(e => checked.delete(e.id)); auto = false; autoSw.classList.remove('on'); renderCiTable(); };
      q('[data-ci-headcb]').onchange = (e) => {
        const rows = pageRows();
        rows.forEach(r => { if (e.target.checked) checked.add(r.id); else checked.delete(r.id); });
        renderCiTable();
      };
      q('[data-ci-tbody]').addEventListener('click', (e) => {
        const tr = e.target.closest('tr'); if (!tr || e.target.tagName === 'INPUT') return;
        const cb = tr.querySelector('[data-ci-row]'); if (cb) { cb.checked = !cb.checked; cb.dispatchEvent(new Event('change')); }
      });

      const fbBox = q('[data-fb-box]'), fbInput = q('[data-fb-input]'), fbDd = q('[data-fb-dd]');
      fbBox.onclick = (e) => { if (e.target === fbInput && fField) return; fbDd.style.display = fbDd.style.display === 'none' ? '' : 'none'; };
      fbDd.querySelectorAll('[data-field]').forEach(o => o.onclick = () => {
        fField = o.dataset.field; fText = ''; fPage = 1;
        fbDd.style.display = 'none'; fbInput.disabled = false; fbInput.value = ''; fbInput.placeholder = 'Search by ' + o.textContent + '…';
        renderFieldPill(); fbInput.focus(); renderCiTable();
      });
      document.addEventListener('click', outsideClick);
      fbInput.oninput = () => { fText = fbInput.value; fPage = 1; renderCiTable(); };

      refreshTypeSummary();
      renderCiTable();
      return function cleanup() { document.removeEventListener('click', outsideClick); };
    },
    // Final {ciTypes, auto, ids} plus counts a caller needs for validation/copy at save time.
    getScope() {
      const matching = currentMatching();
      const includedNow = matching.filter(e => checked.has(e.id));
      const ids = auto ? matching.filter(e => !checked.has(e.id)).map(e => e.id) : includedNow.map(e => e.id);
      return { ciTypes: [...selTypes], auto, ids, includedCount: includedNow.length, typesCount: selTypes.size };
    }
  };
}
// Single-screen schedule editor: name/cadence, then the shared CI-scope picker to fine-tune
// exactly which CIs are in. A CI added later under an included type shows up here on its own.
function openScheduleEditor(view, existing) {
  document.querySelectorAll('.bsch-modal').forEach(m => m.remove());
  const opt = (arr, cur) => arr.map(o => `<option${o === cur ? ' selected' : ''}>${o}</option>`).join('');
  const freqs = ['Daily', 'Weekly · Sun', 'Weekly · Mon', 'Weekly · Fri', 'Monthly · 1st', 'Custom (cron)'];
  const tzs = ['Asia/Kolkata (IST)', 'UTC', 'America/New_York (ET)', 'Europe/London (GMT)', 'America/Los_Angeles (PT)', 'Asia/Singapore (SGT)', 'Australia/Sydney (AEST)'];
  const fmts = ['CycloneDX 1.6', 'SPDX 2.3'];
  const esc = (s) => (s || '').replace(/"/g, '&quot;');
  const picker = createCiScopePicker(existing);

  function bodyHtml() {
    return `
      <div class="bsch-f" style="margin-bottom:12px"><label>Schedule name</label><input data-m-name value="${esc(existing ? existing.name : '')}" placeholder="e.g. Nightly — all servers"></div>
      <div class="bsch-mrow">
        <div class="bsch-f"><label>Frequency</label><select data-m-freq>${opt(freqs, existing ? existing.freq : 'Daily')}</select></div>
        <div class="bsch-f"><label>Time</label><input data-m-time value="${existing ? existing.time : '02:00'}"></div>
        <div class="bsch-f"><label>Timezone</label><select data-m-tz>${opt(tzs, existing ? existing.tz : 'Asia/Kolkata (IST)')}</select></div>
        <div class="bsch-f"><label>Format</label><select data-m-format>${opt(fmts, existing ? existing.format : 'CycloneDX 1.6')}</select></div>
      </div>
      ${picker.typesSectionHtml()}
      ${picker.scopeSectionHtml()}
    `;
  }
  function render() {
    ov.innerHTML = `<div class="bsch-mcard">
      <div class="bsch-mhead"><b>${existing ? 'Edit schedule' : 'New schedule'}</b><span class="spacer" style="flex:1"></span><span data-m-x style="cursor:pointer;color:var(--text-3);font-size:16px">✕</span></div>
      <div class="bsch-mbody">${bodyHtml()}</div>
      <div class="bsch-mfoot"><span data-m-err style="color:var(--prio-urgent);font-size:12px"></span><div class="spacer" style="flex:1"></div>
        <button class="btn" data-m-cancel>Cancel</button>
        <button class="btn btn-primary" data-m-save>${existing ? 'Save changes' : 'Create schedule'}</button>
      </div>
    </div>`;
    q('[data-m-x]').onclick = close; q('[data-m-cancel]').onclick = close;
    cleanupScope = picker.wire(ov);
    q('[data-m-save]').onclick = () => {
      const name = q('[data-m-name]').value.trim();
      const freq = q('[data-m-freq]').value, time = q('[data-m-time]').value.trim() || '02:00', tz = q('[data-m-tz]').value, format = q('[data-m-format]').value;
      if (!name) { q('[data-m-err]').textContent = 'Enter a schedule name.'; return; }
      const scope = picker.getScope();
      if (!scope.typesCount) { q('[data-m-err]').textContent = 'Select at least one CI type.'; return; }
      if (!scope.includedCount) { q('[data-m-err]').textContent = 'At least one CI must be included.'; return; }
      const data = { name, ciTypes: scope.ciTypes, auto: scope.auto, ids: scope.ids, freq, time, tz, format };
      const scopeNote = scope.auto ? '' : ' (fixed list)';
      if (existing) { Object.assign(existing, data); toast('Schedule updated', '“' + data.name + '” updated — ' + scope.includedCount + ' device(s) across ' + data.ciTypes.join(', ') + scopeNote + ', ' + data.freq + ' at ' + data.time + '.'); }
      else { BOM_SCHEDULES.push({ id: 'BS-' + (BOM_SCHEDULES.length + 1), ...data, next: 'Tomorrow ' + data.time, last: '—', on: true }); toast('Schedule created', '“' + data.name + '” added — ' + scope.includedCount + ' device(s) across ' + data.ciTypes.join(', ') + scopeNote + ', ' + data.freq + ' at ' + data.time + '.'); }
      close(); Pages.admin(view);
    };
  }
  function q(s) { return ov.querySelector(s); }
  let cleanupScope = null;
  function close() { if (cleanupScope) cleanupScope(); ov.remove(); }
  const ov = document.createElement('div'); ov.className = 'bsch-modal';
  document.body.appendChild(ov);
  ov.onclick = (e) => { if (e.target === ov) close(); };
  render();
}

// ---- BOM Retention admin config page ----
// Every CI starts on the default policy (BOM_RETENTION.defaultVersions/defaultPeriod) — not
// shown here since it never needs editing per CI. Rules below give specific CI types (or a
// hand-picked few) a different policy, same {ciTypes,auto,ids} engine as the Scheduler.
function retentionMain() {
  const R = (typeof BOM_RETENTION !== 'undefined') ? BOM_RETENTION : { defaultVersions: '10', defaultPeriod: '90 days', rules: [] };
  const verOpts = ['5', '10', '20', '50', 'All'], perOpts = ['30 days', '60 days', '90 days', '180 days', '1 year', 'No limit'];
  const opt = (arr, cur) => arr.map(o => `<option${o === cur ? ' selected' : ''}>${o}</option>`).join('');
  const nver = (v) => 'Last ' + v + (v !== 'All' ? ' version' + (v === '1' ? '' : 's') : '');
  const rules = R.rules || [];
  const rows = rules.map(r => {
    const sc = ciScope(r);
    return `<tr>
      <td><div style="font-weight:600">${r.name}</div><div class="muted" style="font-size:11px">${r.id}</div></td>
      <td>${sc.count} device${sc.count !== 1 ? 's' : ''}<div class="muted" style="font-size:11px">${sc.types.join(' · ') || '—'}${sc.auto ? (sc.excluded ? ' · ' + sc.excluded + ' excluded' : '') : ' · fixed list'}</div></td>
      <td>${nver(r.versions)}</td>
      <td>${r.period === 'No limit' ? 'No time limit' : r.period}</td>
      <td><div class="row gap6"><button class="btn btn-sm" data-ret-edit="${r.id}">Edit</button><button class="btn btn-sm" data-ret-del="${r.id}" title="Delete">✕</button></div></td>
    </tr>`;
  }).join('');
  return `
    <div class="bsch-head">
      <div><div class="adm-h1">BOM Retention</div><div class="adm-sub" style="margin:0">Add a rule to give specific CI types — or a hand-picked few — a different policy than the default below.</div></div>
      <button class="btn btn-primary" data-new-ret>${ai('sliders', 15)} New rule</button>
    </div>
    <div class="muted" style="font-size:12.5px;margin-bottom:18px;display:flex;align-items:center;gap:6px;flex-wrap:wrap">
      Default for every CI — keep last <select class="ret-defsel" data-ret-defver>${opt(verOpts, R.defaultVersions)}</select> versions, delete after <select class="ret-defsel" data-ret-defper>${opt(perOpts, R.defaultPeriod)}</select>
    </div>
    <div class="adm-card2"><div class="adm-card2-head">${ai('sliders', 15)} Retention rules <span class="muted" style="font-weight:400;margin-left:4px">${rules.length}</span></div>
      <div class="tbl-wrap"><table class="list"><thead><tr><th>Name</th><th>Devices</th><th>Versions</th><th>Retention period</th><th></th></tr></thead><tbody>${rows || '<tr><td colspan="5" class="muted" style="text-align:center;padding:20px">No rules yet — every CI uses the default policy.</td></tr>'}</tbody></table></div>
    </div>`;
}
function wireRetention(view) {
  const reload = () => Pages.admin(view);
  const dv = view.querySelector('[data-ret-defver]'); if (dv) dv.onchange = () => { BOM_RETENTION.defaultVersions = dv.value; toast('Default policy updated', 'Every CI without a rule now keeps the last ' + dv.value + ' versions.'); reload(); };
  const dp = view.querySelector('[data-ret-defper]'); if (dp) dp.onchange = () => { BOM_RETENTION.defaultPeriod = dp.value; toast('Default policy updated', 'Every CI without a rule now follows this retention period.'); reload(); };
  view.querySelectorAll('[data-ret-edit]').forEach(b => b.onclick = () => { const r = BOM_RETENTION.rules.find(x => x.id === b.dataset.retEdit); if (r) openRetentionEditor(view, r); });
  view.querySelectorAll('[data-ret-del]').forEach(b => b.onclick = () => { const i = BOM_RETENTION.rules.findIndex(x => x.id === b.dataset.retDel); if (i >= 0) BOM_RETENTION.rules.splice(i, 1); reload(); });
  const newBtn = view.querySelector('[data-new-ret]'); if (newBtn) newBtn.onclick = () => openRetentionEditor(view, null);
}
// Single-screen retention rule editor — same shape as openScheduleEditor: rule name +
// versions/period, then the shared CI-scope picker to fine-tune exactly which CIs it covers.
function openRetentionEditor(view, existing) {
  document.querySelectorAll('.bsch-modal').forEach(m => m.remove());
  const verOpts = ['5', '10', '20', '50', 'All'], perOpts = ['30 days', '60 days', '90 days', '180 days', '1 year', 'No limit'];
  const opt = (arr, cur) => arr.map(o => `<option${o === cur ? ' selected' : ''}>${o}</option>`).join('');
  const esc = (s) => (s || '').replace(/"/g, '&quot;');
  const picker = createCiScopePicker(existing);

  function bodyHtml() {
    return `
      <div class="bsch-f" style="margin-bottom:12px"><label>Rule name</label><input data-m-name value="${esc(existing ? existing.name : '')}" placeholder="e.g. Payments host — shorter retention"></div>
      <div class="bsch-mrow" style="grid-template-columns:1fr 1fr">
        <div class="bsch-f"><label>Keep last N versions</label><select data-m-ver>${opt(verOpts, existing ? existing.versions : BOM_RETENTION.defaultVersions)}</select></div>
        <div class="bsch-f"><label>Delete versions older than</label><select data-m-per>${opt(perOpts, existing ? existing.period : BOM_RETENTION.defaultPeriod)}</select></div>
      </div>
      ${picker.typesSectionHtml()}
      ${picker.scopeSectionHtml()}
    `;
  }
  function render() {
    ov.innerHTML = `<div class="bsch-mcard">
      <div class="bsch-mhead"><b>${existing ? 'Edit retention rule' : 'New retention rule'}</b><span class="spacer" style="flex:1"></span><span data-m-x style="cursor:pointer;color:var(--text-3);font-size:16px">✕</span></div>
      <div class="bsch-mbody">${bodyHtml()}</div>
      <div class="bsch-mfoot"><span data-m-err style="color:var(--prio-urgent);font-size:12px"></span><div class="spacer" style="flex:1"></div>
        <button class="btn" data-m-cancel>Cancel</button>
        <button class="btn btn-primary" data-m-save>${existing ? 'Save changes' : 'Create rule'}</button>
      </div>
    </div>`;
    q('[data-m-x]').onclick = close; q('[data-m-cancel]').onclick = close;
    cleanupScope = picker.wire(ov);
    q('[data-m-save]').onclick = () => {
      const name = q('[data-m-name]').value.trim();
      const versions = q('[data-m-ver]').value, period = q('[data-m-per]').value;
      if (!name) { q('[data-m-err]').textContent = 'Enter a rule name.'; return; }
      const scope = picker.getScope();
      if (!scope.typesCount) { q('[data-m-err]').textContent = 'Select at least one CI type.'; return; }
      if (!scope.includedCount) { q('[data-m-err]').textContent = 'At least one CI must be included.'; return; }
      const data = { name, ciTypes: scope.ciTypes, auto: scope.auto, ids: scope.ids, versions, period };
      const scopeNote = scope.auto ? '' : ' (fixed list)';
      if (existing) { Object.assign(existing, data); toast('Rule updated', '“' + data.name + '” updated — ' + scope.includedCount + ' device(s) across ' + data.ciTypes.join(', ') + scopeNote + ' now keep the last ' + versions + ' versions · ' + period + '.'); }
      else { BOM_RETENTION.rules.push({ id: 'RR-' + (BOM_RETENTION.rules.length + 1), ...data }); toast('Rule created', '“' + data.name + '” added — ' + scope.includedCount + ' device(s) across ' + data.ciTypes.join(', ') + scopeNote + ' now keep the last ' + versions + ' versions · ' + period + '.'); }
      close(); Pages.admin(view);
    };
  }
  function q(s) { return ov.querySelector(s); }
  let cleanupScope = null;
  function close() { if (cleanupScope) cleanupScope(); ov.remove(); }
  const ov = document.createElement('div'); ov.className = 'bsch-modal';
  document.body.appendChild(ov);
  ov.onclick = (e) => { if (e.target === ov) close(); };
  render();
}

// ---- BOM Licensing admin config page ----
// Agents are the licensable universe: a BOM license is a seat held by one agent-bearing CI.
// The page is an ALLOWLIST — the inventory lists only CIs explicitly added (via "Add CIs",
// which picks from the not-yet-added agent pool), each added CI consumes a seat, and the BOM
// module's BOM Inventory (#/bom/sboms) reflects exactly this set: never added → not there.
// Every machine with an installed agent, as a CI record. Endpoint-linked agents take their
// CI fields from ENDPOINTS; agent-only machines carry their own. CI ref = endpoint id when
// linked, else the agent id.
function bomLicensePool() {
  const ags = (typeof AGENTS !== 'undefined') ? AGENTS : [];
  return ags.map(a => {
    const e = (a.ep && typeof ENDPOINTS_BY_ID !== 'undefined') ? ENDPOINTS_BY_ID[a.ep] : null;
    return { id: a.ep || a.id, host: e ? e.host : a.host, ip: e ? e.ip : a.ip, os: e ? e.os : a.os, ciType: e ? e.ciType : a.ciType, agent: a };
  });
}
function licensingMain() {
  const pool = bomLicensePool();
  const added = pool.filter(c => BOM_LICENSE.licensedIds.includes(c.id));
  const total = BOM_LICENSE.total, used = BOM_LICENSE.licensedIds.length;
  const availToAdd = pool.length - added.length;
  const online = added.filter(c => c.agent.on).length;
  const kpi = (l, n, ic) => `<div class="bsch-kpi"><div class="l">${ai(ic, 14)} ${l}</div><div class="n">${n}</div></div>`;
  const dot = (on) => `<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${on ? 'var(--success)' : 'var(--warning)'};margin-right:7px;flex-shrink:0"></span>`;
  const invRows = added.map(c => `<tr>
      <td><input type="checkbox" data-lic-cb="${c.id}"></td>
      <td><div style="display:flex;align-items:center">${dot(c.agent.on)}<div><div style="font-weight:600">${c.agent.id}</div><div class="muted" style="font-size:11px">${c.agent.asset}${c.agent.ep ? ' · ' + c.agent.ep : ''}</div></div></div></td>
      <td>${c.host}</td>
      <td><span style="${MONO};font-size:12px">${c.ip}</span></td>
      <td>${c.os}<div class="muted" style="font-size:11px">${c.ciType} · ${c.agent.arch}</div></td>
      <td>${c.agent.ver}</td>
      <td class="muted" style="font-size:11.5px">${c.agent.lastSync}</td>
      <td><button class="btn btn-sm" data-lic-remove="${c.id}">Remove</button></td>
    </tr>`).join('');
  return `
    <div class="bsch-head">
      <div><div class="adm-h1">BOM Licensing</div><div class="adm-sub" style="margin:0">A license seat covers one agent-bearing CI. Add CIs from the agent pool below — only added CIs consume seats and appear in the BOM module's BOM Inventory.</div></div>
      <button class="btn btn-primary" data-lic-add>${ai('lock', 15)} Add CIs</button>
    </div>
    <div class="bsch-kpis">
      ${kpi('Licenses purchased', String(total), 'lock')}
      ${kpi('Consumed', String(used), 'endpoint')}
      ${kpi('Available', String(total - used), 'box')}
      ${kpi('Agents online', online + ' / ' + added.length, 'agent')}
    </div>
    <div class="adm-card2"><div class="adm-card2-head">${ai('agent', 15)} Agent inventory <span class="muted" style="font-weight:400;margin-left:4px">${added.length} added · ${availToAdd} more available in the agent pool</span>
      <span style="flex:1"></span>
      <span class="muted" style="font-size:11.5px;font-weight:400" data-lic-selcount></span>
      <button class="btn btn-sm" data-lic-bulk-remove>Remove selected</button>
    </div>
      <div class="tbl-wrap" style="overflow-x:auto"><table class="list"><thead><tr><th style="width:30px"><input type="checkbox" data-lic-all></th><th>Agent</th><th>Host Name</th><th>IP Address</th><th>OS</th><th>Version</th><th>Last Sync</th><th></th></tr></thead><tbody>${invRows || '<tr><td colspan="8" class="muted" style="text-align:center;padding:20px">No CIs added yet — click “Add CIs” to license agent-bearing machines for BOM generation.</td></tr>'}</tbody></table></div>
    </div>`;
}
function wireLicensing(view) {
  const reload = () => Pages.admin(view);
  const hostOf = (id) => { const c = bomLicensePool().find(x => x.id === id); return c ? c.host : id; };
  view.querySelectorAll('[data-lic-remove]').forEach(b => b.onclick = () => {
    BOM_LICENSE.licensedIds = BOM_LICENSE.licensedIds.filter(id => id !== b.dataset.licRemove);
    toast('CI removed', '“' + hostOf(b.dataset.licRemove) + '” released its seat and no longer appears in BOM Inventory.');
    reload();
  });
  const selCbs = () => [...view.querySelectorAll('[data-lic-cb]:checked')];
  const updateSel = () => {
    const n = selCbs().length, el = view.querySelector('[data-lic-selcount]');
    if (el) el.textContent = n ? n + ' selected' : '';
    const all = view.querySelectorAll('[data-lic-cb]'), head = view.querySelector('[data-lic-all]');
    if (head) { head.checked = n && n === all.length; head.indeterminate = n > 0 && n < all.length; }
  };
  view.querySelectorAll('[data-lic-cb]').forEach(c => c.onchange = updateSel);
  const headCb = view.querySelector('[data-lic-all]');
  if (headCb) headCb.onchange = () => { view.querySelectorAll('[data-lic-cb]').forEach(c => c.checked = headCb.checked); updateSel(); };
  const bulkR = view.querySelector('[data-lic-bulk-remove]');
  if (bulkR) bulkR.onclick = () => {
    const ids = selCbs().map(c => c.dataset.licCb);
    if (!ids.length) { toast('Nothing to remove', 'Tick one or more added CIs first.'); return; }
    BOM_LICENSE.licensedIds = BOM_LICENSE.licensedIds.filter(id => !ids.includes(id));
    toast('CIs removed', ids.length + ' seat(s) released — those CIs no longer appear in BOM Inventory.');
    reload();
  };
  const addBtn = view.querySelector('[data-lic-add]'); if (addBtn) addBtn.onclick = () => openAddCisModal(view);
}
// "Add CIs" — pick machines from the not-yet-added agent pool (mirrors the product's own
// "Add Computers" dialog): search + checkbox table + seat guard on save.
function openAddCisModal(view) {
  document.querySelectorAll('.bsch-modal').forEach(m => m.remove());
  const avail = bomLicensePool().filter(c => !BOM_LICENSE.licensedIds.includes(c.id));
  const seats = () => BOM_LICENSE.total - BOM_LICENSE.licensedIds.length;
  const dot = (on) => `<span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${on ? 'var(--success)' : 'var(--warning)'};margin-right:7px;flex-shrink:0"></span>`;
  const rows = avail.map(c => `<tr data-add-row style="cursor:pointer">
      <td><input type="checkbox" data-add-cb="${c.id}"></td>
      <td><div style="display:flex;align-items:center">${dot(c.agent.on)}<div><div style="font-weight:600">${c.agent.id}</div><div class="muted" style="font-size:11px">${c.agent.asset}</div></div></div></td>
      <td>${c.host}</td>
      <td><span style="${MONO};font-size:12px">${c.ip}</span></td>
      <td>${c.os}<div class="muted" style="font-size:11px">${c.ciType} · ${c.agent.arch}</div></td>
      <td>${c.agent.ver}</td>
    </tr>`).join('');
  const ov = document.createElement('div'); ov.className = 'bsch-modal';
  ov.innerHTML = `<div class="bsch-mcard">
    <div class="bsch-mhead"><b>Add CIs</b><span class="muted" style="font-size:12px;font-weight:400;margin-left:8px">from the agent pool · ${seats()} seat${seats() === 1 ? '' : 's'} available</span><span class="spacer" style="flex:1"></span><span data-m-x style="cursor:pointer;color:var(--text-3);font-size:16px">✕</span></div>
    <div class="bsch-mbody">
      <div class="bsch-fbox" style="margin-bottom:10px">${UI.search}<input data-add-search placeholder="Search by host, agent ID, IP or OS…"></div>
      <div class="tbl-wrap" style="overflow-x:auto;border:1px solid var(--border);border-radius:10px"><table class="list">
        <thead><tr><th style="width:30px"><input type="checkbox" data-add-all></th><th>Agent</th><th>Host Name</th><th>IP Address</th><th>OS</th><th>Version</th></tr></thead>
        <tbody>${rows || '<tr><td colspan="6" class="muted" style="text-align:center;padding:20px">Every agent-bearing CI is already added.</td></tr>'}</tbody>
      </table></div>
      <div class="muted" style="font-size:11px;margin-top:8px">Machines come from Discovery &amp; Agents — a CI must have an agent installed to generate BOMs. Added CIs appear in BOM Inventory immediately.</div>
    </div>
    <div class="bsch-mfoot"><span data-m-err style="color:var(--prio-urgent);font-size:12px"></span><div class="spacer" style="flex:1"></div>
      <span class="muted" style="font-size:11.5px" data-add-count></span>
      <button class="btn" data-m-cancel>Cancel</button>
      <button class="btn btn-primary" data-add-save>Add selected</button>
    </div>
  </div>`;
  document.body.appendChild(ov);
  const q = (s) => ov.querySelector(s), close = () => ov.remove();
  q('[data-m-x]').onclick = close; q('[data-m-cancel]').onclick = close;
  ov.onclick = (e) => { if (e.target === ov) close(); };
  const cbs = () => [...ov.querySelectorAll('[data-add-cb]')];
  const checkedIds = () => cbs().filter(c => c.checked).map(c => c.dataset.addCb);
  const updateCount = () => {
    const n = checkedIds().length;
    q('[data-add-count]').textContent = n ? n + ' selected' : '';
    const headCb = q('[data-add-all]'), all = cbs();
    if (headCb) { headCb.checked = n && n === all.length; headCb.indeterminate = n > 0 && n < all.length; }
  };
  cbs().forEach(c => c.onchange = updateCount);
  const headCb = q('[data-add-all]');
  if (headCb) headCb.onchange = () => { cbs().forEach(c => { if (c.closest('tr').style.display !== 'none') c.checked = headCb.checked; }); updateCount(); };
  ov.querySelectorAll('[data-add-row]').forEach(tr => tr.onclick = (e) => {
    if (e.target.tagName === 'INPUT') return;
    const cb = tr.querySelector('[data-add-cb]'); cb.checked = !cb.checked; updateCount();
  });
  const search = q('[data-add-search]');
  if (search) search.oninput = () => {
    const t = search.value.toLowerCase();
    ov.querySelectorAll('[data-add-row]').forEach(tr => tr.style.display = tr.textContent.toLowerCase().includes(t) ? '' : 'none');
  };
  q('[data-add-save]').onclick = () => {
    const ids = checkedIds();
    if (!ids.length) { q('[data-m-err]').textContent = 'Select at least one CI.'; return; }
    if (ids.length > seats()) { q('[data-m-err]').textContent = 'Not enough seats — ' + ids.length + ' selected but only ' + seats() + ' available.'; return; }
    ids.forEach(id => BOM_LICENSE.licensedIds.push(id));
    toast('CIs added', ids.length + ' CI(s) now hold seats (' + BOM_LICENSE.licensedIds.length + ' of ' + BOM_LICENSE.total + ') and appear in BOM Inventory.');
    close(); Pages.admin(view);
  };
}

/* ----------------------------------------------------------- router ------- */
function router() {
  let hash = location.hash || '#/dashboard';
  if (hash === '#/' || hash === '') hash = '#/dashboard';
  const view = document.getElementById('view');
  const key = routeToKey(hash);
  closeMenus();

  // BOM (Supply-Chain Risk) module — rendered by bom.js
  if (key === 'bom' && window.BOM) {
    BOM.render(view, BOM.routes[hash] || 's1');
    setActiveRail('bom');
    view.scrollTop = 0;
    return;
  }

  // Endpoint detail (#/computer/<id>)
  if (hash.indexOf('#/computer/') === 0) {
    Pages.endpointDetail(view, hash.split('/')[2]);
    setActiveRail('vulnerability');
    view.scrollTop = 0;
    return;
  }

  // Software Asset detail (#/asset/software/<id>)
  if (hash.indexOf('#/asset/software/') === 0) {
    Pages.softwareDetail(view, hash.split('/')[3]);
    setActiveRail('asset');
    view.scrollTop = 0;
    return;
  }

  // Support Portal — Support Channels ▸ Support Portal. Rendered inside the
  // admin shell so the settings navigation stays put; the module owns the main
  // pane and goes three-pane only for the layout canvas.
  if (hash.indexOf('#/admin/support-portal') === 0 && window.PortalExperience) {
    Pages.admin(view, { sub: 'support-portal' });
    setActiveRail(null);
    view.scrollTop = 0;
    return;
  }

  // Admin sub-pages (e.g. #/admin/bom-scheduler) — rendered inside the admin shell
  if (hash.indexOf('#/admin/') === 0) {
    Pages.admin(view);
    setActiveRail(null);
    view.scrollTop = 0;
    return;
  }

  const map = {
    '#/dashboard': Pages.dashboard, '#/t/request': Pages.request, '#/t/problem': Pages.problem,
    '#/t/change': Pages.change, '#/t/release': Pages.release,
    '#/asset': Pages.asset, '#/asset/hardware': Pages.asset, '#/asset/software': Pages.assetSoftware,
    '#/asset/nonit': Pages.assetNonit, '#/asset/consumable': Pages.assetConsumable,
    '#/cmdb/cmdb': Pages.cmdb,
    '#/vulnerability': Pages.vulnerability, '#/vulnerability/endpoint': Pages.vulnEndpoints,
    '#/patch': Pages.patch, '#/patch/endpoint': Pages.patchEndpoints,
    '#/deployment': Pages.deployment, '#/project': Pages.project, '#/knowledge': Pages.knowledge,
    '#/reports': Pages.reports, '#/my-approval': Pages.approval, '#/my-tasks': Pages.tasks,
    '#/calendar': Pages.calendar, '#/admin': Pages.admin,
  };
  (map[hash] || Pages.dashboard)(view);
  setActiveRail(key);
  view.scrollTop = 0;
}

window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', () => { renderShell(); router(); });
