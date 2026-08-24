/* ===========================================================================
   Support Portal — the right-hand settings panel
   ---------------------------------------------------------------------------
   Content only. There is deliberately no width, height, spacing or alignment
   field anywhere in this file — every one of those is a gesture on the canvas.
   If you find yourself wanting to add one here, the canvas is missing a
   handle; add the handle instead.
   =========================================================================== */

/* --------------------------------------------------------- control kit --- */
const PXF = {
  row: (label, control, hint) =>
    `<div class="px-f">${label ? `<label>${pxEsc(label)}</label>` : ''}${control}${hint ? `<div class="px-f-h">${hint}</div>` : ''}</div>`,
  group: (title, body) => body && body.trim()
    ? `<div class="px-g"><div class="px-g-t">${pxEsc(title)}</div>${body}</div>` : '',
  text: (p, v, ph) => `<input class="px-in" data-b="${p}" value="${pxEsc(v || '')}" placeholder="${pxEsc(ph || '')}">`,
  area: (p, v, ph) => `<textarea class="px-in px-area" data-b="${p}" placeholder="${pxEsc(ph || '')}">${pxEsc(v || '')}</textarea>`,
  num:  (p, v, min, max, suffix) =>
    `<div class="px-num"><input class="px-in" type="number" data-b="${p}" data-t="num" value="${v == null ? '' : v}" min="${min}" max="${max}">${suffix ? `<span>${suffix}</span>` : ''}</div>`,
  sel:  (p, v, opts) => `<select class="px-in" data-b="${p}">${opts.map(o => {
    const val = typeof o === 'string' ? o : o.v, lab = typeof o === 'string' ? o : o.l;
    return `<option value="${pxEsc(val)}" ${String(v) === String(val) ? 'selected' : ''}>${pxEsc(lab)}</option>`;
  }).join('')}</select>`,
  seg:  (p, v, opts) => `<div class="px-seg" data-b="${p}" data-t="seg">${opts.map(o => {
    const val = typeof o === 'string' ? o : o.v, lab = typeof o === 'string' ? o : o.l;
    return `<span data-v="${pxEsc(val)}" class="${String(v) === String(val) ? 'on' : ''}">${pxEsc(lab)}</span>`;
  }).join('')}</div>`,
  tog:  (p, v, label) =>
    `<div class="px-tog"><span>${pxEsc(label)}</span><button class="bsch-sw ${v ? 'on' : ''}" data-b="${p}" data-t="tog" type="button"><i></i></button></div>`,
  chips: (p, v, opts) => `<div class="px-chips" data-b="${p}" data-t="chips">${opts.map(o =>
    `<span data-v="${pxEsc(o)}" class="${(v || []).includes(o) ? 'on' : ''}">${pxEsc(o)}</span>`).join('')}</div>`,
  color: (p, v) => `<div class="px-color"><input type="color" data-b="${p}" data-t="col" value="${v || '#000000'}"><input class="px-in px-hex" data-b="${p}" value="${pxEsc(v || '')}"></div>`,
  file: (p, v, label) => `<div class="px-drop" data-b="${p}" data-t="file">
      ${v ? `<img src="${v}" alt="">` : `<span>${PXI.image}</span><span>${pxEsc(label || 'Click or drop an image')}</span>`}
      <input type="file" accept="image/*" hidden></div>
      ${v ? `<button class="px-linkbtn" data-clear="${p}" type="button">Remove</button>` : ''}`,
  slider: (p, v, min, max, suffix) =>
    `<div class="px-slider"><input type="range" data-b="${p}" data-t="num" min="${min}" max="${max}" value="${v}"><output>${v}${suffix || ''}</output></div>`,
  /* Sweeping a 10x10 grid to size a table, the way every word processor has
     done it for thirty years. Two number inputs would work, but this shows the
     shape you are about to get before you commit to it. */
  gridpick: (p, rows, cols) => `
    <div class="px-gridpick" data-gridpick="${p}">
      <div class="px-gridpick-g">
        ${Array.from({ length: 100 }, (_, i) => {
          const r = Math.floor(i / 10) + 1, c = (i % 10) + 1;
          return `<i data-r="${r}" data-c="${c}" class="${r <= rows && c <= cols ? 'on' : ''}"></i>`;
        }).join('')}
      </div>
      <div class="px-gridpick-l"><b>${rows}</b> × <b>${cols}</b></div>
    </div>`,
};

function pxGet(o, path) { return path.split('.').reduce((a, k) => (a == null ? a : a[k]), o); }
function pxSet(o, path, val) {
  const p = path.split('.'), last = p.pop();
  let t = o; p.forEach(k => { if (t[k] == null || typeof t[k] !== 'object') t[k] = {}; t = t[k]; });
  t[last] = val;
}

/* Bind declared controls onto a model. `kind` tells the caller whether a
   repaint may steal the caret. */
function pxBind(root, model, onChange) {
  const fire = (p, kind) => onChange && onChange(p, kind || 'live');

  root.querySelectorAll('input.px-in, textarea.px-in, select.px-in').forEach(n => {
    const p = n.dataset.b; if (!p) return;
    n.addEventListener(n.tagName === 'SELECT' ? 'change' : 'input', () => {
      let v = n.value;
      if (n.dataset.t === 'num') v = v === '' ? null : Number(v);
      pxSet(model, p, v);
      root.querySelectorAll(`input[type="color"][data-b="${p}"]`).forEach(c => { c.value = v || '#000000'; });
      fire(p, n.tagName === 'SELECT' ? 'struct' : 'live');
    });
  });
  root.querySelectorAll('input[type="color"][data-b]').forEach(n => n.addEventListener('input', () => {
    pxSet(model, n.dataset.b, n.value);
    root.querySelectorAll(`input.px-hex[data-b="${n.dataset.b}"]`).forEach(h => { h.value = n.value; });
    fire(n.dataset.b, 'live');
  }));
  root.querySelectorAll('input[type="range"][data-b]').forEach(n => n.addEventListener('input', () => {
    pxSet(model, n.dataset.b, Number(n.value));
    const o = n.parentElement.querySelector('output');
    if (o) o.textContent = n.value + (o.textContent.replace(/^[\d.-]+/, '') || '');
    fire(n.dataset.b, 'live');
  }));
  root.querySelectorAll('.px-seg[data-b]').forEach(sg => sg.querySelectorAll('[data-v]').forEach(s =>
    s.addEventListener('click', () => {
      sg.querySelectorAll('[data-v]').forEach(x => x.classList.remove('on'));
      s.classList.add('on'); pxSet(model, sg.dataset.b, s.dataset.v); fire(sg.dataset.b, 'struct');
    })));
  root.querySelectorAll('.bsch-sw[data-b]').forEach(sw => sw.addEventListener('click', () => {
    const next = !sw.classList.contains('on');
    sw.classList.toggle('on', next); pxSet(model, sw.dataset.b, next); fire(sw.dataset.b, 'struct');
  }));
  root.querySelectorAll('.px-chips[data-b]').forEach(w => w.querySelectorAll('[data-v]').forEach(c =>
    c.addEventListener('click', () => {
      const cur = (pxGet(model, w.dataset.b) || []).slice();
      const i = cur.indexOf(c.dataset.v);
      if (i >= 0) cur.splice(i, 1); else cur.push(c.dataset.v);
      pxSet(model, w.dataset.b, cur); c.classList.toggle('on', i < 0); fire(w.dataset.b, 'live');
    })));
  root.querySelectorAll('.px-drop[data-b]').forEach(dz => {
    const inp = dz.querySelector('input[type=file]');
    const take = f => {
      if (!f || !/^image\//.test(f.type)) return;
      const r = new FileReader();
      r.onload = () => { pxSet(model, dz.dataset.b, r.result); fire(dz.dataset.b, 'struct'); };
      r.readAsDataURL(f);
    };
    dz.addEventListener('click', () => inp && inp.click());
    if (inp) inp.addEventListener('change', () => take(inp.files[0]));
    dz.addEventListener('dragover', e => { e.preventDefault(); e.stopPropagation(); dz.classList.add('is-over'); });
    dz.addEventListener('dragleave', () => dz.classList.remove('is-over'));
    dz.addEventListener('drop', e => { e.preventDefault(); e.stopPropagation(); dz.classList.remove('is-over'); take(e.dataTransfer.files[0]); });
  });
  root.querySelectorAll('[data-clear]').forEach(b => b.addEventListener('click', () => {
    pxSet(model, b.dataset.clear, null); fire(b.dataset.clear, 'struct');
  }));
}

/* ================================================ per-widget content ====== */
/* Only ever "what it shows". */
const PX_CONTENT = {
  my_requests: c => PXF.group('Content', `
    ${PXF.row('Title', PXF.text('title', c.title))}
    ${PXF.row('Statuses to include', PXF.chips('statuses', c.statuses, ['Open', 'In Progress', 'Pending', 'Resolved', 'Closed']))}
    ${PXF.row('Rows to show', PXF.num('count', c.count, 1, 10))}
    ${PXF.row('', PXF.tog('showStatus', c.showStatus, 'Show status pill'))}
    ${PXF.row('', PXF.tog('showDate', c.showDate, 'Show created date'))}`),

  pending_approvals: c => PXF.group('Content', `
    ${PXF.row('Title', PXF.text('title', c.title))}
    ${PXF.row('Rows to show', PXF.num('count', c.count, 1, 10))}
    ${PXF.row('', PXF.tog('showRequester', c.showRequester, 'Show requester'))}
    ${PXF.row('', PXF.tog('showDate', c.showDate, 'Show raised date'))}`),

  my_assets: c => PXF.group('Content', `
    ${PXF.row('Title', PXF.text('title', c.title))}
    ${PXF.row('Rows to show', PXF.num('count', c.count, 1, 10))}
    ${PXF.row('', PXF.tog('showType', c.showType, 'Show asset type'))}`),

  my_cis: c => PXF.group('Content', `
    ${PXF.row('Title', PXF.text('title', c.title))}
    ${PXF.row('Rows to show', PXF.num('count', c.count, 1, 10))}
    ${PXF.row('', PXF.tog('showType', c.showType, 'Show CI type'))}`),

  announcements: c => PXF.group('Content', `
    ${PXF.row('Title', PXF.text('title', c.title))}
    ${PXF.row('Rows to show', PXF.num('count', c.count, 1, 10))}
    ${PXF.row('', PXF.tog('showDate', c.showDate, 'Show date'))}`),

  most_read: c => PXF.group('Content', `
    ${PXF.row('Title', PXF.text('title', c.title))}
    ${PXF.row('Articles to show', PXF.num('count', c.count, 1, 10))}
    ${PXF.row('', PXF.tog('showCategory', c.showCategory, 'Show category'))}
    ${PXF.row('', PXF.tog('showDate', c.showDate, 'Show date'))}`),

  contact_us: c => PXF.group('Content', `
    ${PXF.row('Title', PXF.text('title', c.title))}
    ${PXF.row('', PXF.tog('showEmail', c.showEmail, 'Show email'))}
    ${PXF.row('', PXF.tog('showPhone', c.showPhone, 'Show phone'))}
    <div class="px-note">Values come from <b>Support Portal ▸ Global settings ▸ Contact</b> so every portal stays consistent.</div>`),

  featured_services: c => PXF.group('Content', `
    ${PXF.row('Title', PXF.text('title', c.title))}
    ${PXF.row('Services to show', PXF.num('count', c.count, 1, 12))}
    ${PXF.row('Columns', PXF.seg('columns', c.columns, ['1', '2', '3']))}
    ${PXF.row('', PXF.tog('showIcon', c.showIcon, 'Show icon'))}
    ${PXF.row('', PXF.tog('showDesc', c.showDesc, 'Show description'))}`),

  /* A rating alone tells you the score and never the reason. Follow-up
     questions are what turn this from a number into something a service desk
     manager can act on — so they belong here, optional, and asked after the
     rating rather than in place of it. */
  feedback: c => PXF.group('Content', `
    ${PXF.row('Title', PXF.text('title', c.title))}
    ${PXF.row('Prompt', PXF.text('prompt', c.prompt))}
    ${PXF.row('Scale', PXF.seg('scale', c.scale, [{ v: 'stars', l: 'Stars' }, { v: 'number', l: '1–5' }]))}
    ${PXF.row('', PXF.tog('askFollowUp', c.askFollowUp, 'Ask follow-up questions after the rating'))}
    ${c.askFollowUp ? `
      <div class="px-faqlist">
        ${(c.questions || []).map((q, i) => `
          <div class="px-faqcard" data-fbrow="${q.id}">
            <div class="px-faqcard-h">
              <span class="px-faqrow-n">${i + 1}</span>
              <span class="px-el-tools">
                <button data-fbmove="up" title="Move up" ${i === 0 ? 'disabled' : ''}>${PXI.up}</button>
                <button data-fbmove="down" title="Move down" ${i === (c.questions.length - 1) ? 'disabled' : ''}>${PXI.down}</button>
                <button data-fbdel title="Delete question">${PXI.trash}</button>
              </span>
            </div>
            ${PXF.row('Question', PXF.text(`questions.${i}.q`, q.q, 'e.g. What could we have done better?'))}
            ${PXF.row('Answer type', PXF.seg(`questions.${i}.type`, q.type, [
              { v: 'text', l: 'Free text' }, { v: 'choice', l: 'Choose one' }, { v: 'yesno', l: 'Yes / No' }]))}
            ${q.type === 'choice' ? PXF.row('Options',
              PXF.chips(`questions.${i}.options`, q.options || [],
                ['Speed', 'Clarity', 'The fix itself', 'Communication'])) : ''}
            ${PXF.row('', PXF.tog(`questions.${i}.required`, q.required, 'Required'))}
          </div>`).join('') || '<div class="px-note">No follow-up questions yet.</div>'}
      </div>
      <button class="px-addbtn" data-fbadd>${PXI.plus} Add question</button>
      ${PXF.row('Ask when', PXF.sel('askWhen', c.askWhen || 'always', [
        { v: 'always', l: 'After every rating' },
        { v: 'low', l: 'Only when the rating is 3 or below' }]),
        'Asking only on low scores keeps the happy path to one click.')}
    ` : ''}
    <div class="px-note">Shows once the requester has a resolved request to rate.</div>`),

  /* Questions are a list, so the panel manages the list — add, delete, reorder —
     and the wording itself is edited on the canvas where the admin can see it
     wrap. Splitting it that way keeps long answers out of a cramped side panel. */
  /* Each question is written here, in full — question and answer both. The
     first version showed a read-only list and left the typing to the canvas,
     which meant an admin who clicked "Add question" got a row labelled "New
     question" and no way to say what it was. Writing is the whole task; it
     cannot be the hidden part. Canvas editing still works, as a shortcut. */
  faq: c => PXF.group('Questions', `
    ${PXF.row('Title', PXF.text('title', c.title))}
    <div class="px-faqlist">
      ${(c.items || []).map((q, i) => `
        <div class="px-faqcard" data-faqrow="${q.id}">
          <div class="px-faqcard-h">
            <span class="px-faqrow-n">${i + 1}</span>
            <span class="px-el-tools">
              <button data-faqmove="up" title="Move up" ${i === 0 ? 'disabled' : ''}>${PXI.up}</button>
              <button data-faqmove="down" title="Move down" ${i === (c.items.length - 1) ? 'disabled' : ''}>${PXI.down}</button>
              <button data-faqdel title="Delete question">${PXI.trash}</button>
            </span>
          </div>
          ${PXF.row('Question', PXF.text(`items.${i}.q`, q.q, 'What do people ask?'))}
          ${PXF.row('Answer', PXF.area(`items.${i}.a`, q.a, 'The answer, in plain language.'))}
        </div>`).join('') || '<div class="px-note">No questions yet.</div>'}
    </div>
    <button class="px-addbtn" data-faqadd>${PXI.plus} Add question</button>
    ${PXF.row('', PXF.tog('openFirst', c.openFirst, 'Show the first answer open'))}
    ${PXF.row('', PXF.tog('allowMultiOpen', c.allowMultiOpen, 'Let more than one answer be open at once'))}
    <div class="px-note">${PXI.info}<div>You can also click a question or answer on the canvas to
      reword it. These are written by you, not pulled from knowledge — for anything that needs
      review or versioning, publish a knowledge article instead.</div></div>`),

  table: c => {
    const rows = c.rows || [[]];
    return PXF.group('Content', `
    <div class="px-note is-info">${PXI.info}<div><b>Click any cell on the canvas and type.</b>
      Drag a column edge to set its width. Nothing about the text is edited here.</div></div>
    ${PXF.row('Size', PXF.gridpick('tableSize', rows.length, rows[0].length),
      'Sweep the grid to resize. Shrinking discards cells outside the new size.')}
    ${PXF.row('Title', PXF.text('title', c.title, 'optional'))}
    ${PXF.row('', PXF.tog('headerRow', c.headerRow, 'First row is a header'))}
    ${PXF.row('', PXF.tog('bordered', c.bordered, 'Bordered'))}
    ${PXF.row('', PXF.tog('striped', c.striped, 'Striped rows'))}
    <div class="px-note">This table is fixed text — for live records use My Open Requests,
      My Assets or another data widget.</div>`);
  },

  button: c => {
    /* An icon picker that lists names is a quiz: nobody knows what "hash" looks
       like until they pick it and look. Showing the marks themselves turns it
       into recognition, which is the whole job of an icon. */
    const glyphs = ['phone', 'link', 'book', 'cart', 'ticket', 'approve', 'search', 'info',
                    'download', 'mail', 'key', 'star', 'help', 'megaphone', 'grid', 'hash'];
    const picker = pxIconPicker(c, '');
    /* The action list is only things a button on a portal page can actually do.
       "New incident form" and "Service catalog" were removed: those are the
       New Incident and Request Service action cards, which already exist as
       widgets and render the proper tile. Two ways to make the same link is the
       two-doors problem, and the button version is the worse one. */
    const actions = [
      { v: 'url',      l: 'External link' },
      { v: 'page',     l: 'A page in this portal' },
      { v: 'download', l: 'Download a file' },
      { v: 'email',    l: 'Compose an email' },
      { v: 'phone',    l: 'Call a number' },
    ];
    return PXF.group('Content', `
    ${PXF.row('Label', PXF.text('label', c.label),
      c.style === 'icon' ? 'Becomes the tooltip and the screen-reader name.' : '')}
    ${PXF.row('Style', PXF.seg('style', c.style, [
      { v: 'primary', l: 'Primary' }, { v: 'outline', l: 'Outline' },
      { v: 'link', l: 'Link' }, { v: 'icon', l: 'Icon' }]))}
    ${PXF.row('Icon', picker)}
    ${PXF.row('Opens', PXF.sel('action', c.action, actions))}
    ${c.action === 'url' ? PXF.row('URL', PXF.text('url', c.url, 'https://')) : ''}
    ${c.action === 'url' ? PXF.row('', PXF.tog('newTab', c.newTab, 'Open in a new tab')) : ''}
    ${c.action === 'page' ? PXF.row('Page', PXF.sel('page', c.page, [
        { v: 'my_requests', l: 'My Requests' }, { v: 'catalog', l: 'Service Catalog' },
        { v: 'kb', l: 'Knowledge' }, { v: 'approvals', l: 'My Approvals' },
        { v: 'assets', l: 'My Assets' }, { v: 'new_request', l: 'Report an issue' }])) : ''}
    ${c.action === 'download' ? PXF.row('File', PXF.file('fileSrc', c.fileSrc, 'Click or drop a file')) : ''}
    ${c.action === 'download' ? PXF.row('Shown as', PXF.text('fileName', c.fileName, 'e.g. VPN setup guide.pdf'),
        'What the requester sees. Leave blank to use the uploaded file name.') : ''}
    ${c.action === 'email' ? PXF.row('Send to', PXF.text('email', c.email, 'servicedesk@acme.com')) : ''}
    ${c.action === 'phone' ? PXF.row('Number', PXF.text('phone', c.phone, '+91 79 4040 0000')) : ''}`);
  },

  /* A count is a filtered list with the rows hidden, so it takes the same
     status filter the list widget takes. Without it the tile could only ever
     say "open", which is the one number an admin can already see. */
  count_tile: (c, st) => {
    const src = PX_KPI_BY[c.source] || PX_KPI[0];
    /* Each source carries its own gate, so the warning names the setting that
       actually governs THIS number rather than the widget in general. */
    const off = (src.perm && st && !st.perms[src.perm]) ? src.perm : null;
    const modOff = (src.mod && st && st.modules && !st.modules[src.mod]) ? src.mod : null;
    return PXF.group('Content', `
    ${PXF.row('Label', PXF.text('label', c.label))}
    ${PXF.row('Counts', PXF.sel('source', c.source, PX_KPI.map(k => ({ v: k.k, l: k.l }))))}
    ${modOff ? `<div class="px-note is-warn">${PXI.warn}<div>The
      <b>${pxEsc(PX_MODULES[modOff] ? PX_MODULES[modOff].label : modOff)}</b> module is not licensed,
      so this tile would show nothing.</div></div>` : ''}
    ${off ? `<div class="px-note is-warn">${PXI.warn}<div>Requesters cannot see this —
      <b>${pxEsc((PX_PERM_LABEL[off] || {}).label || off)}</b> is off.
      <a data-goperm="${off}">Open that setting</a></div></div>` : ''}
    ${src.statuses ? PXF.row('Statuses to count', PXF.chips('statuses', c.statuses || [], src.statuses),
      'Leave all clear to count every one. This is the same status filter the list cards use.')
      : `<div class="px-note">${PXI.info}<div><b>${pxEsc(src.l)}</b> has no status filter —
         <code>${pxEsc(src.api)}</code> returns a single total.</div></div>`}
    ${PXF.row('Icon', pxIconPicker(c, src.icon))}`);
  },

  /* Font lives on Theme for the whole portal. This is the escape hatch for the
     one block that has to differ — a pull-quote, a legal line — and it defaults
     to Inherit so the escape hatch is never the default path. */
  text: c => PXF.group('Content', `
    <div class="px-note">${PXI.info}<div>Double-click the text on the canvas to edit it,
      with bold, italic and links.</div></div>
    ${PXF.row('Typeface', PXF.sel('font', c.font || 'inherit', [
      { v: 'inherit', l: 'Inherit from theme' },
      ...PX_FONTS.filter(f => f.k !== 'custom').map(f => ({ v: f.k, l: f.l }))]),
      'Set the portal-wide typeface under Customization ▸ Theme.')}
    ${PXF.row('Size', PXF.slider('size', c.size == null ? 100 : c.size, 80, 200, '%'))}`),

  image: c => PXF.group('Content', `
    ${PXF.row('Image', PXF.file('src', c.src, 'Click or drop an image'))}
    ${PXF.row('Alt text', PXF.text('alt', c.alt), 'Read aloud by screen readers.')}
    ${PXF.row('Caption', PXF.text('caption', c.caption))}`),

  /* A card holds blocks. The panel manages the list; each child is selected and
     configured on the canvas like any other block, so there is one way to edit
     a button whether it sits in a card or on the page. */
  /* Two shapes in one widget, because both are real needs and a palette with
     "Card" and "Card (advanced)" would be worse. Simple is an image, a title, a
     description and a link — the shape most portal cards actually are. Custom
     drops that fixed arrangement and lets the admin stack blocks instead. */
  /* One card, four shapes. The template thumbnails replaced a Left/Centre
     alignment pair because alignment was never the real question — where the
     image sits is, and that is something you recognise by looking at it rather
     than by reading a word. The Simple/Custom tabs are gone for the same
     reason: "no image" is just another template, not another mode. */
  card: c => {
    const tpl = c.template || 'left';
    const shape = (v, cls, label) => `
      <button data-cardtpl="${v}" class="${tpl === v ? 'on' : ''}">
        <span class="px-tpl-v ${cls}"><u class="ic"></u><span class="tx"><u></u><u></u></span></span>
        ${label}
      </button>`;
    return `
    ${PXF.group('Card properties', `
      ${PXF.row('Layout', `<div class="px-tpl">
        ${shape('left', '', 'Icon left')}
        ${shape('top', 'is-top', 'Icon top')}
        ${shape('right', 'is-right', 'Icon right')}
        ${shape('none', 'is-none', 'Text only')}
      </div>`)}
      ${tpl !== 'none' ? `
        ${PXF.row('Image', PXF.file('image', c.image, 'Click or drop an image'))}
        ${PXF.row('Shape', PXF.seg('imageShape', c.imageShape || 'circle', [
          { v: 'circle', l: 'Circle' }, { v: 'square', l: 'Square' },
          ...(tpl === 'top' ? [{ v: 'wide', l: 'Banner' }] : [])]))}
      ` : ''}
      ${PXF.row('Card title', PXF.text('title', c.title))}
      ${PXF.row('Description', PXF.area('body', c.body))}
      ${PXF.row('Link', PXF.text('link', c.link, 'https://example.com'),
        'Where the requester goes when they click the card. Leave blank to make it read-only.')}
      ${c.link ? PXF.row('', PXF.tog('newTab', c.newTab, 'Open in a new tab')) : ''}
    `)}
    ${PXF.group('Card background', `
      ${PXF.row('Fill', PXF.seg('bg.fill', (c.bg && c.bg.fill) || 'none', [
        { v: 'none', l: 'None' }, { v: 'color', l: 'Colour' }, { v: 'image', l: 'Image' }]))}
      ${(c.bg && c.bg.fill === 'color') ? PXF.row('Colour', PXF.color('bg.color', c.bg.color || '#ffffff')) : ''}
      ${(c.bg && c.bg.fill === 'image') ? PXF.row('Image', PXF.file('bg.image', c.bg.image, 'Click or drop an image')) : ''}
      ${(c.bg && c.bg.fill === 'image') ? PXF.row('Overlay', PXF.slider('bg.overlay', c.bg.overlay || 0, 0, 80, '%'),
        'Darkens the image so the title stays readable.') : ''}
      ${PXF.row('Border', PXF.seg('border', c.border || 'line', [
        { v: 'line', l: 'Line' }, { v: 'shadow', l: 'Shadow' }, { v: 'none', l: 'None' }]))}
    `)}
    ${PXF.group('Extra content', `
      <div class="px-kidlist">
        ${(c.children || []).map((k, i) => `
          <div class="px-faqrow" data-kidrow="${k.id}">
            <span class="px-faqrow-n">${pxIcon((PX_W[k.type] || {}).icon || 'card', 14)}</span>
            <span class="px-faqrow-q">${pxEsc((PX_W[k.type] || {}).l || k.type)}</span>
            <span class="px-el-tools">
              <button data-kidmove="up" title="Move up" ${i === 0 ? 'disabled' : ''}>${PXI.up}</button>
              <button data-kidmove="down" title="Move down" ${i === (c.children.length - 1) ? 'disabled' : ''}>${PXI.down}</button>
              <button data-kiddel title="Remove">${PXI.trash}</button>
            </span>
          </div>`).join('')}
      </div>
      <div class="px-addrow">
        ${['text', 'image', 'button'].map(t =>
          `<button class="px-addbtn" data-kidadd="${t}">${PXI.plus} ${(PX_W[t] || {}).l || t}</button>`).join('')}
      </div>
      <div class="px-note">Optional — add a button or a second line under the description.
        Click anything inside the card on the canvas to configure it.</div>
    `)}
    ${PXF.group('Spacing', PXF.row('Padding', PXF.slider('pad', c.pad == null ? 16 : c.pad, 0, 40, 'px')))}`;
  },
};
/* Shared icon picker: the marks themselves, plus upload. Used by Button and by
   every action card — an admin who can rename a card expects to be able to
   change its icon in the same breath. */
function pxIconPicker(c, fallback) {
  const glyphs = ['incident', 'cart', 'key', 'book', 'ticket', 'approve', 'search', 'info',
                  'download', 'mail', 'phone', 'link', 'star', 'help', 'megaphone', 'grid'];
  const none = c.icon === 'none';
  const current = none ? 'none' : (c.icon || fallback);
  return `
    <div class="px-iconpick">
      <button class="px-iconopt is-none${none && !c.iconSrc ? ' on' : ''}"
        data-icon="none" title="No icon">${PXI.ban}</button>
      ${glyphs.map(g => `<button class="px-iconopt${current === g && !c.iconSrc ? ' on' : ''}"
          data-icon="${g}" title="${g}">${pxIcon(g, 17)}</button>`).join('')}
    </div>
    <label class="px-iconup${c.iconSrc ? ' has-file' : ''}">
      ${c.iconSrc
        ? `<img src="${c.iconSrc}" alt=""><span><b>Your icon</b><i>Click to replace</i></span>`
        : `<span class="px-iconup-i">${PXI.upload}</span><span><b>Upload your own icon</b><i>SVG or PNG, square works best</i></span>`}
      <input type="file" accept="image/*" data-iconup hidden>
    </label>
    ${c.iconSrc ? '<button class="px-linkbtn" data-iconreset>Remove uploaded icon</button>' : ''}`;
}

const PX_ACT_ICON = { act_incident: 'incident', act_service: 'cart', act_ad: 'key', act_knowledge: 'book' };
Object.keys(PX_ACT_ICON).forEach(t => {
  PX_CONTENT[t] = c => PXF.group('Content', `
    ${PXF.row('Title', PXF.text('title', c.title))}
    ${PXF.row('Subtitle', PXF.text('sub', c.sub))}
    ${PXF.row('Icon', pxIconPicker(c, PX_ACT_ICON[t]))}`);
});

/* ================================================== the panel itself ====== */
/* Background, with the one decision that matters: does this belong to the
   section, or behind the whole page? A client wanting their company artwork
   across the entire portal should not have to set it on every band. */
function pxBgGroup(bg, scopeLabel) {
  const isImg = bg.fill === 'image';
  const toPage = bg.scope === 'page';
  return PXF.group('Background', `
    ${PXF.row('Fill', PXF.seg('background.fill', bg.fill, [
      { v: 'none', l: 'None' }, { v: 'color', l: 'Colour' }, { v: 'image', l: 'Image' }]))}
    ${bg.fill === 'color' ? PXF.row('Colour', PXF.color('background.color', bg.color)) : ''}
    ${isImg ? PXF.row('Image', PXF.sel('background.image', bg.image,
        Object.keys(PX_BANNERS).map(k => ({ v: k, l: PX_BANNERS[k].label })))) : ''}
    ${isImg ? PXF.row('Overlay strength', PXF.slider('background.overlay', bg.overlay, 0, 80, '%'),
        'Darkens the image so text on top stays readable.') : ''}
    ${bg.fill !== 'none' ? `
      ${PXF.row('Apply to', PXF.seg('background.scope', bg.scope, [
        { v: 'section', l: scopeLabel }, { v: 'page', l: 'Whole page' }]))}
      <div class="px-note ${toPage ? 'is-info' : ''}">${toPage
        ? `${PXI.globe}<div>This sits behind <b>every section</b> of the portal. Sections with their own background paint over it.</div>`
        : `${PXI.info}<div>Only this band. Choose <b>Whole page</b> to run it behind the entire portal — a company banner across the full background.</div>`}</div>` : ''}
  `);
}

function pxPanel(st, api) {
  const sel = st.sel;
  if (!sel) return pxPanelEmpty();

  /* Clicking a piece of the banner opens that piece, not the whole banner —
     the search bar in particular has settings of its own. */
  if (sel.kind === 'heroPart') return pxHeroPartPanel(st, sel.id);
  if (sel.kind === 'rail')     return pxRailPanel(st);
  if (sel.kind === 'navbar')   return pxNavbarPanel(st);

  if (sel.kind === 'section') {
    const s = api.findSection(sel.id);
    if (!s) return pxPanelEmpty();
    if (s.kind === 'hero') return pxHeroPanel(st, s);
    return pxShell('Section', s.name, `
      ${PXF.group('Content', PXF.row('Name', PXF.text('name', s.name), 'Only you see this — it labels the section in the editor.'))}
      ${PXF.group('Spacing', `
        ${PXF.row('Space above', PXF.slider('padTop', s.padTop || 0, 0, 120, 'px'))}
        ${PXF.row('Space below', PXF.slider('padBottom', s.padBottom || 0, 0, 120, 'px'))}
        ${PXF.row('Gap between columns', PXF.slider('gap', s.gap == null ? 16 : s.gap, 0, 48, 'px'))}
        ${PXF.row('Columns align', PXF.seg('valign', s.valign || 'top', [
          { v: 'top', l: 'Top' }, { v: 'stretch', l: 'Equal height' }]),
          'Equal height makes every card in the row match the tallest one.')}
        <div class="px-note">${PXI.info}<div>These are also canvas gestures — drag the section's top
          or bottom edge, or a splitter between columns. The numbers are here for when you want two
          sections to match exactly.</div></div>
      `)}
      ${pxBgGroup(s.background, 'This section')}
    `, 'section');
  }

  /* A block that lives inside a card. Same content panel as anywhere else —
     only the breadcrumb differs, and geometry is the card's job, not its. */
  if (sel.kind === 'kid') {
    const k = api.findKid(sel.parent, sel.id);
    if (!k) return pxPanelEmpty();
    const kf = PX_CONTENT[k.type];
    const card = api.findBlock(sel.parent) || {};
    return pxShell(`Card${card.cfg && card.cfg.title ? ` · ${card.cfg.title}` : ''}`,
      (PX_W[k.type] || {}).l || k.type, `
      ${kf ? kf(k.cfg, st) : ''}
      <div class="px-note">Inside a card, so it takes the card's width. Move or remove it from
        the card's own panel.</div>
    `, 'kid');
  }

  const b = api.findBlock(sel.id);
  if (!b) return pxPanelEmpty();
  const spec = PX_W[b.type] || {};
  const owner = api.sectionOfBlock(b.id);
  const fn = PX_CONTENT[b.type];
  const blockedBy = pxBlocked(b, st);

  return pxShell(owner ? owner.name : 'Layout', spec.l || b.type, `
    ${blockedBy ? `<div class="px-note is-warn">${PXI.warn}<div>Requesters cannot see this block — it needs
      <b>${pxEsc(pxBlockedText(blockedBy))}</b>.${blockedBy.kind === 'perm'
        ? ` <a data-goperm="${blockedBy.key}">Open that setting</a>`
        : blockedBy.kind === 'licence' ? ' That is a licence, not a setting — talk to your account team.'
        : ' That module is not licensed on this instance.'}</div></div>` : ''}
    ${fn ? fn(b.cfg, st) : ''}
    <div class="px-note">Size, position and alignment are set on the canvas — drag the block's side or bottom edge, or its grip.</div>
  `, 'block');
}

function pxHeroPanel(st, s) {
  const h = s.hero;
  const L = pxLayout(st);
  const ratio = pxContrast(h.headingColor, s, L);
  const bad = ratio != null && ratio < 4.5;
  const ok = ratio != null && ratio >= 4.5;

  return pxShell('Home layout', 'Banner', `
    ${PXF.group('Content', `
      ${PXF.row('Heading', PXF.text('hero.heading', h.heading), 'Or double-click it on the canvas.')}
      ${PXF.row('Sub-heading', PXF.text('hero.sub', h.sub))}
      ${PXF.row('', PXF.tog('hero.showSearch', h.showSearch, 'Show the search bar'))}
      ${h.showSearch ? PXF.row('Search placeholder', PXF.text('hero.searchPlaceholder', h.searchPlaceholder)) : ''}
      ${PXF.row('', PXF.tog('hero.fullBleed', h.fullBleed, 'Stretch to the page edges'))}
    `)}
    ${pxBgGroup(s.background, 'This banner')}
    ${PXF.group('Heading colour', `
      ${PXF.row('', PXF.color('hero.headingColor', h.headingColor))}
      <div class="px-contrast ${bad ? 'is-bad' : ok ? 'is-ok' : ''}">
        <div class="px-contrast-r">${ratio == null ? '—' : ratio + ':1'}</div>
        <div class="px-contrast-t">
          <b>${bad ? 'Hard to read' : ok ? 'Readable' : 'Contrast'}</b>
          <span>${bad ? 'Below the 4.5:1 minimum for body text against what is behind it.'
                      : ok ? 'Meets the 4.5:1 minimum against what is behind it.' : ''}</span>
        </div>
        ${bad ? `<button class="px-fixbtn" data-fixcontrast type="button">Fix it</button>` : ''}
      </div>
      ${bad ? `<div class="px-f-h">A stylised look may be worth the trade-off — this is a warning, not a block.</div>` : ''}
    `)}
    <div class="px-note">Banner height is set by dragging its bottom edge on the canvas.</div>
  `, 'hero');
}

/* Every settings view carries a way back to the palette, because the palette is
   no longer permanently on screen. */
/* ------------------------------------------------ banner piece panels ---- */
function pxHeroPartPanel(st, part) {
  const s = pxLayout(st).sections.find(x => x.kind === 'hero');
  if (!s) return pxPanelEmpty();
  const h = s.hero;

  if (part === 'search') {
    const kbOff = !st.perms.allowRequesterToAccessKB;
    return pxShell('Banner', 'Search', `
      ${PXF.group('Search preferences', `
        ${PXF.row('Placeholder', PXF.text('hero.searchPlaceholder', h.searchPlaceholder))}
        ${PXF.row('Scope', PXF.seg('hero.searchScope', h.searchScope || 'knowledge', [
          { v: 'knowledge', l: 'Knowledge' }, { v: 'all', l: 'All' }]),
          'What the banner search looks through.')}
        ${PXF.row('', PXF.tog('hero.searchSuggestions', h.searchSuggestions, 'Show suggestions as they type'))}
        ${PXF.row('', PXF.tog('hero.showSearch', h.showSearch, 'Show the search bar'))}
      `)}
      ${kbOff ? `<div class="px-note is-warn">${PXI.warn}<div>Search returns nothing right now —
        <b>${pxEsc(PX_PERM_LABEL.allowRequesterToAccessKB.label)}</b> is off.
        <a data-goperm="allowRequesterToAccessKB">Open that setting</a></div></div>` : ''}
      ${(h.searchScope === 'all') ? `<div class="px-note is-warn">${PXI.warn}<div><b>All</b> needs a back-end
        change before it ships. The portal search bar today routes to the knowledge list
        (<code>landing.vue → all-articles</code>) and there is no endpoint that spans knowledge and
        requests. Keep it on Knowledge until that lands, or the box will silently search
        articles only.</div></div>` : ''}
      <div class="px-note">${PXI.info}<div>Requests, approvals and tasks each have their own
        filters on their own pages, so <b>All</b> only widens this box — it does not replace those.</div></div>
    `, 'heroPart');
  }

  const isHeading = part === 'heading';
  return pxShell('Banner', isHeading ? 'Heading' : 'Sub-heading', `
    ${PXF.group('Content', `
      ${PXF.row('Text', PXF.text(isHeading ? 'hero.heading' : 'hero.sub', isHeading ? h.heading : h.sub),
        'Or double-click it on the banner to edit in place.')}
    `)}
    ${isHeading ? pxContrastGroup(st, s) : `<div class="px-note">The sub-heading takes the heading's colour at 85% opacity.</div>`}
  `, 'heroPart');
}

function pxRailPanel(st) {
  const rail = pxRail();
  const rows = rail.items.map((r, i) => {
    const off = r.perm && !st.perms[r.perm];
    return `<div class="px-navrow ${r.hidden ? 'is-off' : ''}" data-railrow="${r.id}">
      <span class="px-navrow-i">${pxIcon(r.glyph, 15)}</span>
      <div class="px-navrow-m">
        <span class="px-navrow-n">${pxEsc(r.label)}</span>
        <span class="px-navrow-t">${off ? 'Not permitted — hidden from requesters' : pxEsc(r.route)}</span>
      </div>
      <span class="px-el-tools">
        <button data-railmove="up"   title="Move up" ${i === 0 ? 'disabled' : ''}>${PXI.up}</button>
        <button data-railmove="down" title="Move down" ${i === rail.items.length - 1 ? 'disabled' : ''}>${PXI.down}</button>
        <button data-railvis title="${r.hidden ? 'Show' : 'Hide'}">${r.hidden ? PXI.lock : PXI.eye}</button>
      </span>
    </div>${off ? `<div class="px-chip-why">Needs <b>${pxEsc(PX_PERM_LABEL[r.perm].label)}</b> ·
      <a data-goperm="${r.perm}">Open setting</a></div>` : ''}`;
  }).join('');

  return pxShell('Portal chrome', 'Left rail', `
    <div class="px-note">${PXI.info}<div>Drag the icons on the rail to reorder them, or use the arrows here.
      A destination the requester is not permitted to reach never appears, whatever the order.</div></div>
    <div class="px-navlist">${rows}</div>
  `, 'rail');
}

function pxNavbarPanel(st) {
  const nav = pxNavbar();
  const rows = nav.items.map((n, i) => `
    <div class="px-navrow ${n.hidden ? 'is-off' : ''}" data-navrow="${n.id}">
      <span class="px-navrow-i">${pxIcon(n.glyph, 15)}</span>
      <div class="px-navrow-m"><span class="px-navrow-n">${pxEsc(n.label)}</span></div>
      <span class="px-el-tools">
        <button data-navmove="up"   title="Move left" ${i === 0 ? 'disabled' : ''}>${PXI.up}</button>
        <button data-navmove="down" title="Move right" ${i === nav.items.length - 1 ? 'disabled' : ''}>${PXI.down}</button>
        ${n.fixedVisible
          ? `<button title="The logo cannot be hidden" disabled>${PXI.eye}</button>`
          : `<button data-navvis title="${n.hidden ? 'Show' : 'Hide'}">${n.hidden ? PXI.lock : PXI.eye}</button>`}
      </span>
    </div>`).join('');

  return pxShell('Portal chrome', 'Top bar', `
    ${PXF.group('Items', `
      <div class="px-note">${PXI.info}<div>Drag them on the bar to reorder, or use the arrows.
        Reordering is confined to the top bar — nothing here can be dropped onto the page.
        Everything after the logo sits at the far end of the bar.</div></div>
      <div class="px-navlist">${rows}</div>
    `)}
    <div class="px-note">Upload the logo under <b>Customization ▸ Appearance</b>.</div>
  `, 'navbar');
}

/* Pulled out so the heading panel and the banner panel show the same guard. */
function pxContrastGroup(st, s) {
  const h = s.hero, L = pxLayout(st);
  const ratio = pxContrast(h.headingColor, s, L);
  const bad = ratio != null && ratio < 4.5, ok = ratio != null && ratio >= 4.5;
  return PXF.group('Heading colour', `
    ${PXF.row('', PXF.color('hero.headingColor', h.headingColor))}
    <div class="px-contrast ${bad ? 'is-bad' : ok ? 'is-ok' : ''}">
      <div class="px-contrast-r">${ratio == null ? '—' : ratio + ':1'}</div>
      <div class="px-contrast-t">
        <b>${bad ? 'Hard to read' : ok ? 'Readable' : 'Contrast'}</b>
        <span>${bad ? 'Below the 4.5:1 minimum against what is behind it.'
                    : ok ? 'Meets the 4.5:1 minimum against what is behind it.' : ''}</span>
      </div>
      ${bad ? `<button class="px-fixbtn" data-fixcontrast type="button">Fix it</button>` : ''}
    </div>
    ${bad ? `<div class="px-f-h">A stylised look may be worth the trade-off — this is a warning, not a block.</div>` : ''}
  `);
}

function pxShell(crumb, title, body, kind) {
  return `<div class="px-panel-in" data-panel="${kind}">
    <div class="px-panel-h">
      <a class="px-panel-back" data-toPalette>${PXI.chevL} Widgets</a>
      ${crumb ? `<div class="px-crumb">${pxEsc(crumb)}</div>` : ''}
      <h5>${pxEsc(title)}</h5>
    </div>
    <div class="px-panel-b">${body}</div>
  </div>`;
}
function pxPanelEmpty() { return pxPalettePanel(window.__PX_STATE, null); }

/* The palette, as the panel's resting state. */
function pxPalettePanel(st, api) {
  return `<div class="px-panel-in" data-panel="palette">
    <div class="px-panel-h"><h5>Widgets</h5>
      <div class="px-crumb">Drag onto the page, or click to drop it in.</div></div>
    <div class="px-panel-b px-pal">${pxPalette(st, api)}</div>
  </div>`;
}

/* ------------------------------------------------------------- palette --- */
function pxPalette(st, api) {
  const used = {};
  pxLayout(st).sections.forEach(s => s.cols.forEach(c => c.blocks.forEach(b => { used[b.type] = (used[b.type] || 0) + 1; })));

  return PX_WIDGETS.map(g => {
    const items = g.items.map(w => {
      const blocked = pxBlocked({ type: w.t }, st);
      const placed = w.once && used[w.t];
      const off = !!blocked || placed;
      const why = blocked ? pxBlockedText(blocked) : '';
      return `<div class="px-chip${off ? ' is-off' : ''}" data-w="${w.t}"
          title="${blocked ? 'Needs: ' + why : placed ? 'Already on this page' : 'Drag onto the page, or click to add'}">
        <span class="px-chip-i">${pxIcon(w.icon, 15)}</span>
        <span class="px-chip-l">${pxEsc(w.l)}</span>
        ${blocked ? `<span class="px-chip-lock">${pxIcon('lock', 13)}</span>`
                  : placed ? `<span class="px-chip-tag">Placed</span>` : ''}
      </div>
      ${blocked ? `<div class="px-chip-why">Needs <b>${pxEsc(why)}</b>${
        blocked.kind === 'perm' ? ` · <a data-goperm="${blocked.key}">Open setting</a>` : ''}</div>` : ''}`;
    }).join('');
    return `<div class="px-pal-g"><div class="px-pal-t">${pxEsc(g.g)}</div>${items}</div>`;
  }).join('');
}
