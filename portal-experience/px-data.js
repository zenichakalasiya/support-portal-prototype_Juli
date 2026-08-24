/* ===========================================================================
   Support Portal — data layer
   ---------------------------------------------------------------------------
   Admin ▸ Support Channels ▸ Support Portal.

   One door. Everything that decides how the requester portal looks and behaves
   is reachable from here: the portals list, the per-portal Customization and
   Settings, and the global permission settings that apply across every portal.

   Nothing in this file is invented. The permission names are the real
   ServiceOps settings, the widgets map 1:1 onto components that exist in
   `support-portal/views/landing.vue`, and the sample records are the values
   from the live instance.
   =========================================================================== */

/* ---------------------------------------------------------------- icons --- */
const PXI = (() => {
  const a = 'width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
  return {
    grip:     `<svg ${a}><circle cx="9" cy="6" r="1.3" fill="currentColor"/><circle cx="15" cy="6" r="1.3" fill="currentColor"/><circle cx="9" cy="12" r="1.3" fill="currentColor"/><circle cx="15" cy="12" r="1.3" fill="currentColor"/><circle cx="9" cy="18" r="1.3" fill="currentColor"/><circle cx="15" cy="18" r="1.3" fill="currentColor"/></svg>`,
    copy:     `<svg ${a}><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>`,
    trash:    `<svg ${a}><path d="M3 6h18M8 6V4h8v2M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6"/></svg>`,
    up:       `<svg ${a}><path d="M12 19V5M5 12l7-7 7 7"/></svg>`,
    down:     `<svg ${a}><path d="M12 5v14M19 12l-7 7-7-7"/></svg>`,
    cog:      `<svg ${a}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.9l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.9-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1A1.7 1.7 0 008 19.4a1.7 1.7 0 00-1.9.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.9 1.7 1.7 0 00-1.5-1H2a2 2 0 110-4h.1A1.7 1.7 0 004.6 8a1.7 1.7 0 00-.3-1.9l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.9.3H9a1.7 1.7 0 001-1.5V2a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.9-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.9V9a1.7 1.7 0 001.5 1H22a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/></svg>`,
    target:   `<svg ${a}><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.6"/></svg>`,
    alignL:   `<svg ${a}><path d="M3 5h18M3 12h11M3 19h15"/></svg>`,
    alignC:   `<svg ${a}><path d="M3 5h18M6.5 12h11M4.5 19h15"/></svg>`,
    alignR:   `<svg ${a}><path d="M3 5h18M10 12h11M6 19h15"/></svg>`,
    plus:     `<svg ${a}><path d="M12 5v14M5 12h14"/></svg>`,
    chevD:    `<svg ${a}><path d="M6 9l6 6 6-6"/></svg>`,
    chevR:    `<svg ${a}><path d="M9 6l6 6-6 6"/></svg>`,
    chevL:    `<svg ${a}><path d="M15 6l-6 6 6 6"/></svg>`,
    lock:     `<svg ${a}><rect x="4" y="10.5" width="16" height="10" rx="2"/><path d="M8 10.5V7a4 4 0 018 0v3.5"/></svg>`,
    warn:     `<svg ${a}><path d="M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg>`,
    check:    `<svg ${a}><path d="M20 6L9 17l-5-5"/></svg>`,
    eye:      `<svg ${a}><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>`,
    ext:      `<svg ${a}><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><path d="M15 3h6v6M10 14L21 3"/></svg>`,
    kebab:    `<svg ${a}><circle cx="12" cy="5" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="19" r="1.6" fill="currentColor"/></svg>`,
    undo:     `<svg ${a}><path d="M3 7v6h6"/><path d="M3.5 13a9 9 0 106-8.5"/></svg>`,
    redo:     `<svg ${a}><path d="M21 7v6h-6"/><path d="M20.5 13a9 9 0 11-6-8.5"/></svg>`,
    search:   `<svg ${a}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>`,
    globe:    `<svg ${a}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 010 18M12 3a15 15 0 000 18"/></svg>`,
    /* widget glyphs */
    ticket:   `<svg ${a}><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6M9 15h6"/></svg>`,
    approve:  `<svg ${a}><circle cx="12" cy="12" r="9"/><path d="M9 12l2 2 4-4"/></svg>`,
    asset:    `<svg ${a}><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`,
    ci:       `<svg ${a}><circle cx="12" cy="5" r="2.4"/><circle cx="5" cy="19" r="2.4"/><circle cx="19" cy="19" r="2.4"/><path d="M12 7.4v3.6M12 11L6.6 16.8M12 11l5.4 5.8"/></svg>`,
    megaphone:`<svg ${a}><path d="M3 11v2a1 1 0 001 1h2l5 4V6L6 10H4a1 1 0 00-1 1z"/><path d="M16 9a4 4 0 010 6"/></svg>`,
    book:     `<svg ${a}><path d="M4 5a2 2 0 012-2h13v18H6a2 2 0 01-2-2z"/><path d="M9 7h6M9 11h6"/></svg>`,
    phone:    `<svg ${a}><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1 1 .3 1.8.6 2.7a2 2 0 01-.5 2.1L8.1 9.6a16 16 0 006 6l1.1-1.1a2 2 0 012.1-.5c.9.3 1.8.5 2.7.6a2 2 0 011.7 2z"/></svg>`,
    grid:     `<svg ${a}><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
    folder:   `<svg ${a}><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg>`,
    incident: `<svg ${a}><path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17h.01"/></svg>`,
    cart:     `<svg ${a}><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.4 12.2a2 2 0 002 1.6h8.6a2 2 0 002-1.6L22 7H6"/></svg>`,
    key:      `<svg ${a}><circle cx="7.5" cy="15.5" r="4"/><path d="M10.5 12.5L20 3l1.5 1.5L20 6l1.5 1.5L19 10l-1.5-1.5"/></svg>`,
    link:     `<svg ${a}><path d="M10 13a5 5 0 007.5.5l3-3A5 5 0 0013.5 3.5L12 5"/><path d="M14 11a5 5 0 00-7.5-.5l-3 3A5 5 0 0010.5 20.5L12 19"/></svg>`,
    hash:     `<svg ${a}><path d="M4 9h16M4 15h16M10 3L8 21M16 3l-2 18"/></svg>`,
    text:     `<svg ${a}><path d="M4 6h16M4 12h16M4 18h10"/></svg>`,
    image:    `<svg ${a}><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><path d="M21 15l-5-5-6 6-3-3-4 4"/></svg>`,
    card:     `<svg ${a}><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/></svg>`,
    table:    `<svg ${a}><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 10v10"/></svg>`,
    user:     `<svg ${a}><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20.5a7.5 7.5 0 0115 0"/></svg>`,

    /* Portal chrome — the real ServiceOps requester header, icon for icon. */
    collapse: `<svg ${a}><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/></svg>`,
    sparkle:  `<svg ${a}><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/></svg>`,
    plusSq:   `<svg ${a}><path d="M12 5v14M5 12h14"/></svg>`,
    fontA:    `<svg ${a}><path d="M4 19L9.5 5l5.5 14M6.6 14.5h5.8"/><path d="M16 19l2.6-7 2.6 7M17 16.6h3.2"/></svg>`,
    chat:     `<svg ${a}><path d="M21 11.5a8.4 8.4 0 01-9 8.4 9 9 0 01-3.9-.9L3 20.5l1.6-4.8A8.3 8.3 0 013.6 11 8.4 8.4 0 0112 2.6a8.4 8.4 0 019 8.9z"/></svg>`,
    bell:     `<svg ${a}><path d="M18 8A6 6 0 006 8c0 6-3 7-3 7h18s-3-1-3-7"/><path d="M13.7 21a2 2 0 01-3.4 0"/></svg>`,
    keyboard: `<svg ${a}><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/></svg>`,
    home:     `<svg ${a}><path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V20a1 1 0 001 1H10v-6h4v6h3.5a1 1 0 001-1V9.5"/></svg>`,
    info:     `<svg ${a}><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>`,
    swap:     `<svg ${a}><path d="M3 7h13l-3-3M21 17H8l3 3"/></svg>`,
    star:     `<svg ${a}><path d="M12 3l2.6 5.6 6.4.8-4.7 4.3 1.2 6.3L12 17l-5.5 3 1.2-6.3L3 9.4l6.4-.8L12 3z"/></svg>`,
    help:     `<svg ${a}><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 013.9-2c1.4.8 1.3 2.6.1 3.4-.8.5-1.5 1-1.5 2"/><circle cx="12" cy="17" r=".6" fill="currentColor"/></svg>`,
    upload:   `<svg ${a}><path d="M12 16V4M8 8l4-4 4 4"/><path d="M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3"/></svg>`,
    download: `<svg ${a}><path d="M12 4v12M8 12l4 4 4-4"/><path d="M4 17v2a1 1 0 001 1h14a1 1 0 001-1v-2"/></svg>`,
    mail:     `<svg ${a}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>`,
    ban:      `<svg ${a}><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg>`,
    calendar: `<svg ${a}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,
    checks:   `<svg ${a}><path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/></svg>`,
    bulb:     `<svg ${a}><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-3.5 10.9c.5.4.8 1 .9 1.6h5.2c.1-.6.4-1.2.9-1.6A6 6 0 0012 3z"/></svg>`,
  };
})();

/* The requester portal's own left rail — the eight destinations the live
   instance ships, in its order. Order and visibility are per portal and
   editable; `perm` is the flag that decides whether a destination exists at
   all, so the rail can never point somewhere the requester may not go. */
function pxRailDefaults() {
  return { items: [
    { id: 'rl1', label: 'Requests',        glyph: 'ticket',   route: '/support-portal/request',         perm: 'allowRequesterToCreateIncidents',      hidden: false },
    { id: 'rl2', label: 'Service Catalog', glyph: 'cart',     route: '/support-portal/request-service', perm: 'allowRequesterToAccessServiceRequest', hidden: false },
    { id: 'rl3', label: 'Changes',         glyph: 'swap',     route: '/support-portal/change',          perm: 'allowReqToAccessMyChanges',       hidden: false },
    { id: 'rl4', label: 'My CIs',          glyph: 'ci',       route: '/support-portal/ci',              perm: 'allowReqToAccessMyCi',                 hidden: false },
    { id: 'rl5', label: 'Projects',        glyph: 'calendar', route: '/support-portal/project',         perm: null,                                   hidden: false },
    { id: 'rl6', label: 'Knowledge',       glyph: 'bulb',     route: '/support-portal/knowledge',       perm: 'allowRequesterToAccessKB',             hidden: false },
    { id: 'rl7', label: 'My Approvals',    glyph: 'approve',  route: '/support-portal/my-approval',     perm: 'allowRequesterToAccessMyApprovals',    hidden: false },
    { id: 'rl8', label: 'My Tasks',        glyph: 'checks',   route: '/support-portal/my-tasks',        perm: null,                                   hidden: false },
  ] };
}

/* The navbar's right-hand action cluster — also per portal and reorderable,
   but only within the bar. */
function pxNavbarDefaults() {
  return { items: [
    /* The logo rides in the same strip as the actions, so it reorders with
       them. It is the one item that cannot be hidden — a portal without a
       logo slot has nothing to brand. */
    { id: 'logo', key: 'logo', label: 'Logo', glyph: 'image', fixedVisible: true, hidden: false },
    { id: 'nb1', key: 'askai',   label: 'Ask AI',        glyph: 'sparkle',  hidden: false },
    { id: 'nb2', key: 'create',  label: 'Create',        glyph: 'plusSq',   hidden: false },
    { id: 'nb3', key: 'text',    label: 'Text size',     glyph: 'fontA',    hidden: false },
    { id: 'nb4', key: 'chat',    label: 'Chat',          glyph: 'chat',     hidden: false },
    { id: 'nb5', key: 'bell',    label: 'Notifications', glyph: 'bell',     hidden: false },
    { id: 'nb6', key: 'keys',    label: 'Shortcuts',     glyph: 'keyboard', hidden: false },
    { id: 'nb7', key: 'home',    label: 'Home',          glyph: 'home',     hidden: false },
    { id: 'nb8', key: 'help',    label: 'Help',          glyph: 'info',     hidden: false },
    { id: 'nb9', key: 'profile', label: 'Profile',       glyph: 'user',     hidden: false },
  ] };
}

/* =========================================================== permissions === */
/* The real Support Portal Settings, in their real groups. These are GLOBAL —
   they apply to every portal — which is exactly why they do not live inside a
   portal. Flags marked `gates` decide whether a widget can be placed at all. */
/* Field names, labels and option sets are read from
   `support-portal-settings-form-fields.vue`. `mod` is the licence that has to
   be present for the group to render at all; `needs` is the parent flag that
   reveals a child; `resets` are the children forced off when a parent goes off.
   These are not 33 flat switches and rendering them as such would show admins
   controls that do nothing. */
const PX_PERMS = [
  { group: 'Request', mod: 'request', items: [
    { k: 'allowRequesterToCreateIncidents', l: 'Allow Requester to create Incident', v: true, resets: ['allowGuestToReportRequest'] },
    { k: 'allowGuestToReportRequest',       l: 'Allow Guest Requester to Report a Request', v: true, needs: 'allowRequesterToCreateIncidents' },
    { k: 'allowRequesterToCreateIncidentBehalfOfOtherRequester', l: 'Allow Requester to Create Incident On Behalf Of Other Requester', v: false },
    { k: 'allowRequestDueBy',       l: 'Allow Requester to View Request Due By', v: true },
    { k: 'allowRequesterToAccessSolution',  l: 'Allow Requester To Access Solution', v: true },
    { k: 'allowToCloseReq',    l: 'Allow Requester to Close Request', v: true },
    { k: 'allowRequesterToSubmitFeedback',  l: 'Allow Requester To Submit Feedback', v: true },
    { k: 'mandateCommentToReopenRequest',          l: 'Mandate comment to Reopen Request', v: false },
    { k: 'allowToReopenResolvedReq',  l: 'Allow Requester to Reopen Resolved Request', v: true,
      grace: { type: 'resolvedGraceTimeType', days: 'resolvedGraceTime' } },
    { k: 'allowToReopenClosedReq',    l: 'Allow Requester to Reopen Closed Request', v: false,
      grace: { type: 'closedGraceTimeType', days: 'closedGraceTime' } },
    { k: 'allowRequesterToViewAuditTrail', l: 'Allow Requester to access Audit Trail', v: false },
    { k: 'requestAccessScopes',             l: 'Requester Ticket Visibility', v: ['group_requests'], type: 'multi',
      options: [{ v: 'my_requests', l: 'My Requests' }, { v: 'group_requests', l: 'Group Requests' }] },
  ] },
  { group: 'Service Catalog', mod: 'catalog', items: [
    { k: 'allowRequesterToAccessServiceRequest', l: 'Allow Requester To Access Service Catalog', v: true, resets: ['allowGuestRequestersToRequestForService'] },
    { k: 'allowGuestRequestersToRequestForService', l: 'Allow Guest Requester to Request for Service', v: true, needs: 'allowRequesterToAccessServiceRequest' },
    { k: 'allowRequesterToCreateRequestBehalfOfOtherRequester', l: 'Allow Requester to Request Service On Behalf Of Other Requester', v: false },
  ] },
  { group: 'Change', mod: 'change', items: [
    { k: 'allowReqToAccessMyChanges', l: 'Allow Requester To Access My Changes', v: false },
  ] },
  { group: 'Asset', mod: 'asset', items: [
    { k: 'allowReqToAccessMyAsset',       l: 'Allow Requester to Access My Assets', v: true },
    { k: 'allowRequesterToViewBarcodeAndQRCode', l: 'Allow Requester To View Barcode / QR Code', v: false, needs: 'allowReqToAccessMyAsset' },
    { k: 'allowToLinkAsset',              l: 'Allow Requester to Link Asset', v: false, resets: ['allowToLinkOthersAsset', 'autoLinkRequesterAsset'] },
    { k: 'allowToLinkOthersAsset',        l: 'Allow Requester to link Asset of other Requester', v: false, needs: 'allowToLinkAsset' },
    { k: 'autoLinkRequesterAsset',        l: "Auto-Link Requester's Assets", v: true, needs: 'allowToLinkAsset' },
  ] },
  { group: 'CMDB', mod: 'cmdb', items: [
    { k: 'allowReqToAccessMyCi',          l: 'Allow Requester to Access My CI', v: true },
    { k: 'allowToLinkCi',                 l: 'Allow Requester to Link CI', v: false, resets: ['allowToLinkOthersCi', 'autoLinkRequesterCi'] },
    { k: 'allowToLinkOthersCi',           l: 'Allow Requester to link CI of other Requester', v: false, needs: 'allowToLinkCi' },
    { k: 'autoLinkRequesterCi',           l: "Auto-Link Requester's CI", v: false, needs: 'allowToLinkCi' },
  ] },
  { group: 'Knowledge', items: [
    { k: 'allowRequesterToAccessKB',      l: 'Allow Requester To Access Knowledge', v: true },
    { k: 'showRelatedKnowledge',        l: 'Show Suggested Knowledge while creating new Request', v: true },
  ] },
  { group: 'Approval', items: [
    { k: 'allowRequesterToAccessMyApprovals', l: 'Allow Requester To Access My Approvals', v: true },
    { k: 'allowRequesterToAccestTicketApprovalTab',              l: "Show 'Approvals' tab (in Request Detailed View) in Support Portal", v: true },
  ] },
  /* Digital Signature is deliberately absent. The analysis doc lists a
     "Show 'Signature' tab" switch, but there is no signature field anywhere in
     `support-portal-settings-form-fields.vue` — so it is either a newer build
     or a doc error. Unverified means not shipped. */
  { group: 'User', items: [
    { k: 'allowSelfRegistration',         l: 'Allow Self Registration', v: true },
    { k: 'selfRegistrationType',          l: 'Registration Type', v: 'allow_everyone', type: 'radio', needs: 'allowSelfRegistration',
      options: [{ v: 'allow_everyone', l: 'Allow everyone' }, { v: 'set_of_domain', l: 'Set of Domains' }] },
    { k: 'domains',                       l: 'Domains', v: [], type: 'tags', needs: 'allowSelfRegistration',
      showWhen: p => p.selfRegistrationType === 'set_of_domain' },
  ] },
];

/* Which modules this instance is licensed for. A group whose module is absent
   never renders — the same rule the shipping form applies. */
const PX_MODULES = { request: true, catalog: true, change: true, asset: true, cmdb: true, task: true, project: true };

/* Some destinations need a licence as well as a module — the rail gates
   My Tasks and Projects on `hasProjectRequesterLicense`, not on a permission
   flag. A widget that needs one says so rather than pretending it is a
   permission the admin can just switch on. */
const PX_LICENCES = { projectRequester: { on: true, label: 'Project Requester licence' } };

function pxSeedPerms() {
  const o = {};
  PX_PERMS.forEach(g => g.items.forEach(i => {
    o[i.k] = Array.isArray(i.v) ? i.v.slice() : i.v;
    if (i.grace) { o[i.grace.type] = 'unlimited'; o[i.grace.days] = 30; }
  }));
  return o;
}

/* A flag is only editable when its licence is present, its parent is on, and
   any extra condition holds. Anything else is shown disabled with the reason,
   never silently dropped. */
function pxPermState(item, group, perms, modules) {
  if (group.mod && !modules[group.mod]) return { visible: false };
  if (item.needs && !perms[item.needs]) return { visible: true, enabled: false, why: 'needs' };
  if (item.showWhen && !item.showWhen(perms)) return { visible: false };
  return { visible: true, enabled: true };
}

/* Turning a parent off forces its children off — the shipping form's
   `handle…Change` behaviour. Without it the stored config drifts from what
   the portal actually does. */
function pxApplyResets(k, perms) {
  const changed = [];
  PX_PERMS.forEach(g => g.items.forEach(i => {
    if (i.k === k && i.resets && !perms[k]) {
      i.resets.forEach(c => { if (perms[c]) { perms[c] = false; changed.push(c); } });
    }
  }));
  return changed;
}
/* Reverse lookup so a locked widget can name the setting it needs. */
const PX_PERM_LABEL = {};
PX_PERMS.forEach(g => g.items.forEach(i => { PX_PERM_LABEL[i.k] = { label: i.l, group: g.group }; }));

/* ============================================================== widgets === */
/* Every entry maps to something ServiceOps actually renders today. `perm` is
   the global setting it depends on; `once` marks a widget that only makes
   sense a single time on a page. */
/* The rule for "Live data": it is in this list only if `landing.vue` actually
   renders it on the portal home page today. Not "the API could return it", not
   "the rail links to it", not "a competitor has one" — rendered, now.

   That rule removed five entries an earlier review talked me into adding:
   My Changes, My Tasks, Most Helpful, Top Searched Terms and Knowledge by
   Folder are all real *pages* in the portal, but none of them is a home-page
   card. Service Categories was worse — it was never anything, just the
   `serviceCategoryName()` helper that prints the subtitle under a featured
   service. Shipping a palette entry for it would promise a widget that has no
   renderer behind it.

   Authored content (Text, Image, Card, Table, FAQ) is a different thing and
   lives under Content, where nothing is claimed about a data source. */
const PX_WIDGETS = [
  { g: 'Live data', items: [
    /* My Open Requests is gated by the request MODULE, not by "allow create
       incident" — landing.vue:197 uses `hasRequestModule`. Gating it on the
       create flag would lock the list when an admin only meant to stop new
       tickets. */
    { t: 'my_requests',       l: 'My Open Requests',    icon: 'ticket',    mod: 'request',            once: true },
    { t: 'pending_approvals', l: 'Pending Approvals',   icon: 'approve',   perm: 'allowRequesterToAccessMyApprovals', once: true },
    { t: 'my_assets',         l: 'My Assets',           icon: 'asset',     perm: 'allowReqToAccessMyAsset', once: true },
    { t: 'my_cis',            l: 'My CIs',              icon: 'ci',        perm: 'allowReqToAccessMyCi', once: true },
    { t: 'announcements',     l: 'Announcements',       icon: 'megaphone', perm: null,               once: true },
    { t: 'most_read',         l: 'Most Read Knowledge', icon: 'book',      perm: 'allowRequesterToAccessKB', once: true },
    { t: 'contact_us',        l: 'Contact Us',          icon: 'phone',     perm: null,               once: true },
    /* `favoriteServiceCalatog` (sic), landing.vue:155 — the requester's
       favourites, not a browse-all grid. */
    { t: 'featured_services', l: 'Featured Services',   icon: 'grid',      perm: 'allowRequesterToAccessServiceRequest', mod: 'catalog', once: true },
    /* FeedbackCard, landing.vue:246. Missing from earlier drafts of this
       palette even though the portal has always rendered it. */
    { t: 'feedback',          l: 'Feedback',            icon: 'star',      perm: 'allowRequesterToSubmitFeedback', once: true },
  ] },
  { g: 'Actions', items: [
    { t: 'act_incident',      l: 'New Incident',        icon: 'incident',  perm: 'allowRequesterToCreateIncidents', once: true },
    { t: 'act_service',       l: 'Request Service',     icon: 'cart',      perm: 'allowRequesterToAccessServiceRequest', once: true },
    /* AD Self Service is driven by `selfServiceSetting`, which is read from
       the portal config but has no writable admin control in ServiceOps. It is
       therefore never locked here — flagged in the known gaps instead. */
    { t: 'act_ad',            l: 'AD Self Service',     icon: 'key',       perm: null,               once: true },
    { t: 'act_knowledge',     l: 'Knowledge',           icon: 'book',      perm: 'allowRequesterToAccessKB', once: true },
    /* Quick Link and Icon Action were proposed as separate widgets. They are
       Button/Link with a different style and the label suppressed — three
       near-identical types would be a worse palette, so they are styles here. */
    { t: 'button',            l: 'Button / Link',       icon: 'link',      perm: null },
    { t: 'count_tile',        l: 'Count tile',          icon: 'hash',      perm: null },
  ] },
  { g: 'Content', items: [
    { t: 'text',              l: 'Text',                icon: 'text',      perm: null },
    { t: 'image',             l: 'Image',               icon: 'image',     perm: null },
    { t: 'card',              l: 'Card',                icon: 'card',      perm: null },
    /* FAQ is authored, not fetched. ServiceOps has no FAQ entity — the pill on
       a live article is `kb.folderName` — so a widget that promised to pull
       "the FAQs" would have nothing to pull. What an admin actually wants here
       is to write the six questions the service desk answers every week, so
       that is what this is: an authored accordion. Knowledge articles remain
       the place for anything that needs versioning or approval. */
    { t: 'faq',               l: 'FAQ',                 icon: 'help',      perm: null },
    /* Named "static" on purpose: in a palette that also holds My Open
       Requests, a bare "Table" reads as something that binds to data. */
    { t: 'table',             l: 'Table (static)',      icon: 'table',     perm: null },
  ] },
];
const PX_W = {};
PX_WIDGETS.forEach(g => g.items.forEach(i => { PX_W[i.t] = Object.assign({ group: g.g }, i); }));

/* Default content settings per widget type. Only ever WHAT it shows — never
   where it sits or how big it is; that lives on the canvas. */
function pxWidgetDefaults(type) {
  switch (type) {
    case 'my_requests':       return { title: 'My Open Requests', count: 5, statuses: ['Open', 'In Progress', 'Pending'], showStatus: true, showDate: true };
    case 'pending_approvals': return { title: 'Pending Approvals', count: 3, showRequester: true, showDate: true };
    case 'my_assets':         return { title: 'My Assets', count: 5, showType: true };
    case 'my_cis':            return { title: 'My CIs', count: 5, showType: true };
    case 'announcements':     return { title: 'Announcements', count: 3, showDate: true };
    case 'most_read':         return { title: 'Most Read', count: 3, showCategory: true, showDate: true };
    case 'contact_us':        return { title: 'Contact Us', showEmail: true, showPhone: true };
    case 'featured_services': return { title: 'Featured Services', count: 6, columns: 3, showIcon: true, showDesc: false };
    case 'feedback':          return { title: 'How are we doing?', prompt: 'Rate your last resolved request',
                                       scale: 'stars', askFollowUp: false, askWhen: 'always',
                                       questions: [
                                         { id: 'fq1', q: 'What could we have done better?', type: 'text', required: false },
                                       ] };
    case 'act_incident':      return { title: 'New Incident', sub: 'Report an issue you are facing' };
    case 'act_service':       return { title: 'Request Service', sub: 'Browse the service catalog' };
    case 'act_ad':            return { title: 'AD Self Service', sub: 'Reset your domain password' };
    case 'act_knowledge':     return { title: 'Knowledge', sub: 'Search help articles' };
    /* Seeded with real service-desk questions rather than "Question 1", so the
       widget reads as something on the day it is dropped and an admin edits
       rather than starts from a blank. */
    case 'faq':               return { title: 'Frequently asked questions', openFirst: true, allowMultiOpen: false,
                                       items: [
                                         { id: 'q1', q: 'How do I reset my password?',
                                           a: 'Use AD Self Service on the portal home. If your account is locked, raise an incident and the service desk will unlock it.' },
                                         { id: 'q2', q: 'How long until someone picks up my ticket?',
                                           a: 'A P3 request is picked up within 30 minutes during business hours. P1 and P2 are picked up immediately.' },
                                         { id: 'q3', q: 'How do I request new software?',
                                           a: 'Raise it from the Service Catalog. Anything over the licence threshold goes to your line manager for approval first.' },
                                       ] };
    case 'table':             return { title: '', headerRow: true, striped: false, bordered: true, widths: null,
                                       rows: [['Tier', 'Contact', 'Response'],
                                              ['L1 · Service Desk', 'servicedesk@acme.com', '30 min'],
                                              ['L2 · Infrastructure', 'infra@acme.com', '2 hrs']] };
    case 'button':            return { label: 'Contact the service desk', style: 'primary', icon: '', iconSrc: '', action: 'url', url: 'https://',
                                       fileName: '', fileSrc: '', page: 'my_requests', email: '', phone: '', newTab: true };
    case 'count_tile':        return { label: 'Open requests', source: 'my_requests', icon: 'ticket' };
    case 'text':              return { html: 'Double-click to edit this text.', font: 'inherit', size: 100 };
    case 'image':             return { src: '', alt: '', caption: '' };
    /* A card is a container: it holds child blocks rather than one fixed
       title/body pair, so an admin can put a heading, a line of copy, an image
       and a button inside one bordered box. */
    case 'card':              return { template: 'left', title: 'Custom card', body: 'Add card description',
                                       image: '', imageShape: 'circle', link: '', newTab: true,
                                       bg: { fill: 'none', color: '#ffffff', image: '', overlay: 0 },
                                       border: 'line', pad: 16, children: [] };
    default:                  return {};
  }
}

/* ============================================================== theme ===== */
/* The 17 controls in their three shipped groups, with the real light and dark
   defaults read off the running instance (analysis doc 02, §2.2). */
const PX_THEME = [
  { group: 'Primary', items: [
    { k: 'primary',      l: 'Primary Color',        light: '#07101f', dark: '#e3e8f2' },
    { k: 'primaryAlt',   l: 'Primary Alt Color',    light: '#1d2a3e', dark: '#cad3e2' },
    { k: 'pageText',     l: 'Page Text Color',      light: '#1d2a3e', dark: '#cad3e2' },
    { k: 'pageBg',       l: 'Page Background Color', light: '#ffffff', dark: '#07101f' },
  ] },
  { group: 'Secondary', items: [
    { k: 'green',        l: 'Secondary Green',      light: '#14b053', dark: '#36d576' },
    { k: 'yellow',       l: 'Secondary Yellow',     light: '#e8b407', dark: '#fad100' },
    { k: 'orange',       l: 'Secondary Orange',     light: '#f47c22', dark: '#fa9950' },
    { k: 'red',          l: 'Secondary Red',        light: '#ec5b5b', dark: '#ec5b5b' },
    { k: 'redDark',      l: 'Secondary Red Dark',   light: '#c84235', dark: '#c84235' },
    { k: 'redLight',     l: 'Secondary Red Light',  light: '#f17a73', dark: '#f17a73' },
  ] },
  { group: 'Neutral', items: [
    { k: 'nDarkest',     l: 'Neutral Darkest',      light: '#000000', dark: '#000000' },
    { k: 'nDarker',      l: 'Neutral Darker',       light: '#172336', dark: '#172336' },
    { k: 'nDark',        l: 'Neutral Dark',         light: '#2b394f', dark: '#172336' },
    { k: 'nRegular',     l: 'Neutral Regular',      light: '#7186a8', dark: '#6a7fa0' },
    { k: 'nLight',       l: 'Neutral Light',        light: '#6a7fa0', dark: '#8e9fbc' },
    { k: 'nLighter',     l: 'Neutral Lighter',      light: '#e3e8f2', dark: '#1d2a3e' },
    { k: 'nLightest',    l: 'Neutral Lightest',     light: '#ecf1f9', dark: '#172336' },
  ] },
];
const PX_THEME_PRESETS = [
  { k: 'default', l: 'Default',       swatch: '#07101f' },
  { k: 'blue',    l: 'Blue Magenta',  swatch: '#69568C' },
  { k: 'green',   l: 'Green',         swatch: '#609E55' },
  { k: 'red',     l: 'Red',           swatch: '#D20C40' },
  { k: 'orange',  l: 'Orange',        swatch: '#F37123' },
];
/* ---------------------------------------------------------------- fonts ---
   Where a font control belongs, and why it is here and not anywhere else:

   - Not per widget. A typeface is a brand decision for the whole portal. A
     per-widget font picker lets an admin build a page in six typefaces, and
     every page built that way looks broken. The canvas rule holds: the panel
     says WHAT a widget shows, and a font is not content.
   - Not per section either, for the same reason one notch up.
   - Theme is the right home. Theme already owns the portal's 17 colours across
     light and dark; type is the other half of the same decision, and an admin
     who is picking brand colours is in exactly the right frame of mind.

   The stacks are deliberately system fonts. ServiceOps ships on-premises into
   networks with no outbound internet, so a Google Fonts picker would render as
   the fallback on precisely the customers most likely to want branding — a
   control that silently does nothing. Every stack below resolves locally on
   Windows, macOS and Linux. An admin who truly needs a licensed corporate
   typeface installs it on the client estate and picks Custom. */
const PX_FONTS = [
  { k: 'system', l: 'System default',
    stack: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`,
    note: 'Matches whatever the requester\'s device already uses.' },
  { k: 'inter',  l: 'Inter / Segoe',
    stack: `Inter, 'Segoe UI', Roboto, system-ui, sans-serif`,
    note: 'Neutral and dense. Closest to the ServiceOps technician console.' },
  { k: 'humanist', l: 'Humanist sans',
    stack: `'Trebuchet MS', 'Lucida Grande', 'Lucida Sans Unicode', sans-serif`,
    note: 'Softer and rounder. Reads as friendlier on a requester portal.' },
  { k: 'serif',  l: 'Serif',
    stack: `Georgia, Cambria, 'Times New Roman', serif`,
    note: 'Formal. Suits public policy or compliance portals.' },
  { k: 'mono',   l: 'Monospace',
    stack: `'IBM Plex Mono', 'Cascadia Mono', Consolas, monospace`,
    note: 'Only sensible for engineering-facing portals.' },
  { k: 'custom', l: 'Custom',
    stack: '', note: 'A font installed on your users\' machines. Falls back to the system stack anywhere it is missing.' },
];

/* Single quotes throughout, never double: these stacks are written into a
   `style="…"` attribute, and one double quote inside closes the attribute and
   silently drops the whole declaration. */
/* ------------------------------------------------------------ KPI sources ---
   What a count tile is allowed to count. The test is different from the one for
   Live-data cards: a card has to be something `landing.vue` renders, but a count
   only needs an endpoint that returns a total the portal already calls. Each
   entry below is a real API, cited.

   `statuses` marks the two that genuinely support a status filter —
   `my-open-requests.vue:73` builds `{operator:'in', paramName:'statusId'}` and
   posts it as a qualification, so filtering is the product's own mechanism, not
   something invented here. Approvals, assets and CIs have no such filter, and
   offering an inert one would be a lie. */
const PX_KPI = [
  { k: 'my_requests', l: 'My requests',
    api: '/cportal/myRequest/search/byqual', mod: 'request',
    statuses: ['Open', 'In Progress', 'Pending', 'Resolved', 'Closed'], icon: 'ticket' },
  { k: 'my_changes', l: 'My changes',
    api: '/cportal/myChanges/search/byqual', mod: 'change', perm: 'allowReqToAccessMyChanges',
    statuses: ['Open', 'Awaiting Approval', 'In Progress', 'Completed', 'Cancelled'], icon: 'swap' },
  { k: 'pending_approvals', l: 'Approvals waiting on me',
    api: 'getMyApprovalsApi(true, …)', perm: 'allowRequesterToAccessMyApprovals', icon: 'approve' },
  { k: 'my_assets', l: 'My assets',
    api: 'getMyAssetApi(asset)', perm: 'allowReqToAccessMyAsset', icon: 'asset' },
  { k: 'my_cis', l: 'My CIs',
    api: 'getMyAssetApi(CMDB)', perm: 'allowReqToAccessMyCi', mod: 'cmdb', icon: 'ci' },
  /* Already a count endpoint rather than a list — nothing to filter. */
  { k: 'pending_feedback', l: 'Feedback you owe us',
    api: '/request/pendingfeedbackcount', perm: 'allowRequesterToSubmitFeedback', icon: 'star' },
];
const PX_KPI_BY = {};
PX_KPI.forEach(k => { PX_KPI_BY[k.k] = k; });

function pxFontStack(theme) {
  const f = PX_FONTS.find(x => x.k === (theme && theme.fontFamily)) || PX_FONTS[0];
  if (f.k === 'custom') {
    const name = (theme.fontCustom || '').trim().replace(/["'\\]/g, '');
    return (name ? `'${name}', ` : '') + PX_FONTS[0].stack;
  }
  return f.stack;
}

function pxSeedTheme() {
  const t = { light: {}, dark: {} };
  PX_THEME.forEach(g => g.items.forEach(i => { t.light[i.k] = i.light; t.dark[i.k] = i.dark; }));
  /* Type sits alongside colour rather than inside light/dark: a portal does not
     change typeface when the requester flips to dark mode. */
  t.fontFamily = 'system';
  t.fontCustom = '';
  t.fontScale  = 100;      // percent; 90–115 keeps the layout intact
  return t;
}

/* ======================================================= static pages ===== */
/* The ten page types from `static-page-script.js` (`formValidationMap`), with
   the required element ids each one enforces. `preAuth` marks the pages that
   render before a session exists — those are the ones that need a hostname to
   resolve a portal at all. */
const PX_STATIC_PAGES = [
  { k: 'page_login', l: 'Login', preAuth: true,
    ids: ['custom_form', 'submit_btn', 'password', 'api_error_message', 'forgot_password_page_link'],
    html: `<form id="custom_form">\n  <input id="username" name="username" type="text" />\n  <input id="password" name="password" type="password" />\n  <div id="api_error_message"></div>\n  <a id="forgot_password_page_link">Forgot password?</a>\n  <button id="submit_btn" type="submit">Sign in</button>\n</form>` },
  { k: 'page_forgot_password', l: 'Forgot Password', preAuth: true,
    ids: ['custom_form', 'submit_btn', 'api_error_message', 'login_page_link'],
    html: `<form id="custom_form">\n  <input id="email" name="email" type="email" />\n  <div id="api_error_message"></div>\n  <a id="login_page_link">Back to sign in</a>\n  <button id="submit_btn" type="submit">Send reset link</button>\n</form>` },
  { k: 'page_reset_password', l: 'Reset Password', preAuth: true,
    ids: ['custom_form', 'submit_btn', 'password', 'confirm_password'],
    html: `<form id="custom_form">\n  <input id="password" name="password" type="password" />\n  <input id="confirm_password" name="confirm_password" type="password" />\n  <button id="submit_btn" type="submit">Set password</button>\n</form>` },
  { k: 'page_otp', l: 'OTP', preAuth: true,
    ids: ['custom_form', 'submit_btn', 'api_error_message'],
    html: `<form id="custom_form">\n  <input id="otp" name="otp" type="text" />\n  <div id="api_error_message"></div>\n  <button id="submit_btn" type="submit">Verify</button>\n</form>` },
  { k: 'page_mfa', l: '2FA / MFA Authenticator', preAuth: true,
    ids: ['custom_form', 'submit_btn', 'recovery_code_link', 'reset_mfa_by_email_link'],
    html: `<form id="custom_form">\n  <input id="code" name="code" type="text" />\n  <a id="recovery_code_link">Use a recovery code</a>\n  <a id="reset_mfa_by_email_link">Reset by email</a>\n  <button id="submit_btn" type="submit">Verify</button>\n</form>` },
  { k: 'page_requester_reset_password', l: 'Requester Reset Password', preAuth: true,
    ids: ['custom_form', 'submit_btn', 'password', 'confirm_password'],
    html: `<form id="custom_form">\n  <input id="password" name="password" type="password" />\n  <input id="confirm_password" name="confirm_password" type="password" />\n  <button id="submit_btn" type="submit">Set password</button>\n</form>` },
  { k: 'page_requester_self_register', l: 'Requester Self Registration', preAuth: true,
    ids: ['custom_form', 'submit_btn', 'api_error_message', 'login_page_link'],
    html: `<form id="custom_form">\n  <input id="email" name="email" type="email" />\n  <div id="api_error_message"></div>\n  <a id="login_page_link">Already registered?</a>\n  <button id="submit_btn" type="submit">Register</button>\n</form>` },
  { k: 'page_200', l: 'Success', preAuth: false, ids: ['go_to_home'],
    html: `<div class="page">\n  <h1>Done</h1>\n  <a id="go_to_home">Back to the portal</a>\n</div>` },
  { k: 'page_404', l: 'Page Not Found', preAuth: false, ids: ['go_to_home'],
    html: `<div class="page">\n  <h1>We can't find that page</h1>\n  <a id="go_to_home">Back to the portal</a>\n</div>` },
  { k: 'page_500', l: 'Error', preAuth: false, ids: ['go_to_home'],
    html: `<div class="page">\n  <h1>Something went wrong</h1>\n  <a id="go_to_home">Back to the portal</a>\n</div>` },
];

/* ====================================================== sample portal data === */
/* Straight from the live instance — ITSM records only. */
const PX_MOCK = {
  requests: [
    { id: 'INC-187', title: 'Outlook not syncing on my laptop',    date: '12 Aug 2026', status: 'Open' },
    { id: 'INC-178', title: 'Request for additional monitor',       date: '11 Aug 2026', status: 'In Progress' },
    { id: 'INC-170', title: 'VPN disconnects every few minutes',    date: '09 Aug 2026', status: 'Pending' },
    { id: 'INC-152', title: 'Printer on 3rd floor is offline',      date: '05 Aug 2026', status: 'Open' },
    { id: 'INC-134', title: 'Access to shared HR drive',            date: '02 Aug 2026', status: 'In Progress' },
  ],
  requestsTotal: 15,
  approvals: [
    { id: 'AST-13',  title: 'Laptop assignment — Dell Latitude 5440', date: '12 Aug 2026', by: 'Rahul Shah' },
    { id: 'INC-173', title: 'Software install — Adobe Acrobat Pro',   date: '10 Aug 2026', by: 'Priya Nair' },
    { id: 'INC-169', title: 'Elevated access to Finance folder',      date: '08 Aug 2026', by: 'Rahul Shah' },
  ],
  approvalsTotal: 12,
  assets: [
    { id: 'AST-3', name: 'Dell Latitude 5440', type: 'Laptop' },
    { id: 'AST-1', name: 'Dell UltraSharp U2723QE', type: 'Monitor' },
  ],
  assetsTotal: 2,
  cis: [],
  cisTotal: 0,
  announcements: [
    { title: 'Planned network maintenance — Sat 16 Aug, 02:00–05:00', date: '11 Aug 2026' },
    { title: 'New VPN client rollout begins next week',               date: '08 Aug 2026' },
    { title: 'Service desk hours extended to 20:00 IST',              date: '04 Aug 2026' },
  ],
  knowledge: [
    { id: 'KB-4', title: 'How to Reset Your Password',    cat: 'Accounts', date: '01 Aug 2026' },
    { id: 'KB-1', title: 'Connecting to Company VPN',     cat: 'Network',  date: '28 Jul 2026' },
    { id: 'KB-3', title: 'Navigating the Support Portal', cat: 'Getting Started', date: '24 Jul 2026' },
  ],
  services: [
    { name: 'New Laptop Request',      cat: 'Hardware', desc: 'Request a replacement or additional laptop' },
    { name: 'Software Installation',   cat: 'Software', desc: 'Install approved software on your device' },
    { name: 'VPN Access',              cat: 'Network',  desc: 'Remote access to the corporate network' },
    { name: 'New Employee Onboarding', cat: 'HR',       desc: 'Kick off the joiner checklist' },
    { name: 'Mailbox Quota Increase',  cat: 'Software', desc: 'Raise your Exchange mailbox limit' },
    { name: 'Conference Room Setup',   cat: 'Facilities', desc: 'AV setup for a meeting room' },
  ],
  categories: [
    { name: 'Hardware', n: 12 }, { name: 'Software', n: 18 }, { name: 'Network', n: 7 },
    { name: 'Accounts & Access', n: 9 }, { name: 'HR Services', n: 11 }, { name: 'Facilities', n: 5 },
  ],
  contact: { email: 'servicedesk@acme.com', phone: '+91 79 4040 0000', hours: 'Mon–Fri, 09:00–20:00 IST' },
};

/* ---------------------------------------------------------- banner art --- */
/* `avg` is the average luminance colour of the artwork. The contrast readout
   blends it with the overlay to judge the heading against what is really
   behind it — the whole point of the guard. */
const PX_BANNERS = {
  network: { label: 'Network (default)', avg: '#101c2b',
    css: "url('data:image/svg+xml;utf8," + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="420"><rect width="1200" height="420" fill="#0d1826"/><g stroke="#1d3450" fill="none" stroke-width="1"><path d="M120 300L300 140 520 250 760 120 980 260"/><path d="M60 160L300 140 340 330 600 300 760 120"/><path d="M520 250L600 300 900 350 980 260 1140 180"/></g><g fill="#132539" stroke="#24425f" stroke-width="1.3"><circle cx="300" cy="140" r="32"/><circle cx="520" cy="250" r="24"/><circle cx="760" cy="120" r="28"/><circle cx="120" cy="300" r="20"/><circle cx="980" cy="260" r="22"/><circle cx="600" cy="300" r="40"/></g></svg>`) + "')" },
  office:  { label: 'Office', avg: '#25313d',
    css: 'linear-gradient(120deg,#1b2735 0%,#2c3e50 60%,#22303c 100%)' },
  brand:   { label: 'Brand gradient', avg: '#1a6fa8',
    css: 'linear-gradient(120deg,#009ddc 0%,#3279be 100%)' },
  light:   { label: 'Light wash', avg: '#dbe6f0',
    css: 'linear-gradient(120deg,#eef4fa 0%,#d6e4f0 100%)' },
  none:    { label: 'No image (solid colour)', avg: null, css: '' },
};

/* ------------------------------------------------------------ contrast --- */
function pxHexToRgb(h) {
  const s = String(h || '').replace('#', '');
  if (s.length !== 6) return null;
  return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)];
}
function pxLum(rgb) {
  const f = rgb.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
  return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2];
}
/* The colour actually behind the heading. A section that has pushed its
   background to the page is transparent, so the page's background is what the
   heading really sits on — the guard has to judge against that or it lies. */
function pxResolveBg(section, layout) {
  const own = section && section.background;
  if (own && own.fill !== 'none' && own.scope !== 'page') return own;
  const page = layout && layout.pageBg;
  if (page && page.fill !== 'none') return page;
  return own || pxBg();
}
function pxBgBackdrop(bg) {
  const art = PX_BANNERS[bg.image] || PX_BANNERS.none;
  const base = pxHexToRgb(bg.fill === 'image' ? (art.avg || bg.color) : bg.color) || [255, 255, 255];
  const a = Math.max(0, Math.min(100, Number(bg.overlay || 0))) / 100;
  return base.map(c => Math.round(c * (1 - a)));
}
function pxContrast(fgHex, section, layout) {
  const fg = pxHexToRgb(fgHex);
  if (!fg) return null;
  const bg = pxBgBackdrop(pxResolveBg(section, layout));
  const l1 = pxLum(fg), l2 = pxLum(bg);
  const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  return Math.round(ratio * 10) / 10;
}
/* Given the backdrop, the readable heading colour — used by the one-click fix. */
function pxBestHeading(section, layout) {
  const bg = pxBgBackdrop(pxResolveBg(section, layout));
  return pxLum(bg) > 0.35 ? '#12344d' : '#ffffff';
}

/* ============================================================== layout ==== */
let PX_UID = 0;
function pxId(p) { return `${p}${++PX_UID}`; }

function pxBlock(type, cfg) {
  return { id: pxId('b'), type, w: 100, h: null, align: 'left', cfg: Object.assign(pxWidgetDefaults(type), cfg || {}) };
}
function pxCol(w, blocks) { return { id: pxId('c'), w, blocks: blocks || [] }; }

/* A background is the same shape everywhere it appears — on a section, and on
   the page behind them all. `scope` is what the admin picks: keep it to this
   section, or push it behind the whole page. One client wants their company
   artwork across the entire portal, not just the banner band. */
function pxBg(over) {
  return Object.assign({ fill: 'none', color: '#ffffff', image: 'none', overlay: 0, scope: 'section' }, over || {});
}

function pxSection(name, cols, over) {
  return Object.assign({
    id: pxId('s'), kind: 'blocks', name,
    background: pxBg(), padTop: 28, padBottom: 28, cols: cols || [],
  }, over || {});
}

/* The banner is a section like any other, so it can be selected, moved and
   given a background with the same controls. Only its contents are special. */
function pxHeroSection(over) {
  return Object.assign({
    id: pxId('s'), kind: 'hero', name: 'Banner',
    background: pxBg({ fill: 'image', image: 'network', color: '#0d1826', overlay: 0 }),
    padTop: 0, padBottom: 0, cols: [],
    hero: pxSeedHero(),
  }, over || {});
}

/* The hero, seeded deliberately broken: a dark heading on dark artwork with no
   overlay. This is the live client ticket, reproduced so the contrast guard
   has something real to catch on first load. */
/* Portal search is knowledge-only. `landing.vue:416` runs `searchKb()`, which
   pushes the all-articles route — there is no cross-entity portal search in
   the product, so a scope picker would be inventing capability. The request
   and task lists have their own in-page filters, which is a different thing. */
function pxSeedHero() {
  return {
    heading: 'Welcome to Support Portal',
    sub: 'Search our support center knowledge base',
    searchSuggestions: true,
    /* Knowledge is the honest default: it is what the portal search bar does
       today. `all` is offered because it is where this is going, and the panel
       says plainly that it needs a back-end change first. */
    searchScope: 'knowledge',
    headingColor: '#12344d',      // dark navy — unreadable on the dark banner
    fullBleed: false,             // the second live ticket
    height: 260,
    showSearch: true,
    searchPlaceholder: 'How can we help you?',
  };
}

/* The layout ServiceOps ships today, rebuilt as sections. Reset returns here,
   so an existing customer sees nothing change until they choose to. */
function pxDefaultLayout() {
  return {
    pageBg: pxBg({ fill: 'color', color: '#eef2f6' }),
    sections: [
      pxHeroSection(),
      pxSection('Quick actions', [
        pxCol(25, [pxBlock('act_incident')]),
        pxCol(25, [pxBlock('act_service')]),
        pxCol(25, [pxBlock('act_ad')]),
        pxCol(25, [pxBlock('act_knowledge')]),
      ], { padTop: 24, padBottom: 8 }),
      pxSection('Main', [
        pxCol(70, [
          pxBlock('my_requests'),
          pxBlock('pending_approvals'),
          pxBlock('my_assets'),
          pxBlock('my_cis'),
        ]),
        pxCol(30, [
          pxBlock('announcements'),
          pxBlock('most_read'),
          pxBlock('contact_us'),
        ]),
      ], { padTop: 8, padBottom: 32 }),
    ],
  };
}

/* ------------------------------------------------------------- portals --- */
/* Appearance is per portal. Anything left as `null` inherits the global
   default — the link is never severed, so reverting always works. */
/* A new portal inherits everything — every field starts null so the admin sees
   the global default and chooses, per field, whether to depart from it. */
function pxAppearanceDefaults() {
  return {
    logo: null, darkLogo: null, favicon: null, logoLinkUrl: null,
    helpEnabled: true, helpIcon: null, helpType: 'url', helpUrl: null,
  };
}
/* Per-portal settings. `perms: null` means this portal inherits the default
   portal's access rules; a group is overridden by copying it in. There is no
   Language field — ServiceOps portals do not have one. */
function pxPortalSettings() {
  return {
    title: null, guestLanding: 'home',
    supportEmail: null, supportPhone: null,
    ssoConfigId: null, enforceSsoLoginOnly: false,
    perms: null, permOverrides: {},
  };
}
const PX_SSO = [
  { v: '', l: 'None — use ServiceOps login' },
  { v: 'okta', l: 'Okta (SAML)' },
  { v: 'azure', l: 'Microsoft Entra ID (SAML)' },
  { v: 'google', l: 'Google Workspace (OAuth)' },
];

/* A single-company instance has exactly one portal. Turning multi-company on
   reveals Create portal; the extra seeds below are only there so the MSP path
   can be demonstrated without inventing data on the fly. */
function pxSeedPortals(msp) {
  const all = [
    {
      id: 'p-default', name: 'Acme Support', company: 'Acme Corporation',
      url: 'https://support.acme.com', isDefault: true, enabled: true, ownHostname: true,
      status: { state: 'published', by: 'Juli Gopani', at: '2 days ago' },
      appearance: pxAppearanceDefaults(),
      settings: pxPortalSettings(),
      layout: pxDefaultLayout(),
      theme: pxSeedTheme(),
      rail: pxRailDefaults(),
      navbar: pxNavbarDefaults(),
      draft: null,
    },
    {
      id: 'p-hr', name: 'HR Services', company: 'Acme Corporation',
      url: 'https://hr.acme.com', isDefault: false, enabled: true, ownHostname: false,
      status: { state: 'draft', by: null, at: null },
      appearance: pxAppearanceDefaults(),
      settings: pxPortalSettings(),
      layout: pxDefaultLayout(),
      theme: pxSeedTheme(),
      rail: pxRailDefaults(),
      navbar: pxNavbarDefaults(),
      draft: null,
    },
    {
      id: 'p-north', name: 'Northwind IT', company: 'Northwind Traders',
      url: 'https://support.northwind.com', isDefault: false, enabled: false, ownHostname: true,
      status: { state: 'published', by: 'Rahul Shah', at: '3 weeks ago' },
      appearance: pxAppearanceDefaults(),
      settings: pxPortalSettings(),
      layout: pxDefaultLayout(),
      theme: pxSeedTheme(),
      rail: pxRailDefaults(),
      navbar: pxNavbarDefaults(),
      draft: null,
    },
  ];
  return msp ? all : all.slice(0, 1);
}

function pxSeedState() {
  return {
    /* One portal by default, as a single-company instance really is. The list
       still exists as a breadcrumb target so the route never changes meaning
       and the multi-company feature stays discoverable. */
    msp: false,
    modules: Object.assign({}, PX_MODULES),
    perms: pxSeedPerms(),         // the default portal's set — the template
    globalAppearance: {
      logo: null, favicon: null, logoLinkUrl: 'https://acme.com', helpUrl: 'https://help.acme.com',
    },
    portals: pxSeedPortals(false),
    loginScreen: 'separate',      // Organization ▸ Branding ▸ Login Screen Preference
    permQuery: '',
    route: { screen: 'portal', portalId: 'p-default', tab: 'custom', page: 'layout', sect: 'general' },
    sel: null,                    // { kind:'block'|'section'|'hero', id }
    preview: false,
    history: { past: [], future: [] },
  };
}
