/* ===========================================================================
   Support Portal — module shell
   ---------------------------------------------------------------------------
   Admin ▸ Support Channels ▸ Support Portal. One door.

   Customization edits a DRAFT and goes live only on Publish. Settings save as
   you change them. The two behaviours are different on purpose, so the Publish
   button exists only on the Customization tab — a Publish button that
   sometimes publishes nothing teaches people to distrust it.
   =========================================================================== */

(function () {
  'use strict';

  const LS = 'px.state.v1';
  let PX = null;
  let host = null;

  const clone = (o) => JSON.parse(JSON.stringify(o));

  /* ------------------------------------------------------------ state ---- */
  function load() {
    if (PX) return;
    let seed = null;
    try { const raw = localStorage.getItem(LS); if (raw) seed = JSON.parse(raw); } catch (_) {}
    PX = seed && seed.portals ? seed : pxSeedState();
    /* Backfill anything a state saved by an older build will not have. A
       restored draft must never be able to crash the screen it belongs to. */
    const seedNow = pxSeedState();
    ['modules', 'perms', 'globalAppearance', 'loginScreen'].forEach(k => {
      if (PX[k] == null) PX[k] = seedNow[k];
    });
    if (typeof PX.msp !== 'boolean') PX.msp = seedNow.msp;
    PX.permQuery = '';
    PX.portals.forEach(p => {
      p.settings = Object.assign(pxPortalSettings(), p.settings || {});
      p.appearance = Object.assign(pxAppearanceDefaults(), p.appearance || {});
      if (!p.theme) p.theme = pxSeedTheme();
      if (!p.rail) p.rail = pxRailDefaults();
      if (!p.navbar) p.navbar = pxNavbarDefaults();
      /* The logo used to be a fixture drawn outside the item list. It is a real
         orderable item now, so drafts saved before that need it put back — at
         the head, which is where it always used to be drawn. */
      if (!p.navbar.items.some(n => n.id === 'logo')) {
        p.navbar.items.unshift(pxNavbarDefaults().items[0]);
      }
      /* Drafts saved before the chrome moved into the draft carry neither key.
         Seed them from what is published, so an open draft keeps the rail it
         was showing instead of snapping back to the defaults. */
      if (p.draft) {
        if (!p.draft.rail) p.draft.rail = JSON.parse(JSON.stringify(p.rail));
        if (!p.draft.navbar) p.draft.navbar = JSON.parse(JSON.stringify(p.navbar));
        if (!p.draft.navbar.items.some(n => n.id === 'logo')) {
          p.draft.navbar.items.unshift(pxNavbarDefaults().items[0]);
        }
      }
      if (typeof p.ownHostname !== 'boolean') p.ownHostname = true;
    });
    if (!PX.licences) PX.licences = JSON.parse(JSON.stringify(PX_LICENCES));

    PX.route = Object.assign(
      { screen: 'portal', portalId: PX.portals[0].id, tab: 'custom', page: 'layout', sect: 'general' },
      PX.route || {});
    if (PX.route.screen === 'global') PX.route.screen = 'portal';   // tab no longer exists
    if (!PX.route.portalId) PX.route.portalId = PX.portals[0].id;
    PX.sel = null; PX.preview = false;
    PX.history = { past: [], future: [] };

    let max = 0;
    JSON.stringify(PX.portals).replace(/"([bcs])(\d+)"/g, (_, p, n) => { max = Math.max(max, +n); return ''; });
    PX_UID = Math.max(PX_UID, max);

    PX.portals.forEach(p => { migrate(p.layout); if (p.draft) migrate(p.draft.layout); });
  }

  /* The banner used to sit outside the sections list, and a section background
     used to be a bare colour string. Fold older drafts into the current shape
     so nobody loses a layout to a schema change. */
  function migrate(L) {
    if (!L) return;
    if (!L.pageBg) L.pageBg = pxBg({ fill: 'color', color: '#eef2f6' });
    /* Widgets that were in an earlier build and are not in this one. A saved
       layout can still hold them; without this they render as "Unknown widget",
       which looks like a bug rather than a deliberate removal. Dropped rather
       than remapped — there is no honest equivalent to map them onto, since the
       reason they went is that the portal never rendered them. */
    const gone = ['service_categories', 'my_changes', 'my_tasks', 'most_helpful',
                  'top_searches', 'kb_folder'];
    (L.sections || []).forEach(s => (s.cols || []).forEach(c => {
      c.blocks = (c.blocks || []).filter(b => !gone.includes(b.type));
    }));
    if (L.hero && !L.sections.some(s => s.kind === 'hero')) {
      const h = L.hero;
      L.sections.unshift(pxHeroSection({
        background: pxBg({ fill: h.image && h.image !== 'none' ? 'image' : 'color',
          image: h.image || 'none', color: h.bg || '#0d1826', overlay: h.overlay || 0 }),
        hero: { heading: h.heading, sub: h.sub, headingColor: h.headingColor, fullBleed: !!h.fullBleed,
          height: h.height || 260, showSearch: h.showSearch !== false, searchPlaceholder: h.searchPlaceholder },
      }));
    }
    delete L.hero;
    L.sections.forEach(s => {
      if (!s.kind) s.kind = 'blocks';
      if (typeof s.background === 'undefined' || typeof s.bg === 'string') {
        s.background = pxBg(s.bg ? { fill: 'color', color: s.bg } : {});
      }
      delete s.bg;
      if (!s.cols) s.cols = [];
    });
  }
  function persist() {
    try {
      localStorage.setItem(LS, JSON.stringify({
        msp: PX.msp, modules: PX.modules, perms: PX.perms, loginScreen: PX.loginScreen,
        globalAppearance: PX.globalAppearance, portals: PX.portals, route: PX.route,
      }));
    } catch (_) {}
  }

  /* Current portal, and the layout being edited (draft wins). */
  window.pxPortal = () => PX.portals.find(p => p.id === PX.route.portalId) || PX.portals[0];
  window.pxLayout = () => { const p = pxPortal(); return p.draft ? p.draft.layout : p.layout; };
  /* The rail and top bar are chrome rather than page content, but an admin who
     reorders them has made an unpublished change like any other — so they read
     and write through the draft exactly as the layout does. Anything that
     skipped the draft would survive Cancel and ignore Undo. */
  window.pxRail = () => {
    const p = pxPortal(); return (p.draft ? p.draft.rail : p.rail) || pxRailDefaults();
  };
  window.pxNavbar = () => {
    const p = pxPortal(); return (p.draft ? p.draft.navbar : p.navbar) || pxNavbarDefaults();
  };

  /* Everything that edits the look writes to the draft, never to what is live. */
  function draft() {
    const p = pxPortal();
    if (!p.draft) p.draft = {
      layout: clone(p.layout), appearance: clone(p.appearance),
      rail: clone(p.rail), navbar: clone(p.navbar),
    };
    return p.draft;
  }
  function snap() {
    const p = pxPortal();
    PX.history.past.push({ id: p.id, draft: p.draft ? clone(p.draft) : null });
    if (PX.history.past.length > 40) PX.history.past.shift();
    PX.history.future.length = 0;
  }
  function undo() {
    if (!PX.history.past.length) return;
    const p = pxPortal();
    PX.history.future.push({ id: p.id, draft: p.draft ? clone(p.draft) : null });
    const s = PX.history.past.pop();
    const t = PX.portals.find(x => x.id === s.id); if (t) t.draft = s.draft;
    PX.sel = null; render();
  }
  function redo() {
    if (!PX.history.future.length) return;
    const p = pxPortal();
    PX.history.past.push({ id: p.id, draft: p.draft ? clone(p.draft) : null });
    const s = PX.history.future.pop();
    const t = PX.portals.find(x => x.id === s.id); if (t) t.draft = s.draft;
    PX.sel = null; render();
  }

  /* ------------------------------------------------------------- toast --- */
  function toast(title, body, action) {
    document.querySelectorAll('.px-toast').forEach(t => t.remove());
    const t = document.createElement('div');
    t.className = 'px-toast';
    t.innerHTML = `<div class="px-toast-m"><b>${pxEsc(title)}</b>${body ? `<span>${pxEsc(body)}</span>` : ''}</div>
      ${action ? `<button class="px-toast-a">${pxEsc(action.label)}</button>` : ''}
      <button class="px-toast-x" aria-label="Dismiss">&times;</button>`;
    document.body.appendChild(t);
    const kill = () => t.remove();
    t.querySelector('.px-toast-x').onclick = kill;
    if (action) t.querySelector('.px-toast-a').onclick = () => { kill(); action.run(); };
    setTimeout(kill, action ? 7000 : 4000);
  }

  /* ------------------------------------------------------------ lookup --- */
  const find = {
    section: id => pxLayout().sections.find(s => s.id === id) || null,
    col(id) { for (const s of pxLayout().sections) { const c = s.cols.find(c => c.id === id); if (c) return c; } return null; },
    block(id) {
      for (const s of pxLayout().sections) for (const c of s.cols) {
        const b = c.blocks.find(b => b.id === id); if (b) return b;
      } return null;
    },
    owner(id) {
      for (const s of pxLayout().sections) for (const c of s.cols) {
        const i = c.blocks.findIndex(b => b.id === id); if (i >= 0) return { sec: s, col: c, i };
      } return null;
    },
  };
  function rekey(n) {
    if (Array.isArray(n)) { n.forEach(rekey); return n; }
    if (n && typeof n === 'object') {
      if (typeof n.id === 'string' && /^[bcs]\d+$/.test(n.id)) n.id = pxId(n.id[0]);
      Object.keys(n).forEach(k => rekey(n[k]));
    }
    return n;
  }

  /* ================================================================ api === */
  const api = {
    findBlock: find.block, findSection: find.section,
    sectionOfBlock: id => { const o = find.owner(id); return o ? o.sec : null; },

    /* `kid` carries its parent card so the panel can find a child that lives
       in a card's cfg rather than in a column. */
    select(kind, id, parent) { PX.sel = { kind, id, parent }; render(); },

    /* A block inside a card, by the card that owns it. */
    findKid(parentId, kidId) {
      const p = find.block(parentId);
      return p ? ((p.cfg.children || []).find(k => k.id === kidId) || null) : null;
    },

    setAlign(id, a) { snap(); draft(); find.block(id).align = a; render(); },

    blockAction(id, act) {
      const o = find.owner(id); if (!o) return;
      if (act === 'cfg')  { PX.sel = { kind: 'block', id }; render(); return; }
      if (act === 'jump') { PX.sel = { kind: 'section', id: o.sec.id }; render(); return; }
      snap(); draft();
      const oo = find.owner(id);
      if (act === 'dup') {
        const copy = rekey(clone(oo.col.blocks[oo.i]));
        oo.col.blocks.splice(oo.i + 1, 0, copy);
        PX.sel = { kind: 'block', id: copy.id };
      } else if (act === 'del') {
        const label = (PX_W[oo.col.blocks[oo.i].type] || {}).l || 'Block';
        oo.col.blocks.splice(oo.i, 1); PX.sel = null;
        render(); toast(`${label} removed`, null, { label: 'Undo', run: undo }); return;
      }
      render();
    },

    sectionAction(id, act) {
      const L = pxLayout();
      const i = L.sections.findIndex(s => s.id === id); if (i < 0) return;
      if (act === 'cfg' || act === 'bg') { PX.sel = { kind: 'section', id }; render(); return; }
      snap(); draft();
      const D = pxLayout();
      if (act === 'up' && i > 0) D.sections.splice(i - 1, 0, D.sections.splice(i, 1)[0]);
      else if (act === 'down' && i < D.sections.length - 1) D.sections.splice(i + 1, 0, D.sections.splice(i, 1)[0]);
      else if (act === 'dup') D.sections.splice(i + 1, 0, rekey(clone(D.sections[i])));
      else if (act === 'del') {
        const n = D.sections[i].cols.reduce((a, c) => a + c.blocks.length, 0);
        const name = D.sections[i].name;
        D.sections.splice(i, 1); PX.sel = null;
        render(); toast(`“${name}” removed`, n ? `${n} block${n === 1 ? '' : 's'} went with it.` : null,
          { label: 'Undo', run: undo }); return;
      }
      render();
    },


    /* Rail and top bar are portal chrome rather than page content — they live
       on the portal, not in the layout, but still go through the draft so
       Publish means the same thing everywhere. */
    /* Inline commits from the canvas. Each one snapshots first, so a stray
       edit is one Ctrl+Z away like everything else. */
    commitFaq(blockId, itemId, field, value) {
      const b = find.block(blockId); if (!b) return;
      const it = (b.cfg.items || []).find(x => x.id === itemId); if (!it) return;
      if (it[field] === value) return;                 // a click that changed nothing
      snap(); draft();
      const d = find.block(blockId);
      (d.cfg.items.find(x => x.id === itemId) || {})[field] = value;
      persist(); render();
    },
    commitCell(blockId, r, c, value) {
      const b = find.block(blockId); if (!b || !b.cfg.rows) return;
      if ((b.cfg.rows[r] || [])[c] === value) return;
      snap(); draft();
      const d = find.block(blockId);
      if (d.cfg.rows[r]) d.cfg.rows[r][c] = value;
      persist(); render();
    },
    commitColWidths(blockId, widths) {
      const b = find.block(blockId); if (!b) return;
      snap(); draft();
      find.block(blockId).cfg.widths = widths;
      persist(); render();
    },

    /* Back to the layout a fresh portal ships with. Destructive enough to
       confirm, but it goes through the draft, so Cancel and Ctrl+Z both still
       work and nothing is lost until Publish. */
    resetLayout() {
      const p = pxPortal();
      const n = pxLayout().sections.reduce((a, s) =>
        a + s.cols.reduce((b, c) => b + c.blocks.length, 0), 0);
      if (!confirm(`Reset “${p.name}” to the default layout?\n\n`
        + `The ${n} block${n === 1 ? '' : 's'} on this page will be replaced by the `
        + `out-of-box home page. Nothing is published until you press Publish.`)) return;
      snap(); draft();
      p.draft.layout = pxDefaultLayout();
      p.draft.rail = pxRailDefaults();
      p.draft.navbar = pxNavbarDefaults();
      PX.sel = null; persist(); render();
      toast('Back to the default layout', 'Publish to make it live.', { label: 'Undo', run: undo });
    },

    reorderRail(id, at) {
      snap(); draft();
      const r = pxRail();
      const i = r.items.findIndex(x => x.id === id); if (i < 0) return;
      const [it] = r.items.splice(i, 1);
      r.items.splice(i < at ? at - 1 : at, 0, it);
      PX.sel = { kind: 'rail', id: null }; persist(); render();
    },
    reorderNavbar(id, at) {
      snap(); draft();
      const n = pxNavbar();
      const i = n.items.findIndex(x => x.id === id); if (i < 0) return;
      const [it] = n.items.splice(i, 1);
      n.items.splice(i < at ? at - 1 : at, 0, it);
      PX.sel = { kind: 'navbar', id: null }; persist(); render();
    },

    /* Add Section asks for a shape first — including the asymmetric splits
       that real portals actually use. Whatever they pick is a starting point;
       the splitters take over from there. */
    askColumns(at, anchor) {
      document.querySelectorAll('.px-colpick').forEach(n => n.remove());
      /* Even splits only. The asymmetric presets were removed because the
         splitter already does that job better: drag it and you get any ratio,
         with a live readout, instead of guessing between two fixed offers. */
      const opts = [
        { l: '1 column',  w: [100] },
        { l: '2 columns', w: [50, 50] },
        { l: '3 columns', w: [34, 33, 33] },
        { l: '4 columns', w: [25, 25, 25, 25] },
      ];
      const pop = document.createElement('div');
      pop.className = 'px-colpick';
      pop.innerHTML = `<div class="px-colpick-t">How many columns?</div><div class="px-colpick-g">${
        opts.map((o, i) => `<button data-i="${i}"><span class="px-colpick-v">${
          o.w.map(w => `<i style="flex:0 0 ${w}%"></i>`).join('')}</span>${o.l}</button>`).join('')}</div>`;
      document.body.appendChild(pop);
      /* Anchor it to the pill that was clicked, and keep it on screen. Opening
         below the anchor unconditionally is what pushed it off the fold when
         the pill sat low in the canvas — the admin then had to scroll to answer
         a question they had just asked. Below if it fits, above if it does not,
         and never past either edge. */
      const r = anchor.getBoundingClientRect();
      const pw = pop.offsetWidth, ph = pop.offsetHeight, gap = 8, edge = 12;
      pop.style.left = Math.max(edge,
        Math.min(window.innerWidth - pw - edge, r.left + r.width / 2 - pw / 2)) + 'px';
      const below = r.bottom + gap;
      pop.style.top = (below + ph + edge <= window.innerHeight)
        ? below + 'px'
        : Math.max(edge, r.top - gap - ph) + 'px';
      pop.querySelectorAll('button').forEach(b => b.onclick = () => {
        const w = opts[+b.dataset.i].w;
        snap(); draft();
        const s = pxSection('New section', w.map(x => pxCol(x, [])));
        pxLayout().sections.splice(at, 0, s);
        PX.sel = { kind: 'section', id: s.id };
        pop.remove(); render();
      });
      const off = (e) => { if (!pop.contains(e.target)) { pop.remove(); document.removeEventListener('mousedown', off); } };
      setTimeout(() => document.addEventListener('mousedown', off), 0);
    },

    dropNew(type, colId, at) {
      snap(); draft();
      const col = find.col(colId); if (!col) return;
      const b = pxBlock(type);
      col.blocks.splice(at, 0, b);
      PX.sel = { kind: 'block', id: b.id };
      render();
    },

    addWidget(type) {
      const L = pxLayout();
      let col = null;
      if (PX.sel && PX.sel.kind === 'block') { const o = find.owner(PX.sel.id); col = o && o.col; }
      if (!col) { const s = L.sections[L.sections.length - 1]; col = s && s.cols[s.cols.length - 1]; }
      if (!col) { toast('Add a section first', 'A widget needs a column to live in.'); return; }
      api.dropNew(type, col.id, col.blocks.length);
    },

    moveBlock(id, colId, at) {
      const o = find.owner(id); const target = find.col(colId);
      if (!o || !target) return;
      snap(); draft();
      const oo = find.owner(id), t = find.col(colId);
      const [b] = oo.col.blocks.splice(oo.i, 1);
      let k = at; if (oo.col === t && oo.i < at) k -= 1;
      t.blocks.splice(Math.max(0, Math.min(k, t.blocks.length)), 0, b);
      PX.sel = { kind: 'block', id: b.id };
      render();
    },

    /* ---- live gesture writes ------------------------------------------- */
    /* These run on every mouse-move, so they touch ONE element's style and
       nothing else.
       They used to call paintCanvas(), which rebuilt the whole canvas through
       innerHTML and re-wired every listener — sixty times a second. That is
       what made dragging feel like the page was fighting back: the node under
       the cursor was destroyed and recreated mid-gesture, so the layout
       visibly reflowed, hover states dropped, and the section appeared to
       expand on its own. The real render happens once, on mouseup. */
    liveWidth(id, w) {
      draft(); const b = find.block(id); if (!b) return;
      b.w = w;
      const el = host.querySelector(`[data-blk="${id}"]`);
      if (el) el.style.width = w + '%';
    },
    liveHeight(id, h) {
      draft(); const b = find.block(id); if (!b) return;
      b.h = h;
      const el = host.querySelector(`[data-blk="${id}"]`);
      if (el) el.style.height = h + 'px';
    },
    livePad(id, edge, v) {
      draft(); const s = find.section(id); if (!s) return;
      const el = host.querySelector(`[data-sec="${id}"]`);
      /* The banner has no columns to pad — its bottom edge is its height. */
      if (s.kind === 'hero') {
        s.hero.height = Math.max(120, v);
        if (el) el.style.minHeight = s.hero.height + 'px';
        return;
      }
      if (edge === 'top') s.padTop = v; else s.padBottom = v;
      if (el) { el.style.paddingTop = (s.padTop || 0) + 'px'; el.style.paddingBottom = (s.padBottom || 0) + 'px'; }
    },
    liveSplit(secId, i, a, b) {
      draft(); const s = find.section(secId); if (!s) return '';
      s.cols[i].w = a; s.cols[i + 1].w = b;
      const el = host.querySelector(`[data-sec="${secId}"]`);
      if (el) {
        const cols = el.querySelectorAll(':scope > .px-cols > .px-col');
        if (cols[i])     cols[i].style.flex     = `0 0 ${a}%`;
        if (cols[i + 1]) cols[i + 1].style.flex = `0 0 ${b}%`;
      }
      return s.cols.map(c => Math.round(c.w) + '%').join(' : ');
    },
    /* One undo entry per gesture, not one per mouse-move — and one render. */
    commitGesture() { markDirty(); persist(); paintCanvas(); },

    commitText(node) {
      const L = pxLayout();
      draft();
      if (node.dataset.hf) { pxLayout().hero[node.dataset.hf] = node.textContent.trim(); }
      else {
        const blk = node.closest('[data-blk]');
        if (blk) { const b = find.block(blk.dataset.blk); if (b) b.cfg.html = node.innerHTML; }
      }
      markDirty(); persist(); render();
    },

    openPermission(k) {
      PX.route = { screen: 'global', portalId: PX.route.portalId, tab: 'custom', page: 'layout' };
      render();
      setTimeout(() => {
        const el = host.querySelector(`[data-perm="${k}"]`);
        if (el) { el.scrollIntoView({ block: 'center' }); el.classList.add('is-flash'); setTimeout(() => el.classList.remove('is-flash'), 1600); }
      }, 60);
    },
  };
  window.__PX_API = api;

  function markDirty() { draft(); }

  /* "Apply to: Whole page" is not a flag on the section — it moves the actual
     background onto the page so it really is behind everything. Flipping back
     brings it home, so the choice is never one-way. */
  function syncScope(s) {
    if (!s) return;
    const L = pxLayout();
    const b = s.background;
    if (b.scope === 'page') {
      L.pageBg = { fill: b.fill, color: b.color, image: b.image, overlay: b.overlay, scope: 'page' };
    } else if (L.pageBg && L.pageBg.ownerId === s.id) {
      L.pageBg = pxBg({ fill: 'color', color: '#eef2f6' });
    }
    if (b.scope === 'page') L.pageBg.ownerId = s.id;
  }

  /* ============================================================= render === */
  function paintCanvas() {
    const c = host.querySelector('.px-canvas');
    if (!c) return render();
    const y = c.scrollTop;
    c.innerHTML = pxRenderCanvas(PX);
    c.scrollTop = y;
    pxWireCanvas(c, PX, api);
  }

  function render() {
    const c = host.querySelector('.px-canvas');
    const keepY = c ? c.scrollTop : 0;

    /* List and Global carry their own `.adm-main` so they inherit the admin's
       page padding; the portal shell is flush because the canvas fills it. */
    const r = PX.route;
    let html;
    if (r.screen === 'list') html = pxScreenList(PX, api);
    else html = pxScreenPortal(PX, api);

    host.innerHTML = `<div class="px">${html}</div>`;
    window.__PX_STATE = PX;

    /* The layout canvas needs the width, so the admin settings nav steps aside
       while it is open. */
    const shell = host.closest('.adm');
    if (shell) shell.classList.toggle('px-focus',
      r.screen === 'portal' && r.tab === 'custom' && r.page === 'layout');

    const c2 = host.querySelector('.px-canvas');
    if (c2) c2.scrollTop = keepY;

    wire();
  }

  /* ============================================================== wiring == */
  function wire() {
    const q = s => host.querySelector(s);
    const all = (s, f) => host.querySelectorAll(s).forEach(f);
    const r = PX.route;


    /* ---- list ---- */
    all('[data-open]', a => a.onclick = () => openPortal(a.dataset.open, 'custom'));
    all('[data-toggle]', b => b.onclick = () => {
      const p = PX.portals.find(x => x.id === b.dataset.toggle);
      if (!p || p.isDefault) return;
      p.enabled = !p.enabled; persist(); render();
    });
    all('[data-menu]', b => b.onclick = (e) => { e.stopPropagation(); openMenu(b, b.dataset.menu); });
    const create = q('[data-create]');
    if (create) create.onclick = () => {
      const n = PX.portals.length + 1;
      const p = {
        id: pxId('p'), name: `New portal ${n}`, company: 'Contoso Ltd',
        url: `https://portal${n}.acme.com`, isDefault: false, enabled: true,
        status: { state: 'draft', by: null, at: null },
        appearance: pxAppearanceDefaults(), settings: pxPortalSettings(),
        layout: pxDefaultLayout(), draft: null,
      };
      PX.portals.push(p); persist(); render();
      toast('Portal created', 'It starts from the default layout.');
    };

    /* ---- access & permissions (per portal) ---- */
    const permsOf = () => {
      const p = pxPortal();
      if (p.isDefault) return PX.perms;
      if (!p.settings.perms) p.settings.perms = clone(PX.perms);
      return p.settings.perms;
    };
    all('[data-ptoggle]', b => b.onclick = () => {
      if (b.disabled) return;
      const k = b.dataset.ptoggle, perms = permsOf();
      perms[k] = !perms[k];
      const reset = pxApplyResets(k, perms);
      /* Warn when a switch-off strands blocks that are already on the page. */
      const p = pxPortal();
      const L = p.draft ? p.draft.layout : p.layout;
      const hit = [];
      L.sections.forEach(s => s.cols.forEach(c => c.blocks.forEach(bl => {
        const sp = PX_W[bl.type];
        if (sp && sp.perm === k && !perms[k]) hit.push(sp.l);
      })));
      persist(); render();
      if (hit.length) {
        toast('Turned off — some blocks are now hidden',
          `${hit.join(', ')} ${hit.length === 1 ? 'is' : 'are'} flagged on the Home layout.`,
          { label: 'Undo', run: () => { permsOf()[k] = true; persist(); render(); } });
      } else if (reset.length) {
        toast(`${reset.length} dependent setting${reset.length === 1 ? '' : 's'} turned off too`,
          'They only apply while the setting above is on.');
      }
    });
    all('[data-permradio]', w => w.querySelectorAll('[data-v]').forEach(s => s.onclick = () => {
      if (w.classList.contains('is-dis')) return;
      permsOf()[w.dataset.permradio] = s.dataset.v; persist(); render();
    }));
    all('[data-permmulti]', w => w.querySelectorAll('[data-v]').forEach(s => s.onclick = () => {
      if (w.classList.contains('is-dis')) return;
      const perms = permsOf(), k = w.dataset.permmulti;
      const cur = (perms[k] || []).slice();
      const i = cur.indexOf(s.dataset.v);
      if (i >= 0) { if (cur.length === 1) return; cur.splice(i, 1); } else cur.push(s.dataset.v);
      perms[k] = cur; persist(); render();
    }));
    all('[data-permnum]', i => i.onchange = () => {
      permsOf()[i.dataset.permnum] = Math.max(1, Number(i.value) || 1); persist(); render();
    });
    all('[data-tagadd]', i => i.onkeydown = e => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      const v = i.value.trim(); if (!v) return;
      const perms = permsOf(), k = i.dataset.tagadd;
      perms[k] = [...new Set([...(perms[k] || []), v])];
      persist(); render();
    });
    all('[data-tagdel]', b => b.onclick = () => {
      const perms = permsOf();
      perms.domains = (perms.domains || []).filter(x => x !== b.dataset.tagdel);
      persist(); render();
    });
    /* Group-level inherit — one toggle per section, not per flag. */
    all('[data-permover]', b => b.onclick = () => {
      const p = pxPortal(), g = b.dataset.permover;
      const on = !p.settings.permOverrides[g];
      if (on && !p.settings.perms) p.settings.perms = clone(PX.perms);
      p.settings.permOverrides[g] = on;
      if (!on) {
        /* Reverting a section copies the default portal's values back. */
        const grp = PX_PERMS.find(x => x.group === g);
        if (grp && p.settings.perms) grp.items.forEach(i => {
          p.settings.perms[i.k] = Array.isArray(PX.perms[i.k]) ? PX.perms[i.k].slice() : PX.perms[i.k];
          if (i.grace) { p.settings.perms[i.grace.type] = PX.perms[i.grace.type]; p.settings.perms[i.grace.days] = PX.perms[i.grace.days]; }
        });
      }
      persist(); render();
      toast(on ? `${g} overridden for this portal` : `${g} back to the default rules`);
    });
    const pq = q('[data-permq]');
    if (pq) {
      pq.oninput = () => {
        PX.permQuery = pq.value;
        const box = host.querySelector('.px-form-in');
        if (!box) return;
        const y = host.querySelector('.px-form').scrollTop;
        render();
        const f = host.querySelector('[data-permq]');
        if (f) { f.focus(); f.setSelectionRange(f.value.length, f.value.length); }
        host.querySelector('.px-form').scrollTop = y;
      };
    }

    /* ---- settings sub-sections, theme, static pages ---- */
    all('[data-sect]', b => b.onclick = () => { PX.route.sect = b.dataset.sect; persist(); render(); });
    all('[data-theme]', b => b.onclick = () => { PX.route.theme = b.dataset.theme; render(); });
    all('[data-preset]', b => b.onclick = () => {
      const p = pxPortal(); snap();
      /* A preset is a colour decision; it says so on the tin. Carrying the
         typeface across means an admin trying palettes does not silently lose
         the font they already chose. */
      const keep = { fontFamily: p.theme.fontFamily, fontCustom: p.theme.fontCustom, fontScale: p.theme.fontScale };
      p.theme = Object.assign(pxSeedTheme(), keep);
      persist(); render();
      toast('Preset applied', 'Every colour was replaced. The typeface was kept.');
    });
    all('[data-font]', b => b.onclick = () => {
      const p = pxPortal(); snap();
      p.theme.fontFamily = b.dataset.font;
      persist(); render();
    });
    const sp = q('select[data-b="__spage"]');
    if (sp) sp.onchange = () => { PX.route.spage = sp.value; render(); };

    /* ---- portal shell ---- */
    /* The list is always reachable, even at one portal — the route keeps one
       meaning and multi-company stays discoverable. */
    const back = q('[data-back]');
    if (back) back.onclick = () => leave(() => {
      PX.route = { screen: 'list', portalId: null, tab: 'custom', page: 'layout', sect: 'general' };
      PX.sel = null; PX.preview = false; persist(); render();
    });
    all('[data-ptab]', b => b.onclick = () => {
      PX.route.tab = b.dataset.ptab; PX.sel = null; PX.preview = false; persist(); render();
    });
    const pg = q('[data-page]');
    if (pg) pg.onchange = () => { PX.route.page = pg.value; PX.sel = null; persist(); render(); };

    const pv = q('[data-preview]');
    if (pv) pv.onclick = () => { PX.preview = !PX.preview; PX.sel = null; render(); };

    const cancel = q('[data-cancel]');
    if (cancel) cancel.onclick = () => {
      const p = pxPortal(); if (!p.draft) return;
      snap(); p.draft = null; PX.sel = null; persist(); render();
      toast('Changes discarded', 'Back to the published version.', { label: 'Undo', run: undo });
    };

    const pub = q('[data-publish]');
    if (pub) pub.onclick = () => {
      const p = pxPortal(); if (!p.draft) return;
      p.layout = clone(p.draft.layout);
      p.appearance = clone(p.draft.appearance);
      if (p.draft.rail) p.rail = clone(p.draft.rail);
      if (p.draft.navbar) p.navbar = clone(p.draft.navbar);
      p.draft = null;
      p.status = { state: 'published', by: 'Juli Gopani', at: 'just now' };
      PX.sel = null; persist(); render();
      toast('Portal published', 'Requesters see this layout now.');
    };

    const rl = q('[data-resetlayout]');
    if (rl) rl.onclick = () => api.resetLayout();

    const gg = q('[data-goglobal]');
    if (gg) gg.onclick = () => { PX.route = { screen: 'global', portalId: null, tab: 'custom', page: 'layout' }; render(); };

    all('[data-goperm]', a => a.onclick = e => { e.stopPropagation(); api.openPermission(a.dataset.goperm); });

    /* ---- the editor ---- */
    if (r.screen === 'portal' && r.tab === 'custom' && r.page === 'layout') {
      const canvas = q('.px-canvas');
      if (canvas) pxWireCanvas(canvas, PX, api);
      /* The palette now lives inside the one side panel. */
      const pal = q('.px-pal');
      if (pal) pxWirePalette(pal, PX, api);
      const back = q('[data-toPalette]');
      if (back) back.onclick = () => { PX.sel = null; render(); };

      /* ---- FAQ questions, from the panel ---------------------------------- */
      /* The cfg the panel is currently editing — a block, or a block nested
         inside a card. */
      const selCfg = () => {
        if (!PX.sel) return null;
        if (PX.sel.kind === 'kid') {
          const k = api.findKid(PX.sel.parent, PX.sel.id);
          return k ? k.cfg : null;
        }
        const b = find.block(PX.sel.id);
        return b ? b.cfg : null;
      };
      all('[data-faqadd]', b => b.onclick = () => {
        const c = selCfg(); if (!c) return;
        snap(); draft();
        c.items = c.items || [];
        c.items.push({ id: pxId('q'), q: 'New question', a: 'Type the answer here.' });
        persist(); render();
      });
      all('[data-faqdel]', b => b.onclick = () => {
        const c = selCfg(); if (!c) return;
        const id = b.closest('[data-faqrow]').dataset.faqrow;
        snap(); draft();
        c.items = (c.items || []).filter(x => x.id !== id);
        persist(); render();
      });
      all('[data-faqmove]', b => b.onclick = () => {
        const c = selCfg(); if (!c) return;
        const id = b.closest('[data-faqrow]').dataset.faqrow;
        const dir = b.dataset.faqmove === 'up' ? -1 : 1;
        const i = (c.items || []).findIndex(x => x.id === id), j = i + dir;
        if (i < 0 || j < 0 || j >= c.items.length) return;
        snap(); draft();
        [c.items[i], c.items[j]] = [c.items[j], c.items[i]];
        persist(); render();
      });

      /* ---- feedback follow-up questions ----------------------------------- */
      all('[data-fbadd]', b => b.onclick = () => {
        const c = selCfg(); if (!c) return;
        snap(); draft();
        c.questions = c.questions || [];
        c.questions.push({ id: pxId('fq'), q: '', type: 'text', required: false, options: [] });
        persist(); render();
      });
      all('[data-fbdel]', b => b.onclick = () => {
        const c = selCfg(); if (!c) return;
        const id = b.closest('[data-fbrow]').dataset.fbrow;
        snap(); draft();
        c.questions = (c.questions || []).filter(x => x.id !== id);
        persist(); render();
      });
      all('[data-fbmove]', b => b.onclick = () => {
        const c = selCfg(); if (!c) return;
        const id = b.closest('[data-fbrow]').dataset.fbrow;
        const dir = b.dataset.fbmove === 'up' ? -1 : 1;
        const i = (c.questions || []).findIndex(x => x.id === id), j = i + dir;
        if (i < 0 || j < 0 || j >= c.questions.length) return;
        snap(); draft();
        [c.questions[i], c.questions[j]] = [c.questions[j], c.questions[i]];
        persist(); render();
      });

      /* ---- table: add/remove a row or column ------------------------------ */
      all('[data-tsize]', b => b.onclick = () => {
        const c = selCfg(); if (!c || !c.rows) return;
        const op = b.dataset.tsize;
        snap(); draft();
        const rows = c.rows;
        if (op === 'row+' && rows.length < 10) rows.push(new Array(rows[0].length).fill(''));
        if (op === 'row-' && rows.length > 1)  rows.pop();
        if (op === 'col+' && rows[0].length < 10) rows.forEach(r => r.push(''));
        if (op === 'col-' && rows[0].length > 1)  { rows.forEach(r => r.pop()); c.widths = null; }
        persist(); render();
      });

      /* Card layout template. */
      all('[data-cardtpl]', b => b.onclick = () => {
        const c = selCfg(); if (!c) return;
        snap(); draft();
        c.template = b.dataset.cardtpl;
        /* Banner only makes sense above the text; coming back from Icon top it
           would otherwise sit as a stretched bar beside the title. */
        if (c.template !== 'top' && c.imageShape === 'wide') c.imageShape = 'circle';
        persist(); render();
      });

      /* Back to the widget's built-in mark. */
      all('[data-iconreset]', b => b.onclick = () => {
        const c = selCfg(); if (!c) return;
        snap(); draft();
        c.iconSrc = ''; c.icon = '';
        persist(); render();
      });

      /* ---- card children, from the panel ---------------------------------- */
      all('[data-kidadd]', b => b.onclick = () => {
        const c = selCfg(); if (!c) return;
        snap(); draft();
        c.children = c.children || [];
        c.children.push(pxBlock(b.dataset.kidadd, 100));
        persist(); render();
      });
      all('[data-kiddel]', b => b.onclick = () => {
        const c = selCfg(); if (!c) return;
        const id = b.closest('[data-kidrow]').dataset.kidrow;
        snap(); draft();
        c.children = (c.children || []).filter(x => x.id !== id);
        persist(); render();
      });
      all('[data-kidmove]', b => b.onclick = () => {
        const c = selCfg(); if (!c) return;
        const id = b.closest('[data-kidrow]').dataset.kidrow;
        const dir = b.dataset.kidmove === 'up' ? -1 : 1;
        const i = (c.children || []).findIndex(x => x.id === id), j = i + dir;
        if (i < 0 || j < 0 || j >= c.children.length) return;
        snap(); draft();
        [c.children[i], c.children[j]] = [c.children[j], c.children[i]];
        persist(); render();
      });

      /* ---- table size grid ------------------------------------------------ */
      all('[data-gridpick]', g => {
        const cells = g.querySelectorAll('i');
        const label = g.querySelector('.px-gridpick-l');
        const paint = (rows, cols) => {
          cells.forEach(cell => cell.classList.toggle('on',
            +cell.dataset.r <= rows && +cell.dataset.c <= cols));
          label.innerHTML = `<b>${rows}</b> × <b>${cols}</b>`;
        };
        cells.forEach(cell => {
          cell.onmouseenter = () => paint(+cell.dataset.r, +cell.dataset.c);
          cell.onclick = () => {
            const c = selCfg(); if (!c) return;
            const rows = +cell.dataset.r, cols = +cell.dataset.c;
            snap(); draft();
            /* Grow by padding with blanks, shrink by truncating. Existing text
               keeps its cell, so resizing never scrambles what is already
               typed — and shrinking only ever loses what is outside the new
               shape, which is what the label warned about. */
            const old = c.rows || [];
            c.rows = Array.from({ length: rows }, (_, ri) =>
              Array.from({ length: cols }, (_, ci) => (old[ri] && old[ri][ci]) || ''));
            if (c.widths && c.widths.length !== cols) c.widths = null;
            persist(); render();
          };
        });
        g.onmouseleave = () => {
          const c = selCfg(); const rows = (c && c.rows) || [[]];
          paint(rows.length, rows[0].length);
        };
      });

      /* ---- button icon picker --------------------------------------------- */
      all('[data-icon]', b => b.onclick = () => {
        const c = selCfg(); if (!c) return;
        snap(); draft();
        c.icon = b.dataset.icon;
        c.iconSrc = '';            // a built-in choice clears an upload
        persist(); render();
      });
      all('[data-iconup]', input => input.onchange = () => {
        const f = input.files && input.files[0]; if (!f) return;
        const rd = new FileReader();
        rd.onload = () => {
          const c = selCfg(); if (!c) return;
          snap(); draft();
          c.iconSrc = rd.result; c.icon = '';
          persist(); render();
        };
        rd.readAsDataURL(f);
      });

      /* Rail and top bar rows: arrows and hide, from the panel. */
      const strip = (kind) => kind === 'rail' ? pxRail() : pxNavbar();
      all('[data-railmove], [data-navmove]', b => b.onclick = () => {
        const isRail = b.hasAttribute('data-railmove');
        const row = b.closest(isRail ? '[data-railrow]' : '[data-navrow]');
        const id = isRail ? row.dataset.railrow : row.dataset.navrow;
        const dir = (isRail ? b.dataset.railmove : b.dataset.navmove) === 'up' ? -1 : 1;
        snap(); draft();
        const s = strip(isRail ? 'rail' : 'nav');
        const i = s.items.findIndex(x => x.id === id);
        const j = i + dir;
        if (j < 0 || j >= s.items.length) return;
        [s.items[i], s.items[j]] = [s.items[j], s.items[i]];
        persist(); render();
      });
      all('[data-railvis], [data-navvis]', b => b.onclick = () => {
        const isRail = b.hasAttribute('data-railvis');
        const row = b.closest(isRail ? '[data-railrow]' : '[data-navrow]');
        const id = isRail ? row.dataset.railrow : row.dataset.navrow;
        snap(); draft();
        const s = strip(isRail ? 'rail' : 'nav');
        const it = s.items.find(x => x.id === id);
        if (it) it.hidden = !it.hidden;
        persist(); render();
      });

      const panel = q('.px-panel');
      if (panel && PX.sel) {
        const model = (PX.sel.kind === 'heroPart')
              ? find.section((pxLayout().sections.find(s => s.kind === 'hero') || {}).id)
          : (PX.sel.kind === 'rail' || PX.sel.kind === 'navbar') ? pxPortal()
          : PX.sel.kind === 'section' ? find.section(PX.sel.id)
          : PX.sel.kind === 'kid' ? (api.findKid(PX.sel.parent, PX.sel.id) || {}).cfg
                                      : (find.block(PX.sel.id) || {}).cfg;
        if (model) {
          let armed = false;
          pxBind(panel, model, (path, kind) => {
            if (!armed) { armed = true; snap(); }
            draft();
            if (path.indexOf('background.') === 0) syncScope(find.section(PX.sel.id));
            markDirty(); persist();
            if (kind === 'struct') render(); else paintCanvas();
          });
        }
        const fix = panel.querySelector('[data-fixcontrast]');
        if (fix) fix.onclick = () => {
          snap(); draft();
          const L = pxLayout();
          const s = PX.sel.kind === 'heroPart' ? L.sections.find(x => x.kind === 'hero') : find.section(PX.sel.id);
          if (!s || !s.hero) return;
          s.hero.headingColor = pxBestHeading(s, L);
          if (pxContrast(s.hero.headingColor, s, L) < 4.5) {
            const bg = (s.background.scope === 'page' ? L.pageBg : s.background);
            bg.overlay = Math.max(bg.overlay, 45);
          }
          persist(); render();
          const L2 = pxLayout();
          const s2 = L2.sections.find(x => x.kind === 'hero');
          toast('Heading fixed', `Now ${pxContrast(s2.hero.headingColor, s2, L2)}:1 — comfortably readable.`,
            { label: 'Undo', run: undo });
        };
      }
    }

    /* ---- forms outside the canvas ---- */
    if (r.screen === 'portal' && (r.tab === 'settings' || r.page === 'appearance')) {
      const form = q('.px-form');
      if (form) {
        const p = pxPortal();
        let armed = false;
        pxBind(form, p, (path, kind) => {
          if (!armed && r.page === 'appearance') { armed = true; snap(); }
          /* Appearance is part of the published look, so it edits the draft
             too — Settings are immediate, Appearance waits for Publish. */
          if (r.page === 'appearance') { draft(); pxSet(pxPortal().draft, path, pxGet(p, path)); }
          persist();
          /* Inherited ⇄ Overridden has to keep up with typing, but a repaint
             would take the caret with it — so refresh just those rows. */
          pxRefreshInherit(form, p);
          if (kind === 'struct') render();
        });
        all('[data-revert]', b => b.onclick = () => {
          pxSet(p, b.dataset.revert, null);
          if (r.page === 'appearance') { draft(); pxSet(pxPortal().draft, b.dataset.revert, null); }
          persist(); render();
          toast('Reverted', 'Back to the global default.');
        });
      }
    }
  }

  /* ---- row menu ---- */
  function openMenu(btn, id) {
    document.querySelectorAll('.px-menu').forEach(m => m.remove());
    const p = PX.portals.find(x => x.id === id); if (!p) return;
    const wrap = document.createElement('div');
    wrap.innerHTML = pxRowMenu(p);
    const menu = wrap.firstElementChild;
    document.body.appendChild(menu);
    const r = btn.getBoundingClientRect();
    menu.style.left = Math.max(12, r.right - menu.offsetWidth) + 'px';
    menu.style.top = (r.bottom + 6) + 'px';
    menu.querySelectorAll('[data-act]').forEach(b => b.onclick = () => {
      menu.remove();
      const a = b.dataset.act;
      if (a === 'customize') openPortal(id, 'custom');
      else if (a === 'settings') openPortal(id, 'settings');
      else if (a === 'preview') { openPortal(id, 'custom'); PX.preview = true; render(); }
      else if (a === 'duplicate') {
        const c = clone(p); c.id = pxId('p'); c.name = p.name + ' (copy)'; c.isDefault = false;
        c.url = p.url.replace(/^https:\/\//, 'https://copy-'); c.draft = null;
        c.status = { state: 'draft', by: null, at: null };
        rekey(c.layout);
        PX.portals.push(c); persist(); render();
        toast('Layout duplicated', `“${c.name}” starts as a copy of ${p.name}.`);
      }
      else if (a === 'reset') {
        const before = clone(p.layout), beforeDraft = p.draft;
        p.layout = pxDefaultLayout(); p.draft = null; persist(); render();
        toast('Layout reset', 'Back to the layout ServiceOps ships.',
          { label: 'Undo', run: () => { p.layout = before; p.draft = beforeDraft; persist(); render(); } });
      }
      else if (a === 'delete') {
        const i = PX.portals.indexOf(p), copy = clone(p);
        PX.portals.splice(i, 1); persist(); render();
        toast(`“${p.name}” deleted`, null,
          { label: 'Undo', run: () => { PX.portals.splice(i, 0, copy); persist(); render(); } });
      }
    });
    const off = e => { if (!menu.contains(e.target)) { menu.remove(); document.removeEventListener('mousedown', off); } };
    setTimeout(() => document.addEventListener('mousedown', off), 0);
  }

  function openPortal(id, tab) {
    PX.route = { screen: 'portal', portalId: id, tab: tab || 'custom', page: 'layout' };
    PX.sel = null; PX.preview = false; PX.history = { past: [], future: [] };
    persist(); render();
  }

  /* Leaving with an unpublished draft should say so. */
  function leave(go) {
    const p = pxPortal();
    if (!p || !p.draft) { go(); return; }
    document.querySelectorAll('.px-confirm').forEach(n => n.remove());
    const m = document.createElement('div');
    m.className = 'bsch-modal px-confirm';
    m.innerHTML = `<div class="bsch-mcard" style="width:min(460px,94vw)">
      <div class="bsch-mhead">Leave without publishing?</div>
      <div class="bsch-mbody"><p style="margin:0;font-size:13px;line-height:1.6">
        <b>${pxEsc(p.name)}</b> has unpublished changes. They stay saved as a draft — requesters keep seeing the published version until you publish.</p></div>
      <div class="bsch-mfoot">
        <button class="px-btn is-pri" data-stay>Keep editing</button>
        <button class="px-btn" data-go>Leave</button>
      </div></div>`;
    document.body.appendChild(m);
    m.querySelector('[data-stay]').onclick = () => m.remove();
    m.querySelector('[data-go]').onclick = () => { m.remove(); go(); };
  }

  /* ---------------------------------------------------------- keyboard --- */
  let keys = false;
  function bindKeys() {
    if (keys) return; keys = true;
    document.addEventListener('keydown', e => {
      if (!host || !host.querySelector('.px')) return;
      const t = e.target;
      if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') return;
        return;
      }
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); return; }
      if (e.key === 'Escape' && PX.sel) { PX.sel = null; render(); return; }
      if ((e.key === 'Delete' || e.key === 'Backspace') && PX.sel) {
        e.preventDefault();
        if (PX.sel.kind === 'block') api.blockAction(PX.sel.id, 'del');
        else if (PX.sel.kind === 'section') api.sectionAction(PX.sel.id, 'del');
      }
    });
  }

  function injectStyle() {
    if (document.getElementById('px-style')) return;
    const l = document.createElement('link');
    l.id = 'px-style'; l.rel = 'stylesheet';
    l.href = 'portal-experience/portal-experience.css?v=25';
    document.head.appendChild(l);
  }

  window.PortalExperience = {
    render(view) { host = view; load(); injectStyle(); bindKeys(); render(); },
  };
})();
