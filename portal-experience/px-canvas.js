/* ===========================================================================
   Support Portal — the Home layout canvas
   ---------------------------------------------------------------------------
   One rule governs the split of controls, and it is held strictly:

       WHERE a block sits and HOW BIG it is  →  a gesture on the canvas
       WHAT it shows                          →  the panel on the right

   So there is no width, spacing or alignment field anywhere in the right
   panel. Width is a side handle, height is the bottom edge, the row ratio is a
   splitter, section padding is the section's own edge, and position is the
   drag grip.
   =========================================================================== */

function pxEsc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function pxIcon(n, size) {
  const raw = PXI[n] || PXI.card;
  return size ? raw.replace('width="16" height="16"', `width="${size}" height="${size}"`) : raw;
}

/* ====================================================== widget renderers === */
/* Each returns the block's inner markup. Preview and edit share these, so what
   you compose is what publishes. */
const PXR = {

  my_requests(c) {
    const rows = PX_MOCK.requests.slice(0, c.count).map(r => `
      <div class="px-row">
        <span class="px-id">${pxEsc(r.id)}</span>
        <span class="px-rt">${pxEsc(r.title)}</span>
        ${c.showDate ? `<span class="px-rd">${pxEsc(r.date)}</span>` : ''}
        ${c.showStatus ? `<span class="px-pill px-st-${r.status.replace(/\s/g, '').toLowerCase()}">${pxEsc(r.status)}</span>` : ''}
      </div>`).join('');
    return pxCard(c.title, PX_MOCK.requestsTotal, rows, 'View all');
  },

  pending_approvals(c) {
    const rows = PX_MOCK.approvals.slice(0, c.count).map(r => `
      <div class="px-row">
        <span class="px-id">${pxEsc(r.id)}</span>
        <span class="px-rt">${pxEsc(r.title)}</span>
        ${c.showRequester ? `<span class="px-rd">${pxEsc(r.by)}</span>` : ''}
        ${c.showDate ? `<span class="px-rd">${pxEsc(r.date)}</span>` : ''}
      </div>`).join('');
    return pxCard(c.title, PX_MOCK.approvalsTotal, rows, 'View all');
  },

  my_assets(c) {
    const rows = PX_MOCK.assets.slice(0, c.count).map(r => `
      <div class="px-row">
        <span class="px-id">${pxEsc(r.id)}</span>
        <span class="px-rt">${pxEsc(r.name)}</span>
        ${c.showType ? `<span class="px-rd">${pxEsc(r.type)}</span>` : ''}
      </div>`).join('');
    return pxCard(c.title, PX_MOCK.assetsTotal, rows, 'View all');
  },

  my_cis(c) {
    /* Genuinely empty on the reference instance — show the real empty state
       rather than inventing rows. */
    return pxCard(c.title, PX_MOCK.cisTotal, '<div class="px-empty">No Data Found</div>', null);
  },

  announcements(c) {
    const rows = PX_MOCK.announcements.slice(0, c.count).map(a => `
      <div class="px-row px-row-stack">
        <span class="px-rt">${pxEsc(a.title)}</span>
        ${c.showDate ? `<span class="px-rd">${pxEsc(a.date)}</span>` : ''}
      </div>`).join('');
    return pxCard(c.title, null, rows, null);
  },

  most_read(c) {
    const rows = PX_MOCK.knowledge.slice(0, c.count).map(k => `
      <div class="px-row px-row-stack">
        <span class="px-rt"><span class="px-id">${pxEsc(k.id)}</span> ${pxEsc(k.title)}</span>
        <span class="px-rd">${c.showCategory ? pxEsc(k.cat) : ''}${c.showCategory && c.showDate ? ' · ' : ''}${c.showDate ? pxEsc(k.date) : ''}</span>
      </div>`).join('');
    return pxCard(c.title, null, rows, null);
  },

  contact_us(c) {
    const k = PX_MOCK.contact;
    return pxCard(c.title, null, `
      <div class="px-contact">
        ${c.showEmail ? `<div class="px-row px-row-stack"><span class="px-rd">Email</span><span class="px-rt">${pxEsc(k.email)}</span></div>` : ''}
        ${c.showPhone ? `<div class="px-row px-row-stack"><span class="px-rd">Phone</span><span class="px-rt">${pxEsc(k.phone)}</span></div>` : ''}
        <div class="px-row px-row-stack"><span class="px-rd">Hours</span><span class="px-rt">${pxEsc(k.hours)}</span></div>
      </div>`, null);
  },

  featured_services(c) {
    const items = PX_MOCK.services.slice(0, c.count).map(s => `
      <div class="px-svc">
        ${c.showIcon ? `<span class="px-svc-i">${pxIcon('cart', 16)}</span>` : ''}
        <div><div class="px-svc-n">${pxEsc(s.name)}</div>${c.showDesc ? `<div class="px-rd">${pxEsc(s.desc)}</div>` : ''}</div>
      </div>`).join('');
    return pxCard(c.title, null, `<div class="px-grid" style="--n:${c.columns}">${items}</div>`, 'Browse catalog');
  },

  /* FeedbackCard, landing.vue:246. Submitting is the requester's action, so the
     canvas shows the resting state the admin is actually composing. */
  feedback(c) {
    const stars = c.scale === 'stars'
      ? `<div class="px-fb-s">${[1, 2, 3, 4, 5].map(() => pxIcon('star', 20)).join('')}</div>`
      : `<div class="px-fb-s px-fb-n">${[1, 2, 3, 4, 5].map(n => `<i>${n}</i>`).join('')}</div>`;
    const follow = (c.askFollowUp && (c.questions || []).length)
      ? `<div class="px-fb-f">${(c.questions || []).map(q => `
          <div class="px-fb-fq">
            <span class="px-fb-fl">${pxEsc(q.q)}${q.required ? ' <i>*</i>' : ''}</span>
            ${q.type === 'text' ? '<span class="px-fb-in"></span>'
              : q.type === 'yesno' ? '<span class="px-fb-ch"><i>Yes</i><i>No</i></span>'
              : `<span class="px-fb-ch">${(q.options || []).map(o => `<i>${pxEsc(o)}</i>`).join('')}</span>`}
          </div>`).join('')}
         ${c.askWhen === 'low' ? '<div class="px-fb-note">Asked only when the rating is 3 or below</div>' : ''}
        </div>`
      : '';
    return pxCard(c.title, null,
      `<div class="px-fb"><div class="px-fb-q">${pxEsc(c.prompt)}</div>${stars}${follow}</div>`, null);
  },

  act_incident(c)  { return pxAction('incident', c); },
  act_service(c)   { return pxAction('cart', c); },
  act_ad(c)        { return pxAction('key', c); },
  act_knowledge(c) { return pxAction('book', c); },

  /* Authored Q&A. The first answer is shown open when `openFirst` is set so the
     widget does not read as a stack of inert bars on a page the admin is still
     composing. Questions are inline-editable on the canvas. */
  faq(c) {
    const items = (c.items || []);
    if (!items.length) return '<div class="px-empty">No questions yet — add one in the panel</div>';
    const rows = items.map((q, i) => {
      const open = c.openFirst && i === 0;
      return `<div class="px-faq-i${open ? ' is-open' : ''}">
        <div class="px-faq-q">
          <span class="px-faq-t" data-faqedit="q:${q.id}">${pxEsc(q.q)}</span>
          <span class="px-faq-c">${pxIcon('chevD', 15)}</span>
        </div>
        <div class="px-faq-a" data-faqedit="a:${q.id}">${pxEsc(q.a)}</div>
      </div>`;
    }).join('');
    return pxCard(c.title, null, `<div class="px-faq">${rows}</div>`, null);
  },

  /* Cells are edited in place — typing into a grid is the whole reason to use
     a table, and a table rebuilt through a side panel would be miserable.
     Column widths are a drag on the header edge, consistent with every other
     size gesture on this canvas. The panel keeps only styling. */
  table(c) {
    const rows = c.rows || [];
    if (!rows.length) return '<div class="px-empty">Empty table</div>';
    const nCols = rows[0].length;
    const widths = (c.widths && c.widths.length === nCols) ? c.widths : null;
    const cols = widths
      ? `<colgroup>${widths.map(w => `<col style="width:${w}%">`).join('')}</colgroup>`
      : '';
    const cell = (x, r, i, tag) =>
      `<${tag} data-cell="${r},${i}" data-tedit>${pxEsc(x)}${
        r === 0 ? `<span class="px-colgrip" data-colgrip="${i}"></span>` : ''}</${tag}>`;
    const head = c.headerRow
      ? `<thead><tr>${rows[0].map((x, i) => cell(x, 0, i, 'th')).join('')}</tr></thead>` : '';
    const body = (c.headerRow ? rows.slice(1) : rows)
      .map((r, ri) => `<tr>${r.map((x, i) =>
        cell(x, c.headerRow ? ri + 1 : ri, i, 'td')).join('')}</tr>`).join('');
    return `${c.title ? `<div class="px-c-h"><span class="px-c-t">${pxEsc(c.title)}</span></div>` : ''}
      <div class="px-tablewrap${c.bordered ? '' : ' is-plain'}${c.striped ? ' is-striped' : ''}">
        <table class="px-table2">${cols}${head}<tbody>${body}</tbody></table></div>`;
  },

  button(c) {
    /* An uploaded icon wins over a built-in one — an admin who has just
       uploaded their own mark expects to see it. */
    const ic = c.iconSrc
      ? `<img class="px-btn-ico" src="${c.iconSrc}" alt="">`
      : (c.icon ? pxIcon(c.icon, 15) : '');
    if (c.style === 'icon') return `<a class="px-btn is-icon" title="${pxEsc(c.label)}">${ic || pxIcon('link', 16)}</a>`;
    if (c.style === 'link') return `<a class="px-btn is-link">${ic}${pxEsc(c.label)}</a>`;
    return `<a class="px-btn ${c.style === 'outline' ? 'is-sec' : 'is-pri'}">${ic}${pxEsc(c.label)}</a>`;
  },

  count_tile(c) {
    const src = PX_KPI_BY[c.source] || PX_KPI[0];
    let n = { my_requests: PX_MOCK.requestsTotal, pending_approvals: PX_MOCK.approvalsTotal,
              my_assets: PX_MOCK.assetsTotal, my_cis: PX_MOCK.cisTotal,
              my_changes: 3, pending_feedback: 2 }[c.source] ?? 0;
    /* With statuses chosen, the number has to reflect them or the tile is
       lying about what it counts. */
    if (c.source === 'my_requests' && (c.statuses || []).length) {
      n = PX_MOCK.requests.filter(r => c.statuses.includes(r.status)).length;
    }
    const art = c.iconSrc ? `<img class="px-act-img" src="${c.iconSrc}" alt="">`
              : (c.icon === 'none' ? '' : pxIcon(c.icon || src.icon || 'hash', 18));
    return `<div class="px-tile">${art ? `<span class="px-tile-i">${art}</span>` : ''}
      <span class="px-tile-n">${n}</span><span class="px-tile-l">${pxEsc(c.label)}</span></div>`;
  },

  text(c) {
    /* Inherit is the default and stays the default: an override here is for the
       one pull-quote or legal line that needs to differ, not a way to build a
       page in six typefaces. */
    const f = (c.font && c.font !== 'inherit') ? `font-family:${pxFontStack({ fontFamily: c.font })};` : '';
    const sz = c.size && c.size !== 100 ? `font-size:${c.size / 100}em;` : '';
    return `<div class="px-text" data-editable style="${f}${sz}">${c.html || ''}</div>`;
  },

  image(c) {
    return c.src
      ? `<figure class="px-img"><img src="${c.src}" alt="${pxEsc(c.alt)}">${c.caption ? `<figcaption>${pxEsc(c.caption)}</figcaption>` : ''}</figure>`
      : `<div class="px-imgph">${pxIcon('image', 20)}<span>No image chosen</span></div>`;
  },

  /* A container, not a fixed title/body pair. Children are ordinary blocks, so
     a card can hold a heading, a line of copy, an image and a button — and each
     child selects and configures exactly as it would out on the page. */
  card(c, st, block) {
    const pad = c.pad == null ? 16 : c.pad;
    const tpl = c.template || 'left';
    const bg = c.bg || {};
    /* Background paints under everything; the overlay only exists for images,
       where the title has to stay readable over arbitrary artwork. */
    let bgCss = '';
    if (bg.fill === 'color') bgCss = `background:${bg.color || '#fff'};`;
    else if (bg.fill === 'image' && bg.image) {
      const o = (bg.overlay || 0) / 100;
      bgCss = `background-image:linear-gradient(rgba(0,0,0,${o}),rgba(0,0,0,${o})),url('${bg.image}');`
            + `background-size:cover;background-position:center;`;
    }
    const border = c.border === 'none' ? 'border:0;'
                 : c.border === 'shadow' ? 'border:0;box-shadow:0 2px 10px rgba(22,34,47,.13);' : '';
    const shape = tpl === 'top' ? (c.imageShape || 'circle') : (c.imageShape === 'wide' ? 'circle' : (c.imageShape || 'circle'));
    const art = tpl === 'none' ? '' : (c.image
      ? `<img class="px-cardimg is-${shape}" src="${c.image}" alt="">`
      : `<div class="px-cardimg is-${shape} is-ph">${pxIcon('image', shape === 'wide' ? 20 : 18)}</div>`);
    const kids = (c.children || []).map(k => {
      const fn = PXR[k.type];
      const sel = st.sel && st.sel.kind === 'kid' && st.sel.id === k.id;
      return `<div class="px-kid${sel ? ' is-sel' : ''}" data-kid="${k.id}" data-parent="${block ? block.id : ''}">
        <span class="px-kid-tag">${pxEsc((PX_W[k.type] || {}).l || k.type)}</span>
        ${fn ? fn(k.cfg, st, k) : ''}
      </div>`;
    }).join('');
    return `<div class="px-plaincard px-simplecard is-tpl-${tpl}"
        style="padding:${pad}px;${bgCss}${border}">
      ${art}
      <div class="px-simplecard-t">
        <div class="px-svc-n" data-cardedit="title">${pxEsc(c.title)}</div>
        ${c.body ? `<div class="px-rd" data-cardedit="body">${pxEsc(c.body)}</div>` : ''}
        ${kids ? `<div class="px-kids" data-kids>${kids}</div>` : ''}
      </div>
      ${c.link ? `<span class="px-cardlink" title="${pxEsc(c.link)}">${pxIcon('link', 13)}</span>` : ''}
    </div>`;
  },
};

function pxCard(title, count, body, link) {
  return `<div class="px-c">
    <div class="px-c-h">
      <span class="px-c-t">${pxEsc(title)}</span>
      ${count != null ? `<span class="px-c-n">${count}</span>` : ''}
      ${link ? `<a class="px-c-a">${pxEsc(link)}</a>` : ''}
    </div>
    <div class="px-c-b">${body}</div>
  </div>`;
}
function pxAction(icon, c) {
  /* An uploaded mark wins over the built-in, then an explicitly chosen glyph,
     then the widget's default. */
  const art = c.iconSrc
    ? `<img class="px-act-img" src="${c.iconSrc}" alt="">`
    : pxIcon(c.icon || icon, 20);
  return `<div class="px-act">
    <span class="px-act-i">${art}</span>
    <span class="px-act-t"><b>${pxEsc(c.title)}</b><i>${pxEsc(c.sub)}</i></span>
  </div>`;
}

/* ============================================================ the canvas === */

/* A block whose permission has been switched off is never silently dropped —
   it is called out loudly so the admin fixes the cause, not the symptom. */
/* Why a block cannot be shown: a permission the admin can switch on, a module
   that is not licensed, or a licence that is not held. They are different
   problems and only the first has a link the admin can act on. */
function pxBlocked(block, st) {
  const spec = PX_W[block.type];
  if (!spec) return null;
  const perms = st.perms || st, mods = st.modules || {}, lics = st.licences || PX_LICENCES;
  if (spec.mod && mods[spec.mod] === false) return { kind: 'module', key: spec.mod };
  if (spec.lic && lics[spec.lic] && !lics[spec.lic].on) return { kind: 'licence', key: spec.lic };
  if (spec.perm && !perms[spec.perm]) return { kind: 'perm', key: spec.perm };
  return null;
}
function pxBlockedText(b) {
  if (b.kind === 'perm')    return PX_PERM_LABEL[b.key].label;
  if (b.kind === 'licence') return (PX_LICENCES[b.key] || {}).label || b.key;
  return `the ${b.key} module`;
}

function pxRenderBlock(b, st, ctx) {
  const spec = PX_W[b.type] || {};
  const fn = PXR[b.type];
  const inner = fn ? fn(b.cfg, st, b) : `<div class="px-empty">Unknown widget</div>`;
  const blockedBy = pxBlocked(b, st);
  const style = `width:${b.w}%;${b.h ? `height:${b.h}px;` : ''}${b.align === 'center' ? 'margin-left:auto;margin-right:auto;' : b.align === 'right' ? 'margin-left:auto;' : ''}`;

  if (st.preview) {
    if (blockedBy) return '';           // the requester simply never sees it
    return `<div class="px-blk-live" style="${style}">${inner}</div>`;
  }

  const sel = st.sel && st.sel.kind === 'block' && st.sel.id === b.id;
  return `<div class="px-blk${sel ? ' is-sel' : ''}${blockedBy ? ' is-blocked' : ''}" data-blk="${b.id}" style="${style}">
    <div class="px-blk-bar">
      <span class="px-grip" data-grip title="Drag to move">${PXI.grip}</span>
      <span class="px-bar-n">${pxEsc(spec.l || b.type)}</span>
      <span class="px-bar-sep"></span>
      <button data-al="left"   class="${b.align === 'left' ? 'on' : ''}"   title="Align left">${PXI.alignL}</button>
      <button data-al="center" class="${b.align === 'center' ? 'on' : ''}" title="Align centre">${PXI.alignC}</button>
      <button data-al="right"  class="${b.align === 'right' ? 'on' : ''}"  title="Align right">${PXI.alignR}</button>
      <span class="px-bar-sep"></span>
      <button data-ba="jump" title="Select the section this sits in">${PXI.target}</button>
      <button data-ba="cfg"  title="Content settings">${PXI.cog}</button>
      <button data-ba="dup"  title="Duplicate">${PXI.copy}</button>
      <button data-ba="del"  title="Delete">${PXI.trash}</button>
    </div>
    ${blockedBy ? `<div class="px-lock-note">${PXI.lock}<span>Hidden from requesters — needs <b>${pxEsc(pxBlockedText(blockedBy))}</b></span>
       ${blockedBy.kind === 'perm' ? `<a data-goperm="${blockedBy.key}">Open setting</a>` : ''}</div>` : ''}
    <div class="px-blk-body">${inner}</div>
    <span class="px-h px-h-w" data-h="w" title="Drag to set width"></span>
    <span class="px-h px-h-h" data-h="h" title="Drag to set height"></span>
  </div>`;
}

/* One background model, rendered the same wherever it lands. */
function pxBgCss(bg) {
  if (!bg || bg.fill === 'none') return '';
  if (bg.fill === 'color') return `background:${bg.color};`;
  const art = PX_BANNERS[bg.image] || PX_BANNERS.none;
  const layers = [];
  if (bg.overlay > 0) layers.push(`linear-gradient(rgba(0,0,0,${bg.overlay / 100}),rgba(0,0,0,${bg.overlay / 100}))`);
  if (art.css) layers.push(art.css);
  return layers.length
    ? `background:${layers.join(',')};background-size:cover;background-position:center;`
    : `background:${bg.color};`;
}
/* A section whose background is scoped to the page paints nothing itself. */
function pxSectionBgCss(s) {
  const b = s.background;
  return (!b || b.scope === 'page') ? '' : pxBgCss(b);
}

function pxRenderSection(s, st, idx, total) {
  if (s.kind === 'hero') return pxRenderHero(s, st, idx, total);
  const cols = s.cols.map((c, i) => {
    const blocks = c.blocks.map(b => pxRenderBlock(b, st, { col: c })).join('');
    const empty = !st.preview && !c.blocks.length ? `<div class="px-col-empty">Drop a widget here</div>` : '';
    return `<div class="px-col" data-col="${c.id}" style="flex:0 0 ${c.w}%">${blocks}${empty}</div>` +
      (!st.preview && i < s.cols.length - 1 ? `<div class="px-split" data-split="${i}" title="Drag to re-split the row"></div>` : '');
  }).join('');

  const style = `${pxSectionBgCss(s)}padding-top:${s.padTop}px;padding-bottom:${s.padBottom}px;`
    + `--px-gap:${s.gap == null ? 16 : s.gap}px;`;
  const va = s.valign === 'stretch' ? ' is-stretch' : '';
  if (st.preview) return `<section class="px-sec" style="${style}"><div class="px-cols${va}">${cols}</div></section>`;

  const sel = st.sel && st.sel.kind === 'section' && st.sel.id === s.id;
  return `<section class="px-sec${sel ? ' is-sel' : ''}" data-sec="${s.id}" style="${style}">
    ${pxSecBar(s, idx, total, false)}
    <span class="px-pad px-pad-t" data-pad="top" title="Drag to set top padding"></span>
    <div class="px-cols${va}">${cols}</div>
    <span class="px-pad px-pad-b" data-pad="bottom" title="Drag to set bottom padding"></span>
  </section>`;
}

/* The section toolbar, shared by every section including the banner. The
   banner omits duplicate and delete: nothing in the palette can put it back,
   so offering a one-way door there would be a trap. */
function pxSecBar(s, idx, total, isHero) {
  const b = s.background || {};
  const swatch = b.fill === 'image' ? 'repeating-linear-gradient(45deg,#8aa2b8 0 4px,#6b8399 4px 8px)'
               : b.fill === 'color' ? b.color : 'transparent';
  return `<div class="px-sec-bar">
    <span class="px-bar-n">${pxEsc(s.name)}</span>
    ${b.scope === 'page' && b.fill !== 'none' ? '<span class="px-bar-tag">page background</span>' : ''}
    <span class="px-bar-sep"></span>
    <button data-sa="up"   title="Move up" ${idx === 0 ? 'disabled' : ''}>${PXI.up}</button>
    <button data-sa="down" title="Move down" ${idx === total - 1 ? 'disabled' : ''}>${PXI.down}</button>
    ${isHero ? '' : `<button data-sa="dup" title="Duplicate">${PXI.copy}</button>
    <button data-sa="del" title="Delete">${PXI.trash}</button>`}
    <span class="px-bar-sep"></span>
    <button data-sa="bg" title="Background" class="px-bg-btn"><i style="background:${swatch}"></i></button>
    <button data-sa="cfg" title="${isHero ? 'Banner settings' : 'Section settings'}">${PXI.cog}</button>
  </div>`;
}

function pxRenderHero(s, st, idx, total) {
  const h = s.hero;
  const L = pxLayout(st);
  const style = `${pxSectionBgCss(s)}min-height:${h.height}px;`;
  const sel = !st.preview && st.sel && st.sel.kind === 'section' && st.sel.id === s.id;
  const ratio = pxContrast(h.headingColor, s, L);
  const bad = ratio != null && ratio < 4.5;

  return `<section class="px-sec px-hero${sel ? ' is-sel' : ''}${h.fullBleed ? ' is-bleed' : ''}"
      ${st.preview ? '' : `data-sec="${s.id}"`} style="${style}">
    ${st.preview ? '' : pxSecBar(s, idx, total, true)}
    ${st.preview ? '' : '<span class="px-pad px-pad-b" data-pad="bottom" title="Drag to set banner height"></span>'}
    <div class="px-hero-in">
      <h1 class="px-hp${st.sel && st.sel.kind === 'heroPart' && st.sel.id === 'heading' ? ' is-sel' : ''}"
        style="color:${h.headingColor}"
        ${st.preview ? '' : 'data-editable data-hf="heading" data-heropart="heading" title="Click to edit the heading"'}>${pxEsc(h.heading)}</h1>
      <p class="px-hp${st.sel && st.sel.kind === 'heroPart' && st.sel.id === 'sub' ? ' is-sel' : ''}"
        style="color:${h.headingColor};opacity:.85"
        ${st.preview ? '' : 'data-editable data-hf="sub" data-heropart="sub" title="Click to edit the sub-heading"'}>${pxEsc(h.sub)}</p>
      ${h.showSearch ? `<div class="px-hero-s px-hp${st.sel && st.sel.kind === 'heroPart' && st.sel.id === 'search' ? ' is-sel' : ''}"
        ${st.preview ? '' : 'data-heropart="search" title="Click to set search preferences"'}>
        ${pxIcon('search', 17)}<span>${pxEsc(h.searchPlaceholder)}</span>
        <em class="px-hero-scope">${h.searchScope === 'all' ? 'All' : 'Knowledge'}</em>
      </div>` : ''}
    </div>
    ${!st.preview && bad ? `<div class="px-contrast-flag">${PXI.warn} Heading contrast ${ratio}:1 — hard to read</div>` : ''}
  </section>`;
}

function pxRenderCanvas(st) {
  const p = pxPortal(st);
  const L = pxLayout(st);
  const addPill = (i) => st.preview ? '' :
    `<div class="px-addsec" data-at="${i}"><span>${PXI.plus} Add section</span></div>`;

  const secs = L.sections.map((s, i) =>
    addPill(i) + pxRenderSection(s, st, i, L.sections.length)).join('') + addPill(L.sections.length);

  /* The portal's real chrome — the header and left rail as the live instance
     renders them, so the canvas is a preview rather than an impression of one.
     This is product furniture, not something the admin composes, so it is
     drawn faithfully but never selectable. */
  const logoInner = p.appearance.logo ? `<img src="${p.appearance.logo}" alt="">` : 'm<b>o</b>tadata';
  const ed = !st.preview;
  const navSel = st.sel && st.sel.kind === 'navbar';

  /* Each navbar action renders as itself, and every one — including the logo —
     is a drag handle. Reordering is confined to the bar: there is nowhere else
     on the page these belong. */
  const navItem = (n) => {
    const drag = ed ? `data-navitem="${n.id}" draggable="true"` : '';
    if (n.key === 'logo')    return `<span class="px-plogo" ${drag} title="Logo">${logoInner}</span>`;
    if (n.key === 'askai')   return `<span class="px-askai" ${drag} title="${pxEsc(n.label)}">${pxIcon('sparkle', 14)} Ask AI</span>`;
    if (n.key === 'create')  return `<span class="px-pplus" ${drag} title="${pxEsc(n.label)}">${pxIcon('plusSq', 16)}</span>`;
    if (n.key === 'profile') return `<span class="px-avatar" ${drag} title="${pxEsc(n.label)}">JU</span>`;
    return `<span class="px-hi" ${drag} title="${pxEsc(n.label)}">${pxIcon(n.glyph, 17)}</span>`;
  };
  /* One flat strip, so the logo orders alongside the actions instead of being
     pinned. The gap rides immediately behind the logo, which is what keeps the
     default reading as logo-left / actions-right; move the logo and the gap
     goes with it. */
  const nav = pxNavbar();
  const shown = nav.items.filter(n => !n.hidden);
  const actions = shown.map(n =>
    navItem(n) + (n.key === 'logo' ? '<span class="px-pnav-gap"></span>' : '')).join('');

  return `<div class="px-frame">
    <div class="px-portal${st.preview ? ' is-preview' : ' is-edit'}"
      style="font-family:${pxFontStack(p.theme || {})};font-size:${(((p.theme || {}).fontScale) || 100) / 100}em">
      <header class="px-pnav${navSel ? ' is-sel' : ''}" ${ed ? 'data-navbar' : ''}>
        ${ed ? '<span class="px-pnav-tag">Top bar — drag to reorder</span>' : ''}
        <span class="px-pnav-l">${pxIcon('collapse', 18)}</span>
        <span class="px-pnav-r">${actions}</span>
      </header>
      <div class="px-pshell">
        <aside class="px-prail${st.sel && st.sel.kind === 'rail' ? ' is-sel' : ''}" ${st.preview ? '' : 'data-rail'}>
          ${st.preview ? '' : '<span class="px-prail-tag">Rail — drag to reorder</span>'}
          ${(pxRail().items || [])
            .filter(r => !r.hidden && !(r.perm && !st.perms[r.perm]))
            .map((r, i) =>
            `<span class="px-prail-i${i === 0 ? ' on' : ''}" title="${pxEsc(r.label)}"
               ${st.preview ? '' : `data-railitem="${r.id}" draggable="true"`}>${pxIcon(r.glyph, 18)}</span>`).join('')}
        </aside>
        <div class="px-pmain" style="${pxBgCss(L.pageBg)}">
          <div class="px-body">${secs}</div>
        </div>
      </div>
    </div>
  </div>`;
}

/* ======================================================= gesture engine ==== */
/* All position and size editing lives here. Every gesture shows a live readout
   because a number you cannot see while dragging is a number you cannot set. */

let PXG = null;        // active gesture
let PXDRAG = null;     // { kind:'new'|'move', type?, id? }

function pxHud(text, x, y) {
  let h = document.querySelector('.px-hud');
  if (!h) { h = document.createElement('div'); h.className = 'px-hud'; document.body.appendChild(h); }
  h.textContent = text;
  h.style.left = x + 'px';
  h.style.top = (y - 34) + 'px';
  return h;
}
function pxHudOff() { const h = document.querySelector('.px-hud'); if (h) h.remove(); }

function pxDropLine() {
  let l = document.querySelector('.px-dropline');
  if (!l) { l = document.createElement('div'); l.className = 'px-dropline'; document.body.appendChild(l); }
  return l;
}
function pxDropOff() {
  const l = document.querySelector('.px-dropline'); if (l) l.remove();
  document.querySelectorAll('.px-col.is-drop').forEach(c => c.classList.remove('is-drop'));
}

const PX_SNAP = 5;      // widths land on 5% steps unless Alt is held
function pxSnap(v, alt) { return alt ? Math.round(v) : Math.round(v / PX_SNAP) * PX_SNAP; }

/* Wire everything on a freshly rendered canvas. `api` carries the mutations. */
function pxWireCanvas(root, st, api) {
  if (st.preview) return;

  /* ---- selection ------------------------------------------------------ */
  root.querySelectorAll('[data-blk]').forEach(n => n.addEventListener('mousedown', e => {
    if (e.target.closest('.px-blk-bar') || e.target.closest('.px-h')) return;
    e.stopPropagation(); api.select('block', n.dataset.blk);
  }));
  /* Anywhere on a section that is not a block selects the section — its
     toolbar, its padding, the gap between columns. Everything on the canvas
     answers to a click. */
  root.querySelectorAll('[data-sec]').forEach(n => n.addEventListener('mousedown', e => {
    if (e.target.closest('button') || e.target.closest('label')) return;
    if (e.target.closest('[data-blk]') || e.target.closest('.px-h') || e.target.closest('.px-split')) return;
    e.stopPropagation(); api.select('section', n.dataset.sec);
  }));
  /* ---- banner pieces, rail and top bar --------------------------------- */
  root.querySelectorAll('[data-heropart]').forEach(n => n.addEventListener('mousedown', e => {
    e.stopPropagation(); api.select('heroPart', n.dataset.heropart);
  }));
  const railEl = root.querySelector('[data-rail]');
  if (railEl) railEl.addEventListener('mousedown', e => {
    e.stopPropagation(); api.select('rail', null);
  });
  const navEl = root.querySelector('[data-navbar]');
  if (navEl) navEl.addEventListener('mousedown', e => {
    if (e.target.closest('[data-navitem]')) return;
    e.stopPropagation(); api.select('navbar', null);
  });

  /* Reordering inside a fixed strip: the drop target is the strip itself, so a
     rail icon can never end up in the page and vice versa. */
  pxStripReorder(root, '[data-rail]', '[data-railitem]', 'railitem', 'y', api.reorderRail);
  pxStripReorder(root, '[data-navbar]', '[data-navitem]', 'navitem', 'x', api.reorderNavbar);

  /* ---- block toolbar -------------------------------------------------- */
  root.querySelectorAll('[data-blk] [data-ba]').forEach(b => b.addEventListener('click', e => {
    e.stopPropagation();
    api.blockAction(b.closest('[data-blk]').dataset.blk, b.dataset.ba);
  }));
  root.querySelectorAll('[data-blk] [data-al]').forEach(b => b.addEventListener('click', e => {
    e.stopPropagation();
    api.setAlign(b.closest('[data-blk]').dataset.blk, b.dataset.al);
  }));
  root.querySelectorAll('[data-goperm]').forEach(a => a.addEventListener('click', e => {
    e.stopPropagation(); api.openPermission(a.dataset.goperm);
  }));

  /* ---- section toolbar ------------------------------------------------ */
  root.querySelectorAll('[data-sa]').forEach(b => b.addEventListener('click', e => {
    e.stopPropagation();
    api.sectionAction(b.closest('[data-sec]').dataset.sec, b.dataset.sa);
  }));
  /* ---- add section ---------------------------------------------------- */
  root.querySelectorAll('[data-at]').forEach(p => p.addEventListener('click', e => {
    e.stopPropagation(); api.askColumns(Number(p.dataset.at), p);
  }));

  /* ---- width / height handles ----------------------------------------- */
  root.querySelectorAll('[data-blk] .px-h').forEach(h => h.addEventListener('mousedown', e => {
    e.preventDefault(); e.stopPropagation();
    const blkEl = h.closest('[data-blk]');
    const colEl = blkEl.closest('.px-col');
    const b = api.findBlock(blkEl.dataset.blk);
    if (!b) return;
    PXG = {
      kind: h.dataset.h, id: b.id,
      startX: e.clientX, startY: e.clientY,
      startW: b.w, startH: b.h || blkEl.getBoundingClientRect().height,
      colW: colEl.getBoundingClientRect().width,
    };
    document.body.classList.add(h.dataset.h === 'w' ? 'px-col-resize' : 'px-row-resize');
    pxGestureOn(blkEl);
  }));

  /* ---- column splitter ------------------------------------------------ */
  root.querySelectorAll('.px-split').forEach(sp => sp.addEventListener('mousedown', e => {
    e.preventDefault(); e.stopPropagation();
    const secEl = sp.closest('[data-sec]');
    const sec = api.findSection(secEl.dataset.sec);
    const i = Number(sp.dataset.split);
    PXG = {
      kind: 'split', secId: sec.id, i,
      startX: e.clientX,
      rowW: secEl.querySelector('.px-cols').getBoundingClientRect().width,
      a: sec.cols[i].w, b: sec.cols[i + 1].w,
    };
    document.body.classList.add('px-col-resize');
    pxGestureOn(null);
  }));

  /* ---- section padding ------------------------------------------------ */
  root.querySelectorAll('.px-pad').forEach(pd => pd.addEventListener('mousedown', e => {
    e.preventDefault(); e.stopPropagation();
    const secEl = pd.closest('[data-sec]');
    const sec = api.findSection(secEl.dataset.sec);
    const isHero = sec.kind === 'hero';
    PXG = {
      kind: 'pad', secId: sec.id, edge: pd.dataset.pad, hero: isHero,
      startY: e.clientY,
      start: isHero ? sec.hero.height : (pd.dataset.pad === 'top' ? sec.padTop : sec.padBottom),
    };
    document.body.classList.add('px-row-resize');
    pxGestureOn(null);
  }));

  /* ---- move by grip ---------------------------------------------------- */
  root.querySelectorAll('[data-grip]').forEach(g => {
    const blkEl = g.closest('[data-blk]');
    blkEl.setAttribute('draggable', 'true');
    g.addEventListener('mousedown', () => { blkEl.dataset.armed = '1'; });
    blkEl.addEventListener('dragstart', e => {
      if (blkEl.dataset.armed !== '1') { e.preventDefault(); return; }
      PXDRAG = { kind: 'move', id: blkEl.dataset.blk };
      blkEl.classList.add('is-dragging');
      try { e.dataTransfer.setData('text/plain', blkEl.dataset.blk); } catch (_) {}
      e.dataTransfer.effectAllowed = 'move';
    });
    blkEl.addEventListener('dragend', () => {
      blkEl.classList.remove('is-dragging'); delete blkEl.dataset.armed;
      PXDRAG = null; pxDropOff();
    });
  });

  /* ---- drop targets ---------------------------------------------------- */
  root.querySelectorAll('[data-col]').forEach(col => {
    col.addEventListener('dragover', e => {
      if (!PXDRAG) return;
      e.preventDefault(); e.stopPropagation();
      e.dataTransfer.dropEffect = PXDRAG.kind === 'new' ? 'copy' : 'move';
      col.classList.add('is-drop');
      const kids = [...col.querySelectorAll(':scope > .px-blk')];
      const l = pxDropLine();
      const r = col.getBoundingClientRect();
      if (!kids.length) { l.style.cssText = `left:${r.left + 8}px;width:${r.width - 16}px;top:${r.top + 10}px`; return; }
      let at = kids.length, rect = kids[kids.length - 1].getBoundingClientRect(), before = false;
      for (let i = 0; i < kids.length; i++) {
        const kr = kids[i].getBoundingClientRect();
        if (e.clientY < kr.top + kr.height / 2) { at = i; rect = kr; before = true; break; }
      }
      col.dataset.dropAt = at;
      l.style.cssText = `left:${rect.left}px;width:${rect.width}px;top:${(before ? rect.top - 3 : rect.bottom + 1)}px`;
    });
    col.addEventListener('dragleave', e => { if (!col.contains(e.relatedTarget)) col.classList.remove('is-drop'); });
    col.addEventListener('drop', e => {
      if (!PXDRAG) return;
      e.preventDefault(); e.stopPropagation();
      const at = Number(col.dataset.dropAt || 0);
      if (PXDRAG.kind === 'new') api.dropNew(PXDRAG.type, col.dataset.col, at);
      else api.moveBlock(PXDRAG.id, col.dataset.col, at);
      PXDRAG = null; pxDropOff();
    });
  });

  /* ---- inline text editing --------------------------------------------- */
  root.querySelectorAll('[data-editable]').forEach(n => n.addEventListener('dblclick', e => {
    e.stopPropagation();
    pxInlineEdit(n, api);
  }));

  /* ---- FAQ: open/close, and reword in place ----------------------------- */
  root.querySelectorAll('.px-faq-q').forEach(n => n.addEventListener('mousedown', e => {
    if (e.target.closest('[data-faqedit]')) return;   // the text handles itself
    e.stopPropagation(); e.preventDefault();
    const item = n.closest('.px-faq-i');
    const box = n.closest('[data-blk]');
    const cfg = (api.findBlock(box && box.dataset.blk) || {}).cfg || {};
    if (!cfg.allowMultiOpen) {
      item.parentNode.querySelectorAll('.px-faq-i').forEach(x => { if (x !== item) x.classList.remove('is-open'); });
    }
    item.classList.toggle('is-open');
  }));
  root.querySelectorAll('[data-faqedit]').forEach(n => n.addEventListener('mousedown', e => {
    e.stopPropagation(); e.preventDefault();
    const [field, id] = n.dataset.faqedit.split(':');
    const box = n.closest('[data-blk]');
    /* Opening the answer first, so editing it is not typing into a hidden box. */
    if (field === 'a') n.closest('.px-faq-i').classList.add('is-open');
    pxCellEdit(n, () => api.commitFaq(box.dataset.blk, id, field, n.textContent.trim()));
  }));

  /* ---- table: type into cells, drag column edges ------------------------ */
  root.querySelectorAll('[data-tedit]').forEach(n => n.addEventListener('mousedown', e => {
    if (e.target.closest('[data-colgrip]')) return;
    /* Stop here: letting this reach the block selects it, which re-renders the
       canvas and destroys this very node mid-gesture — so the click never
       completes and the cell silently refuses to open. */
    e.stopPropagation(); e.preventDefault();
    const box = n.closest('[data-blk]');
    const [r, c] = n.dataset.cell.split(',').map(Number);
    pxCellEdit(n, () => api.commitCell(box.dataset.blk, r, c, n.textContent.trim()));
  }));
  pxColResize(root, api);

  /* ---- a card's children select like any other block -------------------- */
  root.querySelectorAll('[data-kid]').forEach(n => n.addEventListener('mousedown', e => {
    e.stopPropagation();
    api.select('kid', n.dataset.kid, n.dataset.parent);
  }));
}

/* Shared by FAQ text and table cells: make it editable, select it, and commit
   on blur or Enter. Escape puts back what was there. */
function pxCellEdit(node, commit) {
  if (node.isContentEditable) return;
  const original = node.textContent;
  const grip = node.querySelector('.px-colgrip');
  if (grip) grip.remove();
  node.contentEditable = 'true';
  node.focus();
  const sel = window.getSelection(); const rg = document.createRange();
  rg.selectNodeContents(node); sel.removeAllRanges(); sel.addRange(rg);
  const done = (save) => {
    node.contentEditable = 'false';
    if (!save) node.textContent = original;
    else commit();
  };
  node.addEventListener('blur', () => done(true), { once: true });
  node.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); node.blur(); }
    if (e.key === 'Escape') { e.preventDefault(); done(false); }
  });
}

/* Column widths as a drag on the header edge — the same gesture as every other
   size on this canvas, rather than a number field in the panel. Widths are kept
   as percentages so the table still fits when its block is resized. */
function pxColResize(root, api) {
  root.querySelectorAll('[data-colgrip]').forEach(grip => {
    grip.addEventListener('mousedown', e => {
      e.preventDefault(); e.stopPropagation();
      const table = grip.closest('table');
      const box = grip.closest('[data-blk]');
      const i = +grip.dataset.colgrip;
      const heads = [...table.querySelectorAll('thead th, tbody tr:first-child td')];
      if (i >= heads.length - 1) return;      // last column has no edge to drag
      const total = table.getBoundingClientRect().width;
      const startX = e.clientX;
      const wA = heads[i].getBoundingClientRect().width;
      const wB = heads[i + 1].getBoundingClientRect().width;
      const move = (ev) => {
        const d = ev.clientX - startX;
        const a = Math.max(40, wA + d), b = Math.max(40, wB - d);
        if (a + b !== wA + wB) return;        // one of them hit the floor
        heads[i].style.width = (a / total * 100) + '%';
        heads[i + 1].style.width = (b / total * 100) + '%';
        pxHud(ev.clientX, ev.clientY, Math.round(a / total * 100) + '%');
      };
      const up = () => {
        document.removeEventListener('mousemove', move);
        document.removeEventListener('mouseup', up);
        pxHudOff();
        api.commitColWidths(box.dataset.blk,
          heads.map(h => Math.round(h.getBoundingClientRect().width / total * 100)));
      };
      document.addEventListener('mousemove', move);
      document.addEventListener('mouseup', up);
    });
  });
}

/* Reorder within one strip — vertical for the rail, horizontal for the top
   bar. Items never leave their strip, which is the whole point: there is
   nowhere else on the page a navbar action belongs. */
function pxStripReorder(root, stripSel, itemSel, dataKey, axis, commit) {
  const strip = root.querySelector(stripSel);
  if (!strip || !commit) return;
  let dragId = null;

  strip.querySelectorAll(itemSel).forEach(el => {
    el.addEventListener('dragstart', e => {
      e.stopPropagation();
      dragId = el.dataset[dataKey];
      el.classList.add('is-dragging');
      try { e.dataTransfer.setData('text/plain', dragId); } catch (_) {}
      e.dataTransfer.effectAllowed = 'move';
    });
    el.addEventListener('dragend', () => {
      el.classList.remove('is-dragging'); dragId = null;
      strip.querySelectorAll('.px-strip-ins').forEach(n => n.remove());
    });
  });

  strip.addEventListener('dragover', e => {
    if (!dragId) return;
    e.preventDefault(); e.stopPropagation();
    e.dataTransfer.dropEffect = 'move';
    const items = [...strip.querySelectorAll(itemSel)].filter(n => !n.classList.contains('is-dragging'));
    let at = items.length, before = false, ref = items[items.length - 1];
    for (let i = 0; i < items.length; i++) {
      const r = items[i].getBoundingClientRect();
      const mid = axis === 'y' ? r.top + r.height / 2 : r.left + r.width / 2;
      const pos = axis === 'y' ? e.clientY : e.clientX;
      if (pos < mid) { at = i; ref = items[i]; before = true; break; }
    }
    strip.dataset.dropAt = at;
    strip.querySelectorAll('.px-strip-ins').forEach(n => n.remove());
    if (!ref) return;
    const ins = document.createElement('span');
    ins.className = 'px-strip-ins px-strip-' + axis;
    const r = ref.getBoundingClientRect(), sr = strip.getBoundingClientRect();
    if (axis === 'y') {
      ins.style.cssText = `top:${(before ? r.top : r.bottom) - sr.top - 1}px`;
    } else {
      ins.style.cssText = `left:${(before ? r.left : r.right) - sr.left - 1}px`;
    }
    strip.appendChild(ins);
  });
  strip.addEventListener('drop', e => {
    if (!dragId) return;
    e.preventDefault(); e.stopPropagation();
    commit(dragId, Number(strip.dataset.dropAt || 0));
    dragId = null;
    strip.querySelectorAll('.px-strip-ins').forEach(n => n.remove());
  });
}

/* While a gesture is live the canvas holds still: no transitions, and hover
   effects on other blocks are suppressed so nothing lights up under a pointer
   that is busy resizing something else. */
function pxGestureOn(targetEl) {
  const portal = document.querySelector('.px-portal');
  if (portal) portal.classList.add('is-gesture');
  if (targetEl) targetEl.classList.add('is-gesture-target');
}
function pxGestureOff() {
  const portal = document.querySelector('.px-portal');
  if (portal) portal.classList.remove('is-gesture');
  document.querySelectorAll('.is-gesture-target').forEach(n => n.classList.remove('is-gesture-target'));
}

/* Live drag maths, on the document so a fast pointer never escapes. */
document.addEventListener('mousemove', (e) => {
  if (!PXG || !window.__PX_API) return;
  const api = window.__PX_API;

  if (PXG.kind === 'w') {
    const delta = ((e.clientX - PXG.startX) / PXG.colW) * 100;
    const w = Math.max(10, Math.min(100, pxSnap(PXG.startW + delta, e.altKey)));
    api.liveWidth(PXG.id, w);
    pxHud(`${w}%${e.altKey ? '' : '  ·  snapping'}`, e.clientX, e.clientY);
  }
  else if (PXG.kind === 'h') {
    const h = Math.max(60, Math.round(PXG.startH + (e.clientY - PXG.startY)));
    api.liveHeight(PXG.id, h);
    pxHud(`${h}px`, e.clientX, e.clientY);
  }
  else if (PXG.kind === 'split') {
    const delta = ((e.clientX - PXG.startX) / PXG.rowW) * 100;
    let a = pxSnap(PXG.a + delta, e.altKey);
    a = Math.max(10, Math.min(PXG.a + PXG.b - 10, a));
    const b = PXG.a + PXG.b - a;
    const ratio = api.liveSplit(PXG.secId, PXG.i, a, b);
    pxHud(ratio, e.clientX, e.clientY);
  }
  else if (PXG.kind === 'pad') {
    if (PXG.hero) {
      const v = Math.max(120, Math.min(600, Math.round(PXG.start + (e.clientY - PXG.startY))));
      api.livePad(PXG.secId, 'bottom', v);
      pxHud(`Banner height ${v}px`, e.clientX, e.clientY);
    } else {
      const dir = PXG.edge === 'top' ? 1 : -1;
      const v = Math.max(0, Math.min(120, Math.round(PXG.start + dir * (e.clientY - PXG.startY))));
      api.livePad(PXG.secId, PXG.edge, v);
      pxHud(`${PXG.edge === 'top' ? 'Top' : 'Bottom'} padding ${v}px`, e.clientX, e.clientY);
    }
  }
});

document.addEventListener('mouseup', () => {
  if (!PXG) return;
  const api = window.__PX_API;
  PXG = null;
  pxHudOff();
  document.body.classList.remove('px-col-resize', 'px-row-resize');
  pxGestureOff();
  if (api) api.commitGesture();
});

document.addEventListener('dragend', pxDropOff);

/* ------------------------------------------------------- inline editing --- */
function pxInlineEdit(node, api) {
  if (node.isContentEditable) return;
  node.contentEditable = 'true';
  node.classList.add('px-editing');
  node.focus();
  document.execCommand && document.execCommand('selectAll', false, null);

  const bar = document.createElement('div');
  bar.className = 'px-fmt';
  bar.innerHTML = `
    <button data-c="bold"><b>B</b></button>
    <button data-c="italic"><i>I</i></button>
    <button data-c="underline"><u>U</u></button>
    <span class="px-bar-sep"></span>
    <button data-c="insertUnorderedList">&bull;</button>
    <button data-c="removeFormat">Clear</button>`;
  document.body.appendChild(bar);
  const r = node.getBoundingClientRect();
  bar.style.left = r.left + 'px';
  bar.style.top = (r.top - 42) + 'px';
  bar.addEventListener('mousedown', e => {
    e.preventDefault();
    const b = e.target.closest('button'); if (!b) return;
    document.execCommand(b.dataset.c, false, null);
  });

  const finish = () => {
    node.contentEditable = 'false';
    node.classList.remove('px-editing');
    bar.remove();
    node.removeEventListener('blur', finish);
    api.commitText(node);
  };
  node.addEventListener('blur', finish);
  node.addEventListener('keydown', e => {
    if (e.key === 'Escape') { e.preventDefault(); node.blur(); }
    if (e.key === 'Enter' && node.dataset.hf) { e.preventDefault(); node.blur(); }
  });
}

/* --------------------------------------------------------- palette drag --- */
function pxWirePalette(rail, st, api) {
  rail.querySelectorAll('[data-w]').forEach(chip => {
    if (chip.classList.contains('is-off')) return;
    chip.setAttribute('draggable', 'true');
    chip.addEventListener('dragstart', e => {
      PXDRAG = { kind: 'new', type: chip.dataset.w };
      try { e.dataTransfer.setData('text/plain', chip.dataset.w); } catch (_) {}
      e.dataTransfer.effectAllowed = 'copy';
      chip.classList.add('is-dragging');
    });
    chip.addEventListener('dragend', () => { chip.classList.remove('is-dragging'); PXDRAG = null; pxDropOff(); });
    chip.addEventListener('click', () => api.addWidget(chip.dataset.w));
  });
}
