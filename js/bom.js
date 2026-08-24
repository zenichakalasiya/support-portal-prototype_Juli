/* ===========================================================================
   BOM (Supply-Chain Risk) module — ported from the BOMS design bundle into the
   ServiceOps clone's vanilla-JS style, re-skinned via bom.css.
   Exposes BOM.render(view, screenKey) + BOM.routes.
   =========================================================================== */
(function () {
  /* ---- feather-style icon set (from the BOMS bundle) ------------------- */
  const P = {
    grid: "M3 3h7v7H3zM14 3h7v7h-7zM14 14h7v7h-7zM3 14h7v7H3z",
    server: "M4 4h16v6H4zM4 14h16v6H4z|M7 7h.01M7 17h.01",
    cube: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z|M3.27 7 12 12l8.73-5M12 22V12",
    patch: "M14.7 6.3a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1|M9.3 17.7a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1",
    shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
    layers: "M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
    settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z|M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z",
    search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
    chevD: "M6 9l6 6 6-6", chevR: "M9 6l6 6-6 6", chevL: "M15 6l-6 6 6 6",
    plus: "M12 5v14M5 12h14",
    download: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
    filter: "M22 3H2l8 9.5V19l4 2v-8.5L22 3z",
    alert: "M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01",
    check: "M20 6 9 17l-5-5",
    checkCircle: "M22 11.1V12a10 10 0 1 1-5.9-9.1M22 4 12 14.01l-3-3",
    x: "M18 6 6 18M6 6l12 12",
    clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2",
    link: "M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1",
    external: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3",
    file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6",
    fileText: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8",
    git: "M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM15 6a9 9 0 0 1-9 9",
    robot: "M12 2v4M5 10h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM9 15h.01M15 15h.01M12 6a2 2 0 1 0 0 .01",
    building: "M3 21h18M5 21V7l7-4 7 4v14M9 9h.01M9 13h.01M9 17h.01M15 9h.01M15 13h.01M15 17h.01",
    lock: "M5 11h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4",
    unlock: "M5 11h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 9.9-1",
    fingerprint: "M12 10a2 2 0 0 0-2 2c0 1.5.5 3 1 4M7 6.5A6 6 0 0 1 18 12c0 2 .3 3.5 1 5M12 6a6 6 0 0 0-6 6c0 2-.3 3 .5 5M16 11.5c.2 3 .5 4.5 1.5 6.5M12 14c0 3 .5 5 1.5 7",
    scale: "M12 3v18M8 21h8M5 7l-3 7h6zM19 7l-3 7h6zM5 7l7-2 7 2",
    flag: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7",
    arrowR: "M5 12h14M13 6l6 6-6 6",
    refresh: "M21 2v6h-6M3 12a9 9 0 0 1 15-6.7L21 8M3 22v-6h6M21 12a9 9 0 0 1-15 6.7L3 16",
    sliders: "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",
    zap: "M13 2 3 14h9l-1 8 10-12h-9z",
    globe: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z",
    eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
    user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  };
  function bi(name, size, style, cls) {
    const raw = P[name] || "";
    const paths = raw.split("|").map((d) => `<path d="${d}"></path>`).join("");
    const s = size || 16;
    return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"${cls ? ` class="${cls}"` : ""}${style ? ` style="${style}"` : ""}>${paths}</svg>`;
  }

  const SEV = {
    crit: { label: "Critical", cls: "sev-crit", color: "var(--c-crit)" },
    high: { label: "High", cls: "sev-high", color: "var(--c-high)" },
    med:  { label: "Medium", cls: "sev-med", color: "var(--c-med)" },
    low:  { label: "Low", cls: "sev-low", color: "var(--c-low)" },
  };
  const SROUTE = { s1: "#/bom", s2: "#/bom/inventory", s3: "#/bom/component", s4: "#/bom/findings", s5: "#/bom/finding", s6: "#/bom/reports", s8: "#/bom/sboms" };
  const nav = (s) => `data-nav="${SROUTE[s]}"`;

  /* ====================================================================== */
  /* SCREEN 1 — Supply-Chain Risk Dashboard                                 */
  /* ====================================================================== */
  const SERVICES = [
    { name: "Retail Payments", score: 92, sev: "crit", findings: 87, crit: 6, exposed: true, tier: "Tier-0" },
    { name: "UPI Switch", score: 88, sev: "crit", findings: 64, crit: 4, exposed: true, tier: "Tier-0" },
    { name: "Core Banking", score: 81, sev: "high", findings: 119, crit: 3, exposed: false, tier: "Tier-0" },
    { name: "Internet Banking", score: 74, sev: "high", findings: 73, crit: 2, exposed: true, tier: "Tier-1" },
    { name: "Loan Origination", score: 66, sev: "med", findings: 41, crit: 1, exposed: true, tier: "Tier-1" },
  ];
  const SLA_ROWS = [
    { key: "crit", target: "24h", open: 142, breach: 9 },
    { key: "high", target: "7d", open: 358, breach: 28 },
    { key: "med", target: "30d", open: 511, breach: 14 },
    { key: "low", target: "90d", open: 273, breach: 3 },
  ];
  function donut(data, total, centerLabel) {
    let acc = 0;
    const stops = data.map((d) => {
      const a = (acc / total) * 100; acc += d.value; const b = (acc / total) * 100;
      return `${SEV[d.key].color} ${a}% ${b}%`;
    }).join(", ");
    const legend = data.map((d) => `
      <div class="legend-row">
        <span class="sw" style="background:${SEV[d.key].color}"></span>
        <span>${SEV[d.key].label}</span>
        <span class="lv tnum">${d.value.toLocaleString()}</span>
        <span class="lp tnum">${Math.round((d.value / total) * 100)}%</span>
      </div>`).join("");
    return `<div class="donut-wrap">
      <div class="donut" style="background:conic-gradient(${stops})">
        <div class="donut-center"><div><div class="n tnum">${total.toLocaleString()}</div><div class="l">${centerLabel || "Open"}</div></div></div>
      </div>
      <div class="legend">${legend}</div>
    </div>`;
  }
  function kpi(o) {
    return `<div class="kpi">
      <div class="kpi-top"><div class="kpi-ico" style="background:${o.iconBg};color:${o.iconColor}">${bi(o.icon, 16)}</div>${o.label}</div>
      <div class="kpi-val tnum">${o.value}${o.unit ? `<span class="unit"> ${o.unit}</span>` : ""}</div>
      <div class="kpi-meta">
        ${o.trend ? `<span class="trend ${o.trendDir}">${bi("arrowR", 12, `transform:rotate(${o.trendDir === "up" ? "-45deg" : "45deg"})`)}${o.trend}</span>` : ""}
        <span>${o.meta}</span>
      </div>
      ${o.bar != null ? `<div class="kpi-bar"><i style="width:${o.bar}%;background:${o.barColor}"></i></div>` : ""}
    </div>`;
  }
  function cbomFleetTotals() {
    const map = (typeof ENDPOINT_CRYPTO_ASSETS !== "undefined") ? ENDPOINT_CRYPTO_ASSETS : {};
    const all = Object.values(map).flat();
    const total = all.length || 1;
    const qv = all.filter((a) => a.quantumVulnerable).length;
    return { total: all.length, quantumVulnerable: qv, pct: Math.round((qv / total) * 100) };
  }
  function dashboard() {
    const cbomTotals = cbomFleetTotals();
    const donutData = [{ key: "crit", value: 142 }, { key: "high", value: 358 }, { key: "med", value: 511 }, { key: "low", value: 273 }];
    const totalBreach = SLA_ROWS.reduce((a, r) => a + r.breach, 0);
    const services = SERVICES.map((s) => `
      <div class="svc-row">
        <div>
          <div class="svc-name row gap8">${s.name}
            <span class="pill">${s.tier}</span>
            ${s.exposed ? `<span class="pill" style="color:var(--c-high);border-color:var(--c-high-line);background:var(--c-high-soft)">${bi("globe", 11)} Internet-facing</span>` : ""}
          </div>
          <div class="svc-meta">${s.findings} findings · ${s.crit} critical components</div>
        </div>
        <div class="track" title="${s.score} / 100"><i style="width:${s.score}%;background:${SEV[s.sev].color}"></i></div>
        <div class="svc-score tnum">${s.score}<small>RISK</small></div>
      </div>`).join("");
    const sla = SLA_ROWS.map((r) => {
      const onTrack = r.open - r.breach, pctOk = (onTrack / r.open) * 100;
      return `<div class="sla-row">
        <div class="row gap8"><span class="badge ${SEV[r.key].cls}"><span class="d"></span>${SEV[r.key].label}</span></div>
        <div>
          <div class="track" style="height:9px">
            <i style="width:${pctOk}%;background:${SEV[r.key].color};opacity:.85"></i>
            <i style="width:${100 - pctOk}%;background:var(--c-surface3);${r.breach ? "border-left:2px solid var(--c-crit)" : ""}"></i>
          </div>
          <div style="font-size:10.5px;color:var(--c-text4);margin-top:4px">SLA target ${r.target} · ${onTrack} on track</div>
        </div>
        <div class="sla-counts">${r.breach ? `<b>${r.breach}</b> breached` : `<span style="color:var(--c-ok)">0 breached</span>`}</div>
      </div>`;
    }).join("");

    return `
      <div class="page">
        <div class="page-head">
          <div>
            <div class="breadcrumb">${bi("cube", 13)} <b>BOM</b> ${bi("chevR", 12)} Supply-Chain Risk</div>
            <h1 class="page-title">Supply-Chain Risk</h1>
            <div class="page-sub">SBOM coverage, component exposure and remediation across 12,400 managed assets.</div>
          </div>
          <div class="page-actions">
            <button class="btn">${bi("refresh", 15)} Re-scan</button>
            <button class="btn">${bi("download", 15)} Generate report</button>
            <button class="btn btn-primary" ${nav("s8")}>${bi("layers", 15)} View BOM Inventory</button>
          </div>
        </div>

        <div class="kpi-grid">
          ${kpi({ icon: "layers", iconBg: "var(--c-brand-soft)", iconColor: "var(--c-brand)", label: "SBOM coverage", value: "91", unit: "%", meta: "11,284 of 12,400 assets", trend: "3.2 pts", trendDir: "down", bar: 91, barColor: "var(--c-brand)" })}
          ${kpi({ icon: "alert", iconBg: "var(--c-high-soft)", iconColor: "var(--c-high)", label: "Open findings", value: "1,284", meta: "across 412 assets", trend: "6.1%", trendDir: "up", bar: 62, barColor: "var(--c-high)" })}
          ${kpi({ icon: "clock", iconBg: "var(--c-crit-soft)", iconColor: "var(--c-crit)", label: "High-severity past SLA", value: "37", meta: "needs escalation", trend: "4 today", trendDir: "up", bar: 28, barColor: "var(--c-crit)" })}
          ${kpi({ icon: "cube", iconBg: "var(--c-purple-soft)", iconColor: "var(--c-purple)", label: "Components tracked", value: "6,120", meta: "847 unique libraries", trend: "124 new", trendDir: "up", bar: 78, barColor: "var(--c-purple)" })}
        </div>

        <div class="grid-2">
          <div class="card">
            <div class="card-head"><h3>Findings by severity</h3><span class="spacer"></span><span class="link" ${nav("s4")}>View queue</span></div>
            <div class="card-pad">
              ${donut(donutData, 1284)}
              <div class="divider"></div>
              <div class="row between" style="font-size:12px;color:var(--c-text3)">
                <span><b style="color:var(--c-crit)">142</b> critical require action in &lt; 24h</span>
                <span class="row gap6">${bi("shield", 13, "color:var(--c-high)")} 64 are KEV-listed</span>
              </div>
            </div>
          </div>
          <div class="card">
            <div class="card-head"><h3>Top at-risk business services</h3><span class="sub">· ranked by composite risk</span><span class="spacer"></span><span class="link" ${nav("s2")}>Software Components</span></div>
            <div class="card-pad" style="padding-top:4px;padding-bottom:6px">${services}</div>
          </div>
        </div>

        <div class="grid-sla">
          <div class="card">
            <div class="card-head"><h3>Remediation SLA status</h3><span class="spacer"></span>
              <span style="font-size:12px;color:var(--c-text3)"><b style="color:var(--c-text)">${(1284 - totalBreach).toLocaleString()}</b> within SLA · <b style="color:var(--c-crit)">${totalBreach}</b> breached</span>
            </div>
            <div class="card-pad" style="padding-top:6px;padding-bottom:8px">${sla}</div>
          </div>
          <div class="card">
            <div class="card-pad">
              <div class="row between" style="align-items:flex-start">
                <span class="tag">${bi("fingerprint", 12)} CBOM · Cryptographic Bill of Materials</span>
                <span class="badge badge-purple">Preview</span>
              </div>
              <div style="font-size:17px;font-weight:600;letter-spacing:-0.01em;margin-top:12px">PQC migration timeline</div>
              <div style="font-size:12px;color:var(--c-text2);margin-top:5px;line-height:1.5">Crypto assets discovered across your CMDB, mapped against the real quantum-migration deadlines — not a vendor-specific claim.</div>
              <div style="margin-top:14px;display:flex;flex-direction:column;gap:9px">
                <div class="row gap10" style="align-items:flex-start">
                  <span class="badge badge-neutral" style="flex-shrink:0;min-width:38px;justify-content:center">2027</span>
                  <span style="font-size:11.5px;color:var(--c-text2);line-height:1.4">CNSA 2.0 required for new national-security systems (NSA)</span>
                </div>
                <div class="row gap10" style="align-items:flex-start">
                  <span class="badge sev-med" style="flex-shrink:0;min-width:38px;justify-content:center">2030</span>
                  <span style="font-size:11.5px;color:var(--c-text2);line-height:1.4">RSA / ECC deprecated for federal use (NIST IR 8547, draft)</span>
                </div>
                <div class="row gap10" style="align-items:flex-start">
                  <span class="badge sev-crit" style="flex-shrink:0;min-width:38px;justify-content:center">2035</span>
                  <span style="font-size:11.5px;color:var(--c-text2);line-height:1.4">RSA / ECC disallowed · full PQC required (NIST IR 8547, CNSA 2.0)</span>
                </div>
              </div>
              <div class="divider" style="margin:14px 0 12px"></div>
              <div class="row between" style="align-items:flex-end">
                <div><div style="font-size:26px;font-weight:600;letter-spacing:-0.02em;color:var(--c-purple)" class="tnum">${cbomTotals.quantumVulnerable}</div><div style="font-size:11px;color:var(--c-text3)">crypto assets on the pre-2030 track (RSA/ECC)</div></div>
                <div style="text-align:right"><div style="font-size:26px;font-weight:600;letter-spacing:-0.02em" class="tnum">${cbomTotals.total}</div><div style="font-size:11px;color:var(--c-text3)">crypto assets tracked per CI</div></div>
              </div>
              <div class="track mt12" style="height:6px"><i style="width:${cbomTotals.pct}%;background:var(--c-purple)"></i></div>
              <button class="btn btn-sm" style="width:100%;margin-top:14px;justify-content:center" ${nav("s8")}>${bi("fingerprint", 14)} View crypto assets in BOM Inventory</button>
            </div>
          </div>
        </div>
      </div>`;
  }

  /* ====================================================================== */
  /* SCREEN 2 — Component Inventory                                          */
  /* ====================================================================== */
  const LIC = { permissive: { cls: "badge-neutral", flag: false }, restrictive: { cls: "badge-warn", flag: true }, unknown: { cls: "sev-crit", flag: true } };
  const SRC_META = { agent: { label: "Agent", cls: "pill-agent", ico: "robot" }, ci: { label: "CI pipeline", cls: "pill-ci", ico: "git" }, vendor: { label: "Vendor SBOM", cls: "pill-vendor", ico: "file" } };
  const COMPONENTS = [
    { name: "log4j-core", version: "2.14.1", eco: "maven", purl: "pkg:maven/org.apache.logging.log4j/log4j-core@2.14.1", assets: 23, findings: 4, sev: "crit", lic: "Apache-2.0", licType: "permissive", exposed: true, sources: ["agent", "ci", "vendor"], hot: true },
    { name: "xz-utils", version: "5.6.0", eco: "deb", purl: "pkg:deb/xz-utils@5.6.0", assets: 8, findings: 1, sev: "crit", lic: "GPL-2.0-or-later", licType: "restrictive", exposed: false, sources: ["agent", "vendor"] },
    { name: "spring-core", version: "5.3.18", eco: "maven", purl: "pkg:maven/org.springframework/spring-core@5.3.18", assets: 31, findings: 2, sev: "crit", lic: "Apache-2.0", licType: "permissive", exposed: true, sources: ["ci", "vendor"] },
    { name: "commons-text", version: "1.9", eco: "maven", purl: "pkg:maven/org.apache.commons/commons-text@1.9", assets: 19, findings: 1, sev: "crit", lic: "Apache-2.0", licType: "permissive", exposed: false, sources: ["agent", "ci"] },
    { name: "openssl", version: "3.0.1", eco: "generic", purl: "pkg:generic/openssl@3.0.1", assets: 142, findings: 3, sev: "high", lic: "Apache-2.0", licType: "permissive", exposed: true, sources: ["agent", "ci", "vendor"] },
    { name: "jackson-databind", version: "2.12.3", eco: "maven", purl: "pkg:maven/com.fasterxml.jackson.core/jackson-databind@2.12.3", assets: 44, findings: 3, sev: "high", lic: "Apache-2.0", licType: "permissive", exposed: false, sources: ["ci", "vendor"] },
    { name: "lodash", version: "4.17.20", eco: "npm", purl: "pkg:npm/lodash@4.17.20", assets: 67, findings: 2, sev: "high", lic: "MIT", licType: "permissive", exposed: true, sources: ["agent", "ci"] },
    { name: "golang.org/x/crypto", version: "0.16.0", eco: "golang", purl: "pkg:golang/golang.org/x/crypto@0.16.0", assets: 28, findings: 1, sev: "high", lic: "BSD-3-Clause", licType: "permissive", exposed: false, sources: ["ci"] },
    { name: "node-forge", version: "1.2.1", eco: "npm", purl: "pkg:npm/node-forge@1.2.1", assets: 12, findings: 1, sev: "med", lic: "GPL-2.0 / BSD-3", licType: "restrictive", exposed: true, sources: ["agent"] },
    { name: "zlib", version: "1.2.11", eco: "generic", purl: "pkg:generic/zlib@1.2.11", assets: 156, findings: 1, sev: "med", lic: "Zlib", licType: "permissive", exposed: false, sources: ["agent", "ci", "vendor"] },
    { name: "in.hdfc.auth-sdk", version: "1.4.2", eco: "internal", purl: "pkg:internal/in.hdfc/auth-sdk@1.4.2", assets: 53, findings: 0, sev: "low", lic: "Unknown", licType: "unknown", exposed: true, sources: ["vendor"] },
    { name: "pycryptodome", version: "3.9.8", eco: "pypi", purl: "pkg:pypi/pycryptodome@3.9.8", assets: 9, findings: 1, sev: "med", lic: "BSD-2-Clause", licType: "permissive", exposed: false, sources: ["agent"] },
  ];
  const ST = { key: "findings", dir: "desc" };       // sort state
  const CH = { lic: false, exposed: false };          // chip filter state
  function srcPills(sources) {
    return `<div class="row gap6">${sources.map((s) => `<span class="pill ${SRC_META[s].cls}" title="${SRC_META[s].label}">${bi(SRC_META[s].ico, 11, null, "ico")}${SRC_META[s].label}</span>`).join("")}</div>`;
  }
  function sortHead(id, label, align) {
    const active = ST.key === id;
    return `<th data-sort="${id}" class="${active ? "sorted" : ""}" style="text-align:${align || "left"}">
      <span class="sort" style="justify-content:${align === "right" ? "flex-end" : "flex-start"}">${label}${active ? bi("chevD", 12, `transform:rotate(${ST.dir === "asc" ? "180deg" : "0"})`) : ""}</span></th>`;
  }
  function inventory() {
    const rank = { crit: 4, high: 3, med: 2, low: 1 };
    let rows = COMPONENTS.slice();
    if (CH.lic) rows = rows.filter((r) => r.licType !== "permissive");
    if (CH.exposed) rows = rows.filter((r) => r.exposed);
    rows.sort((a, b) => {
      if (ST.key === "name") return ST.dir === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
      const av = ST.key === "sev" ? rank[a.sev] : a[ST.key], bv = ST.key === "sev" ? rank[b.sev] : b[ST.key];
      return ST.dir === "asc" ? av - bv : bv - av;
    });
    const chip = (k, label, ico) => `<div class="chip${CH[k] ? " on" : ""}" data-chip="${k}">${bi(ico, 13, null, "chip-icon")} ${label}${CH[k] ? bi("x", 12, null, "x") : ""}</div>`;
    const body = rows.map((r) => `
      <tr ${r.name === "log4j-core" ? `${nav("s3")} style="cursor:pointer"` : ""}>
        <td>
          <div class="row gap8">
            <span class="cell-strong mono" style="font-size:12.5px;white-space:nowrap">${r.name}</span>
            ${r.hot ? `<span class="badge sev-crit" style="height:18px">${bi("zap", 10)} KEV</span>` : ""}
            ${r.exposed ? bi("globe", 13, "color:var(--c-high)") : ""}
          </div>
          <div class="muted" style="font-size:11px;margin-top:2px;text-transform:capitalize">${r.eco}</div>
        </td>
        <td class="cell-mono">${r.version}</td>
        <td style="max-width:180px"><span class="cell-mono" style="font-size:11px;color:var(--c-text3);display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="${r.purl}">${r.purl}</span></td>
        <td class="num" style="text-align:right;font-weight:600">${r.assets}</td>
        <td class="num" style="text-align:right">${r.findings > 0 ? `<span style="font-weight:600">${r.findings}</span>` : `<span class="muted">0</span>`}</td>
        <td>${r.findings > 0 ? `<span class="badge ${SEV[r.sev].cls}"><span class="d"></span>${SEV[r.sev].label}</span>` : `<span class="badge badge-ok">${bi("check", 11)} Clear</span>`}</td>
        <td><span class="badge ${LIC[r.licType].cls}">${LIC[r.licType].flag ? bi("flag", 11) : ""}${r.lic}</span></td>
        <td>${srcPills(r.sources)}</td>
      </tr>`).join("");

    return `
      <div class="page">
        <div class="page-head">
          <div>
            <div class="breadcrumb">${bi("cube", 13)} <b>BOM</b> ${bi("chevR", 12)} Software Components</div>
            <h1 class="page-title">Software Components</h1>
            <div class="page-sub">6,120 components across 847 unique libraries, reconciled from 3 sources.</div>
          </div>
          <div class="page-actions">
            <button class="btn">${bi("sliders", 15)} Columns</button>
            <button class="btn">${bi("download", 15)} Export CSV</button>
          </div>
        </div>

        <div class="card">
          <div class="card-head">
            <h3>Components</h3><span class="sub">· ${rows.length} shown</span><span class="spacer"></span>
            <div class="chips">
              ${chip("sev", "Has critical", "alert")}
              ${chip("lic", "License risk", "scale")}
              ${chip("exposed", "Internet-facing", "globe")}
              ${chip("source", "Source", "layers")}
            </div>
          </div>
          <div class="table-wrap">
            <table class="data">
              <thead><tr>
                ${sortHead("name", "Component")}
                <th>Version</th><th>PURL</th>
                ${sortHead("assets", "# Assets", "right")}
                ${sortHead("findings", "# Findings", "right")}
                ${sortHead("sev", "Top severity")}
                <th>License</th><th>Sources</th>
              </tr></thead>
              <tbody>${body}</tbody>
            </table>
          </div>
        </div>
      </div>`;
  }
  function wireInventory(view) {
    view.querySelectorAll("th[data-sort]").forEach((th) => th.onclick = () => {
      const k = th.dataset.sort;
      if (ST.key === k) ST.dir = ST.dir === "desc" ? "asc" : "desc"; else { ST.key = k; ST.dir = "desc"; }
      rerender();
    });
    view.querySelectorAll("[data-chip]").forEach((c) => c.onclick = () => {
      const k = c.dataset.chip; if (k === "lic" || k === "exposed") { CH[k] = !CH[k]; rerender(); }
    });
  }

  /* ====================================================================== */
  /* SCREEN 3 — Component Detail                                             */
  /* ====================================================================== */
  const AFFECTED_CIS = [
    { ci: "PROD-PAY-WEB-03", env: "Production", tier: "Tier-0", svc: "Retail Payments", exposed: true, patch: "Patch available" },
    { ci: "PROD-UPI-SW-02", env: "Production", tier: "Tier-0", svc: "UPI Switch", exposed: true, patch: "Patch available" },
    { ci: "PROD-CORE-APP-11", env: "Production", tier: "Tier-0", svc: "Core Banking", exposed: false, patch: "Patch available" },
    { ci: "PROD-IB-APP-07", env: "Production", tier: "Tier-1", svc: "Internet Banking", exposed: true, patch: "Mitigated · WAF rule" },
    { ci: "PROD-LOAN-APP-04", env: "Production", tier: "Tier-1", svc: "Loan Origination", exposed: false, patch: "Patch available" },
    { ci: "UAT-PAY-WEB-01", env: "UAT", tier: "Tier-2", svc: "Retail Payments", exposed: false, patch: "Patch available" },
  ];
  const CVES = [
    { id: "CVE-2021-44228", name: "Log4Shell", cvss: "10.0", sev: "crit", epss: "0.97", kev: true, vector: "Remote code execution via JNDI lookup", fix: "2.15.0 / 2.17.1" },
    { id: "CVE-2021-45046", name: "JNDI bypass", cvss: "9.0", sev: "crit", epss: "0.94", kev: true, vector: "Incomplete fix — RCE in non-default config", fix: "2.16.0" },
    { id: "CVE-2021-45105", name: "DoS", cvss: "5.9", sev: "med", epss: "0.55", kev: false, vector: "Uncontrolled recursion — denial of service", fix: "2.17.0" },
    { id: "CVE-2021-44832", name: "JDBC RCE", cvss: "6.6", sev: "med", epss: "0.21", kev: false, vector: "RCE via JDBC Appender (requires config access)", fix: "2.17.1" },
  ];
  const PROVENANCE = [
    { src: "agent", title: "Endpoint agent", detail: "osquery package inventory · host-attested", when: "2026-06-09 06:12 IST", signed: false },
    { src: "ci", title: "CI pipeline · Jenkins", detail: "CycloneDX 1.5 · build #4821 · payments-web", when: "2026-06-08 22:04 IST", signed: true, by: "cosign · keyless (OIDC)" },
    { src: "vendor", title: "Vendor SBOM · Red Hat", detail: "SPDX 2.3 · ubi9/openjdk-11 base image", when: "2026-05-30 18:40 IST", signed: true, by: "GPG · Red Hat release key" },
  ];
  let CTAB = "assets";
  function componentDetail() {
    const svcSet = [...new Set(AFFECTED_CIS.map((c) => c.svc))];
    const tabBtn = (id, ico, label, cnt) => `<div class="tab${CTAB === id ? " active" : ""}" data-ctab="${id}">${bi(ico, 15)} ${label}${cnt != null ? ` <span class="cnt">${cnt}</span>` : ""}</div>`;
    let pane = "";
    if (CTAB === "assets") {
      pane = `
        <div class="lineage" style="margin-bottom:18px">
          <div class="lin-col"><div class="lin-head">Component</div><div class="lin-node accent">${bi("cube", 15, "color:var(--c-crit)")}<b class="mono" style="font-size:12px">log4j-core 2.14.1</b></div></div>
          <div class="lin-arrow">${bi("arrowR", 18)}</div>
          <div class="lin-col"><div class="lin-head">Configuration items · 23</div>
            ${AFFECTED_CIS.slice(0, 3).map((c) => `<div class="lin-node">${bi("server", 14, "color:var(--c-text3)")}<span class="mono" style="font-size:11.5px">${c.ci}</span></div>`).join("")}
            <div style="font-size:11px;color:var(--c-text4);padding-left:4px">+20 more</div>
          </div>
          <div class="lin-arrow">${bi("arrowR", 18)}</div>
          <div class="lin-col"><div class="lin-head">Business services · 5</div>
            ${svcSet.map((s) => `<div class="lin-node">${bi("building", 14, "color:var(--c-brand)")}<span style="font-size:12px">${s}</span></div>`).join("")}
          </div>
        </div>
        <div class="table-wrap" style="border:1px solid var(--c-border);border-radius:8px">
          <table class="data"><thead><tr><th>Configuration item</th><th>Environment</th><th>Criticality</th><th>Business service</th><th>Exposure</th><th>Remediation</th></tr></thead>
          <tbody>${AFFECTED_CIS.map((c) => `<tr>
            <td class="cell-mono cell-strong" style="color:var(--c-text)">${c.ci}</td>
            <td><span class="badge badge-neutral">${c.env}</span></td>
            <td><span class="badge ${c.tier === "Tier-0" ? "sev-crit" : c.tier === "Tier-1" ? "sev-high" : "badge-neutral"}">${(c.tier === "Tier-0" || c.tier === "Tier-1") ? '<span class="d"></span>' : ""}${c.tier}</span></td>
            <td>${c.svc}</td>
            <td>${c.exposed ? `<span class="badge badge-warn">${bi("globe", 11)} Internet-facing</span>` : `<span class="muted">Internal</span>`}</td>
            <td>${c.patch.startsWith("Mitigated") ? `<span class="badge badge-brand">${bi("shield", 11)} ${c.patch}</span>` : `<span class="row gap6" style="color:var(--c-ok)">${bi("checkCircle", 13)} ${c.patch}</span>`}</td>
          </tr>`).join("")}</tbody></table>
        </div>`;
    } else if (CTAB === "vulns") {
      pane = CVES.map((v) => `
        <div class="cve-card${v.sev === "crit" ? " crit" : ""}">
          <div class="row gap12" style="align-items:flex-start">
            <div class="score-chip"><span class="sv" style="color:${SEV[v.sev].color}">${v.cvss}</span><span class="sl">CVSS</span></div>
            <div style="flex:1">
              <div class="row gap8 wrap"><span class="cell-strong mono" style="font-size:13.5px">${v.id}</span><span style="color:var(--c-text3)">· ${v.name}</span><span class="badge ${SEV[v.sev].cls}"><span class="d"></span>${SEV[v.sev].label}</span>${v.kev ? `<span class="badge sev-crit">${bi("zap", 11)} CISA KEV</span>` : ""}</div>
              <div style="font-size:13px;color:var(--c-text2);margin-top:6px">${v.vector}</div>
              <div class="row gap12 wrap" style="margin-top:9px;font-size:12px"><span class="muted">EPSS <b style="color:${v.epss > 0.9 ? "var(--c-crit)" : "var(--c-text)"}">${v.epss}</b></span><span class="muted">·</span><span class="muted">Fixed in <b class="mono" style="color:var(--c-ok)">${v.fix}</b></span></div>
            </div>
            <button class="btn btn-sm" ${nav("s4")}>${bi("external", 13)} Finding</button>
          </div>
        </div>`).join("");
    } else if (CTAB === "prov") {
      pane = `
        <div class="row between" style="margin-bottom:6px"><span style="font-size:13.5px;color:var(--c-text2)">Reconciled from <b>3 sources</b> — provenance &amp; signature status</span><span class="badge badge-warn">${bi("alert", 11)} 1 unsigned source</span></div>
        ${PROVENANCE.map((p) => `<div class="prov-row">
          <span class="pill ${SRC_META[p.src].cls}" style="height:26px;padding:0 10px">${bi(SRC_META[p.src].ico, 13, null, "ico")} ${SRC_META[p.src].label}</span>
          <div style="flex:1"><div class="cell-strong">${p.title}</div><div class="muted" style="font-size:12px;margin-top:2px">${p.detail}</div></div>
          <div class="muted" style="font-size:12px;text-align:right">${p.when}</div>
          ${p.signed ? `<span class="badge badge-ok" title="${p.by}">${bi("lock", 11)} Signed</span>` : `<span class="badge badge-warn">${bi("unlock", 11)} Unsigned</span>`}
        </div>`).join("")}`;
    } else {
      pane = `
        <div class="detail-grid">
          <div><dl class="kv">
            <dt>Declared license</dt><dd><span class="badge badge-neutral">Apache-2.0</span> <span class="muted">SPDX identifier</span></dd>
            <dt>Category</dt><dd>Permissive · no copyleft</dd>
            <dt>Obligations</dt><dd>Retain copyright notice · state changes · include license text</dd>
            <dt>Patent grant</dt><dd><span class="row gap6" style="color:var(--c-ok)">${bi("check", 13)} Express grant</span></dd>
            <dt>Commercial use</dt><dd><span class="row gap6" style="color:var(--c-ok)">${bi("check", 13)} Permitted</span></dd>
            <dt>Source disclosure</dt><dd>Not required</dd>
          </dl></div>
          <div class="card" style="background:var(--c-ok-soft);border-color:var(--c-ok-line)"><div class="card-pad">
            <div class="row gap8">${bi("checkCircle", 18, "color:var(--c-ok)")}<b style="color:#3c6b13">No license risk</b></div>
            <div style="font-size:12px;color:var(--c-text2);margin-top:8px;line-height:1.5">Apache-2.0 is on the organisation's approved-licenses allowlist. No restrictive or unknown-license obligations apply to this component.</div>
          </div></div>
        </div>`;
    }
    return `
      <div class="page">
        <div class="breadcrumb">${bi("cube", 13)}<b class="link" ${nav("s2")} style="cursor:pointer">Software Components</b>${bi("chevR", 12)} log4j-core</div>
        <div class="card" style="margin-top:8px;margin-bottom:16px">
          <div class="card-pad" style="padding:18px 20px">
            <div class="det-head">
              <div class="det-ico" style="background:var(--c-crit-soft);color:var(--c-crit)">${bi("cube", 26)}</div>
              <div style="flex:1;min-width:0">
                <div class="row gap10" style="flex-wrap:wrap">
                  <span style="font-size:22px;font-weight:600;letter-spacing:-0.02em;white-space:nowrap" class="mono">log4j-core</span>
                  <span class="badge badge-neutral" style="height:24px;font-size:12px">2.14.1</span>
                  <span class="badge sev-crit" style="height:24px"><span class="d"></span>Critical</span>
                  <span class="badge sev-crit" style="height:24px">${bi("zap", 11)} KEV-listed</span>
                  <span class="badge badge-neutral" style="height:24px">Maven · Java</span>
                </div>
                <div class="row gap8 wrap" style="margin-top:12px">
                  <span class="code-line"><span class="muted">purl</span> pkg:maven/org.apache.logging.log4j/log4j-core@2.14.1 ${bi("file", 12, null, "cp")}</span>
                  <span class="code-line"><span class="muted">sha-256</span> 8b8…d41f9c2a ${bi("file", 12, null, "cp")}</span>
                </div>
                <div class="row gap12 wrap" style="margin-top:10px;font-size:12px;color:var(--c-text3)">
                  <span>First observed <b style="color:var(--c-text2)">2021-09-14</b></span><span>·</span><span>Last seen <b style="color:var(--c-text2)">2026-06-09</b></span><span>·</span><span>Latest safe version <b style="color:var(--c-ok)">2.24.3</b></span>
                </div>
              </div>
              <div style="display:flex;flex-direction:column;gap:12px;align-items:flex-end">
                <div class="stat-inline"><div><div class="v">23</div><div class="l">Assets</div></div><div><div class="v" style="color:var(--c-crit)">4</div><div class="l">CVEs</div></div><div><div class="v">5</div><div class="l">Services</div></div></div>
                <div class="row gap8"><button class="btn btn-sm">${bi("link", 14)} View in graph</button><button class="btn btn-primary btn-sm" ${nav("s4")}>${bi("arrowR", 14)} Open findings</button></div>
              </div>
            </div>
          </div>
          <div class="tabs">${tabBtn("assets", "server", "Affected assets", 23)}${tabBtn("vulns", "shield", "Vulnerabilities", 4)}${tabBtn("prov", "fingerprint", "Sources & provenance", 3)}${tabBtn("lic", "scale", "License")}</div>
          <div class="card-pad">${pane}</div>
        </div>
      </div>`;
  }
  function wireComponent(view) {
    view.querySelectorAll("[data-ctab]").forEach((t) => t.onclick = () => { CTAB = t.dataset.ctab; rerender(); });
  }

  /* ====================================================================== */
  /* SCREEN 4 — Findings Queue                                              */
  /* ====================================================================== */
  const VEX_STATUS = {
    affected: { label: "Affected", cls: "sev-crit", ico: "alert" },
    investigating: { label: "Under investigation", cls: "badge-warn", ico: "clock" },
    notaffected: { label: "Not affected", cls: "badge-neutral", ico: "x" },
    fixed: { label: "Fixed", cls: "badge-ok", ico: "check" },
  };
  const FINDINGS = [
    { id: "F-10428", cve: "CVE-2021-44228", alias: "Log4Shell", comp: "log4j-core 2.14.1", risk: 98, cvss: "10.0", epss: ".97", kev: true, tier: "T0", exp: true, basis: "vendor", assets: 23, svc: "Retail Payments", status: "affected" },
    { id: "F-10455", cve: "CVE-2022-22965", alias: "Spring4Shell", comp: "spring-core 5.3.18", risk: 95, cvss: "9.8", epss: ".94", kev: true, tier: "T0", exp: true, basis: "vendor", assets: 31, svc: "Retail Payments", status: "investigating", link: true },
    { id: "F-10470", cve: "CVE-2024-3094", alias: "xz backdoor", comp: "xz-utils 5.6.0", risk: 93, cvss: "10.0", epss: ".62", kev: true, tier: "T0", exp: false, basis: "vendor", assets: 8, svc: "Core Banking", status: "affected" },
    { id: "F-10481", cve: "CVE-2022-42889", alias: "Text4Shell", comp: "commons-text 1.9", risk: 88, cvss: "9.8", epss: ".88", kev: true, tier: "T0", exp: false, basis: "nvd", assets: 19, svc: "UPI Switch", status: "affected" },
    { id: "F-10499", cve: "CVE-2022-1471", alias: "SnakeYAML RCE", comp: "snakeyaml 1.30", risk: 81, cvss: "9.8", epss: ".71", kev: false, tier: "T1", exp: true, basis: "nvd", assets: 22, svc: "Internet Banking", status: "investigating" },
    { id: "F-10512", cve: "CVE-2021-23337", alias: "Prototype pollution", comp: "lodash 4.17.20", risk: 74, cvss: "7.2", epss: ".44", kev: false, tier: "T1", exp: true, basis: "nvd", assets: 67, svc: "Internet Banking", status: "affected" },
    { id: "F-10520", cve: "CVE-2023-0286", alias: "X.400 type confusion", comp: "openssl 3.0.1", risk: 70, cvss: "7.4", epss: ".38", kev: false, tier: "T0", exp: true, basis: "vendor", assets: 142, svc: "Core Banking", status: "investigating" },
  ];
  const SUPPRESSED = [
    { id: "F-10388", cve: "CVE-2023-44487", alias: "HTTP/2 Rapid Reset", comp: "netty 4.1.86", cvss: "7.5", assets: 14, status: "notaffected", reason: "VEX: not_affected — component not in request path", source: "CERT-In CSAF advisory · CIAD-2023-0091" },
    { id: "F-10371", cve: "CVE-2021-45105", alias: "Log4j DoS", comp: "log4j-core 2.14.1", cvss: "5.9", assets: 6, status: "fixed", reason: "Backported fix present — RHEL OVAL", source: "Red Hat OVAL · RHSA-2021:5206" },
  ];
  const MATCH_BASIS = { vendor: { label: "Vendor advisory · backport-aware", cls: "pill-vendor", ico: "shield" }, nvd: { label: "NVD / CPE", cls: "", ico: "globe" } };
  const SELd = new Set(["F-10428", "F-10470"]);
  function riskColor(n) { return n >= 90 ? "var(--c-crit)" : n >= 75 ? "var(--c-high)" : n >= 50 ? "var(--c-med)" : "var(--c-low)"; }
  function factorChips(f) {
    return `<div class="risk-factors">
      <span class="f on" style="background:var(--c-text2)" title="CVSS base score">CVSS ${f.cvss}</span>
      <span class="f${parseFloat(f.epss) >= 0.7 ? " on" : ""}" ${parseFloat(f.epss) >= 0.7 ? 'style="background:var(--c-high)"' : ""} title="EPSS exploit probability">EPSS ${f.epss}</span>
      ${f.kev ? `<span class="f on" style="background:var(--c-crit)" title="CISA Known Exploited">KEV</span>` : ""}
      <span class="f${f.tier === "T0" ? " on" : ""}" ${f.tier === "T0" ? 'style="background:var(--c-purple)"' : ""} title="Asset criticality">${f.tier}</span>
      ${f.exp ? `<span class="f on" style="background:var(--c-high)" title="Internet-facing / production">NET</span>` : ""}
    </div>`;
  }
  function findings() {
    const allOn = SELd.size >= FINDINGS.length;
    const chk = (on, attr) => `<span class="checkbox${on ? " on" : ""}" ${attr}>${on ? bi("check", 11) : ""}</span>`;
    const rows = FINDINGS.map((f) => `
      <tr class="${SELd.has(f.id) ? "selected" : ""}" ${f.link ? `${nav("s5")} style="cursor:pointer"` : ""}>
        <td>${chk(SELd.has(f.id), `data-sel="${f.id}"`)}</td>
        <td>
          <div class="row gap8"><span class="cell-strong mono" style="font-size:12.5px;white-space:nowrap">${f.cve}</span><span class="muted" style="font-size:11.5px;white-space:nowrap">${f.alias}</span></div>
          <div class="muted mono" style="font-size:11px;margin-top:3px;white-space:nowrap">${f.comp} · ${f.svc}</div>
        </td>
        <td><div class="risk-score-cell"><span class="risk-num" style="background:${riskColor(f.risk)}">${f.risk}</span>${factorChips(f)}</div></td>
        <td><span class="pill ${MATCH_BASIS[f.basis].cls}" style="height:22px">${bi(MATCH_BASIS[f.basis].ico, 11, null, "ico")} ${MATCH_BASIS[f.basis].label}</span></td>
        <td class="num" style="text-align:right;font-weight:600">${f.assets}</td>
        <td><span class="badge ${VEX_STATUS[f.status].cls}" style="height:24px;cursor:pointer;padding-right:5px">${bi(VEX_STATUS[f.status].ico, 11)} ${VEX_STATUS[f.status].label} ${bi("chevD", 11, "opacity:.6")}</span></td>
        <td><button class="btn btn-sm btn-ghost" ${nav("s5")}>${bi("chevR", 14)}</button></td>
      </tr>`).join("");
    const supp = SUPPRESSED.map((f) => `
      <tr class="suppressed">
        <td><span class="checkbox" style="opacity:.4"></span></td>
        <td><div class="row gap8"><span class="cell-strong mono" style="font-size:12.5px;white-space:nowrap">${f.cve}</span><span class="muted" style="font-size:11.5px;white-space:nowrap">${f.alias}</span></div><div class="muted mono" style="font-size:11px;margin-top:3px">${f.comp}</div></td>
        <td colspan="2"><div class="row gap8" style="font-size:12px">${bi("file", 13, "color:var(--c-text3)")}<span><b style="color:var(--c-text2)">${f.reason}</b><br><span class="muted" style="font-size:11px">${f.source}</span></span></div></td>
        <td class="num" style="text-align:right">${f.assets}</td>
        <td><span class="badge ${VEX_STATUS[f.status].cls}">${bi(VEX_STATUS[f.status].ico, 11)} ${VEX_STATUS[f.status].label}</span></td>
        <td><button class="btn btn-sm btn-ghost">${bi("refresh", 13)}</button></td>
      </tr>`).join("");
    const headerArea = SELd.size > 0 ? `
      <div class="bulkbar">
        <span class="checkbox on">${bi("check", 11)}</span><b>${SELd.size} selected</b><span style="opacity:.5">|</span>
        <button class="btn btn-sm" data-act="bulk-vex">${bi("check", 13)} Set VEX status</button>
        <button class="btn btn-sm" data-act="bulk-patch">${bi("patch", 13)} Create patch job</button>
        <button class="btn btn-sm" data-act="bulk-owner">${bi("user", 13)} Assign owner</button>
        <button class="btn btn-sm">${bi("x", 13)} Suppress</button>
        <span class="spacer" style="flex:1"></span><span class="link" data-clear>Clear</span>
      </div>` : `<div class="card-head"><h3>Open findings</h3><span class="spacer"></span></div>`;

    return `
      <div class="page">
        <div class="page-head">
          <div>
            <div class="breadcrumb">${bi("cube", 13)} <b>BOM</b> ${bi("chevR", 12)} Findings</div>
            <h1 class="page-title">Findings Queue</h1>
            <div class="page-sub">1,284 open findings · risk-ranked by composite score across exploitability and exposure.</div>
          </div>
          <div class="page-actions"><button class="btn">${bi("filter", 15)} Saved views</button><button class="btn">${bi("download", 15)} Export VEX</button></div>
        </div>

        <div class="chips" style="margin-bottom:14px">
          <div class="chip on">${bi("alert", 13, null, "chip-icon")} Status: Open ${bi("x", 12, null, "x")}</div>
          <div class="chip">${bi("shield", 13, null, "chip-icon")} Severity</div>
          <div class="chip">${bi("zap", 13, null, "chip-icon")} KEV only</div>
          <div class="chip">${bi("globe", 13, null, "chip-icon")} Internet-facing</div>
          <div class="chip">${bi("building", 13, null, "chip-icon")} Business service</div>
          <div class="chip">${bi("layers", 13, null, "chip-icon")} Match basis</div>
          <span class="spacer" style="flex:1"></span>
          <span class="muted" style="font-size:12px">Showing 7 of 1,284 · sorted by risk</span>
        </div>

        <div class="card">
          ${headerArea}
          <div class="table-wrap">
            <table class="data">
              <thead><tr>
                <th style="width:34px">${chk(allOn, "data-selall")}</th>
                <th>Finding</th><th class="sorted"><span class="sort">Composite risk ${bi("chevD", 12)}</span></th>
                <th>Match basis</th><th style="text-align:right"># Assets</th><th>VEX status</th><th></th>
              </tr></thead>
              <tbody>
                ${rows}
                <tr><td colspan="7" style="background:var(--c-surface2);padding:8px 14px;border-top:1px solid var(--c-border2)"><span class="row gap8" style="font-size:12px;color:var(--c-text3);font-weight:600;text-transform:uppercase;letter-spacing:0.04em">${bi("eye", 13)} Suppressed · 2 — excluded from SLA, retained for audit</span></td></tr>
                ${supp}
              </tbody>
            </table>
          </div>
        </div>
      </div>`;
  }
  function wireFindings(view) {
    view.querySelectorAll("[data-sel]").forEach((c) => c.onclick = (e) => { e.stopPropagation(); const id = c.dataset.sel; SELd.has(id) ? SELd.delete(id) : SELd.add(id); rerender(); });
    const all = view.querySelector("[data-selall]");
    if (all) all.onclick = (e) => { e.stopPropagation(); if (SELd.size >= FINDINGS.length) SELd.clear(); else FINDINGS.forEach((f) => SELd.add(f.id)); rerender(); };
    const clr = view.querySelector("[data-clear]"); if (clr) clr.onclick = () => { SELd.clear(); rerender(); };
    const t = (title, body) => { if (typeof toast === "function") toast(title, body); };
    const bp = view.querySelector('[data-act="bulk-patch"]'); if (bp) bp.onclick = () => t("Patch jobs created", SELd.size + " patch/package job(s) queued for the selected findings — affected CIs pre-populated.");
    const bv = view.querySelector('[data-act="bulk-vex"]'); if (bv) bv.onclick = () => t("VEX status", "Set VEX status on " + SELd.size + " finding(s) — they leave the active queue and re-scans honor it.");
    const bo = view.querySelector('[data-act="bulk-owner"]'); if (bo) bo.onclick = () => t("Owner assigned", SELd.size + " finding(s) routed to the impacted CI owner per assignment rules.");
  }

  /* ====================================================================== */
  /* SCREEN 5 — Finding Detail                                              */
  /* ====================================================================== */
  const REM_CIS = [
    { ci: "PROD-PAY-WEB-03", svc: "Retail Payments", tier: "Tier-0", exposed: true },
    { ci: "PROD-PAY-WEB-04", svc: "Retail Payments", tier: "Tier-0", exposed: true },
    { ci: "PROD-PAY-API-09", svc: "Retail Payments", tier: "Tier-0", exposed: false },
    { ci: "PROD-IB-APP-07", svc: "Internet Banking", tier: "Tier-1", exposed: true },
    { ci: "UAT-PAY-WEB-01", svc: "Retail Payments", tier: "Tier-2", exposed: false },
  ];
  const REM_TIMELINE = [
    { state: "Open", done: true, color: "var(--c-text3)", ico: "alert", when: "06 Jun · 09:14", note: "Detected by NVD + vendor-advisory match" },
    { state: "Remediating", done: true, active: true, color: "var(--c-high)", ico: "patch", when: "07 Jun · 15:30", note: "Change CHG0004521 scheduled · patch job PKG-2207 built" },
    { state: "Verifying", done: false, color: "var(--c-brand)", ico: "refresh", when: "Due 13 Jun", note: "Re-scan auto-triggers after deploy window" },
    { state: "Closed", done: false, color: "var(--c-ok)", ico: "check", when: "—", note: "Auto-closes when 0 assets match post-scan" },
  ];
  const AUDIT = [
    { who: "Ananya Rao", role: "Security Ops", when: "06 Jun · 09:14", action: "Set VEX status", val: "Affected", why: "Confirmed exploitable — internet-facing payment edge", color: "var(--c-crit)" },
    { who: "System", role: "Automation", when: "06 Jun · 09:15", action: "Linked change request", val: "CHG0004521", why: "Affected-CI list pre-populated (5 CIs)", color: "var(--c-brand)" },
    { who: "Vikram Shetty", role: "Payments Platform", when: "07 Jun · 15:30", action: "Set status", val: "Remediating", why: "Patch approved in CAB · deploy in 12 Jun window", color: "var(--c-high)" },
  ];
  function findingDetail() {
    return `
      <div class="page">
        <div class="breadcrumb">${bi("cube", 13)}<b class="link" ${nav("s4")} style="cursor:pointer">Findings</b>${bi("chevR", 12)} CVE-2022-22965</div>
        <div class="card" style="margin-top:8px;margin-bottom:16px"><div class="card-pad" style="padding:18px 20px">
          <div class="det-head">
            <div class="det-ico" style="background:var(--c-high-soft);color:var(--c-high)">${bi("shield", 26)}</div>
            <div style="flex:1;min-width:0">
              <div class="row gap10 wrap">
                <span style="font-size:22px;font-weight:600;letter-spacing:-0.02em;white-space:nowrap" class="mono">CVE-2022-22965</span>
                <span style="font-size:18px;color:var(--c-text3)">Spring4Shell</span>
                <span class="badge sev-high" style="height:24px"><span class="d"></span>High</span>
                <span class="badge sev-crit" style="height:24px">${bi("zap", 11)} KEV</span>
                <span class="badge badge-warn" style="height:24px">${bi("clock", 11)} Remediating</span>
              </div>
              <div style="font-size:13.5px;color:var(--c-text2);margin-top:9px;max-width:620px;line-height:1.5">Remote code execution via data binding on JDK 9+ when <span class="mono" style="font-size:12px">spring-core</span> runs in a WAR deployment behind Apache Tomcat.</div>
              <div class="row gap8 wrap" style="margin-top:12px">
                <span class="code-line">${bi("server", 12)} PROD-PAY-WEB-03 <span class="muted">+30 CIs</span></span>
                <span class="code-line">${bi("file", 12)} SBOM build #4821</span>
                <span class="code-line">${bi("patch", 12)} CHG0004521</span>
              </div>
            </div>
            <div style="text-align:right"><span class="risk-num" style="background:var(--c-crit);width:56px;height:56px;font-size:22px;border-radius:12px;display:grid;margin:0 0 0 auto">95</span><div style="font-size:11px;color:var(--c-text3);margin-top:6px">Composite risk</div></div>
          </div>
        </div></div>

        <div class="detail-grid">
          <div style="display:flex;flex-direction:column;gap:16px">
            <div class="card"><div class="card-pad">
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px 28px">
                <dl class="kv"><dt>Matched component</dt><dd class="mono" style="font-size:12px">spring-core 5.3.18</dd><dt>Fixed in</dt><dd class="mono" style="color:var(--c-ok)">5.3.20 / 5.3.18+patch</dd><dt>Match basis</dt><dd><span class="pill pill-vendor">${bi("shield", 11, null, "ico")} Vendor advisory</span></dd></dl>
                <dl class="kv"><dt>Owner</dt><dd><span class="row gap6"><span class="avatar">PP</span> Payments Platform Team</span></dd><dt>SLA (High)</dt><dd>7 days · opened 06 Jun</dd><dt>Due</dt><dd><span class="badge badge-warn">${bi("clock", 11)} 13 Jun · in 4 days</span></dd></dl>
              </div>
              <div class="divider"></div>
              <div class="row gap12 wrap">
                <div class="score-chip"><span class="sv" style="color:var(--c-high)">9.8</span><span class="sl">CVSS</span></div>
                <div class="score-chip"><span class="sv">0.94</span><span class="sl">EPSS</span></div>
                <div class="score-chip"><span class="sv" style="color:var(--c-crit)">Yes</span><span class="sl">KEV</span></div>
                <div class="score-chip"><span class="sv" style="color:var(--c-purple)">Tier-0</span><span class="sl">Asset crit.</span></div>
                <div class="score-chip"><span class="sv" style="color:var(--c-high)">Yes</span><span class="sl">Internet</span></div>
              </div>
            </div></div>
            <div class="card">
              <div class="card-head"><h3>Affected configuration items</h3><span class="sub">· 31 total · pre-populated for change</span><span class="spacer"></span><span class="link">View all</span></div>
              <div class="table-wrap"><table class="data"><thead><tr><th style="width:34px"></th><th>CI</th><th>Business service</th><th>Criticality</th><th>Exposure</th></tr></thead>
                <tbody>${REM_CIS.map((c) => `<tr><td><span class="checkbox on">${bi("check", 11)}</span></td><td class="cell-mono cell-strong" style="color:var(--c-text)">${c.ci}</td><td>${c.svc}</td><td><span class="badge ${c.tier === "Tier-0" ? "sev-crit" : c.tier === "Tier-1" ? "sev-high" : "badge-neutral"}">${c.tier !== "Tier-2" ? '<span class="d"></span>' : ""}${c.tier}</span></td><td>${c.exposed ? `<span class="badge badge-warn">${bi("globe", 11)} Internet-facing</span>` : `<span class="muted">Internal</span>`}</td></tr>`).join("")}</tbody>
              </table></div>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:16px">
            <div class="card">
              <div class="card-head"><h3>Remediation</h3><span class="spacer"></span><span class="badge badge-warn">${bi("clock", 11)} In progress</span></div>
              <div class="card-pad">
                <div data-ticket-result></div>
                <button class="btn btn-primary" data-act="create-patch" style="width:100%;justify-content:center;margin-bottom:9px">${bi("patch", 15)} Create patch / package job</button>
                <button class="btn" data-act="create-change" style="width:100%;justify-content:center">${bi("fileText", 15)} Create change request</button>
                <div style="font-size:11px;color:var(--c-text4);text-align:center;margin-top:8px">Affected-CI list (5) carries into the job automatically</div>
                <div class="divider"></div>
                <div class="lin-head" style="margin-bottom:12px">Verification status</div>
                <div class="timeline">${REM_TIMELINE.map((t) => `<div class="tl-item"><span class="tl-dot" style="background:${t.done ? t.color : "var(--c-surface3)"};${t.active ? `box-shadow:0 0 0 3px ${t.color}33;` : ""}border-color:${t.done ? t.color : "var(--c-border2)"}">${t.done ? bi(t.active ? t.ico : "check", 10, null, t.active ? "spin" : "") : '<span style="width:6px;height:6px;border-radius:9px;background:var(--c-text4)"></span>'}</span><div class="tl-title" style="color:${t.done ? "var(--c-text)" : "var(--c-text3)"}">${t.state}</div><div class="tl-meta">${t.when} — ${t.note}</div></div>`).join("")}</div>
                <div class="divider"></div>
                <div class="row between" style="font-size:12px"><span class="muted">Linked artifacts</span><span class="row gap6" data-linked-artifacts><span class="pill pill-ci">${bi("patch", 11, null, "ico")} PKG-2207</span><span class="pill">${bi("fileText", 11, null, "ico")} CHG0004521</span></span></div>
              </div>
            </div>
            <div class="card">
              <div class="card-head"><h3>VEX justification</h3><span class="spacer"></span><span class="link">Export VEX</span></div>
              <div class="card-pad">
                <div class="banner" style="background:var(--c-high-soft);border-color:var(--c-high-line);padding:10px 12px;margin-bottom:14px">${bi("alert", 16, "color:var(--c-high)")}<div style="font-size:12px"><b>Affected</b> · justification: <span class="muted">exploitable in current configuration</span></div></div>
                <div class="lin-head" style="margin-bottom:12px">Audit trail</div>
                <div class="timeline">${AUDIT.map((a) => `<div class="tl-item"><span class="tl-dot" style="background:${a.color};border-color:${a.color}">${bi("check", 9)}</span><div class="tl-title" style="font-size:12.5px">${a.action}: <span style="color:${a.color}">${a.val}</span></div><div class="tl-meta">${a.who} · ${a.role} · ${a.when}</div><div style="font-size:11.5px;color:var(--c-text2);margin-top:3px;font-style:italic">“${a.why}”</div></div>`).join("")}</div>
              </div>
            </div>
          </div>
        </div>
      </div>`;
  }

  /* ====================================================================== */
  /* SCREEN 6 — Compliance Report Pack                                      */
  /* ====================================================================== */
  // Frameworks are NOT forced into one bucket — real regulations often span several BOM
  // types (e.g. CERT-In's baseline reaches into software, crypto and AI components alike),
  // so each framework declares the full set of BOMs its evidence is actually drawn from.
  const FRAMEWORKS = [
    { id: "certin", name: "CERT-In SBOM", region: "India · 21-field", flag: "🇮🇳", boms: ["sbom", "cbom", "aibom"], status: "active", pct: 86 },
    { id: "ntia", name: "NTIA Minimum", region: "US · Baseline", flag: "🇺🇸", boms: ["sbom"], status: "ready", pct: 100 },
    { id: "eo", name: "EO 14028", region: "US Federal", flag: "🇺🇸", boms: ["sbom"], status: "ready", pct: 94 },
    { id: "cra", name: "EU CRA", region: "European Union", flag: "🇪🇺", boms: ["sbom"], status: "partial", pct: 71 },
    { id: "rbi", name: "RBI CSITE", region: "India · BFSI", flag: "🇮🇳", boms: ["sbom"], status: "ready", pct: 92 },
    { id: "sebi", name: "SEBI CSCRF", region: "India · Markets", flag: "🇮🇳", boms: ["sbom"], status: "ready", pct: 88 },
    { id: "omb", name: "OMB M-23-02", region: "US · Crypto inventory", flag: "🇺🇸", boms: ["cbom"], status: "ready", pct: 90 },
    { id: "cnsa", name: "CNSA 2.0 / IR 8547", region: "US · PQC readiness", flag: "🇺🇸", boms: ["cbom"], status: "partial", pct: 64 },
    { id: "pci", name: "PCI DSS · Crypto", region: "Global · Payments", flag: "🌐", boms: ["cbom"], status: "ready", pct: 83 },
    { id: "euai", name: "EU AI Act", region: "European Union", flag: "🇪🇺", boms: ["aibom"], status: "partial", pct: 58 },
    { id: "airmf", name: "NIST AI RMF", region: "US · Voluntary", flag: "🇺🇸", boms: ["aibom"], status: "partial", pct: 67 },
    { id: "iso42", name: "ISO/IEC 42001", region: "Global · AIMS", flag: "🌐", boms: ["aibom"], status: "ready", pct: 74 },
    { id: "dpdpa", name: "DPDPA 2023", region: "India · Data protection", flag: "🇮🇳", boms: ["sbom", "cbom", "aibom"], status: "partial", pct: 52 },
  ];
  const FW_BOM = { sbom: { short: "SBOM" }, cbom: { short: "CBOM" }, aibom: { short: "AI BOM" } };
  // A framework's checklist is the union of the domain checklists for every BOM it draws from.
  // DPDPA keeps its own bespoke cross-BOM checklist (real §-citations, not a generic merge).
  const BOM_CHECKLIST_FN = { sbom: sbomChecklist, cbom: cbomChecklist, aibom: aibomChecklist };
  function checklistFor(fw, scope) {
    if (fw.id === "dpdpa") return dpdpaChecklist(scope);
    return fw.boms.flatMap((b) => (BOM_CHECKLIST_FN[b] ? BOM_CHECKLIST_FN[b](scope) : []));
  }
  // Flatten every product across the estate into a selectable compliance scope.
  function complianceScopes() {
    const out = [];
    const EPS = (typeof ENDPOINTS !== "undefined") ? ENDPOINTS : [];
    EPS.forEach((e) => ((typeof ENDPOINT_PRODUCTS !== "undefined" && ENDPOINT_PRODUCTS[e.id]) || []).forEach((p) => {
      const ciType = p.root === "os-base" ? "Infrastructure" : /aiops|collector/i.test(p.name) ? "Services" : "Application";
      out.push({ key: e.id + ":" + p.id, epId: e.id, prodId: p.id, name: p.name, host: e.host, comps: p.comps, findings: p.findings, ciType });
    }));
    return out;
  }
  // Checklists derive pass/miss from the selected product's REAL BOM data, per BOM type.
  function sbomChecklist(s) {
    const n = s ? s.comps : 187, mo = Math.max(1, Math.round(n * 0.04)), me = Math.max(1, Math.round(n * 0.08)), mu = Math.max(1, Math.round(n * 0.02));
    return [
      { g: "Component identification", items: [
        { f: "Component name", ok: true, note: `${n} / ${n}` }, { f: "Version / release", ok: true, note: `${n} / ${n}` },
        { f: "Unique identifier (PURL / CPE)", ok: true, note: `${n - 1} / ${n}` }, { f: "Cryptographic hash (SHA-256)", ok: true, note: `${n} / ${n}` } ] },
      { g: "Provenance & dependencies", items: [
        { f: "Supplier / vendor", ok: false, note: `${mo} components missing supplier`, count: mo }, { f: "Origin / author", ok: false, note: `${mo} missing origin`, count: mo },
        { f: "Direct + transitive dependencies", ok: true, note: "full graph resolved" }, { f: "SBOM author + timestamp", ok: true, note: "ServiceOps Agent · signed" } ] },
      { g: "Risk & lifecycle", items: [
        { f: "Known vulnerabilities (CVE)", ok: true, note: `matched · ${s ? s.findings : 6} findings` }, { f: "Patch status", ok: true, note: "linked to Patch module" },
        { f: "End-of-life (EOL) date", ok: false, note: `EOL unknown for ${me}`, count: me }, { f: "License (SPDX)", ok: true, note: "resolved" },
        { f: "Usage restrictions", ok: false, note: `not declared for ${mu}`, count: mu } ] },
    ];
  }
  function cbomChecklist(s) {
    const ca = (s && typeof cryptoForProduct === "function") ? cryptoForProduct(s.epId, s.prodId) : [];
    const n = ca.length, qv = ca.filter((a) => a.quantumVulnerable).length, high = ca.filter((a) => a.risk === "HIGH").length, pqc = ca.filter((a) => !a.quantumVulnerable).length;
    return [
      { g: "Cryptographic inventory (OMB M-23-02)", items: [
        { f: "Algorithm inventory complete", ok: n > 0, note: `${n} crypto assets catalogued`, count: n === 0 ? 1 : undefined }, { f: "Key sizes recorded", ok: true, note: "all keyed assets" },
        { f: "Certificate expiry tracked", ok: true, note: "trust store + config" }, { f: "Crypto-library provenance", ok: true, note: "detected + attributed" } ] },
      { g: "Quantum readiness (CNSA 2.0 · NIST IR 8547)", items: [
        { f: "Quantum-vulnerable assets identified", ok: true, note: `${qv} of ${n} on the pre-2030 track` }, { f: "PQC migration started", ok: pqc > 0, note: pqc > 0 ? `${pqc} migrated (e.g. ML-DSA)` : "no PQC assets yet", count: pqc > 0 ? undefined : qv },
        { f: "Crypto-agility plan documented", ok: false, note: "migration plan not attached", count: qv } ] },
      { g: "Legacy algorithm risk (PCI DSS)", items: [
        { f: "No MD5 / weak-hash signing", ok: high === 0, note: high ? `${high} HIGH-risk legacy-hash signer` : "none", count: high || undefined }, { f: "Deprecated protocols disabled", ok: true, note: "SSLv3 / RC4 removed" },
        { f: "TLS ≥ 1.2 enforced", ok: true, note: "TLS 1.3 in use" } ] },
    ];
  }
  function aibomChecklist(s) {
    const ai = (s && typeof aiForProduct === "function") ? aiForProduct(s.epId, s.prodId) : [];
    const n = ai.length, models = ai.filter((a) => a.type === "model").length, datasets = ai.filter((a) => a.type === "dataset").length, highLic = ai.filter((a) => a.licenseRisk === "HIGH").length, unver = ai.filter((a) => a.provenance === "Unverified").length;
    return [
      { g: "AI system inventory (EU AI Act · Annex IV)", items: [
        { f: "Models inventoried", ok: models > 0, note: `${models} model(s)`, count: models === 0 ? 1 : undefined }, { f: "Datasets recorded", ok: datasets > 0, note: `${datasets} dataset(s)`, count: datasets === 0 ? 1 : undefined },
        { f: "Frameworks / runtimes recorded", ok: true, note: "all ML libraries" } ] },
      { g: "Provenance & transparency (NIST AI RMF)", items: [
        { f: "Model provenance documented", ok: unver === 0, note: unver ? `${unver} unverified source` : `${n} attributed`, count: unver || undefined }, { f: "Training-data lineage", ok: datasets > 0, note: datasets > 0 ? "lineage captured" : "no dataset tracked", count: datasets === 0 ? 1 : undefined },
        { f: "Model cards present", ok: false, note: "model cards not attached", count: models } ] },
      { g: "License & rights (ISO/IEC 42001)", items: [
        { f: "Usage rights cleared", ok: highLic === 0, note: highLic ? `${highLic} restrictive license` : "all permissive / owned", count: highLic || undefined }, { f: "Third-party model terms reviewed", ok: false, note: "review pending", count: highLic || 1 } ] },
      { g: "Risk & oversight (EU AI Act)", items: [
        { f: "AI risk classification set", ok: false, note: "not yet classified", count: 1 }, { f: "Human-oversight documented", ok: false, note: "not documented", count: 1 } ] },
    ];
  }
  // DPDPA is cross-BOM — it reads PII datasets from the AI BOM, encryption from the CBOM, egress from provider/location.
  function dpdpaChecklist(s) {
    const ai = (s && typeof aiForProduct === "function") ? aiForProduct(s.epId, s.prodId) : [];
    const ca = (s && typeof cryptoForProduct === "function") ? cryptoForProduct(s.epId, s.prodId) : [];
    const pii = ai.filter((a) => a.type === "dataset" && /PII|personal/i.test((a.license || "") + " " + a.name)).length;
    const egress = ai.filter((a) => /API|egress/i.test((a.location || "") + " " + (a.provider || ""))).length;
    const weak = ca.filter((a) => a.risk === "HIGH").length;
    const tls = ca.some((a) => /TLS/i.test(a.algorithm));
    return [
      { g: "Personal-data inventory (DPDPA §6 · notice)", items: [
        { f: "PII-bearing datasets identified", ok: true, note: `${pii} dataset(s) flagged · from AI BOM` }, { f: "Data-processing components mapped", ok: true, note: "from SBOM + CMDB" },
        { f: "Cross-border / third-party transfer logged", ok: egress === 0, note: egress ? `${egress} external API egress (e.g. OpenAI)` : "none detected", count: egress || undefined } ] },
      { g: "Security safeguards (DPDPA §8(5))", items: [
        { f: "Personal data encrypted in transit", ok: tls, note: tls ? "TLS 1.3 in use · from CBOM" : "no TLS detected", count: tls ? undefined : 1 }, { f: "No weak/legacy crypto on PII paths", ok: weak === 0, note: weak ? `${weak} HIGH-risk legacy-hash · from CBOM` : "none", count: weak || undefined },
        { f: "Key management documented", ok: true, note: "cosign · trust store" } ] },
      { g: "Purpose & minimisation (DPDPA §6-7)", items: [
        { f: "Lawful basis / consent recorded", ok: false, note: "consent artefacts not attached", count: 1 }, { f: "Purpose limitation declared", ok: false, note: "processing purpose not documented", count: 1 },
        { f: "Data minimisation reviewed", ok: false, note: "review pending", count: 1 } ] },
      { g: "Retention & rights (DPDPA §8(7) · §12)", items: [
        { f: "Retention limits set", ok: true, note: "linked to BOM Retention policy" }, { f: "Data-principal rights process", ok: false, note: "erasure / access workflow not mapped", count: 1 },
        { f: "Breach-notification readiness", ok: true, note: "incident workflow linked" } ] },
    ];
  }
  let FW = "certin";
  let CSCOPE = "EP-4:APP-PAY";
  let cscopeDocBound = false;
  // ClickUp-style saved views for the compliance report — each is a framework-scope × CI-scope
  // preset, shown as a tab. Created/deleted in-session; 'v-all' is the pinned default.
  const CTYPES = (typeof CMDB_TREE !== "undefined") ? CMDB_TREE : ["Hardware", "Infrastructure", "Services", "Application"];
  // A view's `fw` is either the string "all" (every framework) or an explicit array of
  // framework ids — picked one-by-one from an organized checklist, not a whole BOM bucket.
  let COMPLIANCE_VIEWS = [
    { id: "v-all", name: "Overview", fw: "all", scope: "all", ciType: null, product: null, locked: true },
    { id: "v-crypto-app", name: "Crypto · Applications", fw: ["omb", "cnsa", "pci"], scope: "citype", ciType: "Application", product: null },
    { id: "v-ai-pay", name: "AI · Payments Web", fw: ["euai", "airmf", "iso42"], scope: "product", ciType: null, product: "EP-4:APP-PAY" },
  ];
  let CVIEW = "v-all";
  let CVIEW_SEQ = 0;
  const fwSetFor = (v) => v.fw === "all" ? FRAMEWORKS : FRAMEWORKS.filter((f) => v.fw.includes(f.id));
  const fwLabelFor = (v, set) => {
    set = set || fwSetFor(v);
    if (v.fw === "all") return "All frameworks";
    if (set.length <= 2) return set.map((f) => f.name).join(" + ");
    return set.length + " frameworks";
  };
  function applyView(id) {
    const v = COMPLIANCE_VIEWS.find((x) => x.id === id) || COMPLIANCE_VIEWS[0];
    CVIEW = v.id;
    const fwSet = fwSetFor(v);
    FW = fwSet[0] ? fwSet[0].id : FW;
    let ss = complianceScopes();
    if (v.scope === "citype") ss = ss.filter((s) => s.ciType === v.ciType);
    else if (v.scope === "product") ss = ss.filter((s) => s.key === v.product);
    CSCOPE = ss[0] ? ss[0].key : CSCOPE;
    rerender();
  }
  function deleteView(id) {
    const v = COMPLIANCE_VIEWS.find((x) => x.id === id);
    if (!v || v.locked) return;
    COMPLIANCE_VIEWS = COMPLIANCE_VIEWS.filter((x) => x.id !== id);
    if (CVIEW === id) applyView("v-all"); else rerender();
  }
  function autoFwName(ids) {
    if (ids.length === FRAMEWORKS.length) return "All frameworks";
    const names = FRAMEWORKS.filter((f) => ids.includes(f.id)).map((f) => f.name);
    return names.length <= 2 ? names.join(" + ") : names.slice(0, 2).join(" + ") + " +" + (names.length - 2) + " more";
  }
  function openCreateViewModal() {
    document.querySelectorAll(".cv-modal").forEach((m) => m.remove());
    const scopesAll = complianceScopes();
    let vfwIds = new Set(FRAMEWORKS.map((f) => f.id)); // starts with everything selected — narrow down from there
    let vscope = "all", vci = CTYPES.indexOf("Application") >= 0 ? "Application" : CTYPES[0], vprod = scopesAll[0] ? scopesAll[0].key : "";
    const inS = "height:36px;padding:0 10px;border:1px solid var(--c-border);border-radius:8px;font-size:13px;color:var(--c-text);background:#fff;width:100%;box-sizing:border-box";
    const ov = document.createElement("div");
    ov.className = "bom cv-modal";
    ov.setAttribute("style", "position:fixed;inset:0;background:rgba(20,33,45,.45);z-index:210;display:flex;align-items:center;justify-content:center");
    ov.innerHTML =
      '<div class="card" style="width:480px;max-width:92vw;max-height:88vh;display:flex;flex-direction:column">' +
      '<div class="card-head"><h3>New compliance view</h3><span class="spacer"></span><span data-close style="cursor:pointer;color:var(--c-text3);font-size:16px">✕</span></div>' +
      '<div class="card-pad" style="overflow:auto">' +
        '<div class="lin-head" style="margin:0 0 5px">View name</div>' +
        '<input data-cv-name placeholder="e.g. Crypto · Payment apps" style="' + inS + '">' +
        '<div class="row between" style="margin:14px 0 6px;align-items:baseline">' +
          '<span class="lin-head" style="margin:0">Frameworks to include</span>' +
          '<span data-cv-fwcount class="muted" style="font-size:11px"></span>' +
        "</div>" +
        '<div data-cv-fwlist style="border:1px solid var(--c-border);border-radius:9px;padding:10px;max-height:280px;overflow:auto"></div>' +
        '<div class="lin-head" style="margin:14px 0 5px">Scope</div>' +
        '<div class="row gap8" style="margin-bottom:8px"><span data-cv-scope="all" class="chip on" style="cursor:pointer">All products</span><span data-cv-scope="citype" class="chip" style="cursor:pointer">By CI type</span><span data-cv-scope="product" class="chip" style="cursor:pointer">By product</span></div>' +
        '<select data-cv-ci style="' + inS + ';display:none">' + CTYPES.map((t) => `<option value="${t}"${t === vci ? " selected" : ""}>${t}</option>`).join("") + "</select>" +
        '<select data-cv-prod style="' + inS + ';display:none">' + scopesAll.map((s) => `<option value="${s.key}">${s.name} · ${s.host}</option>`).join("") + "</select>" +
        '<div class="row gap8" style="justify-content:flex-end;margin-top:16px"><button class="btn" data-close>Cancel</button><button class="btn btn-primary" data-cv-create>Create view</button></div>' +
      "</div></div>";
    document.body.appendChild(ov);
    const ciSel = ov.querySelector("[data-cv-ci]"), prodSel = ov.querySelector("[data-cv-prod]");
    const fwBox = ov.querySelector("[data-cv-fwlist]"), fwCount = ov.querySelector("[data-cv-fwcount]");
    // One flat, simple checklist — frameworks aren't forced into a single-BOM bucket, so there's
    // no natural group to nest them under. A single "select all" replaces per-group toggles.
    function renderFwList() {
      const allOn = FRAMEWORKS.every((f) => vfwIds.has(f.id));
      fwBox.innerHTML =
        `<label style="display:flex;align-items:center;gap:8px;padding:4px 2px 8px;cursor:pointer;border-bottom:1px solid var(--c-border);margin-bottom:6px">
          <input type="checkbox" data-cv-fwall ${allOn ? "checked" : ""}>
          <span class="cell-strong" style="font-size:12.5px;font-weight:700">Select all</span>
        </label>
        <div style="display:flex;flex-direction:column">` +
        FRAMEWORKS.map((f) => `<label style="display:flex;align-items:center;gap:8px;padding:5px 6px;border-radius:6px;cursor:pointer;font-size:12.5px">
            <input type="checkbox" data-cv-fwid="${f.id}" ${vfwIds.has(f.id) ? "checked" : ""}>
            <span>${f.flag}</span><span class="cell-strong" style="font-weight:500">${f.name}</span><span class="muted" style="font-size:10.5px">${f.region} · ${f.boms.map((b) => FW_BOM[b].short).join("+")}</span>
          </label>`).join("") +
        "</div>";
      fwCount.textContent = vfwIds.size + " of " + FRAMEWORKS.length + " selected";
      fwBox.querySelector("[data-cv-fwall]").onchange = (e) => {
        if (e.target.checked) FRAMEWORKS.forEach((f) => vfwIds.add(f.id)); else vfwIds.clear();
        renderFwList();
      };
      fwBox.querySelectorAll("[data-cv-fwid]").forEach((cb) => cb.onchange = () => {
        cb.checked ? vfwIds.add(cb.dataset.cvFwid) : vfwIds.delete(cb.dataset.cvFwid);
        renderFwList();
      });
    }
    renderFwList();
    const paint = () => { ov.querySelectorAll("[data-cv-scope]").forEach((el) => el.classList.toggle("on", el.dataset.cvScope === vscope)); ciSel.style.display = vscope === "citype" ? "block" : "none"; prodSel.style.display = vscope === "product" ? "block" : "none"; };
    ov.querySelectorAll("[data-cv-scope]").forEach((el) => el.onclick = () => { vscope = el.dataset.cvScope; paint(); });
    ciSel.onchange = (e) => { vci = e.target.value; };
    prodSel.onchange = (e) => { vprod = e.target.value; };
    ov.querySelectorAll("[data-close]").forEach((el) => el.onclick = () => ov.remove());
    ov.onclick = (e) => { if (e.target === ov) ov.remove(); };
    ov.querySelector("[data-cv-create]").onclick = () => {
      if (!vfwIds.size) { fwCount.style.color = "var(--c-crit)"; fwCount.textContent = "Pick at least one framework"; return; }
      const ids = [...vfwIds];
      const prodName = (scopesAll.find((s) => s.key === vprod) || {}).name || "";
      const auto = autoFwName(ids) + (vscope === "citype" ? " · " + vci : vscope === "product" ? " · " + prodName : "");
      const name = ((ov.querySelector("[data-cv-name]").value || "").trim()) || auto;
      const id = "cv-" + (++CVIEW_SEQ);
      const fwVal = ids.length === FRAMEWORKS.length ? "all" : ids;
      COMPLIANCE_VIEWS.push({ id, name, fw: fwVal, scope: vscope, ciType: vscope === "citype" ? vci : null, product: vscope === "product" ? vprod : null });
      ov.remove();
      applyView(id);
      if (typeof toast === "function") toast("View created", "“" + name + "” added to your compliance views.");
    };
  }
  // In-session resolution store (mock): keyed by product + field only (not framework/BOM) —
  // "7 components missing supplier" is a fact about the product's data, so resolving it clears
  // it everywhere it's checked, whichever framework(s) happen to look at that same fact.
  let RESOLVED = {};
  let RES_TICKET = 6100;
  const resolveKey = (scope, field) => (scope ? scope.key : "-") + "::" + field;
  function compliance() {
    const scopes = complianceScopes();
    const view = COMPLIANCE_VIEWS.find((v) => v.id === CVIEW) || COMPLIANCE_VIEWS[0];
    // the view narrows which SPECIFIC frameworks (picked one-by-one) and which products are in play
    const fwSet = fwSetFor(view);
    let scopeSet = scopes;
    if (view.scope === "citype") scopeSet = scopes.filter((s) => s.ciType === view.ciType);
    else if (view.scope === "product") scopeSet = scopes.filter((s) => s.key === view.product);
    const scope = scopeSet.find((s) => s.key === CSCOPE) || scopeSet[0];
    const fw = fwSet.find((f) => f.id === FW) || fwSet[0];
    const groups = checklistFor(fw, scope);
    // apply any in-session resolutions → the field flips to Pass and the donut recomputes
    groups.forEach((g) => g.items.forEach((it) => {
      const rv = RESOLVED[resolveKey(scope, it.f)];
      if (rv) { it.ok = true; it.resolved = rv; it.note = rv.action === "waive" ? "Waived · " + (rv.reason || "documented exception") : rv.action === "ticket" ? "Change ticket " + rv.ref + " created" : "Resolved · data attached & re-scanned"; }
    }));
    const total = groups.reduce((a, g) => a + g.items.length, 0);
    const pass = groups.reduce((a, g) => a + g.items.filter((i) => i.ok).length, 0);
    const missing = total - pass;
    const missingItems = groups.flatMap((g) => g.items.filter((i) => !i.ok));
    const pctv = total ? Math.round((pass / total) * 100) : 0;
    const fwCard = (f) => `
      <div class="fw-card${FW === f.id ? " active" : ""}" ${f.status !== "na" ? `data-fw="${f.id}"` : ""} style="${f.status === "na" ? "opacity:.5;cursor:default" : ""}">
        <div class="row between"><span class="fw-flag">${f.flag}</span>
          ${f.status === "active" ? `<span class="badge badge-brand" style="height:18px">Active</span>` : ""}${f.status === "partial" ? `<span class="badge badge-warn" style="height:18px">Partial</span>` : ""}${f.status === "na" ? `<span class="badge badge-neutral" style="height:18px">N/A</span>` : ""}
        </div>
        <div class="cell-strong" style="font-size:12.5px;margin-top:9px">${f.name}</div>
        <div class="muted" style="font-size:10.5px;margin-top:2px">${f.region}</div>
        <div class="muted" style="font-size:9px;margin-top:4px;text-transform:uppercase;letter-spacing:.03em">${f.boms.map((b) => FW_BOM[b].short).join(" · ")}</div>
        ${f.pct != null ? `<div style="margin-top:9px"><div class="track" style="height:5px"><i style="width:${f.pct}%;background:${f.pct >= 90 ? "var(--c-ok)" : f.pct >= 80 ? "var(--c-med)" : "var(--c-high)"}"></i></div><div style="font-size:10px;color:var(--c-text3);margin-top:3px">${f.pct}% conformant</div></div>` : ""}
      </div>`;
    // One simple flat grid — frameworks are no longer forced into a single-BOM section.
    const grid = `<div class="fw-grid" style="margin-bottom:18px">${fwSet.map(fwCard).join("")}</div>`;
    // Searchable, host-grouped product picker over the VIEW's scoped product set. When the view
    // locks to a single product, show a static chip instead of a dropdown.
    const byHost = {};
    scopeSet.forEach((s) => { (byHost[s.host] = byHost[s.host] || []).push(s); });
    const pickList = Object.keys(byHost).map((host) => `
      <div data-cscope-group class="lin-head" style="margin:8px 4px 3px;font-size:10px">${host}</div>
      ${byHost[host].map((s) => `<div data-cscope-opt="${s.key}" data-search="${(s.name + " " + s.host).toLowerCase()}" style="padding:7px 9px;border-radius:7px;cursor:pointer;font-size:12.5px;display:flex;align-items:center;gap:8px;${s.key === CSCOPE ? "background:var(--c-brand-soft);font-weight:600" : ""}">${s.name} <span class="muted" style="font-size:10.5px">· ${s.comps} comps</span></div>`).join("")}`).join("");
    const picker = scopeSet.length <= 1
      ? `<span class="chip on">${bi("building", 13, null, "chip-icon")} ${scope ? scope.name + " · " + scope.host : "No product in scope"}</span>`
      : `<div class="cscope-picker" style="position:relative">
      <button data-cscope-btn class="chip on" style="cursor:pointer">${bi("building", 13, null, "chip-icon")} ${scope ? scope.name + " · " + scope.host : "Select product"} ${bi("chevD", 12)}</button>
      <div data-cscope-pop hidden style="position:absolute;left:0;top:36px;width:320px;z-index:60;background:#fff;border:1px solid var(--c-border);border-radius:10px;box-shadow:0 10px 34px rgba(0,0,0,.16);padding:8px">
        <input data-cscope-search placeholder="Search ${scopeSet.length} products…" style="width:100%;height:32px;border:1px solid var(--c-border);border-radius:7px;padding:0 10px;font-size:12.5px;margin-bottom:4px;box-sizing:border-box">
        <div data-cscope-empty class="muted" style="display:none;font-size:11.5px;padding:10px 6px">No products match.</div>
        <div style="max-height:300px;overflow:auto">${pickList}</div>
      </div>
    </div>`;
    // ClickUp-style saved-view tab bar
    const viewBar = `<div class="cv-bar">${COMPLIANCE_VIEWS.map((v) => `<div class="cv-tab${v.id === CVIEW ? " active" : ""}" data-cview="${v.id}">${v.name}${v.locked ? "" : `<span class="cv-del" data-cview-del="${v.id}" title="Delete view">✕</span>`}</div>`).join("")}<button class="cv-add" data-cview-add>${bi("plus", 13)} View</button></div>`;
    const viewNote = view.scope === "citype" ? `CI type <b style="color:var(--c-text)">${view.ciType}</b> · ${scopeSet.length} product${scopeSet.length === 1 ? "" : "s"}` : view.scope === "product" ? `locked to <b style="color:var(--c-text)">${scope ? scope.name : "—"}</b>` : `${scopeSet.length} products`;
    const checklist = groups.map((grp) => `
      <div style="margin-bottom:6px"><div class="lin-head" style="margin:12px 0 2px">${grp.g}</div>
        ${grp.items.map((it) => `<div class="conf-row"><span class="conf-ico" style="background:${it.ok ? "var(--c-ok-soft)" : "var(--c-crit-soft)"};color:${it.ok ? "var(--c-ok)" : "var(--c-crit)"}">${bi(it.ok ? "check" : "x", 13)}</span><div><div class="cell-strong" style="font-weight:500">${it.f}</div><div class="muted" style="font-size:11.5px;margin-top:1px">${it.note}</div></div>${it.resolved ? `<span class="badge badge-brand">${it.resolved.action === "waive" ? "Waived" : "Resolved"}</span>` : it.ok ? `<span class="badge badge-ok">Pass</span>` : `<span class="badge sev-crit"><span class="d"></span>Missing</span>`}</div>`).join("")}
      </div>`).join("");
    return `
      <div class="page">
        <div class="page-head"><div><div class="breadcrumb">${bi("cube", 13)} <b>BOM</b> ${bi("chevR", 12)} Reports</div><h1 class="page-title">Compliance Report Pack</h1><div class="page-sub">Regulator-ready conformance evidence across software (SBOM), cryptographic (CBOM), AI/ML (AI BOM) &amp; data-protection frameworks. Save views by framework &amp; CI type / product.</div></div></div>
        ${viewBar}
        ${grid}
        <div class="row between" style="margin:2px 2px 14px;align-items:center;flex-wrap:wrap;gap:8px">
          <div class="row gap8" style="align-items:center"><span class="muted" style="font-size:12px">Reporting on</span>${picker}</div>
          <span class="muted" style="font-size:11.5px">View: <b style="color:var(--c-text)">${fwLabelFor(view, fwSet)}</b> · ${viewNote}</span>
        </div>
        <div class="detail-grid" style="grid-template-columns:1fr 340px">
          <div class="card">
            <div class="card-head"><h3>${fw.name} conformance</h3><span class="chip" style="margin-left:8px">fed by ${fw.boms.map((b) => FW_BOM[b].short).join(" + ")}</span><span class="spacer"></span><span class="muted" style="font-size:11.5px">${scope ? scope.name : ""}</span></div>
            <div class="card-pad" style="padding-top:8px">${checklist}</div>
          </div>
          <div style="display:flex;flex-direction:column;gap:16px">
            <div class="card"><div class="card-pad" style="text-align:center">
              <div class="donut" style="width:116px;height:116px;margin:4px auto 14px;background:conic-gradient(var(--c-ok) 0% ${pctv}%, var(--c-crit) ${pctv}% 100%)"><div class="donut-center"><div><div class="n">${pctv}%</div><div class="l">Conformant</div></div></div></div>
              <div class="row between" style="font-size:13.5px;padding:0 8px"><span class="row gap6"><span class="sw" style="width:9px;height:9px;border-radius:3px;background:var(--c-ok)"></span> ${pass} pass</span><span class="row gap6"><span class="sw" style="width:9px;height:9px;border-radius:3px;background:var(--c-crit)"></span> ${missing} missing</span></div>
              <div class="muted" style="font-size:11px;margin-top:10px">${scope ? scope.name + " · " + scope.host : "—"}</div>
            </div></div>
            ${missingItems.length ? `<div class="card" style="border-color:var(--c-crit-line)">
              <div class="card-head" style="background:var(--c-crit-soft);border-radius:10px 10px 0 0;border-color:var(--c-crit-line)">${bi("alert", 16, "color:var(--c-crit)")}<h3 style="font-size:14px;color:#9a2820">Resolve before export</h3></div>
              <div class="card-pad" style="padding-top:10px;padding-bottom:10px">${missingItems.map((it) => `<div style="display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px solid var(--c-border)"><div style="flex:1;min-width:0"><div class="cell-strong" style="font-weight:500;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${it.f}</div><div class="muted" style="font-size:11px">${it.count ? it.count + " item" + (it.count > 1 ? "s" : "") : it.note}</div></div><button class="btn btn-sm" data-resolve="${it.f}" style="flex-shrink:0">Resolve</button></div>`).join("")}</div>
            </div>` : `<div class="card"><div class="card-pad" style="text-align:center;padding:20px 14px"><span class="badge badge-ok">${bi("check", 13)} All fields conformant</span></div></div>`}
            <div class="card"><div class="card-pad">
              <button class="btn btn-primary" style="width:100%;justify-content:center;margin-bottom:9px">${bi("fileText", 15)} Generate PDF</button>
              <button class="btn" style="width:100%;justify-content:center">${bi("download", 15)} Export machine-readable bundle</button>
              <div style="font-size:11px;color:var(--c-text4);text-align:center;margin-top:10px">Bundle: CycloneDX 1.6${fw.boms.includes("cbom") ? " CBOM" : ""}${fw.boms.includes("aibom") ? " ML-BOM" : ""} + VEX + CSAF · signed</div>
              ${missing ? `<div class="banner banner-air" style="margin-top:12px;padding:9px 11px">${bi("alert", 15, "color:var(--c-high)")}<div style="font-size:11.5px;color:var(--c-text2)">${missing} non-conformant field${missing > 1 ? "s" : ""} will be flagged in the export cover sheet.</div></div>` : ""}
            </div></div>
          </div>
        </div>
      </div>`;
  }
  function wireCompliance(view) {
    // saved-view tabs: switch / delete / add
    view.querySelectorAll("[data-cview]").forEach((t) => t.onclick = (e) => { if (e.target.closest("[data-cview-del]")) return; applyView(t.dataset.cview); });
    view.querySelectorAll("[data-cview-del]").forEach((x) => x.onclick = (e) => { e.stopPropagation(); deleteView(x.dataset.cviewDel); });
    const addV = view.querySelector("[data-cview-add]"); if (addV) addV.onclick = () => openCreateViewModal();
    view.querySelectorAll("[data-fw]").forEach((c) => c.onclick = () => { FW = c.dataset.fw; rerender(); });
    // searchable product picker
    const btn = view.querySelector("[data-cscope-btn]"), pop = view.querySelector("[data-cscope-pop]"), search = view.querySelector("[data-cscope-search]"), empty = view.querySelector("[data-cscope-empty]");
    const filter = (q) => {
      let shown = 0;
      view.querySelectorAll("[data-cscope-opt]").forEach((o) => { const hit = !q || o.dataset.search.includes(q); o.style.display = hit ? "" : "none"; if (hit) shown++; });
      view.querySelectorAll("[data-cscope-group]").forEach((g) => {
        let n = g.nextElementSibling, any = false;
        while (n && n.hasAttribute && n.hasAttribute("data-cscope-opt")) { if (n.style.display !== "none") { any = true; break; } n = n.nextElementSibling; }
        g.style.display = any ? "" : "none";
      });
      if (empty) empty.style.display = shown ? "none" : "block";
    };
    if (btn && pop) btn.onclick = (e) => { e.stopPropagation(); pop.hidden = !pop.hidden; if (!pop.hidden && search) { search.value = ""; filter(""); search.focus(); } };
    if (search) search.oninput = () => filter(search.value.toLowerCase());
    view.querySelectorAll("[data-cscope-opt]").forEach((o) => o.onclick = () => { CSCOPE = o.dataset.cscopeOpt; rerender(); });
    if (!cscopeDocBound) { cscopeDocBound = true; document.addEventListener("click", (e) => { document.querySelectorAll("[data-cscope-pop]").forEach((pp) => { if (!pp.hidden && pp.parentElement && !pp.parentElement.contains(e.target)) pp.hidden = true; }); }); }
    // Resolve-before-export → open the resolve modal for that gap
    view.querySelectorAll("[data-resolve]").forEach((el) => el.onclick = () => openResolveModal(el.dataset.resolve));
  }
  // Light-touch resolve flow (mock): attach data / raise a change / waive — flips the field to Pass in-session.
  function openResolveModal(field) {
    document.querySelectorAll(".res-modal").forEach((m) => m.remove());
    const scope = complianceScopes().find((s) => s.key === CSCOPE);
    const fw = FRAMEWORKS.find((f) => f.id === FW) || FRAMEWORKS[0];
    const ACTIONS = [
      { id: "data",   ic: "check",    t: "Attach / enrich data",     d: "Fill the missing field(s) and re-scan the BOM. Flips to Pass." },
      { id: "ticket", ic: "fileText", t: "Create change ticket",     d: "Raise a Change to remediate; links the ticket to this product." },
      { id: "waive",  ic: "alert",    t: "Waive with justification", d: "Record a documented exception (VEX-style). Flagged on the export cover sheet." },
    ];
    let sel = "data";
    const ov = document.createElement("div");
    ov.className = "bom res-modal";
    ov.setAttribute("style", "position:fixed;inset:0;background:rgba(20,33,45,.45);z-index:210;display:flex;align-items:center;justify-content:center");
    const actRow = (a) => `<div data-res-action="${a.id}" style="display:flex;gap:10px;align-items:flex-start;padding:11px 12px;border:1px solid ${a.id === sel ? "var(--c-brand)" : "var(--c-border)"};border-radius:9px;cursor:pointer;margin-bottom:8px;background:${a.id === sel ? "var(--c-brand-soft)" : "#fff"}"><span style="color:var(--c-brand);margin-top:1px">${bi(a.ic, 16)}</span><div><div class="cell-strong" style="font-weight:600;font-size:12.5px">${a.t}</div><div class="muted" style="font-size:11.5px;margin-top:2px">${a.d}</div></div></div>`;
    ov.innerHTML =
      '<div class="card" style="width:460px;max-width:92vw">' +
      '<div class="card-head"><h3>Resolve conformance gap</h3><span class="spacer"></span><span data-close style="cursor:pointer;color:var(--c-text3);font-size:16px">✕</span></div>' +
      '<div class="card-pad">' +
        '<div class="muted" style="font-size:11.5px;margin-bottom:6px">' + fw.name + " · " + (scope ? scope.name + " · " + scope.host : "") + "</div>" +
        '<div class="cell-strong" style="font-weight:600;margin-bottom:13px">' + field + "</div>" +
        "<div>" + ACTIONS.map(actRow).join("") + "</div>" +
        '<textarea data-res-reason placeholder="Justification (required to waive)…" style="display:none;width:100%;min-height:58px;border:1px solid var(--c-border);border-radius:8px;padding:8px 10px;font-size:12.5px;box-sizing:border-box;font-family:inherit"></textarea>' +
        '<div class="row gap8" style="justify-content:flex-end;margin-top:16px"><button class="btn" data-close>Cancel</button><button class="btn btn-primary" data-res-confirm>Confirm</button></div>' +
      "</div></div>";
    document.body.appendChild(ov);
    const reason = ov.querySelector("[data-res-reason]");
    const paint = () => { ov.querySelectorAll("[data-res-action]").forEach((el) => { const on = el.dataset.resAction === sel; el.style.border = "1px solid " + (on ? "var(--c-brand)" : "var(--c-border)"); el.style.background = on ? "var(--c-brand-soft)" : "#fff"; }); reason.style.display = sel === "waive" ? "block" : "none"; };
    ov.querySelectorAll("[data-res-action]").forEach((el) => el.onclick = () => { sel = el.dataset.resAction; paint(); });
    ov.querySelectorAll("[data-close]").forEach((el) => el.onclick = () => ov.remove());
    ov.onclick = (e) => { if (e.target === ov) ov.remove(); };
    ov.querySelector("[data-res-confirm]").onclick = () => {
      if (sel === "waive" && !reason.value.trim()) { reason.style.borderColor = "var(--c-crit)"; reason.focus(); return; }
      const ref = sel === "ticket" ? "CHG-" + (++RES_TICKET) : null;
      RESOLVED[resolveKey(scope, field)] = { action: sel, reason: reason.value.trim(), ref };
      ov.remove();
      if (typeof toast === "function") toast(
        sel === "ticket" ? "Change raised" : sel === "waive" ? "Exception recorded" : "Gap resolved",
        sel === "ticket" ? ref + " created to remediate “" + field + "” — routed to the owning team, linked to " + (scope ? scope.name : "product") + "."
        : sel === "waive" ? "“" + field + "” waived — documented on the export cover sheet." : "“" + field + "” — data attached & re-scanned; field is now conformant.");
      rerender();
    };
  }

  /* ====================================================================== */
  /* SCREEN 8 — BOM Inventory (BOMs across all CIs — SBOM now, CBOM/AI BOM later) */
  /* ====================================================================== */
  // Per-endpoint SBOM overlay on the global ENDPOINTS list — agent-generated,
  // CI-pushed or vendor SBOMs. Mirrors the Vulnerability › Endpoints view.
  const EP_STAT = {
    generated: { cls: "badge-ok",      ico: "checkCircle", label: "Generated" },
    partial:   { cls: "badge-warn",    ico: "clock",       label: "Partial" },
    pending:   { cls: "badge-warn",    ico: "clock",       label: "Not scanned" },
    none:      { cls: "badge-neutral", ico: "x",           label: "Not generated" },
  };
  let INV_TAB = "agent"; // BOM Inventory tab: 'agent' (licensed via BOM Licensing) | 'managed' (added via Ingest SBOM)
  function sbomEndpoints() {
    // Two CI populations, one page:
    // - Agent CIs: the licensing gate — only CIs added in Admin > BOM Management > BOM
    //   Licensing (from the agent pool; licensed agent-only machines render as not-scanned).
    // - Managed CIs: agentless machines created via "Ingest SBOM > Add a new CI"
    //   (MANAGED_CIS) — their BOMs are pushed, not agent-scanned; no license seat.
    const agentEPS = (typeof BOM_LICENSE !== "undefined" && typeof bomLicensePool === "function")
      ? bomLicensePool().filter((c) => BOM_LICENSE.licensedIds.includes(c.id))
      : (typeof ENDPOINTS !== "undefined" ? ENDPOINTS : []);
    const managedEPS = (typeof MANAGED_CIS !== "undefined") ? MANAGED_CIS : [];
    const onManaged = INV_TAB === "managed";
    const EPS = onManaged ? managedEPS : agentEPS;
    const prodsOf = (e) => (typeof ENDPOINT_PRODUCTS !== "undefined" && ENDPOINT_PRODUCTS[e.id]) || [];
    const cryptoOf = (e) => (typeof ENDPOINT_CRYPTO_ASSETS !== "undefined" && ENDPOINT_CRYPTO_ASSETS[e.id]) || [];
    const sum = (e) => (typeof endpointSbomSummary === "function") ? endpointSbomSummary(e.id) : { status: "none", products: 0, comps: 0, findings: 0, sources: [], gen: "—" };
    const withAny  = EPS.filter((e) => sum(e).products > 0).length;
    const coverage = EPS.length ? Math.round((withAny / EPS.length) * 100) : 0;
    const totalProducts = EPS.reduce((a, e) => a + sum(e).products, 0);
    const totalComps = EPS.reduce((a, e) => a + sum(e).comps, 0);
    const totalCrypto = EPS.reduce((a, e) => a + cryptoOf(e).length, 0);
    const needs    = EPS.length - withAny;

    const RANK = { generated: 0, partial: 1, none: 2 };
    const ordered = EPS.slice().sort((a, b) => {
      const ra = RANK[sum(a).status], rb = RANK[sum(b).status];
      return ra !== rb ? ra - rb : sum(b).comps - sum(a).comps;
    });
    const prodRow = (e, p) => {
      const st = EP_STAT[p.status];
      return `<tr${onManaged ? "" : ` data-prod="${p.id}" data-ep="${e.id}" style="cursor:pointer"`}>
        <td><span class="cell-strong">${p.name}</span></td>
        <td>${p.version === "—" ? `<span class="muted">—</span>` : `<span class="badge badge-neutral">${p.version}</span>`}</td>
        <td><span class="badge ${st.cls}">${bi(st.ico, 11)} ${st.label}</span></td>
        <td class="num" style="text-align:right;font-weight:600">${p.comps.toLocaleString()}</td>
        <td class="num" style="text-align:right">${p.findings ? `<span style="font-weight:600;color:var(--c-high)">${p.findings}</span>` : `<span class="muted">0</span>`}</td>
        <td>${srcPills(p.sources)}</td>
        <td><span class="badge badge-neutral">${p.format}</span></td>
        <td class="muted" style="white-space:nowrap">${p.gen} · v${p.ver}</td>
        <td>${onManaged ? `<span class="muted">—</span>` : `<span class="link">Open BOM ${bi("arrowR", 12)}</span>`}</td>
      </tr>`;
    };
    // Deep SBOM/CBOM detail lives on the endpoint page (its own SBOM + CBOM tabs) — this
    // list stays a scannable rollup, not a nested-table dead end, so it scales as more
    // bill-of-materials types (CBOM today, AI BOM later) get added per CI.
    const body = ordered.map((e) => {
      const s = sum(e), st = EP_STAT[s.status], ps = prodsOf(e), has = ps.length > 0;
      const caCount = cryptoOf(e).length;
      const landTab = has ? "sbom" : (caCount ? "cbom" : "sbom");
      const parent = `
      <tr class="ep-parent" data-ep="${e.id}" style="cursor:${has ? "pointer" : "default"}">
        <td><span class="cell-mono cell-strong">${e.id}</span></td>
        <td><div class="row gap8">
          ${has ? `<span data-caret style="display:inline-flex;color:var(--c-text3);transition:transform .15s">${bi("chevR", 13)}</span>` : `<span style="width:13px;display:inline-block"></span>`}
          <span style="width:7px;height:7px;border-radius:50%;background:${s.status === "none" ? "var(--c-text4)" : "var(--c-ok)"};flex-shrink:0"></span>
          <span class="cell-strong" style="white-space:nowrap">${e.host}</span></div></td>
        <td class="muted cell-mono">${e.ip}</td>
        <td style="white-space:nowrap">${e.os}</td>
        <td><span class="badge ${st.cls}">${bi(st.ico, 11)} ${st.label}</span></td>
        <td class="num" style="text-align:right;font-weight:600">${s.products ? s.products : `<span class="muted">0</span>`}</td>
        <td class="num" style="text-align:right;font-weight:600">${s.comps ? s.comps.toLocaleString() : `<span class="muted">—</span>`}</td>
        <td class="num" style="text-align:right">${s.findings ? `<span style="font-weight:600;color:var(--c-high)">${s.findings}</span>` : `<span class="muted">0</span>`}</td>
        <td>${caCount ? `<span class="badge badge-neutral">${bi("fingerprint", 10)} ${caCount}</span>` : `<span class="muted">—</span>`}</td>
        <td class="muted" style="white-space:nowrap">${s.gen}</td>
        <td>${onManaged ? `<span class="muted" title="Added via Ingest SBOM${e.added ? " · " + e.added : ""}">Ingested</span>` : `<span class="link" data-open-bom="${e.id}" data-land-tab="${landTab}">Open BOM ${bi("arrowR", 12)}</span>`}</td>
      </tr>`;
      const child = has ? `
      <tr class="ep-children" data-children="${e.id}" hidden><td colspan="11" style="padding:0;background:var(--c-surface2)">
        <div style="padding:10px 14px 14px 40px">
          <div style="font-size:10.5px;text-transform:uppercase;letter-spacing:.05em;color:var(--c-text3);margin-bottom:8px">${bi("cube", 11)} ${ps.length} product${ps.length > 1 ? "s" : ""} on ${e.host} — each has its own BOM</div>
          <div class="table-wrap" style="border:1px solid var(--c-border);border-radius:8px;background:#fff">
            <table class="data">
              <thead><tr><th>Product / application</th><th>Version</th><th>BOM status</th><th style="text-align:right">Components</th><th style="text-align:right">Findings</th><th>Source</th><th>Format</th><th>Last generated</th><th></th></tr></thead>
              <tbody>${ps.map((p) => prodRow(e, p)).join("")}</tbody>
            </table>
          </div>
        </div></td></tr>` : "";
      return parent + child;
    }).join("");

    return `
      <div class="page">
        <div class="page-head">
          <div>
            <div class="breadcrumb">${bi("cube", 13)} <b>BOM</b> ${bi("chevR", 12)} BOM Inventory</div>
            <h1 class="page-title">BOM Inventory</h1>
            <div class="page-sub">Bills of materials across configuration items — servers, endpoints, VMs, cloud &amp; applications. A CI can run several products; expand a row to see each product's SBOM.${onManaged
              ? ` <span style="color:var(--c-text3)">Managed CIs are agentless — added via “Ingest SBOM”; their BOMs are pushed, not agent-scanned, and use no license seat.</span>`
              : ` <span style="color:var(--c-text3)">Showing the <b style="color:var(--c-text)">${EPS.length}</b> licensed agent CI${EPS.length === 1 ? "" : "s"} — manage in Admin › BOM Management › BOM Licensing.</span>`}</div>
          </div>
          <div class="page-actions">
            <button class="btn">${bi("download", 15)} Export</button>
            <button class="btn btn-primary" data-act="ingest">${bi("plus", 15)} Ingest SBOM</button>
          </div>
        </div>

        <div class="kpi-grid" style="grid-template-columns:repeat(5,1fr)">
          ${kpi({ icon: "layers", iconBg: "var(--c-brand-soft)", iconColor: "var(--c-brand)", label: "BOM coverage", value: String(coverage), unit: "%", meta: `${withAny} of ${EPS.length} CIs`, bar: coverage, barColor: "var(--c-brand)" })}
          ${kpi({ icon: "layers", iconBg: "var(--c-ok-soft)", iconColor: "var(--c-ok)", label: "Products tracked", value: String(totalProducts), meta: `across ${withAny} CIs`, bar: Math.min(100, totalProducts * 8), barColor: "var(--c-ok)" })}
          ${kpi({ icon: "cube", iconBg: "var(--c-purple-soft)", iconColor: "var(--c-purple)", label: "Components tracked", value: totalComps.toLocaleString(), meta: "de-duped per product", bar: 78, barColor: "var(--c-purple)" })}
          ${kpi({ icon: "fingerprint", iconBg: "var(--c-purple-soft)", iconColor: "var(--c-purple)", label: "Crypto assets (CBOM)", value: String(totalCrypto), meta: "certs, algorithms & protocols per CI", bar: Math.min(100, totalCrypto * 10), barColor: "var(--c-purple)" })}
          ${kpi({ icon: "alert", iconBg: "var(--c-high-soft)", iconColor: "var(--c-high)", label: "Needs BOM", value: String(needs), meta: "no BOM yet — ingest or scan", bar: Math.round((needs / (EPS.length || 1)) * 100), barColor: "var(--c-high)" })}
        </div>

        <div class="card">
          <div class="card-head">
            <h3>Configuration items</h3>
            <div class="segmented" style="margin-left:12px">
              <button data-inv-tab="agent" class="${onManaged ? "" : "active"}">Agent CIs · ${agentEPS.length}</button>
              <button data-inv-tab="managed" class="${onManaged ? "active" : ""}">Managed CIs · ${managedEPS.length}</button>
            </div>
            <span class="spacer"></span>
            <span style="font-size:12px;color:var(--c-text3)"><b style="color:var(--c-text)">${totalProducts}</b> products · <b style="color:var(--c-text)">${totalCrypto}</b> crypto assets · <b style="color:var(--c-text)">${withAny}</b> covered · <b style="color:var(--c-high)">${needs}</b> pending</span>
          </div>
          <div class="table-wrap">
            <table class="data">
              <thead><tr>
                <th>CI</th><th>Host name</th><th>IP address</th><th>OS</th><th>BOM status</th>
                <th style="text-align:right">Products</th><th style="text-align:right">Components</th><th style="text-align:right">Findings</th>
                <th>Crypto assets</th><th>Last generated</th><th></th>
              </tr></thead>
              <tbody>${body}</tbody>
            </table>
          </div>
        </div>
      </div>`;
  }
  function wireSbomEndpoints(view) {
    const ing = view.querySelector('[data-act="ingest"]');
    if (ing) ing.onclick = () => bomIngestModal();
    // Agent CIs / Managed CIs tab switch
    view.querySelectorAll("[data-inv-tab]").forEach((b) => b.onclick = (e) => {
      e.stopPropagation();
      if (INV_TAB !== b.dataset.invTab) { INV_TAB = b.dataset.invTab; rerender(); }
    });
    // expand / collapse a host to reveal its per-product SBOMs
    view.querySelectorAll("tr.ep-parent").forEach((tr) => {
      const child = view.querySelector('tr.ep-children[data-children="' + tr.dataset.ep + '"]');
      if (!child) return;
      const caret = tr.querySelector("[data-caret]");
      tr.onclick = () => { child.hidden = !child.hidden; if (caret) caret.style.transform = child.hidden ? "" : "rotate(90deg)"; };
    });
    // product row → that endpoint's detail, opened on its SBOM tab, scoped to the product
    view.querySelectorAll("tr[data-prod]").forEach((tr) => tr.onclick = (e) => {
      e.stopPropagation();
      try { State.epTab = "sbom"; State.epProduct = tr.dataset.prod; } catch (_) { /* State lives in app.js */ }
      location.hash = "#/computer/" + tr.dataset.ep;
    });
    // "Open BOM" → that endpoint's detail page, landing on SBOM or CBOM depending on what the CI has
    view.querySelectorAll("[data-open-bom]").forEach((el) => el.onclick = (e) => {
      e.stopPropagation();
      try { State.epTab = el.dataset.landTab || "sbom"; } catch (_) { /* State lives in app.js */ }
      location.hash = "#/computer/" + el.dataset.openBom;
    });
  }

  /* ---- dispatcher + wiring -------------------------------------------- */
  let TICKET_N = 0;
  function wireFindingDetail(view) {
    const result = view.querySelector("[data-ticket-result]");
    const arts = view.querySelector("[data-linked-artifacts]");
    const onCreate = (kind, btn) => {
      TICKET_N++;
      const ref = kind === "change" ? "CHG-" + (4522 + TICKET_N) : "PKG-" + (2207 + TICKET_N);
      const label = kind === "change" ? "Change request" : "Patch / package job";
      if (typeof toast === "function") toast(label + " created", ref + " raised for CVE-2022-22965 — 31 affected CIs pre-populated, routed to Payments Platform Team, High-priority SLA (7 days).");
      if (result) result.insertAdjacentHTML("afterbegin", '<div style="background:#eef7e2;border:1px solid #cfe7ac;border-radius:8px;padding:9px 12px;margin-bottom:10px;font-size:12px;display:flex;gap:8px;align-items:center;color:var(--c-text)">' + bi("checkCircle", 15, "color:#5ea915") + '<span><b>' + ref + '</b> created · 31 CIs attached · owner Payments Platform · SLA 7d</span></div>');
      if (arts) arts.insertAdjacentHTML("beforeend", '<span class="pill ' + (kind === "change" ? "" : "pill-ci") + '">' + ref + '</span>');
      btn.innerHTML = bi("check", 14) + " " + label + " created";
      btn.disabled = true; btn.style.opacity = "0.6"; btn.style.cursor = "default";
    };
    const cp = view.querySelector('[data-act="create-patch"]'); if (cp) cp.onclick = () => onCreate("patch", cp);
    const cc = view.querySelector('[data-act="create-change"]'); if (cc) cc.onclick = () => onCreate("change", cc);
  }

  /* ---- FR-1: in-browser SBOM upload + parse (SPDX or CycloneDX) ---- */
  function sbomParse(doc) {
    if (doc.bomFormat === "CycloneDX" || doc.specVersion) {
      const rootRef = doc.metadata && doc.metadata.component && doc.metadata.component["bom-ref"];
      const flat = []; const walk = (a) => { for (const c of a || []) { flat.push(c); if (c.components) walk(c.components); } }; walk(doc.components);
      const lic = (ls) => { const o = []; for (const l of ls || []) { const v = (l.license && (l.license.id || l.license.name)) || l.expression; if (v) o.push(v); } return o.join(" OR "); };
      const components = flat.filter((c) => (!rootRef || c["bom-ref"] !== rootRef) && c.name).map((c) => ({ name: c.name, version: c.version || "", purl: c.purl || "", license: lic(c.licenses), type: c.type || "library" }));
      return { format: "CycloneDX " + (doc.specVersion || ""), source: (doc.metadata && doc.metadata.component && doc.metadata.component.name) || doc.serialNumber || "SBOM", components };
    }
    if (doc.spdxVersion || doc.SPDXID) {
      const roots = new Set(doc.documentDescribes || []);
      const lic = (x) => (x && x !== "NOASSERTION" && x !== "NONE") ? x : "";
      const components = (doc.packages || []).filter((p) => !roots.has(p.SPDXID) && p.name).map((p) => { const refs = p.externalRefs || []; const purl = (refs.find((r) => r.referenceType === "purl") || {}).referenceLocator || ""; return { name: p.name, version: p.versionInfo || "", purl, license: lic(p.licenseConcluded) || lic(p.licenseDeclared), type: (p.primaryPackagePurpose || "library").toLowerCase() }; });
      return { format: "SPDX " + (doc.spdxVersion || "").replace(/^SPDX-/, ""), source: doc.name || "SBOM", components };
    }
    throw new Error("Unrecognized format — expected SPDX (spdxVersion) or CycloneDX (bomFormat/specVersion).");
  }
  function sbomParseXml(text) {
    const xml = new DOMParser().parseFromString(text, "application/xml");
    if (xml.getElementsByTagName("parsererror").length) throw new Error("Malformed XML.");
    const root = xml.documentElement;
    const child = (el, n) => el ? [...el.children].find((x) => x.localName === n) : null;
    const children = (el, n) => el ? [...el.children].filter((x) => x.localName === n) : [];
    const ctext = (el, n) => { const c = child(el, n); return c ? c.textContent.trim() : ""; };
    if (root.localName === "bom") {                        // CycloneDX XML
      const compsEl = child(root, "components");
      const metaComp = child(child(root, "metadata"), "component");
      const comps = children(compsEl, "component").filter((c) => ctext(c, "name")).map((c) => {
        const lic = children(child(c, "licenses"), "license").map((l) => ctext(l, "id") || ctext(l, "name") || ctext(l, "expression")).filter(Boolean).join(" OR ");
        return { name: ctext(c, "name"), version: ctext(c, "version"), purl: ctext(c, "purl"), license: lic, type: c.getAttribute("type") || "library" };
      });
      return { format: "CycloneDX (XML)", source: (metaComp && ctext(metaComp, "name")) || "SBOM", components: comps };
    }
    const pkgList = children(child(root, "packages"), "package").length ? children(child(root, "packages"), "package") : children(root, "package");
    if (ctext(root, "spdxVersion") || pkgList.length) {     // SPDX XML (best-effort)
      const lic = (x) => (x && x !== "NOASSERTION" && x !== "NONE") ? x : "";
      const comps = pkgList.filter((p) => ctext(p, "name")).map((p) => ({ name: ctext(p, "name"), version: ctext(p, "versionInfo"), purl: "", license: lic(ctext(p, "licenseConcluded")) || lic(ctext(p, "licenseDeclared")), type: "library" }));
      if (comps.length) return { format: "SPDX (XML)", source: ctext(root, "name") || "SBOM", components: comps };
    }
    throw new Error("Unrecognized XML SBOM (expected CycloneDX <bom>).");
  }
  function bomIngestModal(prefillEp) {
    document.querySelectorAll(".bom-ingest").forEach((m) => m.remove());
    // The mapping dropdown offers exactly what the BOM Inventory page shows: licensed agent
    // CIs (from BOM Licensing) + existing managed CIs — never the unlicensed agent pool.
    const agentCis = (typeof BOM_LICENSE !== "undefined" && typeof bomLicensePool === "function")
      ? bomLicensePool().filter((c) => BOM_LICENSE.licensedIds.includes(c.id))
      : (typeof ENDPOINTS !== "undefined" ? ENDPOINTS : []);
    const managedCis = (typeof MANAGED_CIS !== "undefined") ? MANAGED_CIS : [];
    const epList = agentCis.concat(managedCis);
    const preSel = prefillEp && epList.some((e) => e.id === prefillEp) ? prefillEp : "";
    const epOptions = epList.map((e) => '<option value="' + e.id + '"' + (e.id === preSel ? " selected" : "") + '>' + e.host + " · " + e.ip + " · " + (e.ci || e.id) + (String(e.id).indexOf("MCI-") === 0 ? " · managed" : "") + "</option>").join("");
    const ciTypeList = (typeof CMDB_TREE !== "undefined" ? CMDB_TREE : ["Hardware", "Application", "Virtualization"]);
    const ciTypeOptions = ciTypeList.map((t) => '<option value="' + t + '">' + t + "</option>").join("");
    const inS = "height:38px;padding:0 10px;border:1px solid var(--c-border-strong);border-radius:8px;font-size:13px;color:var(--c-text);background:#fff";
    const ov = document.createElement("div");
    ov.className = "bom bom-ingest";
    ov.setAttribute("style", "position:fixed;inset:0;background:rgba(20,33,45,.45);z-index:200;display:flex;align-items:center;justify-content:center");
    ov.innerHTML =
      '<div class="card" style="width:700px;max-width:92vw;max-height:88vh;overflow:auto">' +
      '<div class="card-head"><h3>Ingest SBOM</h3><span class="sub">· SPDX 2.3 or CycloneDX 1.4–1.6 (JSON or XML)</span><span class="spacer"></span><span data-close style="cursor:pointer;color:var(--c-text3);font-size:16px">✕</span></div>' +
      '<div class="card-pad">' +
        '<div style="margin-bottom:14px">' +
          '<div class="row gap8" style="font-size:12.5px;font-weight:600;color:var(--c-text2);margin-bottom:7px">' + bi("server", 15, "color:var(--c-brand)") + " Map components to CI</div>" +
          '<div style="display:flex;gap:8px">' +
            '<select data-ep-select style="flex:2;min-width:0;' + inS + ';height:40px">' +
              '<option value="">Select a CI…</option>' +
              epOptions +
              '<option value="__new__">＋ Add a new CI…</option>' +
            "</select>" +
            '<select data-ci-type title="CI type — from the CMDB" style="flex:1;min-width:0;' + inS + ';height:40px">' +
              '<option value="">CI type…</option>' +
              ciTypeOptions +
            "</select>" +
          "</div>" +
          '<div class="muted" style="font-size:11px;margin-top:6px">Components become Software Assets linked to this CI (<span class="mono">parentAssetId</span>) so the vulnerability engine can match CVEs. The CI type is classified from the <b>CMDB</b>.</div>' +
          '<div data-new-ep style="margin-top:10px;grid-template-columns:1fr 1fr;gap:8px;display:none">' +
            '<input data-new-host placeholder="CI name / host name (e.g. WIN-NEWHOST01)" style="grid-column:1 / -1;' + inS + '">' +
            '<input data-new-ip placeholder="IP address (optional)" style="' + inS + '">' +
            '<input data-new-os placeholder="OS / details (optional)" style="' + inS + '">' +
          "</div>" +
        "</div>" +
        '<div style="margin-bottom:14px">' +
          '<div class="row gap8" style="font-size:12.5px;font-weight:600;color:var(--c-text2);margin-bottom:7px">' + bi("cube", 15, "color:var(--c-brand)") + " Product / application" + '<span class="muted" style="font-weight:400;font-size:11px">— which product on the CI</span></div>' +
          '<input data-product list="bom-prod-suggest" placeholder="e.g. Payments Web 2.4.1 — auto-detected from the SBOM" style="width:100%;' + inS + '">' +
          '<datalist id="bom-prod-suggest"></datalist>' +
          '<div class="muted" style="font-size:11px;margin-top:6px">On a multi-product CI this keeps each product\'s BOM separate. Pick an existing product to update it, or type a new name.</div>' +
        "</div>" +
        '<label data-drop style="display:flex;flex-direction:column;align-items:center;gap:8px;border:1.5px dashed var(--c-border-strong);border-radius:10px;padding:28px;cursor:pointer;color:var(--c-text2);text-align:center">' +
          bi("download", 26, "color:var(--c-text3)") +
          '<div style="font-weight:600;color:var(--c-text)">Drop an SBOM file here, or click to choose</div>' +
          '<div class="muted" style="font-size:12px">.json / .xml — SPDX or CycloneDX · parsed locally in your browser</div>' +
          '<input type="file" accept=".json,.xml,application/json,application/xml,text/xml" style="display:none" data-file></label>' +
        '<div data-result style="margin-top:14px"></div>' +
      '</div></div>';
    document.body.appendChild(ov);
    const result = ov.querySelector("[data-result]");
    const epSelect = ov.querySelector("[data-ep-select]");
    const ciTypeSelect = ov.querySelector("[data-ci-type]");
    const newEp = ov.querySelector("[data-new-ep]");
    const prodInput = ov.querySelector("[data-product]");
    const prodSuggest = ov.querySelector("#bom-prod-suggest");
    // suggest the products already known on the chosen CI
    const refreshProducts = () => {
      const ps = (typeof ENDPOINT_PRODUCTS !== "undefined" && ENDPOINT_PRODUCTS[epSelect.value]) || [];
      prodSuggest.innerHTML = ps.map((p) => '<option value="' + p.name + (p.version && p.version !== "—" ? " " + p.version : "") + '">').join("");
    };
    epSelect.onchange = () => {
      newEp.style.display = epSelect.value === "__new__" ? "grid" : "none";
      refreshProducts();
      // an existing CI already has its CMDB classification; for a new CI the user picks one
      if (epSelect.value && epSelect.value !== "__new__") {
        const sel = epList.find((x) => x.id === epSelect.value);
        ciTypeSelect.value = (sel && sel.ciType) || "Hardware";
      }
    };
    refreshProducts();
    // resolve the chosen (CI, CI-type, product) mapping target at push time
    const resolveTarget = () => {
      const product = (prodInput.value || "").trim();
      const ciType = (ciTypeSelect.value || "").trim();
      const v = epSelect.value;
      let host, sub, isNew, newIp = "", newOs = "";
      if (v === "__new__") {
        host = (ov.querySelector("[data-new-host]").value || "").trim();
        if (!host) return { error: "Enter a name for the new CI." };
        if (!ciType) return { error: "Select the CI type (from the CMDB) for the new CI." };
        newIp = (ov.querySelector("[data-new-ip]").value || "").trim();
        newOs = (ov.querySelector("[data-new-os]").value || "").trim();
        sub = "new " + ciType + " CI" + (newIp ? " · " + newIp : ""); isNew = true;
      } else if (!v) {
        return { error: "Select a CI to map these components to." };
      } else {
        const e = epList.find((x) => x.id === v);
        host = e ? e.host : v; sub = (e && e.ci ? e.ci : v) + (ciType ? " · " + ciType : ""); isNew = false;
      }
      if (!product) return { error: "Enter the product / application this BOM belongs to." };
      return { host, sub, isNew, product, ciType: ciType || "Hardware", newIp, newOs };
    };
    const showError = (msg) => { result.innerHTML = '<div style="display:flex;gap:8px;align-items:center;background:var(--c-crit-soft);border:1px solid var(--c-crit-line);color:var(--c-crit);padding:10px 12px;border-radius:8px;font-size:12.5px">' + bi("alert", 16) + "<span>" + msg + "</span></div>"; };
    const showPreview = (parsed, fname) => {
      // the SBOM already names its subject (CycloneDX metadata.component / SPDX root) — auto-fill the product
      if (!prodInput.value.trim() && parsed.source && parsed.source !== "SBOM") prodInput.value = parsed.source;
      const rows = parsed.components.slice(0, 30).map((c) => '<tr><td><span class="mono" style="font-weight:500">' + c.name + '</span></td><td class="muted">' + (c.version || "—") + '</td><td><span class="cell-mono" style="font-size:11px">' + (c.purl || "—") + '</span></td><td>' + (c.license || "—") + "</td></tr>").join("");
      result.innerHTML =
        '<div style="display:flex;align-items:center;gap:8px;background:var(--c-ok-soft);border:1px solid var(--c-ok-line);color:#3c6b13;padding:10px 12px;border-radius:8px;font-size:12.5px;margin-bottom:12px">' + bi("checkCircle", 16, "color:var(--c-ok)") + "<span>Parsed <b>" + fname + "</b> — " + parsed.format + " · <b>" + parsed.components.length + "</b> components</span></div>" +
        '<div class="table-wrap" style="max-height:300px;border:1px solid var(--c-border);border-radius:8px"><table class="data"><thead><tr><th>Component</th><th>Version</th><th>PURL</th><th>License</th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
        (parsed.components.length > 30 ? '<div class="muted" style="font-size:11px;margin-top:6px">Showing 30 of ' + parsed.components.length + "</div>" : "") +
        '<button class="btn btn-primary" data-push style="margin-top:14px;width:100%;justify-content:center">Map ' + parsed.components.length + " components to product</button>" +
        '<div data-push-err style="color:var(--c-crit);font-size:12px;margin-top:8px;display:none"></div>';
      const pushErr = result.querySelector("[data-push-err]");
      result.querySelector("[data-push]").onclick = () => {
        const t = resolveTarget();
        if (t.error) { pushErr.textContent = t.error; pushErr.style.display = "block"; return; }
        if (t.isNew) {
          // a NEW CI from the ingest flow is a MANAGED CI — agentless, BOM pushed not scanned;
          // it lands on the BOM Inventory's "Managed CIs" tab with this SBOM as its product
          const mid = "MCI-" + (MANAGED_CIS.length + 1);
          MANAGED_CIS.push({ id: mid, host: t.host, ip: t.newIp || "—", os: t.newOs || "—", ciType: t.ciType, added: "Just now", via: "Ingest SBOM" });
          ENDPOINT_PRODUCTS[mid] = [{ id: mid + "-P1", name: t.product, version: "—", status: "generated", comps: parsed.components.length, findings: 0, sources: ["vendor"], format: parsed.format, gen: "Just now", ver: 1, root: parsed.source || t.product, path: "—" }];
          if (typeof toast === "function") toast("SBOM ingested", "New managed " + t.ciType + " CI " + t.host + " (" + mid + ") created · " + parsed.components.length + " components mapped to product " + t.product + " — now under BOM Inventory › Managed CIs.");
          ov.remove();
          INV_TAB = "managed";
          if (CUR.screen === "s8") rerender();
          return;
        }
        if (typeof toast === "function") {
          toast("SBOM ingested", parsed.components.length + " components from " + fname + " mapped to " + t.product + " on " + t.host + " (" + t.sub + ") → Software Assets created (parentAssetId + product), vuln engine matching CVEs.");
        }
        ov.remove();
      };
    };
    const handle = (file) => {
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const text = String(reader.result || "");
        let parsed;
        if (text.trimStart().startsWith("<")) {
          try { parsed = sbomParseXml(text); } catch (e) { return showError(e.message); }
        } else {
          let doc; try { doc = JSON.parse(text); } catch (e) { return showError("Not valid JSON: " + e.message); }
          try { parsed = sbomParse(doc); } catch (e) { return showError(e.message); }
        }
        if (!parsed.components.length) return showError("No components found in the SBOM.");
        showPreview(parsed, file.name);
      };
      reader.onerror = () => showError("Could not read the file.");
      reader.readAsText(file);
    };
    const fileInput = ov.querySelector("[data-file]");
    fileInput.onchange = () => handle(fileInput.files[0]);
    const drop = ov.querySelector("[data-drop]");
    drop.ondragover = (e) => { e.preventDefault(); drop.style.borderColor = "var(--c-brand)"; };
    drop.ondragleave = () => { drop.style.borderColor = ""; };
    drop.ondrop = (e) => { e.preventDefault(); drop.style.borderColor = ""; handle(e.dataTransfer.files[0]); };
    ov.querySelector("[data-close]").onclick = () => ov.remove();
    ov.onclick = (e) => { if (e.target === ov) ov.remove(); };
  }

  const RENDER = { s1: dashboard, s2: inventory, s3: componentDetail, s4: findings, s5: findingDetail, s6: compliance, s8: sbomEndpoints };
  const WIRE = { s2: wireInventory, s3: wireComponent, s4: wireFindings, s5: wireFindingDetail, s6: wireCompliance, s8: wireSbomEndpoints };
  let CUR = { view: null, screen: "s1" };
  function rerender() { BOM.render(CUR.view, CUR.screen); }

  const BOM = {
    routes: { "#/bom": "s1", "#/bom/inventory": "s2", "#/bom/component": "s3", "#/bom/findings": "s4", "#/bom/finding": "s5", "#/bom/reports": "s6", "#/bom/sboms": "s8" },
    render(view, screen) {
      CUR = { view, screen };
      view.innerHTML = `<div class="bom">${(RENDER[screen] || dashboard)()}</div>`;
      // generic in-module navigation
      view.querySelectorAll("[data-nav]").forEach((el) => el.addEventListener("click", (e) => { e.stopPropagation(); location.hash = el.dataset.nav; }));
      if (WIRE[screen]) WIRE[screen](view);
      view.scrollTop = 0;
    },
  };
  window.BOM = BOM;
})();
