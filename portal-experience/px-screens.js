/* ===========================================================================
   Support Portal — the admin screens
   ---------------------------------------------------------------------------
   Screen 1  the portals list
   Screen 2  a portal: Customization (draft → publish) and Settings (saves now)
   Plus      Global settings — the permissions and contact details that apply
             to every portal, which is exactly why they are not inside one.
   =========================================================================== */

/* ============================================== the inheritance control ==== */
/* A portal field either inherits a global default or overrides it. Overriding
   never severs the link: the inherited value is still there, and one click
   goes back to it. That is the whole safety property — an admin can always
   undo a local change without knowing what the global value used to be. */
function pxInherit(path, local, globalVal, control, label, hint) {
  const overridden = local != null && local !== '';
  return `<div class="px-f px-inh${overridden ? ' is-over' : ''}" data-inh="${path}" data-global="${pxEsc(globalVal || '')}" data-hint="${pxEsc(hint || '')}">
    <label>${pxEsc(label)}
      <span class="px-inh-tag">${overridden ? 'Overridden' : 'Inherited'}</span>
      <a class="px-linkbtn px-revert" data-revert="${path}" ${overridden ? '' : 'hidden'}>Revert to inherited</a>
    </label>
    ${control}
    <div class="px-f-h">${pxInheritHint(overridden, globalVal, hint)}</div>
  </div>`;
}
function pxInheritHint(overridden, globalVal, hint) {
  return (overridden
    ? `Global default: <b>${pxEsc(globalVal || '—')}</b>`
    : `Using the global default. Type here to override it for this portal only.`) + (hint ? ' · ' + hint : '');
}

/* Keep the Inherited ⇄ Overridden state truthful while typing, without a full
   repaint that would drop the caret. */
function pxRefreshInherit(root, model) {
  root.querySelectorAll('.px-inh[data-inh]').forEach(row => {
    const v = pxGet(model, row.dataset.inh);
    const over = v != null && v !== '';
    row.classList.toggle('is-over', over);
    const tag = row.querySelector('.px-inh-tag');
    if (tag) tag.textContent = over ? 'Overridden' : 'Inherited';
    const rev = row.querySelector('.px-revert');
    if (rev) rev.hidden = !over;
    const h = row.querySelector('.px-f-h');
    if (h) h.innerHTML = pxInheritHint(over, row.dataset.global, row.dataset.hint);
  });
}

/* ================================================= SCREEN 1 — the list ==== */
function pxScreenList(st, api) {
  const P = st.portals;
  const rows = P.map(p => {
    const st8 = p.status;
    const audit = st8.state === 'published'
      ? `<span class="px-badge is-pub">Published</span><span class="px-audit">${pxEsc(st8.at)} by ${pxEsc(st8.by)}</span>`
      : `<span class="px-badge is-draft">Draft</span><span class="px-audit">never published</span>`;
    const dirty = p.draft ? `<span class="px-badge is-dirty">Unpublished changes</span>` : '';
    return `<tr data-p="${p.id}">
      <td>
        <a class="px-pname" data-open="${p.id}">${pxEsc(p.name)}</a>
        ${p.isDefault ? '<span class="px-badge is-default">Default</span>' : ''}
      </td>
      ${st.msp ? `<td class="px-muted">${pxEsc(p.company)}</td>` : ''}
      <td><a class="px-url" href="${p.url}" target="_blank" rel="noopener">${pxEsc(p.url.replace(/^https?:\/\//, ''))}</a></td>
      <td>${audit}${dirty}</td>
      <td>
        <button class="bsch-sw ${p.enabled ? 'on' : ''}" data-toggle="${p.id}" ${p.isDefault ? 'disabled' : ''}
          title="${p.isDefault ? 'The default portal is always enabled — it is the fallback for every requester.' : (p.enabled ? 'Enabled' : 'Disabled')}"><i></i></button>
      </td>
      <td class="px-rowend"><button class="px-kebab" data-menu="${p.id}" title="Actions">${PXI.kebab}</button></td>
    </tr>`;
  }).join('');

  return `<div class="adm-main">
    <div class="px-head">
      <div>
        <div class="adm-h1">Support Portal</div>
        <div class="adm-sub">Design and configure the self-service portals your requesters use. <a>View Docs ${PXI.ext}</a></div>
      </div>
      ${st.msp ? `<button class="px-btn is-pri" data-create>${PXI.plus} Create portal</button>` : ''}
    </div>

    ${!st.msp ? `<div class="px-note is-info">${PXI.globe}<div>You are on a single-company plan, so there is one portal.
      <b>Multi-company</b> lets you run a separate portal per company, each with its own branding,
      layout and access rules.</div></div>` : ''}

    <div class="adm-card2">
      <div class="adm-card2-head">${PXI.globe} Portals <span class="px-count">${P.length}</span></div>
      <table class="px-table">
        <thead><tr>
          <th>Portal name</th>${st.msp ? '<th>Company</th>' : ''}<th>URL</th><th>Status</th><th>Enabled</th><th></th>
        </tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  </div>`;
}

/* ------------------------------------------------------- the row menu ---- */
function pxRowMenu(p) {
  const item = (a, l, cls) => `<button data-act="${a}" class="${cls || ''}">${pxEsc(l)}</button>`;
  return `<div class="px-menu">
    ${item('customize', 'Customize')}
    ${item('preview', 'Preview')}
    ${item('settings', 'Portal settings')}
    <div class="px-menu-sep"></div>
    ${item('duplicate', 'Duplicate layout')}
    ${item('reset', 'Reset layout to default')}
  </div>`;
  /* No Delete. ServiceOps does not delete portals today — the button is
     commented out in `support-portal-list.vue` — and introducing it would
     need an answer for the company's existing requesters and tickets. */
}

/* ============================================ SCREEN 2 — a portal shell === */
function pxScreenPortal(st, api) {
  const p = pxPortal(st);
  const onCustom = st.route.tab === 'custom';
  const dirty = !!p.draft;

  const status = p.status.state === 'published'
    ? `<span class="px-badge is-pub">Published</span><span class="px-audit">${pxEsc(p.status.at)} by ${pxEsc(p.status.by)}</span>`
    : `<span class="px-badge is-draft">Draft</span><span class="px-audit">never published</span>`;

  return `<div class="px-portal-shell">
    <div class="px-phead">
      <a class="px-back" data-back title="All portals">${PXI.chevL} Portals</a>
      <div class="px-phead-t">
        <div class="adm-h1">${pxEsc(p.name)}</div>
        <div class="px-phead-s">${status}${dirty ? '<span class="px-badge is-dirty">Unpublished changes</span>' : ''}</div>
      </div>
      <div class="px-phead-a">
        ${onCustom ? `
          ${st.route.page === 'layout' ? `<button class="px-btn" data-resetlayout
            title="Replace this page with the out-of-box home layout">${PXI.undo} Reset to default</button>` : ''}
          <button class="px-btn" data-preview>${PXI.eye} ${st.preview ? 'Exit preview' : 'Preview'}</button>
          <button class="px-btn" data-cancel ${dirty ? '' : 'disabled'}>Cancel</button>
          <button class="px-btn is-pri" data-publish ${dirty ? '' : 'disabled'}>Publish</button>
        ` : `<span class="px-savehint">${PXI.check} Settings save as you change them</span>`}
      </div>
    </div>

    <div class="px-tabs px-tabs-p">
      <button class="px-tab ${onCustom ? 'is-on' : ''}" data-ptab="custom">Customization</button>
      <button class="px-tab ${!onCustom ? 'is-on' : ''}" data-ptab="settings">Settings</button>
    </div>

    <div class="px-pbody">${onCustom ? pxCustomTab(st, api) : pxSettingsTab(st, api)}</div>
  </div>`;
}

/* ------------------------------------------------- Customization tab ----- */
function pxCustomTab(st, api) {
  const page = st.route.page;
  const pages = [
    { k: 'layout', l: 'Home layout' },
    { k: 'appearance', l: 'Appearance' },
    { k: 'theme', l: 'Theme' },
    { k: 'static', l: 'Static pages' },
  ];
  const picker = `<div class="px-picker">
    <select data-page>${pages.map(x =>
      `<option value="${x.k}" ${page === x.k ? 'selected' : ''}>${x.l}${x.soon ? ' — not built yet' : ''}</option>`).join('')}</select>
  </div>`;

  /* One side panel, not two. It shows the widget palette until something is
     selected, then that thing's settings with a way back. Two permanent rails
     either side of the canvas left the page itself too narrow to judge. */
  if (page === 'layout') {
    return `${st.preview ? '' : picker}
      <div class="px-editor${st.preview ? ' is-preview' : ''}">
        <div class="px-canvas">${pxRenderCanvas(st)}</div>
        ${st.preview ? '' : `<aside class="px-panel">${st.sel ? pxPanel(st, api) : pxPalettePanel(st, api)}</aside>`}
      </div>`;
  }
  if (page === 'appearance') return picker + pxAppearancePage(st);
  if (page === 'theme') return picker + pxThemePage(st);
  return picker + pxStaticPage(st);
}

/* ---------------------------------------------------------- Theme page --- */
/* The 17 controls × Light + Dark, per portal, with the four shipped presets.
   Per portal because `themeColorPalette` sits on the branding record and
   branding is portal-scoped via `brandingId`. */
function pxThemePage(st) {
  const p = pxPortal(st);
  const th = p.theme || (p.theme = pxSeedTheme());
  const mode = st.route.theme || 'light';
  const set = th[mode];

  const groups = PX_THEME.map(g => `
    ${PXF.group(g.group, g.items.map(i =>
      PXF.row(i.l, PXF.color(`theme.${mode}.${i.k}`, set[i.k]))).join(''))}`).join('');

  return `<div class="px-form">
    <div class="px-form-in px-theme">
      <div class="px-note">${PXI.info}<div>Applies to <b>${pxEsc(p.name)}</b> only. The technician console's palette
        stays in <b>Organization ▸ Branding ▸ Technician Portal Theme</b>.</div></div>
      ${PXF.group('Preset', `
        <div class="px-presets">${PX_THEME_PRESETS.map(x =>
          `<button data-preset="${x.k}" class="px-preset"><i style="background:${x.swatch}"></i>${pxEsc(x.l)}</button>`).join('')}</div>
        <div class="px-f-h">Picking a preset replaces every colour below.</div>
      `)}
      ${PXF.group('Typeface', `
        <div class="px-fontpick">
          ${PX_FONTS.map(f => `
            <button class="px-fontopt ${th.fontFamily === f.k ? 'on' : ''}" data-font="${f.k}">
              <span class="px-fontopt-s" style="font-family:${f.stack || 'inherit'}">Ag</span>
              <span class="px-fontopt-l">${pxEsc(f.l)}</span>
              <span class="px-fontopt-n">${pxEsc(f.note)}</span>
            </button>`).join('')}
        </div>
        ${th.fontFamily === 'custom' ? PXF.row('Font name',
          PXF.text('theme.fontCustom', th.fontCustom, 'e.g. Acme Sans'),
          'Exactly as it is installed on your users’ machines. Anywhere it is missing, the system font is used.') : ''}
        ${PXF.row('Text size', PXF.slider('theme.fontScale', th.fontScale == null ? 100 : th.fontScale, 90, 115, '%'),
          'Scales every size on the portal together. Beyond this range the layout starts to break, which is why it stops here.')}
        <div class="px-note">${PXI.info}<div>These are system fonts, so they render with no download
          and work on an air-gapped install. A web-font picker would fall back to the default on exactly
          the on-premises customers most likely to want their own branding.</div></div>
      `)}
      <div class="px-subs px-subs-inline">
        <button class="px-sub ${mode === 'light' ? 'is-on' : ''}" data-theme="light">Light Theme</button>
        <button class="px-sub ${mode === 'dark' ? 'is-on' : ''}" data-theme="dark">Dark Theme</button>
      </div>
      ${groups}
    </div>
  </div>`;
}

/* --------------------------------------------------- Static pages page --- */
/* Gated on the portal having its own hostname, and on the instance not using
   a single shared login screen — otherwise a per-portal login page is
   undefined by construction, because portal resolution happens by hostname. */
function pxStaticPage(st) {
  const p = pxPortal(st);
  const key = st.route.spage || 'page_login';
  const def = PX_STATIC_PAGES.find(x => x.k === key) || PX_STATIC_PAGES[0];
  const preAuth = def.preAuth;
  const blocked = preAuth && (!p.ownHostname || st.loginScreen === 'single');

  return `<div class="px-form">
    <div class="px-form-in">
      ${PXF.group('Page', `
        ${PXF.row('Page Name', PXF.sel('__spage', key, PX_STATIC_PAGES.map(x => ({ v: x.k, l: x.l }))))}
      `)}
      ${blocked ? `<div class="px-note is-warn">${PXI.warn}<div>
        <b>${pxEsc(p.name)} inherits the organisation's ${pxEsc(def.l.toLowerCase())} page.</b>
        ${!p.ownHostname
          ? ' This portal has no hostname of its own, so there is nothing to resolve a per-portal login page by.'
          : ' Login Screen Preference is set to <b>Single Login Screen</b>, so one login page serves the whole instance.'}
        Edit it in <b>Organization ▸ Branding ▸ Static Pages</b>.</div></div>` : ''}
      <div class="px-code ${blocked ? 'is-locked' : ''}">
        <div class="px-code-h">
          <span>Page Content</span>
          <span class="px-code-a">${blocked ? '' : `<button class="px-btn px-mini" data-spreview>Preview</button>
            <button class="px-btn px-mini" data-sreset>Reset to Default</button>`}</span>
        </div>
        <pre class="px-code-b">${pxEsc(def.html)}</pre>
      </div>
      ${!blocked ? `<div class="px-note">${PXI.check}<div><b>Validated on save.</b>
        <code>&lt;script&gt;</code> is rejected; there must be exactly one <code>form#custom_form</code>;
        every required input must appear once, inside that form, with <code>name</code> equal to its
        <code>id</code> and the right <code>type</code>. Errors name the element that is wrong.</div></div>
      <div class="px-idlist"><b>Required for this page:</b> ${def.ids.map(i => `<code>${i}</code>`).join(' ')}</div>` : ''}
    </div>
  </div>`;
}

/* ---------------------------------------------------- Appearance page ---- */
/* Called Appearance, never Branding — Organization ▸ Branding already exists
   and two screens with the same name is a permanent source of confusion. */
function pxAppearancePage(st) {
  const p = pxPortal(st);
  const a = p.appearance, g = st.globalAppearance;
  return `<div class="px-form">
    <div class="px-form-in">
      <div class="px-note">${PXI.info}<div>Each of these has an organisation default set in
        <b>Organization ▸ Branding</b>. Override one here and it applies to <b>${pxEsc(p.name)}</b> only.</div></div>
      ${PXF.group('Logo and favicon', `
        ${pxInherit('appearance.logo', a.logo, g.logo ? 'uploaded' : 'organisation logo',
          PXF.file('appearance.logo', a.logo, 'Click or drop a logo'), 'Brand Logo', '200 × 100 for best resolution')}
        ${pxInherit('appearance.darkLogo', a.darkLogo, g.darkLogo ? 'uploaded' : 'organisation dark logo',
          PXF.file('appearance.darkLogo', a.darkLogo, 'Click or drop a dark-theme logo'), 'Dark theme Logo', '200 × 100')}
        ${pxInherit('appearance.favicon', a.favicon, g.favicon ? 'uploaded' : 'organisation favicon',
          PXF.file('appearance.favicon', a.favicon, 'Click or drop a favicon'), 'Favicon', '16 × 16')}
      `)}
      ${PXF.group('Links', `
        ${pxInherit('appearance.logoLinkUrl', a.logoLinkUrl, g.logoLinkUrl,
          PXF.text('appearance.logoLinkUrl', a.logoLinkUrl, g.logoLinkUrl), 'Linkback URL',
          'Where the brand logo click goes. Defaults to the portal home.')}
      `)}
      ${PXF.group('Help', `
        ${PXF.row('', PXF.tog('appearance.helpEnabled', a.helpEnabled, 'Enable Help For Support Portal'))}
        ${a.helpEnabled ? `
          ${PXF.row('Help Icon', PXF.file('appearance.helpIcon', a.helpIcon, 'Click or drop a help icon'), '16 × 16')}
          ${PXF.row('Help opens', PXF.seg('appearance.helpType', a.helpType,
            [{ v: 'url', l: 'URL' }, { v: 'attachment', l: 'Attachment' }]))}
          ${a.helpType === 'attachment'
            ? PXF.row('Attachment', `<div class="px-drop-lite">${PXI.ext} pdf, doc or docx</div>`)
            : pxInherit('appearance.helpUrl', a.helpUrl, g.helpUrl,
                PXF.text('appearance.helpUrl', a.helpUrl, g.helpUrl), 'Help URL')}
        ` : ''}
      `)}
    </div>
  </div>`;
}

/* ------------------------------------------------------- Settings tab ---- */
/* Three sections: General, Authentication, and Access & permissions. The last
   is per portal — ServiceOps already works that way (every portal row opens a
   settings drawer bound to its own `supportPortalConfigId`), so making it
   global here would take away a capability MSP customers have today. */
function pxSettingsTab(st, api) {
  const p = pxPortal(st);
  const s = p.settings;
  /* Anything that is not Access lands on General — including `auth`, which a
     saved route may still carry from when sign-on had its own tab. Left as-is
     it matches no tab and none highlights. */
  const sec = st.route.sect === 'access' ? 'access' : 'general';
  const tab = (k, l) => `<button class="px-sub ${sec === k ? 'is-on' : ''}" data-sect="${k}">${l}</button>`;

  /* Two sub-tabs, not three. Sign-on was briefly its own tab; it is two fields,
     and ServiceOps itself keeps them on the same form as the portal's name and
     URL (`support-portal-form.vue:39-58`). A tab per pair of fields is filing
     for its own sake. */
  const body = sec === 'access' ? pxAccessSection(st, p) : pxGeneralSection(st, p, s);

  return `<div class="px-settings">
    <div class="px-subs">${tab('general', 'General')}${tab('access', 'Access &amp; permissions')}</div>
    <div class="px-form"><div class="px-form-in">${body}</div></div>
  </div>`;
}

function pxGeneralSection(st, p, s) {
  return `
    ${PXF.group('General', `
      ${PXF.row('Portal name', PXF.text('name', p.name))}
      ${st.msp
        ? (p.isDefault
            ? PXF.row('Company', `<input class="px-in" value="${pxEsc(p.company)}" disabled>`,
                'The default portal serves every company that does not have one of its own.')
            : PXF.row('Company', `<input class="px-in" value="${pxEsc(p.company)}" disabled>`,
                'A company is chosen when the portal is created and cannot be changed afterwards — its requesters and tickets are already bound to it.'))
        : PXF.row('Company', `<input class="px-in" value="${pxEsc(p.company)}" disabled>`,
            'Enable the <b>multi-company</b> feature to run a separate portal per company.')}
      ${p.isDefault
        ? PXF.row('Portal URL', `<input class="px-in" value="${pxEsc(p.url)}" disabled>`,
            'The default portal keeps a fixed URL — it is where requesters land when nothing else matches.')
        : PXF.row('Portal URL', PXF.text('url', p.url), 'Must be a valid URL.')}
      ${pxInherit('settings.title', s.title, 'Support Portal',
        PXF.text('settings.title', s.title, 'Support Portal'), 'Support Portal Title', 'Shown on the login page')}
      ${PXF.row('Landing Page for Guest Users', PXF.seg('settings.guestLanding', s.guestLanding,
        [{ v: 'home', l: 'Home Page' }, { v: 'login', l: 'Login Page' }]))}
    `)}
    ${PXF.group('Sign-on', `
      ${PXF.row('Identity Provider', PXF.sel('settings.ssoConfigId', s.ssoConfigId || '', PX_SSO),
        'Requesters of this portal authenticate against this provider.')}
      ${s.ssoConfigId
        ? PXF.row('', PXF.tog('settings.enforceSsoLoginOnly', s.enforceSsoLoginOnly,
            'Enforce authentication with Single Sign-On only'))
        : `<div class="px-note">${PXI.info}<div>Choose an identity provider before you can enforce
            SSO-only sign-in. Clearing the provider turns this back off, as it does in the product.</div></div>`}
    `)}
    ${PXF.group('Contact shown on the portal', `
      ${pxInherit('settings.supportEmail', s.supportEmail, PX_MOCK.contact.email,
        PXF.text('settings.supportEmail', s.supportEmail, PX_MOCK.contact.email), 'Support Email')}
      ${pxInherit('settings.supportPhone', s.supportPhone, PX_MOCK.contact.phone,
        PXF.text('settings.supportPhone', s.supportPhone, PX_MOCK.contact.phone), 'Support Contact No.')}
    `)}
    <div class="px-note">Helpdesk Name, Technician Portal Title and Login Screen Preference apply to the whole
      product and stay in <b>Organization ▸ Branding</b>.</div>`;
}


/* Access & permissions — per portal, inherited group by group. Group-level
   rather than flag-level: 33 individual override toggles is the surface
   problem, one per section is legible. */
function pxAccessSection(st, p) {
  const isDefault = p.isDefault;
  const q = (st.permQuery || '').trim().toLowerCase();

  const groups = PX_PERMS.map(g => {
    if (g.mod && !st.modules[g.mod]) return '';
    const overridden = isDefault ? true : !!p.settings.permOverrides[g.group];
    const perms = pxEffectivePerms(st, p);
    const rows = g.items.map(i => {
      const state = pxPermState(i, g, perms, st.modules);
      if (!state.visible) return '';
      if (q && !i.l.toLowerCase().includes(q)) return '';
      return pxPermRow(i, perms, state, overridden);
    }).join('');
    if (!rows) return '';
    return `<div class="adm-card2 px-permcard">
      <div class="adm-card2-head">
        <span>${pxEsc(g.group)}</span>
        ${!isDefault ? `<label class="px-inhtog">
          <span>${overridden ? 'Overridden' : 'Inherited'}</span>
          <button class="bsch-sw ${overridden ? 'on' : ''}" data-permover="${pxEsc(g.group)}" type="button"><i></i></button>
        </label>` : ''}
      </div>
      <div class="px-perm-list ${overridden ? '' : 'is-inherited'}">${rows}</div>
    </div>`;
  }).join('');

  return `
    ${isDefault
      ? `<div class="px-note is-info">${PXI.globe}<div>These are the <b>default access rules</b>. A new portal starts by
          inheriting them, section by section.</div></div>`
      : `<div class="px-note is-info">${PXI.globe}<div>Each section either inherits the default portal's rules or is
          overridden for <b>${pxEsc(p.name)}</b>. Switch a section to Overridden to change it.</div></div>`}
    <div class="px-permsearch">${PXI.search}<input placeholder="Search settings" data-permq value="${pxEsc(st.permQuery || '')}"></div>
    ${groups || '<div class="px-empty">No settings match that search.</div>'}`;
}

function pxPermRow(i, perms, state, editable) {
  const dis = !state.enabled || !editable;
  const why = state.why === 'needs' ? ' title="Turn on the setting above to use this."' : '';

  if (i.type === 'multi') {
    return `<div class="px-perm" data-perm="${i.k}"${why}>
      <span class="px-perm-l">${pxEsc(i.l)}</span>
      <div class="px-chips ${dis ? 'is-dis' : ''}" data-permmulti="${i.k}">${i.options.map(o =>
        `<span data-v="${o.v}" class="${(perms[i.k] || []).includes(o.v) ? 'on' : ''}">${pxEsc(o.l)}</span>`).join('')}</div>
    </div>`;
  }
  if (i.type === 'radio') {
    return `<div class="px-perm" data-perm="${i.k}"${why}>
      <span class="px-perm-l">${pxEsc(i.l)}</span>
      <div class="px-seg px-seg-sm ${dis ? 'is-dis' : ''}" data-permradio="${i.k}">${i.options.map(o =>
        `<span data-v="${o.v}" class="${perms[i.k] === o.v ? 'on' : ''}">${pxEsc(o.l)}</span>`).join('')}</div>
    </div>`;
  }
  if (i.type === 'tags') {
    const tags = perms[i.k] || [];
    return `<div class="px-perm px-perm-stack" data-perm="${i.k}"${why}>
      <span class="px-perm-l">${pxEsc(i.l)}</span>
      <div class="px-tags">
        ${tags.map(t => `<span class="px-tag">${pxEsc(t)}<button data-tagdel="${pxEsc(t)}" aria-label="Remove">&times;</button></span>`).join('')}
        <input class="px-tagin" data-tagadd="${i.k}" placeholder="add a domain and press Enter" ${dis ? 'disabled' : ''}>
      </div>
    </div>`;
  }
  const grace = i.grace && perms[i.k] ? `
    <div class="px-grace">
      <div class="px-seg px-seg-sm" data-permradio="${i.grace.type}">
        <span data-v="unlimited" class="${perms[i.grace.type] === 'unlimited' ? 'on' : ''}">Unlimited</span>
        <span data-v="days" class="${perms[i.grace.type] === 'days' ? 'on' : ''}">Days</span>
      </div>
      ${perms[i.grace.type] === 'days'
        ? `<div class="px-num"><input class="px-in" type="number" min="1" max="365" data-permnum="${i.grace.days}" value="${perms[i.grace.days]}"><span>days</span></div>`
        : ''}
    </div>` : '';

  return `<div class="px-perm${grace ? ' px-perm-stack' : ''}" data-perm="${i.k}"${why}>
    <div class="px-perm-main">
      <span class="px-perm-l">${pxEsc(i.l)}</span>
      ${pxPermUsedBy(i.k)}
      <button class="bsch-sw ${perms[i.k] ? 'on' : ''} ${dis ? 'is-dis' : ''}" data-ptoggle="${i.k}" type="button" ${dis ? 'disabled' : ''}><i></i></button>
    </div>
    ${grace}
  </div>`;
}

/* What this portal actually enforces: its own set where a section is
   overridden, the default portal's where it is not. */
function pxEffectivePerms(st, p) {
  if (p.isDefault) return st.perms;
  if (!p.settings.perms) return st.perms;
  return p.settings.perms;
}

/* Naming the widgets a permission controls turns an abstract switch into a
   visible consequence. */
function pxPermUsedBy(k) {
  const ws = [];
  PX_WIDGETS.forEach(g => g.items.forEach(w => { if (w.perm === k) ws.push(w.l); }));
  if (!ws.length) return '';
  return `<span class="px-perm-w" title="Controls these widgets">${pxEsc(ws.join(' · '))}</span>`;
}
