# Motadata ServiceOps — UI Clone

A static, front-end recreation of the **Motadata ServiceOps** authenticated app
(everything except the login page). Built to match the live instance's look —
Poppins typeface, the `#009ddc` brand blue, the real Font Awesome Light icon set,
and the actual page layouts/data observed at `http://172.16.12.156`.

This is a **visual mock only**: there is no backend, no authentication, and no
network calls. All data is hard-coded in `js/data.js`.

## How to open

**Option A — double-click:** open `index.html` in any browser. It works straight
from the filesystem (`file://`). Poppins is loaded from Google Fonts when online;
offline it falls back to the system sans-serif.

**Option B — local server** (nicer for hash routing / caching):

```bash
cd ..            # the ServiceOps folder
python3 -m http.server 8765
# then visit http://localhost:8765/clone/index.html
```

## Pages (hash routes)

| Route | Page |
|-------|------|
| `#/dashboard`   | Vulnerability Dashboard (KPIs + pie charts, dashboard switcher) |
| `#/t/request`   | Requests — 96 rows, paginated, colored status/priority |
| `#/t/problem`   | Problems (empty state) |
| `#/t/change`    | Changes (empty state) |
| `#/t/release`   | Releases (empty state) |
| `#/cmdb/cmdb`   | CMDB — CI tree + 2 configuration items |
| `#/project`     | Projects (empty state) |
| `#/knowledge`   | Knowledge Base — folders + Most Read/Helpful |
| `#/reports`     | Reports — category nav + permission-limited view |
| `#/my-approval` | My Approvals — tabbed |
| `#/my-tasks`    | My Tasks (empty state) |
| `#/calendar`    | Technician/Request week calendar |
| `#/admin`       | Admin console — config sections |
| `#/asset` / `#/asset/software` | Hardware Assets (9 machines) / Software Assets (327, with **Origin / License / PURL** columns) — flyout: Hardware / Software / Non-IT / Consumable |
| `#/asset/software/<id>` | Software Asset detail — for SBOM-pushed components, the full **SBOM → asset-cycle trace** (provenance, parentAsset/CI/endpoint links, the CVEs it introduces) |
| `#/vulnerability` / `#/vulnerability/endpoint` | Detected CVEs (2,793) / Endpoints (8) — flyout: Detected CVEs / Endpoints |
| `#/patch` / `#/patch/endpoint` | Patches (73) / Endpoints (8) — flyout: Patches / Endpoints |
| `#/computer/<id>` | Endpoint detail — unified Asset ↔ CI ↔ Agent view, tabbed; the **SBOM tab** shows the agent-generated CycloneDX SBOM (asset-native generation: components, living-SBOM versions, CMDB-link, CERT-In origin fields) |
| `#/deployment`  | Deployments (empty state, matching the live instance) |

### BOM — Supply-Chain Risk module (`New`)

A 7-screen software-supply-chain / SBOM module, ported from a Claude Design
bundle and re-skinned to the ServiceOps look. Reached via the **BOM** rail icon
(hover for the sub-menu flyout).

| Route | Screen |
|-------|--------|
| `#/bom`             | Supply-Chain Risk dashboard (KPIs, severity donut, at-risk services, SLA, PQC) |
| `#/bom/inventory`   | Component Inventory — PURL query + sortable/filterable components table |
| `#/bom/component`   | Component detail (log4j-core) — tabs: assets / vulns / provenance / license |
| `#/bom/findings`    | Findings Queue — composite risk scoring, VEX status, bulk actions |
| `#/bom/finding`     | Finding detail — remediation timeline + VEX audit trail |
| `#/bom/reports`     | Compliance Report Pack — framework cards + CERT-In 21-field conformance |
| `#/bom/datasources` | Data-Source Health — air-gapped feed status |

## File layout

```
clone/
  index.html        entry point (loads CSS + the 3 scripts)
  assets/
    logo.png        the real Motadata logo
    styles.css      all styling + design tokens (CSS variables)
    bom.css         BOM module styles (ServiceOps-themed, scoped under `.bom`)
  js/
    icons.js        Font Awesome Light SVGs (extracted from the live app)
    data.js         all mock data (nav, dashboards, requests, CMDB, admin…)
    bom.js          BOM module — feather icons, data, 7 screens + interactions
    app.js          router, app shell, page renderers, SVG charts
```

## What's interactive

Sidebar/header navigation, rail **flyout sub-menus** (Asset / Vulnerability /
Patch / BOM), the dashboard selector dropdown, the **+** create menu, list
pagination, tabs, report categories, and clickable Endpoint rows → detail view.

The **Vulnerability**, **Patch** and **Asset** dashboards are fully built with
real widgets (pie + bar charts); the remaining dashboards in the switcher show an
empty state.
