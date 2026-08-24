/* ServiceOps clone — data layer (extracted from the live instance) */

const USER = { name: 'Project Manager', initials: 'PM', login: 'pmg' };

// Sidebar order matches the live app exactly (15 items; 4 open flyout submenus)
const NAV = [
  { key: 'dashboard',     icon: 'dashboard',     label: 'Dashboard',     route: '#/dashboard' },
  { key: 'request',       icon: 'request',       label: 'Request',       route: '#/t/request' },
  { key: 'problem',       icon: 'problem',       label: 'Problem',       route: '#/t/problem' },
  { key: 'change',        icon: 'change',        label: 'Change',        route: '#/t/change' },
  { key: 'release',       icon: 'release',       label: 'Release',       route: '#/t/release' },
  { key: 'asset',         icon: 'asset',         label: 'Asset',         route: '#/asset',         flyout: [
    { label: 'Hardware Asset',   route: '#/asset/hardware' }, { label: 'Software Asset',   route: '#/asset/software' },
    { label: 'Non-IT Asset',     route: '#/asset/nonit' },    { label: 'Consumable Asset', route: '#/asset/consumable' } ] },
  { key: 'cmdb',          icon: 'cmdb',          label: 'CMDB',          route: '#/cmdb/cmdb' },
  { key: 'vulnerability', icon: 'vulnerability', label: 'Vulnerability', route: '#/vulnerability', flyout: [
    { label: 'Detected CVEs', route: '#/vulnerability' }, { label: 'Endpoints', route: '#/vulnerability/endpoint' } ] },
  { key: 'patch',         icon: 'patch',         label: 'Patch',         route: '#/patch', flyout: [
    { label: 'Patches', route: '#/patch' }, { label: 'Endpoints', route: '#/patch/endpoint' } ] },
  { key: 'deployment',    icon: 'deployment',    label: 'Deployment',    route: '#/deployment' },
  { key: 'bom',           icon: 'bom',           label: 'BOM',           route: '#/bom', isNew: true, flyout: [
    { label: 'Supply-Chain Risk', route: '#/bom' },          { label: 'Software Components', route: '#/bom/inventory' },
    { label: 'Findings',          route: '#/bom/findings' },  { label: 'BOM Inventory', route: '#/bom/sboms' },
    { label: 'Compliance Reports', route: '#/bom/reports' } ] },
  { key: 'project',       icon: 'project',       label: 'Project',       route: '#/project' },
  { key: 'knowledge',     icon: 'knowledge',     label: 'Knowledge',     route: '#/knowledge' },
  { key: 'reports',       icon: 'reports',       label: 'Report',        route: '#/reports' },
  { key: 'approval',      icon: 'approval',      label: 'My Approval',   route: '#/my-approval' },
  { key: 'tasks',         icon: 'tasks',         label: 'My Task',       route: '#/my-tasks' },
];

const DASHBOARDS = [
  'Vulnerability Dashboard', 'Helpdesk Dashboard', 'CI Dashboard', 'Asset Dashboard',
  'Patch Dashboard', 'Purchase Dashboard', 'Release Dashboard', 'Change Dashboard',
  'Problem Dashboard', 'Project Dashboard', 'Contract Dashboard',
  'Copy of Vulnerability Dashboard', 'Copy of Vulnerability Dashboard', 'Custom Dashboard',
];

const DATE_RANGE = 'Tue, Jun 09, 2026 12:00 AM - Mon, Jun 15, 2026 11:59 PM';

// Vulnerability Dashboard widgets
const KPIS = [
  { value: 76,   label: 'Critical Vulnerabilities' },
  { value: 1580, label: 'Fixable Vulnerabilities' },
  { value: 0,    label: 'Vulnerable Endpoints' },
  { value: 28,   label: 'Unpatched Critical Vulnerabilities' },
  { value: 178,  label: 'High-Risk Exploitable Vulnerabilities' },
  { value: 1138, label: 'Vulnerabilities Discovered in Last 7 Days' },
];

const SEVERITY = [
  { name: 'Low',      value: 18,   color: 'var(--sev-low)' },
  { name: 'Medium',   value: 783,  color: 'var(--sev-medium)' },
  { name: 'High',     value: 1916, color: 'var(--sev-high)' },
  { name: 'Critical', value: 76,   color: 'var(--sev-critical)' },
  { name: 'Unknown',  value: 0,    color: 'var(--sev-unknown)' },
];

const FIXABLE = [
  { name: 'Yes', value: 1580, color: 'var(--brand)' },
  { name: 'No',  value: 1213, color: 'var(--sev-medium)' },
];

// ---- Requests (96 total, generated to match the live first page exactly) ----
const PRIORITY_DUEBY = {
  Medium: '1 day 2 hours 23 minutes',
  High:   '2 days 21 hours 37 minutes',
  Urgent: '4 days 2 hours 23 minutes',
  Low:    '3 days 2 hours 23 minutes',
};
const REQUESTS = (() => {
  const reqs = [];
  const requesters = ['test_b', 'test_a', 'parth'];
  const prios = ['Medium', 'High', 'Urgent', 'Low'];
  for (let i = 0; i < 96; i++) {
    const id = 96 - i;
    const priority = prios[i % 4];
    reqs.push({
      id: 'INC-' + id,
      subject: id > 66 ? 'QA Incident_' + (id - 66) : 'Sample Incident_' + id,
      requester: requesters[i % 3],
      created: 'Tue, Jun 09, 2026 05:47 PM',
      assignee: 'Unassigned',
      status: 'Open',
      priority,
      dueby: PRIORITY_DUEBY[priority],
    });
  }
  return reqs;
})();

// ---- CMDB ----
const CMDB_TREE = ['Hardware', 'Infrastructure', 'Services', 'Virtualization', 'Public Cloud Services', 'Private Cloud Services', 'Application'];
const CMDB_CIS = [
  { id: 'CI-1', name: 'WIN-6SA2JMQEV36', type: 'Windows Server', status: 'Operational', host: 'WIN-6SA2JMQEV36', ip: '172.16.13.127' },
  { id: 'CI-2', name: 'WIN-9IGL1TLLAKN', type: 'Windows Server', status: 'Operational', host: 'WIN-9IGL1TLLAKN', ip: '172.16.12.228' },
];

// ---- Admin ----
// Admin / Settings hub — mirrors the live ServiceOps admin Overview (172.16.12.156/admin):
// grouped left-nav + "frequently used" quick cards + expandable category sections of sub-cards.
const ADMIN = {
  freq: [
    { name: 'Agent', icon: 'agent', desc: 'Configure settings for installed discovery agents.' },
    { name: 'Endpoint Management', icon: 'endpoint', desc: 'Manage and monitor endpoint devices.' },
    { name: 'Account', icon: 'account', desc: 'Edit core account details for your ServiceOps instance.' },
  ],
  nav: [
    { group: 'Intelligent Automation', items: ['Automation'] },
    { group: 'Platform Configuration', items: ['Users', 'Organization', 'Support Channels', 'User Survey'] },
    { group: 'Service Desk', items: ['Knowledge Management'] },
    { group: 'IT Operations', items: ['CMDB', 'Discovery And Agents', 'Patch Management', 'Vulnerability Management', 'BOM Management'] },
    { group: 'Vendor & Procurement', items: ['Supplier Management'] },
  ],
  categories: [
    { name: 'Automation', icon: 'workflow', open: true, desc: 'Configure rules, workflows, and schedules that automate service operations.', sub: [
      { name: 'Workflow', icon: 'workflow', desc: 'Build rule-based flows that route and act on requests.' },
      { name: 'Approval Workflow', icon: 'approval', desc: 'Define multi-stage approvals across any module.' },
      { name: 'Event Notifications', icon: 'bell', desc: 'Send alerts when system events trigger.' },
      { name: 'Integrations', icon: 'plug', desc: 'Connect third-party tools via API and plugins.' },
    ] },
    { name: 'Users', icon: 'users', desc: 'Manage technicians, requesters, groups, roles, and authentication.', sub: [
      { name: 'User Management', icon: 'users', desc: 'Technicians, requesters, forms and groups.' },
      { name: 'Roles & Access', icon: 'lock', desc: 'Roles and permission scopes.' },
      { name: 'Authentication', icon: 'shield', desc: 'LDAP, SSO, SCIM and login providers.' },
    ] },
    { name: 'Organization', icon: 'org', desc: 'Set up account details, branding, business hours, and global preferences.', sub: [
      // Organization ▸ Branding covers the agent-facing product identity only.
      // Everything about the requester portal lives under Support Channels ▸
      // Support Portal, so there is exactly one door to it.
      { name: 'Account & Branding', icon: 'account', desc: 'Account details and product branding for the agent console.' },
      { name: 'Structure', icon: 'org', desc: 'Departments, locations, business hours and services.' },
      { name: 'Preferences', icon: 'sliders', desc: 'Global user, asset, agent and app preferences.' },
      { name: 'Security & Audit', icon: 'lock', desc: 'Password policy, sessions, IP rules and audit trails.' },
      { name: 'System', icon: 'server', desc: 'Backup, licence, logs, monitoring and proxy.' },
      { name: 'Privacy', icon: 'shield', desc: 'Privacy regulations and user consent.' },
    ] },
    { name: 'Support Channels', icon: 'channel', desc: 'Set up email, portal, chat, and virtual agent channels for user requests.', sub: [
      { name: 'Email & Signatures', icon: 'mail', desc: 'Outgoing email servers and signature templates.' },
      { name: 'Support Portal', icon: 'globe', desc: 'Design and configure the self-service portals your requesters use.', route: '#/admin/support-portal' },
      { name: 'Announcements', icon: 'bell', desc: 'Broadcast announcements to users.' },
    ] },
    { name: 'User Survey', icon: 'survey', desc: 'Build and schedule feedback surveys to measure user satisfaction.', sub: [
      { name: 'Surveys', icon: 'survey', desc: 'Create user-satisfaction surveys.' },
      { name: 'Scheduling', icon: 'calendar', desc: 'Schedule and publish surveys.' },
    ] },
    { name: 'Knowledge Management', icon: 'book', desc: 'Define rules and workflows for authoring and governing knowledge articles.', sub: [
      { name: 'Publishing Rules', icon: 'book', desc: 'Publish, delete and restore rules.' },
      { name: 'Custom Rules', icon: 'sliders', desc: 'Knowledge custom rules.' },
    ] },
    { name: 'CMDB', icon: 'cmdb', desc: 'Define CI types, statuses, groups, and relationships for dependency mapping.', sub: [
      { name: 'CI Configuration', icon: 'cmdb', desc: 'CI types, statuses and groups.' },
      { name: 'Relationships & Rules', icon: 'link', desc: 'Relationship types and CI custom rules.' },
    ] },
    { name: 'Discovery And Agents', icon: 'discovery', desc: 'Configure discovery scans, agents, credentials, and IP-range patterns.', sub: [
      { name: 'Discovery', icon: 'discovery', desc: 'Network, cloud, domain and SCCM scans.' },
      { name: 'Agents', icon: 'agent', desc: 'Agent build, install and credentials.' },
      { name: 'Endpoint Management', icon: 'endpoint', desc: 'Endpoint scopes and policies.' },
    ] },
    { name: 'Patch Management', icon: 'patch', desc: 'Set up patch sources, deployment policies, and endpoint health rules.', sub: [
      { name: 'Patch Sources', icon: 'patch', desc: 'Repositories, application and OS vendor updates.' },
      { name: 'Deployment', icon: 'box', desc: 'Deployment policies, notifications and distribution.' },
      { name: 'Endpoint Health', icon: 'activity', desc: 'Computer groups, remote offices and health settings.' },
    ] },
    { name: 'Vulnerability Management', icon: 'shield', desc: 'Manage vulnerability database sync, scheduling, proxy, notifications, and audit trails.', sub: [
      { name: 'Vulnerability Database', icon: 'cmdb', desc: 'Database sync and scheduling.' },
      { name: 'Audit', icon: 'list', desc: 'Vulnerability audit trail.' },
    ] },
    { name: 'BOM Management', icon: 'box', desc: 'Schedule automatic BOM generation and manage BOM policies for connected devices.', sub: [
      { name: 'BOM Scheduler', icon: 'calendar', desc: 'Auto-generate SBOMs for connected devices on a schedule.', route: '#/admin/bom-scheduler' },
      { name: 'BOM Retention', icon: 'sliders', desc: 'How many living-SBOM versions to keep per device, and for how long.', route: '#/admin/bom-retention' },
      { name: 'BOM Licensing', icon: 'lock', desc: 'License agent-bearing CIs for BOM generation and group them into scopes.', route: '#/admin/bom-licensing' },
    ] },
    { name: 'Supplier Management', icon: 'supplier', desc: 'Maintain vendors, manufacturers, product catalogs, and warranty data.', sub: [
      { name: 'Catalogs', icon: 'box', desc: 'Manufacturer, product and vendor catalogs.' },
      { name: 'Custom Fields', icon: 'sliders', desc: 'Product and vendor custom fields.' },
      { name: 'Warranty & EOSL', icon: 'calendar', desc: 'Warranty sync and end-of-service-life.' },
    ] },
  ],
};
// BOM Scheduler — auto-generate SBOMs for CIs on a cadence (agent-run). Each schedule targets
// one or more CMDB CI TYPES (not a frozen device list) plus an optional exclude list, so a CI
// added to CMDB later under an included type is picked up automatically — nothing to re-save.
let BOM_SCHED_ENABLED = true;
// `auto: true`  → `ids` is an EXCLUDE list against everything currently matching ciTypes;
//                 the schedule grows on its own as new CIs join those types.
// `auto: false` → `ids` is the full INCLUDE list, a deliberate fixed set that does not grow
//                 on its own — for a specific handful of CIs rather than "this whole category".
const BOM_SCHEDULES = [
  { id: 'BS-1', name: 'Nightly — all servers',   ciTypes: ['Infrastructure'], auto: true,  ids: [],        freq: 'Daily',        time: '02:00', tz: 'Asia/Kolkata (IST)', format: 'CycloneDX 1.6', last: 'Jul 09, 02:00', next: 'Jul 10, 02:00', on: true },
  { id: 'BS-2', name: 'Weekly — workstations',   ciTypes: ['Hardware'],      auto: true,  ids: [],        freq: 'Weekly · Sun', time: '01:00', tz: 'Asia/Kolkata (IST)', format: 'CycloneDX 1.6', last: 'Jul 06, 01:00', next: 'Jul 13, 01:00', on: true },
  { id: 'BS-3', name: 'Payments host — daily',   ciTypes: ['Infrastructure'], auto: false, ids: ['EP-4'],  freq: 'Daily',        time: '23:30', tz: 'UTC',               format: 'SPDX 2.3',      last: 'Jul 09, 23:30', next: 'Jul 10, 23:30', on: false },
];
// ---- BOM Licensing — agents are the licensable universe ----
// AGENTS mirrors Admin > Discovery and Agents > Agents: every machine with an installed
// agent, whether or not the BOM module has touched it yet. `ep` links to ENDPOINTS where an
// endpoint record exists; agent-only machines carry their own CI fields inline. CI ref for
// licensing = ep id when linked, else the agent id.
const AGENTS = [
  { id: 'AGENT-1',  asset: 'AST-1',  ep: 'EP-1', on: true,  ver: '8.7.408', lastSync: 'Wed, Jul 15, 09:12', cred: 'Default', arch: '64 BIT' },
  { id: 'AGENT-2',  asset: 'AST-2',  ep: 'EP-2', on: true,  ver: '8.7.408', lastSync: 'Wed, Jul 15, 09:10', cred: 'Default', arch: '64 BIT' },
  { id: 'AGENT-3',  asset: 'AST-3',  ep: 'EP-3', on: true,  ver: '8.7.408', lastSync: 'Wed, Jul 15, 09:14', cred: 'Default', arch: '64 BIT' },
  { id: 'AGENT-4',  asset: 'AST-4',  ep: 'EP-4', on: false, ver: '8.7.408', lastSync: 'Tue, Jul 14, 23:41', cred: 'Default', arch: '64 BIT' },
  { id: 'AGENT-5',  asset: 'AST-5',  ep: 'EP-5', on: true,  ver: '8.7.408', lastSync: 'Wed, Jul 15, 09:15', cred: 'demo',    arch: '64 BIT' },
  { id: 'AGENT-6',  asset: 'AST-6',  ep: 'EP-6', on: true,  ver: '8.7.410', lastSync: 'Wed, Jul 15, 09:08', cred: 'Default', arch: '64 BIT' },
  { id: 'AGENT-7',  asset: 'AST-7',  ep: 'EP-7', on: false, ver: '8.7.402', lastSync: 'Mon, Jul 13, 18:02', cred: 'Default', arch: '64 BIT' },
  { id: 'AGENT-8',  asset: 'AST-8',  ep: 'EP-8', on: true,  ver: '8.7.408', lastSync: 'Wed, Jul 15, 09:11', cred: 'Default', arch: '32 BIT' },
  { id: 'AGENT-9',  asset: 'AST-14', ep: null,   on: true,  host: 'PMGs-MacBook-Pro',  ip: '10.20.41.136', os: 'macOS Sonoma 14.5', ciType: 'Hardware', ver: '8.7.402', lastSync: 'Wed, Jul 15, 08:55', cred: 'Default', arch: 'ARM64'  },
  { id: 'AGENT-10', asset: 'AST-15', ep: null,   on: false, host: 'yash-gaudani-L470', ip: '10.20.40.181', os: 'Ubuntu 24.04',      ciType: 'Hardware', ver: '8.7.409', lastSync: 'Tue, Jul 14, 17:26', cred: 'demo',    arch: '64 BIT' },
];
// Seat cap + the allowlist of CIs added to BOM licensing. This IS the licensing gate: the
// inventory page lists ONLY these CIs (added from the agent pool via "Add CIs"), each one
// consumes a seat, and the BOM module's BOM Inventory reflects exactly this set — an
// agent-bearing machine that was never added here never appears there.
const BOM_LICENSE = { total: 8, licensedIds: ['EP-1', 'EP-2', 'EP-3', 'EP-4', 'EP-5', 'EP-6'] };
// ---- Managed CIs — agentless CIs created via "Ingest SBOM > Add a new CI" ----
// Machines the agent can't reach (vendor appliances, third-party/air-gapped boxes): their
// BOMs arrive by upload or CI-pipeline push instead of an agent scan. They get their own
// "Managed CIs" tab in BOM Inventory next to the licensed agent CIs, and don't consume
// BOM license seats. Products for these live in ENDPOINT_PRODUCTS under the MCI id.
const MANAGED_CIS = [
  { id: 'MCI-1', host: 'pay-gw-appliance-01', ip: '10.20.60.14', os: 'Debian 12 (vendor appliance)', ciType: 'Application', added: 'Jul 12', via: 'Ingest SBOM' },
];
// BOM Retention — how many living-SBOM versions to keep + for how long. Every CI starts on
// the default policy below; rules give specific CI types (or a hand-picked few) a different
// one, resolved the same {ciTypes,auto,ids} way BOM_SCHEDULES resolves devices (see ciScope()).
const BOM_RETENTION = {
  defaultVersions: '10',
  defaultPeriod: '90 days',
  rules: [
    { id: 'RR-1', name: 'Payments host — shorter retention', ciTypes: ['Infrastructure'], auto: false, ids: ['EP-4'], versions: '5', period: '30 days' },
  ],
};

// ---- Reports categories (left sub-nav) ----
const REPORT_CATEGORIES = [
  { label: 'Request', icon: 'request' },
  { label: 'Service Catalog', icon: 'request' },
  { label: 'Problem', icon: 'problem' },
  { label: 'Change', icon: 'change' },
  { label: 'Release', icon: 'release' },
  { label: 'Asset', icon: 'asset', children: ['Hardware Asset','Software Asset','Non-IT Asset','Consumable Asset'] },
  { label: 'CMDB', icon: 'cmdb' },
  { label: 'Contract', icon: 'reports' },
  { label: 'Purchase', icon: 'request' },
  { label: 'Patch', icon: 'patch' },
  { label: 'Deployment', icon: 'deployment' },
  { label: 'Vulnerability', icon: 'vulnerability' },
  { label: 'Project', icon: 'project' },
  { label: 'Agent', icon: 'cmdb' },
  { label: 'Task', icon: 'tasks' },
  { label: 'Software License', icon: 'reports' },
];

const KNOWLEDGE_FOLDERS = [
  { label: 'All Folders', count: null },
  { label: 'Guideline Documents', count: 0 },
  { label: 'FAQs', count: 0 },
  { label: 'Troubleshooting Articles', count: 0 },
  { label: 'Trash', count: 0, trash: true },
];

const APPROVAL_TABS = ['Pending', 'Approved', 'Rejected', 'Ignored', 'Referred Back'];

// ---- Calendar (week of Jun 14–20, 2026) ----
const CALENDAR = {
  title: 'June 14 – 20, 2026',
  days: [
    { label: 'Sun 14', date: 14 },
    { label: 'Mon 15', date: 15 },
    { label: 'Tue 16', date: 16 },
    { label: 'Wed 17', date: 17 },
    { label: 'Thu 18', date: 18 },
    { label: 'Fri 19', date: 19 },
    { label: 'Sat 20', date: 20 },
  ],
  // events keyed by day index (0=Sun) at 18:00
  events: [
    { day: 2, hour: 18, label: 'INC-78', extra: 6, color: 'var(--brand)' },
    { day: 4, hour: 18, label: 'INC-83', extra: 7, color: 'var(--text-2)' },
    { day: 5, hour: 18, label: 'INC-90', extra: 5, color: 'var(--sev-critical)' },
  ],
};

/* ===========================================================================
   Asset / Endpoint / Vulnerability / Patch data (from the deep exploration)
   =========================================================================== */

// ---- Hardware Assets (9 real discovered machines) ----
const HARDWARE_ASSETS = [
  { id: 'AST-9', name: 'WIN-6SA2JMQEV36', type: 'Windows Server',  host: 'WIN-6SA2JMQEV36', ip: '172.16.13.127', usedBy: '---',    dot: 'var(--warning)' },
  { id: 'AST-8', name: 'DESKTOP-3E9VHAN', type: 'Windows Desktop', host: 'DESKTOP-3E9VHAN', ip: '172.16.13.209', usedBy: 'test_b', dot: 'var(--success)' },
  { id: 'AST-7', name: 'Motadata-01',     type: 'Windows Desktop', host: 'Motadata-01',     ip: '172.16.13.44',  usedBy: 'test_a', dot: 'var(--success)' },
  { id: 'AST-6', name: 'DESKTOP-G4S7FTB', type: 'Windows Desktop', host: 'DESKTOP-G4S7FTB', ip: '172.16.12.246', usedBy: 'parth',  dot: 'var(--success)' },
  { id: 'AST-5', name: 'WIN-S89SRH2KET7', type: 'Windows Server',  host: 'WIN-S89SRH2KET7', ip: '172.16.13.45',  usedBy: 'test_a', dot: 'var(--success)' },
  { id: 'AST-4', name: 'WIN-6SA2JMQEV36', type: 'Windows Server',  host: 'WIN-6SA2JMQEV36', ip: '172.16.13.48',  usedBy: 'test_b', dot: 'var(--success)' },
  { id: 'AST-3', name: 'WIN-9IGL1TLLAKN', type: 'Windows Server',  host: 'WIN-9IGL1TLLAKN', ip: '172.16.12.228', usedBy: 'test_b', dot: 'var(--success)' },
  { id: 'AST-2', name: 'DESKTOP-G4S7FTB', type: 'Windows Desktop', host: 'DESKTOP-G4S7FTB', ip: '172.16.12.222', usedBy: 'pmg',    dot: 'var(--success)' },
  { id: 'AST-1', name: 'WIN-GONKABA3FFG', type: 'Windows Server',  host: 'WIN-GONKABA3FFG', ip: '172.16.12.239', usedBy: 'parth',  dot: 'var(--success)' },
];

// ---- Endpoints (8 agent-monitored, with per-device vulnerability counts) ----
// `ciType` is the real CMDB_TREE category for this CI (servers -> Infrastructure, workstations
// -> Hardware) — the basis for type-driven BOM scheduling (see BOM_SCHEDULES below).
const ENDPOINTS = [
  { id: 'EP-8', host: 'DESKTOP-3E9VHAN', ip: '172.16.13.209', os: 'Microsoft Windows 10 Pro',        arch: '32 BIT', osVer: '10.0.19045.6466',  totalVuln: 1186, osVuln: 197,  asset: 'AST-8', ci: 'CI-5', ciType: 'Hardware',      agent: 'AGENT-8', mac: '00:50:56:9E:52:DC', domain: 'WORKGROUP', user: 'flotomate', agentVer: '8.7.408' },
  { id: 'EP-7', host: 'Motadata-01',     ip: '172.16.13.44',  os: 'Microsoft Windows 11 Pro',        arch: '64 BIT', osVer: '10.0.26100.8655',  totalVuln: 439,  osVuln: 0,    asset: 'AST-7', ci: 'CI-4', ciType: 'Hardware',      agent: 'AGENT-7', mac: '00:50:56:9E:11:A2', domain: 'WORKGROUP', user: 'admin',     agentVer: '8.7.408' },
  { id: 'EP-6', host: 'DESKTOP-G4S7FTB', ip: '172.16.12.246', os: 'Microsoft Windows 10 Enterprise', arch: '64 BIT', osVer: '10.0.19044.7417',  totalVuln: 109,  osVuln: 0,    asset: 'AST-6', ci: 'CI-3', ciType: 'Hardware',      agent: 'AGENT-6', mac: '00:50:56:9E:34:7B', domain: 'WORKGROUP', user: 'parth',     agentVer: '8.7.408' },
  { id: 'EP-5', host: 'WIN-S89SRH2KET7', ip: '172.16.13.45',  os: 'Microsoft Windows Server 2025',   arch: '64 BIT', osVer: '10.0.26100.32690', totalVuln: 98,   osVuln: 0,    asset: 'AST-5', ci: 'CI-6', ciType: 'Infrastructure', agent: 'AGENT-5', mac: '00:50:56:9E:67:1C', domain: 'WORKGROUP', user: 'test_a',    agentVer: '8.7.408' },
  { id: 'EP-4', host: 'WIN-6SA2JMQEV36', ip: '172.16.13.48',  os: 'Microsoft Windows Server 2019',   arch: '64 BIT', osVer: '10.0.17763.3650',  totalVuln: 1541, osVuln: 1449, asset: 'AST-4', ci: 'CI-1', ciType: 'Infrastructure', agent: 'AGENT-4', mac: '00:50:56:9E:5F:85', domain: 'WORKGROUP', user: 'test_b',    agentVer: '8.7.408' },
  { id: 'EP-3', host: 'WIN-9IGL1TLLAKN', ip: '172.16.12.228', os: 'Microsoft Windows Server 2022',   arch: '64 BIT', osVer: '10.0.20348.587',   totalVuln: 1583, osVuln: 1491, asset: 'AST-3', ci: 'CI-2', ciType: 'Infrastructure', agent: 'AGENT-3', mac: '00:50:56:9E:2D:F1', domain: 'WORKGROUP', user: 'test_b',    agentVer: '8.7.408' },
  { id: 'EP-2', host: 'DESKTOP-G4S7FTB', ip: '172.16.12.222', os: 'Microsoft Windows 10 Enterprise', arch: '64 BIT', osVer: '10.0.19044.7417',  totalVuln: 109,  osVuln: 0,    asset: 'AST-2', ci: 'CI-7', ciType: 'Hardware',      agent: 'AGENT-2', mac: '00:50:56:9E:88:30', domain: 'WORKGROUP', user: 'pmg',       agentVer: '8.7.408' },
  { id: 'EP-1', host: 'WIN-GONKABA3FFG', ip: '172.16.12.239', os: 'Microsoft Windows Server 2025',   arch: '64 BIT', osVer: '10.0.26100.1742',  totalVuln: 1097, osVuln: 1017, asset: 'AST-1', ci: 'CI-8', ciType: 'Infrastructure', agent: 'AGENT-1', mac: '00:50:56:9E:9A:44', domain: 'WORKGROUP', user: 'parth',     agentVer: '8.7.408' },
];
const ENDPOINTS_BY_ID = Object.fromEntries(ENDPOINTS.map(e => [e.id, e]));

// ---- Detected CVEs (total 2,793; first page sampled from the live data) ----
const DETECTED_CVES_TOTAL = 2793;
const DETECTED_CVES = (() => {
  const base = [
    { cveId: 'CVE-2025-62219', description: 'Double free in Microsoft Wireless Provisioning System', severity: 'High',   cwe: 'CWE-362', endpoints: 1, patch: 'Yes', cvss: '7',   exploit: 'No',  published: 'Tue, Nov 11, 2025' },
    { cveId: 'CVE-2026-20853', description: 'Concurrent execution using shared resource',             severity: 'High',   cwe: 'CWE-362', endpoints: 1, patch: 'Yes', cvss: '7.4', exploit: 'No',  published: 'Tue, Jan 06, 2026' },
    { cveId: 'CVE-2026-24282', description: 'Out-of-bounds read in Push Message handling',             severity: 'Medium', cwe: 'CWE-125', endpoints: 1, patch: 'Yes', cvss: '5.5', exploit: 'No',  published: 'Tue, Jan 13, 2026' },
    { cveId: 'CVE-2025-62218', description: 'Concurrent execution using shared resource',              severity: 'High',   cwe: 'CWE-362', endpoints: 1, patch: 'Yes', cvss: '7',   exploit: 'No',  published: 'Tue, Nov 11, 2025' },
    { cveId: 'CVE-2026-23667', description: 'Use after free in Broadcast DVR',                         severity: 'High',   cwe: 'CWE-416', endpoints: 1, patch: 'Yes', cvss: '7',   exploit: 'No',  published: 'Mon, Jan 12, 2026' },
    { cveId: 'CVE-2026-24288', description: 'Heap-based buffer overflow in Windows',                   severity: 'Medium', cwe: 'CWE-122', endpoints: 1, patch: 'Yes', cvss: '6.8', exploit: 'No',  published: 'Tue, Jan 13, 2026' },
    { cveId: 'CVE-2022-3444',  description: 'Insufficient data validation in File System',             severity: 'Medium', cwe: 'CWE-20',  endpoints: 1, patch: 'No',  cvss: '4.3', exploit: 'No',  published: 'Wed, Oct 12, 2022' },
    { cveId: 'CVE-2022-3312',  description: 'Insufficient validation of untrusted input',              severity: 'Medium', cwe: 'CWE-306', endpoints: 1, patch: 'No',  cvss: '4.6', exploit: 'No',  published: 'Wed, Oct 12, 2022' },
    { cveId: 'CVE-2022-2743',  description: 'Integer overflow in Window Manager',                      severity: 'High',   cwe: 'CWE-190', endpoints: 1, patch: 'No',  cvss: '8.8', exploit: 'Yes', published: 'Tue, Jul 12, 2022' },
    { cveId: 'CVE-2022-1881',  description: 'Use after free in Sharing in Google Chrome',              severity: 'High',   cwe: 'CWE-416', endpoints: 1, patch: 'No',  cvss: '8.8', exploit: 'No',  published: 'Thu, Jul 14, 2022' },
    { cveId: 'CVE-2022-2859',  description: 'Use after free in Chrome OS Shell',                       severity: 'High',   cwe: 'CWE-416', endpoints: 1, patch: 'No',  cvss: '8.8', exploit: 'No',  published: 'Mon, Sep 12, 2022' },
    { cveId: 'CVE-2022-2998',  description: 'Use after free in Browser Creation',                      severity: 'High',   cwe: 'CWE-416', endpoints: 1, patch: 'No',  cvss: '8.8', exploit: 'No',  published: 'Mon, Sep 12, 2022' },
    { cveId: 'CVE-2022-3314',  description: 'Use after free in logging in Google Chrome',              severity: 'High',   cwe: 'CWE-416', endpoints: 1, patch: 'No',  cvss: '8.8', exploit: 'No',  published: 'Wed, Oct 12, 2022' },
    { cveId: 'CVE-2022-1144',  description: 'Use after free in WebUI in Google Chrome',                severity: 'High',   cwe: 'CWE-416', endpoints: 1, patch: 'No',  cvss: '8.8', exploit: 'No',  published: 'Sat, Jul 02, 2022' },
  ];
  const descs = ['Use after free in V8', 'Type confusion in Blink', 'Heap buffer overflow in ANGLE', 'Out-of-bounds write in Skia', 'Integer overflow in PDFium', 'Use after free in Extensions', 'Inappropriate implementation in Navigation', 'Insufficient policy enforcement in DevTools', 'Memory corruption in Mojo', 'Buffer overflow in WebRTC', 'Privilege escalation in Win32k'];
  while (base.length < 25) {
    const i = base.length;
    base.push({ cveId: `CVE-2024-${41020 + i}`, description: descs[i % descs.length], severity: i % 3 ? 'High' : 'Medium', cwe: i % 2 ? 'CWE-416' : 'CWE-787', endpoints: 1, patch: i % 2 ? 'No' : 'Yes', cvss: (6.5 + (i % 4) * 0.6).toFixed(1), exploit: i % 5 === 0 ? 'Yes' : 'No', published: 'Mon, Jan 13, 2025' });
  }
  return base;
})();

// ---- Patches (total 73; first page sampled) ----
const PATCHES_TOTAL = 73;
const PATCHES = (() => {
  const base = [
    { id: 'PCH-232', name: 'Security Intelligence Update for Microsoft Defender Antivirus - KB2267602', severity: 'Unspecified', releaseDate: 'Tue, Jun 16, 2026 05:17 AM', missing: 3, installed: 1 },
    { id: 'PCH-231', name: 'Security Intelligence Update for Microsoft Defender Antivirus - KB2267602', severity: 'Unspecified', releaseDate: 'Tue, Jun 16, 2026 02:42 AM', missing: 1, installed: 2 },
    { id: 'PCH-230', name: 'Security Intelligence Update for Microsoft Defender Antivirus - KB2267602', severity: 'Unspecified', releaseDate: 'Mon, Jun 15, 2026 11:57 PM', missing: 1, installed: '---' },
    { id: 'PCH-229', name: 'Update for Microsoft Defender Antivirus antimalware platform - KB4052623',  severity: 'Unspecified', releaseDate: 'Mon, Jun 15, 2026 11:29 PM', missing: 8, installed: '---' },
    { id: 'PCH-186', name: '2026-04 Cumulative Update for Windows Server 2019 (KB5087538)',             severity: 'Critical',    releaseDate: 'Tue, Apr 14, 2026 05:00 PM', missing: 1, installed: '---' },
    { id: 'PCH-179', name: '2024-01 Cumulative Update for .NET Framework 3.5 and 4.8',                  severity: 'Important',   releaseDate: 'Tue, Jan 09, 2024 06:00 PM', missing: 1, installed: '---' },
    { id: 'PCH-178', name: '2023-10 Servicing Stack Update for Windows 10',                             severity: 'Critical',    releaseDate: 'Tue, Oct 10, 2023 05:00 PM', missing: 1, installed: '---' },
    { id: 'PCH-177', name: '2023-03 Update for Windows 10 Version 22H2',                                severity: 'Unspecified', releaseDate: 'Thu, Mar 02, 2023 10:00 PM', missing: 1, installed: '---' },
    { id: 'PCH-169', name: '2026-05 Cumulative Update for .NET Framework',                              severity: 'Important',   releaseDate: 'Tue, May 12, 2026 05:00 PM', missing: 1, installed: '---' },
    { id: 'PCH-168', name: '2026-05 Cumulative Update for .NET Framework',                              severity: 'Important',   releaseDate: 'Tue, May 12, 2026 05:00 PM', missing: 1, installed: '---' },
    { id: 'PCH-167', name: '2026-05 Cumulative Update for Microsoft server operating system',          severity: 'Critical',    releaseDate: 'Tue, May 12, 2026 05:00 PM', missing: 1, installed: '---' },
    { id: 'PCH-166', name: '2026-04 Cumulative Update for .NET Framework',                              severity: 'Critical',    releaseDate: 'Tue, Apr 14, 2026 05:00 PM', missing: 1, installed: '---' },
    { id: 'PCH-165', name: '2025-09 Cumulative Update for .NET Framework',                              severity: 'Unspecified', releaseDate: 'Tue, Sep 09, 2025 05:00 PM', missing: 1, installed: '---' },
    { id: 'PCH-164', name: '2025-07 Cumulative Update for .NET Framework',                              severity: 'Unspecified', releaseDate: 'Tue, Jul 08, 2025 05:00 PM', missing: 1, installed: '---' },
  ];
  const sevs = ['Critical', 'Important', 'Unspecified'];
  while (base.length < 25) {
    const i = base.length, id = 232 - i;
    base.push({ id: `PCH-${id}`, name: `${2024 + (i % 3)}-0${1 + (i % 9)} Cumulative Update for Windows`, severity: sevs[i % 3], releaseDate: 'Tue, Mar 11, 2025 05:00 PM', missing: 1, installed: '---' });
  }
  return base;
})();

// ---- SBOM-sourced components (pushed by the SPDX connector; origin "SBOM Import").
//      Each carries supply-chain provenance (PURL/license/SHA) and links into the
//      asset cycle via parentAsset/endpoint/ci — and the CVEs it introduces. ----
const SBOM_COMPONENTS = [
  { id: 'SAT-401', name: 'log4j-core', version: '2.14.1', eco: 'maven', purl: 'pkg:maven/org.apache.logging.log4j/log4j-core@2.14.1', license: 'Apache-2.0', sha: '8b8…d41f9c2a', sbomSource: 'payments-web-sbom (SPDX-2.3)', parentAsset: 'AST-4', endpoint: 'EP-4', ci: 'CI-1', host: 'WIN-6SA2JMQEV36',
    cves: [
      { cveId: 'CVE-2021-44228', desc: 'Log4Shell — RCE via JNDI lookup', severity: 'Critical', cvss: '10.0', exploit: 'Yes' },
      { cveId: 'CVE-2021-45046', desc: 'Incomplete fix — RCE in non-default config', severity: 'Critical', cvss: '9.0', exploit: 'Yes' },
      { cveId: 'CVE-2021-45105', desc: 'Uncontrolled recursion — denial of service', severity: 'Medium', cvss: '5.9', exploit: 'No' },
      { cveId: 'CVE-2021-44832', desc: 'RCE via JDBC Appender', severity: 'Medium', cvss: '6.6', exploit: 'No' },
    ] },
  { id: 'SAT-402', name: 'spring-core', version: '5.3.18', eco: 'maven', purl: 'pkg:maven/org.springframework/spring-core@5.3.18', license: 'Apache-2.0', sha: '3f1…9ac20b7', sbomSource: 'payments-web-sbom (SPDX-2.3)', parentAsset: 'AST-4', endpoint: 'EP-4', ci: 'CI-1', host: 'WIN-6SA2JMQEV36',
    cves: [
      { cveId: 'CVE-2022-22965', desc: 'Spring4Shell — RCE via data binding', severity: 'High', cvss: '9.8', exploit: 'Yes' },
    ] },
  { id: 'SAT-403', name: 'openssl', version: '3.0.1', eco: 'generic', purl: 'pkg:generic/openssl@3.0.1', license: 'Apache-2.0', sha: 'c44…1e0f8d3', sbomSource: 'payments-web-sbom (SPDX-2.3)', parentAsset: 'AST-4', endpoint: 'EP-4', ci: 'CI-1', host: 'WIN-6SA2JMQEV36',
    cves: [
      { cveId: 'CVE-2023-0286', desc: 'X.400 address type confusion', severity: 'High', cvss: '7.4', exploit: 'No' },
    ] },
];
const SBOM_COMPONENTS_BY_ID = Object.fromEntries(SBOM_COMPONENTS.map(c => [c.id, c]));

// ---- Software Assets (total 327; SBOM-pushed components surface first) ----
const SOFTWARE_TOTAL = 327;
const SOFTWARE_ASSETS = (() => {
  const sbomRows = SBOM_COMPONENTS.map(c => ({ id: c.id, name: c.name, version: c.version, softwareType: 'Managed', origin: 'SBOM Import', license: c.license, purl: c.purl, sbom: true }));
  const names = ['Microsoft Visual Studio', 'Avecto DefendPoint Management Console', 'Newtonsoft Json.NET', 'Package Reader Editor Runtime', 'Microsoft Edge', 'Microsoft Windows Client', 'Microsoft Edge WebView2 Runtime', 'Microsoft Visual C++ 2019 Redistributable', 'Google Chrome', 'Mozilla Firefox', '7-Zip', 'Notepad++', 'Python 3.12', 'Node.js', 'Git', 'Wireshark', 'VLC media player', 'Adobe Acrobat Reader', 'Microsoft Office', 'Java 8 Update 411', 'PuTTY', 'WinRAR'];
  const types = ['None', 'Freeware', 'Unidentified', 'Shareware'];
  const vers = ['16.11.2', '5.7.142', '13.0.3', '2.4.1', '125.0.2535', '109.0.5414', '14.36.32532', '124.0.6367', '125.0', '23.4.4', '8.5.2', '3.12.3', '20.11.1', '2.44.0', '4.2.0', '3.0.8', '24.001', '16.0.17328', '8.411'];
  const discovered = Array.from({ length: 22 }, (_, i) => ({
    id: `SAT-${327 - i}`, name: names[i % names.length], version: vers[i % vers.length],
    softwareType: types[i % types.length], origin: 'Discovered', license: '—', purl: '—', sbom: false,
  }));
  return [...sbomRows, ...discovered];
})();
const SOFTWARE_BY_ID = Object.fromEntries(SOFTWARE_ASSETS.map(s => [s.id, s]));

// ---- Agent-generated SBOM (FR-2: asset-native generation, the differentiator) ----
const ENDPOINT_SBOM_META = {
  format: 'CycloneDX 1.6', tool: 'ServiceOps Agent v8.7.408', signed: true, signer: 'cosign · keyless (OIDC)',
  generated: 'Tue, Jun 16, 2026 08:33 AM', total: 312, version: 3,
  ecosystems: 'OS packages · Java · Node.js · Python · Go · .NET · native',
  versions: [
    { v: 3, when: 'Jun 16, 2026 08:33 AM', note: '+2 components · 1 removed' },
    { v: 2, when: 'Jun 09, 2026 06:12 AM', note: '+5 components' },
    { v: 1, when: 'May 30, 2026 06:40 PM', note: 'initial agent scan' },
  ],
};
const ENDPOINT_SBOM_COMPONENTS = [
  { name: 'Microsoft Windows Server 2019', version: '10.0.17763.3650', type: 'operating-system', eco: 'windows', purl: 'pkg:generic/windows-server@10.0.17763.3650', license: 'Proprietary', origin: 'Proprietary' },
  { name: 'openssl', version: '3.0.1', type: 'library', eco: 'generic', purl: 'pkg:generic/openssl@3.0.1', license: 'Apache-2.0', origin: 'Open-source' },
  { name: 'zlib', version: '1.2.11', type: 'library', eco: 'generic', purl: 'pkg:generic/zlib@1.2.11', license: 'Zlib', origin: 'Open-source' },
  { name: 'log4j-core', version: '2.14.1', type: 'library', eco: 'maven', purl: 'pkg:maven/org.apache.logging.log4j/log4j-core@2.14.1', license: 'Apache-2.0', origin: 'Open-source' },
  { name: 'spring-core', version: '5.3.18', type: 'library', eco: 'maven', purl: 'pkg:maven/org.springframework/spring-core@5.3.18', license: 'Apache-2.0', origin: 'Open-source' },
  { name: 'jackson-databind', version: '2.12.3', type: 'library', eco: 'maven', purl: 'pkg:maven/com.fasterxml.jackson.core/jackson-databind@2.12.3', license: 'Apache-2.0', origin: 'Open-source' },
  { name: 'commons-text', version: '1.9', type: 'library', eco: 'maven', purl: 'pkg:maven/org.apache.commons/commons-text@1.9', license: 'Apache-2.0', origin: 'Open-source' },
  { name: 'lodash', version: '4.17.20', type: 'library', eco: 'npm', purl: 'pkg:npm/lodash@4.17.20', license: 'MIT', origin: 'Open-source' },
  { name: 'node-forge', version: '1.2.1', type: 'library', eco: 'npm', purl: 'pkg:npm/node-forge@1.2.1', license: 'BSD-3-Clause', origin: 'Open-source' },
  { name: 'pycryptodome', version: '3.9.8', type: 'library', eco: 'pypi', purl: 'pkg:pypi/pycryptodome@3.9.8', license: 'BSD-2-Clause', origin: 'Open-source' },
  { name: 'golang.org/x/crypto', version: '0.16.0', type: 'library', eco: 'golang', purl: 'pkg:golang/golang.org/x/crypto@0.16.0', license: 'BSD-3-Clause', origin: 'Open-source' },
  { name: 'Microsoft .NET Runtime', version: '6.0.21', type: 'framework', eco: 'nuget', purl: 'pkg:nuget/Microsoft.NETCore.App.Runtime@6.0.21', license: 'MIT', origin: 'Open-source' },
  { name: 'Newtonsoft.Json', version: '13.0.3', type: 'library', eco: 'nuget', purl: 'pkg:nuget/Newtonsoft.Json@13.0.3', license: 'MIT', origin: 'Open-source' },
  { name: 'in.hdfc.auth-sdk', version: '1.4.2', type: 'library', eco: 'internal', purl: 'pkg:internal/in.hdfc/auth-sdk@1.4.2', license: 'Unknown', origin: 'Proprietary' },
  { name: 'Avecto DefendPoint', version: '5.7.142', type: 'application', eco: 'generic', purl: 'pkg:generic/avecto-defendpoint@5.7.142', license: 'Commercial', origin: 'Third-party' },
];
// Per-version component snapshots (name → version) for the living-SBOM diff view.
// Diffs align with ENDPOINT_SBOM_META.versions notes: v2 "+5", v3 "+2 · 1 removed".
const ENDPOINT_SBOM_SNAPSHOTS = {
  1: { 'Microsoft Windows Server 2019': '10.0.17763.3650', 'openssl': '3.0.0', 'zlib': '1.2.11', 'log4j-core': '2.14.1', 'spring-core': '5.3.18', 'jackson-databind': '2.12.3', 'lodash': '4.17.20', 'Microsoft .NET Runtime': '6.0.20', 'Newtonsoft.Json': '13.0.1', 'node-forge': '1.2.0' },
  2: { 'Microsoft Windows Server 2019': '10.0.17763.3650', 'openssl': '3.0.1', 'zlib': '1.2.11', 'log4j-core': '2.14.1', 'spring-core': '5.3.18', 'jackson-databind': '2.12.3', 'lodash': '4.17.20', 'Microsoft .NET Runtime': '6.0.21', 'Newtonsoft.Json': '13.0.1', 'node-forge': '1.2.1', 'pycryptodome': '3.9.8', 'golang.org/x/crypto': '0.16.0', 'commons-text': '1.9', 'in.hdfc.auth-sdk': '1.4.2', 'commons-collections': '3.2.1' },
  3: { 'Microsoft Windows Server 2019': '10.0.17763.3650', 'openssl': '3.0.1', 'zlib': '1.2.11', 'log4j-core': '2.14.1', 'spring-core': '5.3.18', 'jackson-databind': '2.12.3', 'lodash': '4.17.20', 'Microsoft .NET Runtime': '6.0.21', 'Newtonsoft.Json': '13.0.3', 'node-forge': '1.2.1', 'pycryptodome': '3.9.8', 'golang.org/x/crypto': '0.16.0', 'commons-text': '1.9', 'in.hdfc.auth-sdk': '1.4.2', 'Avecto DefendPoint': '5.7.142', 'apache-poi': '5.2.3' },
};
// Per-component metadata for the compare view (ecosystem/license/origin/type/purl),
// sourced from ENDPOINT_SBOM_COMPONENTS + a few diff-only components.
const SBOM_COMPONENT_META = (() => {
  const m = {};
  (typeof ENDPOINT_SBOM_COMPONENTS !== 'undefined' ? ENDPOINT_SBOM_COMPONENTS : []).forEach(c => {
    m[c.name] = { eco: c.eco, license: c.license, origin: c.origin, type: c.type, purl: c.purl };
  });
  m['commons-collections'] = { eco: 'maven', license: 'Apache-2.0', origin: 'Open-source', type: 'library', purl: 'pkg:maven/commons-collections/commons-collections@3.2.1' };
  m['apache-poi']          = { eco: 'maven', license: 'Apache-2.0', origin: 'Open-source', type: 'library', purl: 'pkg:maven/org.apache.poi/poi@5.2.3' };
  return m;
})();
const SBOM_COMPONENT_VULNS = {
  'log4j-core':          [{ cve: 'CVE-2021-44228', sev: 'Critical', cvss: '10.0' }, { cve: 'CVE-2021-45046', sev: 'Critical', cvss: '9.0' }],
  'spring-core':         [{ cve: 'CVE-2022-22965', sev: 'High', cvss: '9.8' }],
  'openssl':             [{ cve: 'CVE-2023-0286', sev: 'High', cvss: '7.4' }],
  'commons-text':        [{ cve: 'CVE-2022-42889', sev: 'Critical', cvss: '9.8' }],
  'commons-collections': [{ cve: 'CVE-2015-6420', sev: 'High', cvss: '7.5' }],
  'jackson-databind':    [{ cve: 'CVE-2020-36518', sev: 'High', cvss: '7.5' }],
};

// ---- Product-scoped SBOMs ------------------------------------------------
//  One host can run 2+ products; each product owns its own SBOM (the SBOM's own
//  root component). Product = an Application-CI scope sitting between the
//  components and the host, so co-located products stay separated for
//  view / findings-ownership / compliance. Per-endpoint list of products:
const ENDPOINT_PRODUCTS = {
  // Managed CI (agentless — SBOM uploaded via Ingest, see MANAGED_CIS)
  'MCI-1': [
    { id: 'MCI-1-P1', name: 'Payment Gateway Appliance', version: '4.2.1', status: 'generated', comps: 212, findings: 3, sources: ['vendor'], format: 'CycloneDX 1.6', gen: 'Jul 12, 2026', ver: 1, root: 'pay-gateway', path: '—' },
  ],
  'EP-4': [
    { id: 'APP-PAY', name: 'Payments Web',      version: '2.4.1',   status: 'generated', comps: 187, findings: 6, sources: ['agent', 'ci', 'vendor'], format: 'CycloneDX 1.6', gen: 'Jun 16, 2026', ver: 3, root: 'payments-web', path: '/opt/payments' },
    { id: 'APP-RPT', name: 'Reporting Service', version: '3.1.0',   status: 'generated', comps: 88,  findings: 1, sources: ['agent', 'ci'],           format: 'SPDX 2.3',      gen: 'Jun 15, 2026', ver: 2, root: 'reporting-svc', path: '/opt/reporting' },
    { id: 'APP-OSB', name: 'OS / base platform', version: '—',      status: 'generated', comps: 37,  findings: 0, sources: ['agent'],                 format: 'CycloneDX 1.6', gen: 'Jun 16, 2026', ver: 3, root: 'os-base', path: '/' },
  ],
  'EP-3': [
    { id: 'APP-CORE', name: 'Core Banking',      version: '5.2.0',  status: 'generated', comps: 221, findings: 4, sources: ['agent'],                format: 'CycloneDX 1.6', gen: 'Jun 16, 2026', ver: 2, root: 'core-banking', path: '/opt/corebank' },
    { id: 'APP-OSB', name: 'OS / base platform', version: '—',      status: 'generated', comps: 63,  findings: 0, sources: ['agent'],                format: 'CycloneDX 1.6', gen: 'Jun 16, 2026', ver: 2, root: 'os-base', path: '/' },
  ],
  'EP-1': [{ id: 'APP-UPI',  name: 'UPI Switch',       version: '1.9.2',   status: 'generated', comps: 251, findings: 3, sources: ['agent'],           format: 'CycloneDX 1.6', gen: 'Jun 15, 2026', ver: 2, root: 'upi-switch', path: '/opt/upi' }],
  'EP-7': [{ id: 'APP-AIO',  name: 'AIOps Collector',  version: '8.7.408', status: 'generated', comps: 198, findings: 1, sources: ['agent', 'ci'],     format: 'CycloneDX 1.6', gen: 'Jun 16, 2026', ver: 4, root: 'aiops-collector', path: '/opt/motadata' }],
  'EP-5': [{ id: 'APP-LOAN', name: 'Loan Origination', version: '2.0.1',   status: 'generated', comps: 176, findings: 1, sources: ['agent'],           format: 'CycloneDX 1.6', gen: 'Jun 14, 2026', ver: 1, root: 'loan-origination', path: '/opt/loan' }],
  'EP-6': [{ id: 'APP-IB',   name: 'Internet Banking',  version: '4.4.0',   status: 'generated', comps: 142, findings: 0, sources: ['agent'],           format: 'SPDX 2.3',      gen: 'Jun 12, 2026', ver: 1, root: 'internet-banking', path: '/opt/ibank' }],
  'EP-2': [{ id: 'APP-POR',  name: 'Customer Portal',   version: '1.2.0',   status: 'partial',   comps: 88,  findings: 0, sources: ['agent'],           format: 'CycloneDX 1.6', gen: 'Jun 09, 2026', ver: 1, root: 'customer-portal', path: '/opt/portal' }],
  'EP-8': [],
};
const SRC_ORDER = ['agent', 'ci', 'vendor'];
// aggregate a host's products into an endpoint-level SBOM summary
function endpointSbomSummary(epId) {
  const ps = ENDPOINT_PRODUCTS[epId] || [];
  if (!ps.length) return { status: 'none', products: 0, comps: 0, findings: 0, sources: [], gen: '—' };
  return {
    status: ps.every(p => p.status === 'generated') ? 'generated' : 'partial',
    products: ps.length,
    comps: ps.reduce((a, p) => a + p.comps, 0),
    findings: ps.reduce((a, p) => a + p.findings, 0),
    sources: [...new Set(ps.flatMap(p => p.sources))].sort((a, b) => SRC_ORDER.indexOf(a) - SRC_ORDER.indexOf(b)),
    gen: ps[0].gen,
  };
}

// ---- CBOM: cryptographic assets per endpoint (certs, algorithms, protocols, libraries) ----
// Mirrors the real process_bom scanner's filesystem-based CBOM (JDK trust-store certs via
// keytool + crypto-lib detection) — legacy-hash `risk` (MD5/MD2=HIGH, SHA1=MEDIUM) is kept
// as its own axis from `quantumVulnerable` (RSA/ECC/DH regardless of key size, per NIST IR
// 8547 draft guidance) — deliberately not conflated, since they answer different questions.
// Each asset carries `product` so its CBOM is scoped to the same product/path the SBOM
// uses — one host runs several products, each with its own crypto footprint under its path.
const ENDPOINT_CRYPTO_ASSETS = {
  'EP-4': [
    // Payments Web (/opt/payments) — current = living-CBOM v3 (see PRODUCT_CBOM['APP-PAY'])
    { id: 'CA-1', product: 'APP-PAY', name: '*.paymentsweb.internal', type: 'certificate', algorithm: 'RSA-3072',  sigAlg: 'SHA256withRSA', quantumVulnerable: true,  risk: 'LOW',    location: '/opt/payments · nginx TLS', expiry: 'Mar 14, 2027', sources: ['agent'] },
    { id: 'CA-2', product: 'APP-PAY', name: 'TLS listener :8443',     type: 'protocol',    algorithm: 'TLS 1.3 · ECDHE-RSA-AES256-GCM', sigAlg: '', quantumVulnerable: true, risk: 'LOW', location: '/opt/payments/nginx.conf', expiry: '—', sources: ['agent'] },
    { id: 'CA-3', product: 'APP-PAY', name: 'legacy-auth-signer',     type: 'algorithm',   algorithm: 'MD5withRSA', sigAlg: 'MD5withRSA', quantumVulnerable: true, risk: 'HIGH', location: '/opt/payments/lib/auth-module.jar', expiry: '—', sources: ['agent'] },
    { id: 'CA-4', product: 'APP-PAY', name: 'bcprov (BouncyCastle)',  type: 'library',     algorithm: 'Crypto provider (JCE)', sigAlg: '', quantumVulnerable: false, risk: 'LOW', location: '/opt/payments/lib/bcprov-jdk18on.jar', expiry: '—', sources: ['agent'] },
    { id: 'CA-5', product: 'APP-PAY', name: 'ML-DSA-65 signing key',  type: 'key',         algorithm: 'ML-DSA-65', sigAlg: 'ML-DSA-65', quantumVulnerable: false, risk: 'LOW', location: '/opt/payments/keys', expiry: 'Aug 01, 2028', sources: ['agent'] },
    // Reporting Service (/opt/reporting)
    { id: 'CA-6', product: 'APP-RPT', name: '*.reporting.internal',   type: 'certificate', algorithm: 'RSA-2048',  sigAlg: 'SHA256withRSA', quantumVulnerable: true,  risk: 'LOW',    location: '/opt/reporting · TLS', expiry: 'Jan 22, 2028', sources: ['agent'] },
    { id: 'CA-7', product: 'APP-RPT', name: 'legacy-batch-checksum',  type: 'algorithm',   algorithm: 'SHA1withRSA', sigAlg: 'SHA1withRSA', quantumVulnerable: true, risk: 'MEDIUM', location: '/opt/reporting/batch-core.jar', expiry: '—', sources: ['agent'] },
    // OS / base platform (/) — shared trust-store roots
    { id: 'CA-8', product: 'APP-OSB', name: 'DigiCert Global Root CA', type: 'certificate', algorithm: 'RSA-4096',  sigAlg: 'SHA256withRSA', quantumVulnerable: true, risk: 'LOW', location: 'JDK trust store (cacerts)', expiry: 'Nov 09, 2031', sources: ['agent'] },
    { id: 'CA-9', product: 'APP-OSB', name: 'Microsoft Windows Root',  type: 'certificate', algorithm: 'RSA-2048',  sigAlg: 'SHA256withRSA', quantumVulnerable: true, risk: 'LOW', location: 'Windows cert store (ROOT)', expiry: 'Oct 22, 2029', sources: ['agent'] },
  ],
  'EP-3': [
    { id: 'CA-10', product: 'APP-CORE', name: '*.corebanking.internal', type: 'certificate', algorithm: 'RSA-2048', sigAlg: 'SHA256withRSA', quantumVulnerable: true, risk: 'LOW', location: '/opt/corebank · TLS', expiry: 'Jan 22, 2028', sources: ['agent'] },
    { id: 'CA-11', product: 'APP-CORE', name: 'legacy-batch-checksum',  type: 'algorithm',   algorithm: 'SHA1withRSA', sigAlg: 'SHA1withRSA', quantumVulnerable: true, risk: 'MEDIUM', location: '/opt/corebank/batch-core.jar', expiry: '—', sources: ['agent'] },
  ],
  'EP-1': [
    { id: 'CA-12', product: 'APP-UPI', name: '*.upiswitch.internal', type: 'certificate', algorithm: 'ECC-P256', sigAlg: 'SHA256withECDSA', quantumVulnerable: true, risk: 'LOW', location: '/opt/upi · TLS', expiry: 'Aug 03, 2027', sources: ['agent'] },
  ],
  'EP-6': [
    { id: 'CA-13', product: 'APP-IB', name: '*.internetbanking.internal', type: 'certificate', algorithm: 'RSA-2048', sigAlg: 'SHA256withRSA', quantumVulnerable: true, risk: 'LOW', location: '/opt/ibank · TLS', expiry: 'May 30, 2027', sources: ['agent'] },
  ],
  // EP-8 has no SBOM products yet (not ingested/scanned) but the agent can still
  // discover crypto assets independently — the real-world case for a CBOM-only CI.
  // No product mapping → falls under a host-level scope.
  'EP-8': [
    { id: 'CA-14', product: null, name: 'Windows user cert (flotomate)', type: 'certificate', algorithm: 'RSA-2048', sigAlg: 'SHA256withRSA', quantumVulnerable: true, risk: 'LOW', location: 'Windows certificate store (MY)', expiry: 'Sep 02, 2026', sources: ['agent'] },
  ],
};
// crypto assets scoped to one product (or all host assets when no product is selected)
function cryptoForProduct(epId, prodId) {
  const all = ENDPOINT_CRYPTO_ASSETS[epId] || [];
  if (!prodId) return all;
  return all.filter(a => a.product === prodId);
}
// aggregate a host's crypto assets into a CBOM summary
function endpointCbomSummary(epId) {
  const ca = ENDPOINT_CRYPTO_ASSETS[epId] || [];
  if (!ca.length) return { status: 'none', assets: 0, quantumVulnerable: 0, highRisk: 0 };
  return {
    status: 'generated',
    assets: ca.length,
    quantumVulnerable: ca.filter(a => a.quantumVulnerable).length,
    highRisk: ca.filter(a => a.risk === 'HIGH').length,
  };
}

// ---- Living CBOM: per-product version history + snapshots for the Compare view ----
//  Parallels ENDPOINT_SBOM_SNAPSHOTS. Each snapshot maps asset-name → its algorithm at
//  that version; the compare diffs the algorithms (a cert re-keyed RSA-2048→RSA-3072, a
//  protocol raised TLS 1.2→1.3, a weak asset retired, a PQC key introduced). Products
//  without an entry fall back to a single "current" version (no compare).
const PRODUCT_CBOM = {
  'APP-PAY': {
    versions: [
      { v: 3, when: 'Jun 16, 2026 08:33 AM', note: 'cert RSA-2048→3072 · TLS 1.2→1.3 · SSLv3 disabled · PQC key added' },
      { v: 2, when: 'Jun 09, 2026 06:12 AM', note: '+1 crypto library' },
      { v: 1, when: 'May 30, 2026 06:40 PM', note: 'initial crypto scan' },
    ],
    snapshots: {
      1: { '*.paymentsweb.internal': 'RSA-2048', 'TLS listener :8443': 'TLS 1.2 · ECDHE-RSA', 'legacy-auth-signer': 'MD5withRSA', 'SSLv3 listener :443': 'SSLv3 · RC4' },
      2: { '*.paymentsweb.internal': 'RSA-2048', 'TLS listener :8443': 'TLS 1.2 · ECDHE-RSA', 'legacy-auth-signer': 'MD5withRSA', 'SSLv3 listener :443': 'SSLv3 · RC4', 'bcprov (BouncyCastle)': 'Crypto provider (JCE)' },
      3: { '*.paymentsweb.internal': 'RSA-3072', 'TLS listener :8443': 'TLS 1.3 · ECDHE-RSA', 'legacy-auth-signer': 'MD5withRSA', 'bcprov (BouncyCastle)': 'Crypto provider (JCE)', 'ML-DSA-65 signing key': 'ML-DSA-65' },
    },
  },
  'APP-RPT': {
    versions: [
      { v: 2, when: 'Jun 15, 2026 02:10 AM', note: 'weak SHA-1 batch signer newly detected' },
      { v: 1, when: 'May 28, 2026 09:00 PM', note: 'initial crypto scan' },
    ],
    snapshots: {
      1: { '*.reporting.internal': 'RSA-2048' },
      2: { '*.reporting.internal': 'RSA-2048', 'legacy-batch-checksum': 'SHA1withRSA' },
    },
  },
};
// Per-asset metadata for the CBOM compare detail (type/location/expiry), sourced from the
// live asset lists plus a few compare-only (retired) assets.
const CBOM_ASSET_META = (() => {
  const m = {};
  Object.values(ENDPOINT_CRYPTO_ASSETS).flat().forEach(a => { m[a.name] = { type: a.type, location: a.location, expiry: a.expiry }; });
  m['SSLv3 listener :443'] = { type: 'protocol', location: '/opt/payments/nginx.conf (legacy vhost)', expiry: '—' };
  return m;
})();

// ---- AI BOM: AI/ML components per product (models, datasets, ML frameworks) ----
//  Third bill-of-materials type, same product-scoped model as SBOM/CBOM. Two independent
//  risk axes (mirroring CBOM's quantum/legacy-hash split): `provenance` — supply-chain
//  trust of the artifact (Verified / Internal / Unverified) — and `licenseRisk` — usage
//  restrictions, since many model licenses are non-commercial or restrictive.
const ENDPOINT_AI_ASSETS = {
  'EP-4': [
    // Payments Web (/opt/payments) — current = living-AIBOM v3 (see PRODUCT_AIBOM['APP-PAY'])
    { id: 'AI-1', product: 'APP-PAY', name: 'fraud-scorer',         type: 'model',     modelType: 'Gradient-boosted classifier', version: '2.3.0',  provider: 'In-house ML platform',   license: 'Proprietary',        provenance: 'Internal', licenseRisk: 'LOW',    location: '/opt/payments/models/fraud' },
    { id: 'AI-2', product: 'APP-PAY', name: 'llama-3-8b-instruct',  type: 'model',     modelType: 'LLM · 8B instruct',           version: '1.0',    provider: 'Meta · via HuggingFace', license: 'Llama 3 Community',   provenance: 'Verified', licenseRisk: 'HIGH',   location: '/opt/payments/models/llm' },
    { id: 'AI-3', product: 'APP-PAY', name: 'xgboost',              type: 'framework', modelType: 'ML framework',                version: '2.0.3',  provider: 'OSS · DMLC',             license: 'Apache-2.0',         provenance: 'Verified', licenseRisk: 'LOW',    location: '/opt/payments/lib' },
    { id: 'AI-4', product: 'APP-PAY', name: 'onnxruntime',          type: 'framework', modelType: 'Inference runtime',           version: '1.17.0', provider: 'OSS · Microsoft',        license: 'MIT',                provenance: 'Verified', licenseRisk: 'LOW',    location: '/opt/payments/lib' },
    { id: 'AI-5', product: 'APP-PAY', name: 'fraud-training-set',   type: 'dataset',   modelType: 'Training data',               version: '2025Q1', provider: 'In-house',               license: 'Proprietary · PII',  provenance: 'Internal', licenseRisk: 'MEDIUM', location: '/opt/payments/data' },
    // Reporting Service (/opt/reporting)
    { id: 'AI-6', product: 'APP-RPT', name: 'report-summarizer',    type: 'model',     modelType: 'LLM · summarization (API)',   version: '1.2.0',  provider: 'OpenAI · API',           license: 'Commercial (API ToS)', provenance: 'Verified', licenseRisk: 'MEDIUM', location: '/opt/reporting (API egress)' },
    { id: 'AI-7', product: 'APP-RPT', name: 'scikit-learn',         type: 'framework', modelType: 'ML framework',                version: '1.4.0',  provider: 'OSS',                    license: 'BSD-3-Clause',       provenance: 'Verified', licenseRisk: 'LOW',    location: '/opt/reporting/lib' },
  ],
  'EP-1': [
    { id: 'AI-8', product: 'APP-UPI', name: 'anomaly-detector',     type: 'model',     modelType: 'Autoencoder',                 version: '1.1.0',  provider: 'In-house',               license: 'Proprietary',        provenance: 'Internal', licenseRisk: 'LOW',    location: '/opt/upi/models' },
  ],
};
// AI/ML components scoped to one product (or all host assets when no product is selected)
function aiForProduct(epId, prodId) {
  const all = ENDPOINT_AI_ASSETS[epId] || [];
  if (!prodId) return all;
  return all.filter(a => a.product === prodId);
}
function endpointAibomSummary(epId) {
  const a = ENDPOINT_AI_ASSETS[epId] || [];
  return { assets: a.length, models: a.filter(x => x.type === 'model').length, highLicense: a.filter(x => x.licenseRisk === 'HIGH').length };
}

// ---- Living AI BOM: per-product version history + snapshots for the Compare view ----
//  Same shape as ENDPOINT_SBOM_SNAPSHOTS / PRODUCT_CBOM — snapshot maps component-name →
//  its version; the compare diffs versions (a model retrained, a framework bumped, a new
//  LLM introduced, a baseline retired). Component versions are semver-ish, so the compare
//  reuses the SBOM semver-bump highlighting.
const PRODUCT_AIBOM = {
  'APP-PAY': {
    versions: [
      { v: 3, when: 'Jun 16, 2026 08:33 AM', note: '+llama-3 LLM (license-flagged) · fraud model 2.1→2.3 · xgboost major bump · logreg retired' },
      { v: 2, when: 'Jun 09, 2026 06:12 AM', note: '+onnxruntime inference runtime' },
      { v: 1, when: 'May 30, 2026 06:40 PM', note: 'initial AI scan' },
    ],
    snapshots: {
      1: { 'fraud-scorer': '2.1.0', 'xgboost': '1.7.6', 'fraud-training-set': '2024Q4', 'logreg-baseline': '0.9.0' },
      2: { 'fraud-scorer': '2.1.0', 'xgboost': '1.7.6', 'fraud-training-set': '2024Q4', 'logreg-baseline': '0.9.0', 'onnxruntime': '1.16.0' },
      3: { 'fraud-scorer': '2.3.0', 'xgboost': '2.0.3', 'fraud-training-set': '2025Q1', 'onnxruntime': '1.17.0', 'llama-3-8b-instruct': '1.0' },
    },
  },
};
// Per-asset metadata for the AI BOM compare detail, from the live lists + a retired model.
const AI_ASSET_META = (() => {
  const m = {};
  Object.values(ENDPOINT_AI_ASSETS).flat().forEach(a => { m[a.name] = { type: a.type, modelType: a.modelType, provider: a.provider, license: a.license, provenance: a.provenance, licenseRisk: a.licenseRisk, location: a.location }; });
  m['logreg-baseline'] = { type: 'model', modelType: 'Logistic-regression baseline', provider: 'In-house', license: 'Proprietary', provenance: 'Internal', licenseRisk: 'LOW', location: '/opt/payments/models' };
  return m;
})();

// ---- Other dashboards (Patch / Asset) — fully built, matching the live widgets ----
const DASH_DATA = {
  'Patch Dashboard': {
    kpis: [
      { value: 73, label: 'Missing Patches' }, { value: 36, label: 'Missing Security Patches' },
      { value: 4, label: 'Missing Antivirus Patches' }, { value: 0, label: 'Missing Patches awaiting Approval' },
      { value: 0, label: 'Vulnerable Systems' }, { value: 6, label: 'Health Systems' },
    ],
    charts: [
      { title: 'System Health Dashboard', type: 'pie', data: [
        { name: 'Healthy', value: 6, color: 'var(--brand)' }, { name: 'Vulnerable', value: 0, color: 'var(--sev-medium)' }, { name: 'Highly Vulnerable', value: 2, color: 'var(--sev-high)' } ] },
      { title: 'Severity Wise Missing Patches', type: 'pie', data: [
        { name: 'Critical', value: 12, color: 'var(--brand)' }, { name: 'Important', value: 24, color: 'var(--sev-medium)' }, { name: 'Moderate', value: 0, color: 'var(--sev-high)' }, { name: 'Low', value: 2, color: 'var(--prio-urgent)' }, { name: 'Unspecified', value: 35, color: 'var(--brand-alt)' } ] },
      { title: 'Category Wise Missing Patches', type: 'pie', data: [
        { name: 'Security Updates', value: 36, color: 'var(--brand)' }, { name: 'Updates', value: 32, color: 'var(--prio-urgent)' }, { name: 'Definition Updates', value: 4, color: 'var(--sev-high)' }, { name: 'Update Rollups', value: 1, color: 'var(--sev-medium)' } ] },
    ],
  },
  'Asset Dashboard': {
    kpis: [
      { value: 9, label: 'Total Hardware Assets' }, { value: 9, label: 'Total Computers' },
      { value: 1, label: 'UnAssigned Hardware Assets' }, { value: 0, label: 'Total Managed Softwares' },
      { value: 0, label: 'Total Prohibited Softwares' }, { value: 0, label: 'Total Non IT Assets' },
    ],
    charts: [
      { title: 'Hardware Asset By Location', type: 'bar', data: [{ name: 'Asia', value: 1 }, { name: 'None', value: 8 }] },
      { title: 'Hardware Asset By Status', type: 'bar', data: [{ name: 'In Stock', value: 0 }, { name: 'In Use', value: 9 }, { name: 'Missing', value: 0 }, { name: 'Retired', value: 0 }] },
      { title: 'Software By Software Category', type: 'bar', data: [{ name: 'None', value: 327 }] },
      { title: 'Hardware Asset By Vendor', type: 'bar', data: [{ name: 'Unassigned', value: 9 }] },
      { title: 'Software By Software Type', type: 'bar', data: [{ name: 'None', value: 327 }] },
    ],
  },
};
