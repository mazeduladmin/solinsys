import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";

const OUT = "/tmp/opencode/mockups";
mkdirSync(OUT, { recursive: true });

const C = {
  navy: "#071426",
  navy8: "#0a1a2e",
  navy7: "#0f2540",
  navy6: "#17334f",
  royal: "#2563eb",
  royalL: "#3b82f6",
  cyan: "#22d3ee",
  ink: "#e8f1fb",
  muted: "#8aa4bf",
  line: "rgba(148,180,214,.16)",
};

const shell = (title, body, extra = "") => `<!doctype html>
<html><head><meta charset="utf-8"><style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body { width:1440px; height:900px; font-family:'Segoe UI',system-ui,-apple-system,sans-serif;
    background:${C.navy}; color:${C.ink}; overflow:hidden; position:relative; }
  body::before { content:''; position:absolute; inset:0;
    background-image:linear-gradient(${C.line} 1px,transparent 1px),linear-gradient(90deg,${C.line} 1px,transparent 1px);
    background-size:48px 48px; opacity:.35; pointer-events:none; }
  body::after { content:''; position:absolute; top:-180px; right:-120px; width:640px; height:640px;
    background:radial-gradient(circle,rgba(37,99,235,.35),transparent 65%); pointer-events:none; }
  .app { position:relative; z-index:1; display:flex; height:100%; }
  /* sidebar */
  .side { width:236px; background:rgba(10,26,46,.92); border-right:1px solid ${C.line};
    padding:22px 16px; display:flex; flex-direction:column; gap:6px; backdrop-filter:blur(6px); }
  .brand { display:flex; align-items:center; gap:10px; padding:4px 8px 18px; border-bottom:1px solid ${C.line}; margin-bottom:12px; }
  .brand .logo { width:30px; height:30px; border-radius:8px; background:linear-gradient(135deg,${C.royal},${C.cyan}); }
  .brand b { font-size:15px; letter-spacing:.02em; }
  .brand span { display:block; font-size:10px; color:${C.muted}; font-weight:400; }
  .nav { font-size:13px; color:${C.muted}; padding:9px 12px; border-radius:9px; display:flex; gap:9px; align-items:center; }
  .nav i { width:14px; height:14px; border-radius:4px; background:${C.navy6}; display:inline-block; flex:none; }
  .nav.on { background:linear-gradient(90deg,rgba(37,99,235,.35),rgba(34,211,238,.12)); color:#fff;
    border:1px solid rgba(59,130,246,.45); }
  .nav.on i { background:linear-gradient(135deg,${C.royalL},${C.cyan}); }
  .nav-h { font-size:10px; letter-spacing:.16em; color:#5b7695; margin:16px 12px 6px; }
  /* main */
  .main { flex:1; display:flex; flex-direction:column; min-width:0; }
  .top { height:64px; border-bottom:1px solid ${C.line}; display:flex; align-items:center; gap:16px;
    padding:0 28px; background:rgba(10,26,46,.7); }
  .top h1 { font-size:17px; font-weight:600; }
  .crumb { font-size:12px; color:${C.muted}; }
  .pill { margin-left:auto; font-size:12px; padding:7px 14px; border-radius:999px;
    background:linear-gradient(135deg,${C.royal},${C.royalL}); color:#fff; font-weight:600; }
  .ghost { font-size:12px; padding:7px 14px; border-radius:9px; border:1px solid ${C.line}; color:${C.muted}; }
  .content { flex:1; padding:26px 28px; display:flex; flex-direction:column; gap:18px; min-height:0; }
  .kpis { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; }
  .kpi { background:rgba(15,37,64,.75); border:1px solid ${C.line}; border-radius:14px; padding:16px 18px; }
  .kpi .lbl { font-size:11px; letter-spacing:.1em; color:${C.muted}; text-transform:uppercase; }
  .kpi .val { font-size:27px; font-weight:700; margin-top:8px; font-family:Consolas,monospace; }
  .kpi .dlt { font-size:11px; margin-top:6px; color:#34d399; }
  .kpi .dlt.dn { color:#f87171; }
  .card { background:rgba(15,37,64,.72); border:1px solid ${C.line}; border-radius:14px; padding:18px 20px; }
  .card h2 { font-size:13px; font-weight:600; letter-spacing:.06em; text-transform:uppercase; color:#bcd3ea; margin-bottom:14px;
    display:flex; align-items:center; gap:8px; }
  .card h2 .dot { width:8px; height:8px; border-radius:50%; background:${C.cyan}; }
  .row { display:flex; gap:18px; flex:1; min-height:0; }
  ${extra}
  /* table */
  table { width:100%; border-collapse:collapse; font-size:12.5px; }
  th { text-align:left; color:#5b7695; font-weight:600; font-size:10.5px; letter-spacing:.1em;
    text-transform:uppercase; padding:8px 10px; border-bottom:1px solid ${C.line}; }
  td { padding:10px; border-bottom:1px solid rgba(148,180,214,.08); color:#d5e4f4; }
  tr:last-child td { border-bottom:none; }
  .tag { font-size:10.5px; padding:3px 9px; border-radius:999px; font-weight:600; }
  .tag.ok { background:rgba(52,211,153,.16); color:#34d399; border:1px solid rgba(52,211,153,.4); }
  .tag.wt { background:rgba(251,191,36,.14); color:#fbbf24; border:1px solid rgba(251,191,36,.4); }
  .tag.rd { background:rgba(248,113,113,.14); color:#f87171; border:1px solid rgba(248,113,113,.4); }
  .tag.bl { background:rgba(59,130,246,.16); color:#60a5fa; border:1px solid rgba(59,130,246,.4); }
  .tag.cy { background:rgba(34,211,238,.14); color:${C.cyan}; border:1px solid rgba(34,211,238,.4); }
  /* bars */
  .bars { display:flex; align-items:flex-end; gap:10px; height:150px; padding-top:8px; }
  .bars .b { flex:1; border-radius:6px 6px 2px 2px;
    background:linear-gradient(180deg,${C.cyan},${C.royal}); opacity:.85; }
  .bars .b.mut { background:linear-gradient(180deg,#28446a,#1a3355); }
  /* donut / ring */
  .ring { width:132px; height:132px; border-radius:50%; flex:none;
    background:conic-gradient(${C.cyan} 0 68%, ${C.royal} 68% 88%, #1e3a5f 88% 100%);
    display:flex; align-items:center; justify-content:center; }
  .ring .in { width:92px; height:92px; border-radius:50%; background:${C.navy7}; display:flex;
    flex-direction:column; align-items:center; justify-content:center; }
  .ring .in b { font-size:24px; font-family:Consolas,monospace; }
  .ring .in span { font-size:10px; color:${C.muted}; }
  .legend { display:flex; flex-direction:column; gap:10px; font-size:12.5px; color:#d5e4f4; }
  .legend .li { display:flex; align-items:center; gap:9px; }
  .legend .sw { width:11px; height:11px; border-radius:3px; }
  /* line chart svg wrap */
  .chart { flex:1; position:relative; min-width:0; }
  .chart svg { width:100%; height:100%; }
  /* list */
  .list { display:flex; flex-direction:column; gap:10px; }
  .li2 { display:flex; align-items:center; gap:12px; padding:11px 13px; border-radius:11px;
    background:rgba(23,51,79,.55); border:1px solid ${C.line}; font-size:12.5px; }
  .li2 .ic { width:32px; height:32px; border-radius:9px; flex:none;
    background:linear-gradient(135deg,rgba(37,99,235,.6),rgba(34,211,238,.4)); }
  .li2 .tx { flex:1; min-width:0; }
  .li2 .tx b { display:block; font-size:12.5px; font-weight:600; }
  .li2 .tx span { font-size:11px; color:${C.muted}; }
</style></head><body>${body}</body></html>`;

/* ---------- project mockup bodies ---------- */

const opsDashboard = shell(
  "ops",
  `<div class="app">
    <aside class="side">
      <div class="brand"><div class="logo"></div><div><b>CommandCenter</b><span>Operations Console</span></div></div>
      <div class="nav on"><i></i>Overview</div>
      <div class="nav"><i></i>Live Metrics</div>
      <div class="nav"><i></i>Alerts</div>
      <div class="nav"><i></i>Reports</div>
      <div class="nav-h">WORKSPACES</div>
      <div class="nav"><i></i>North Region</div>
      <div class="nav"><i></i>South Region</div>
      <div class="nav"><i></i>Distribution</div>
      <div class="nav-h">SYSTEM</div>
      <div class="nav"><i></i>Integrations</div>
      <div class="nav"><i></i>Settings</div>
    </aside>
    <div class="main">
      <div class="top"><div><h1>Operations Overview</h1></div><span class="crumb">Live · updated 12s ago</span>
        <span class="ghost">Last 24 hours ▾</span><span class="pill">+ New Alert Rule</span></div>
      <div class="content">
        <div class="kpis">
          <div class="kpi"><div class="lbl">Active Streams</div><div class="val">1,284</div><div class="dlt">▲ 4.2% vs yesterday</div></div>
          <div class="kpi"><div class="lbl">Open Alerts</div><div class="val">37</div><div class="dlt dn">▲ 12 critical</div></div>
          <div class="kpi"><div class="lbl">Avg Response</div><div class="val">842ms</div><div class="dlt">▼ 9.1% faster</div></div>
          <div class="kpi"><div class="lbl">Uptime</div><div class="val">99.98%</div><div class="dlt">▲ stable</div></div>
        </div>
        <div class="row">
          <div class="card" style="flex:2.1; display:flex; flex-direction:column;">
            <h2><span class="dot"></span>Throughput — last 12 hours</h2>
            <div class="chart">
              <svg viewBox="0 0 600 220" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="ga" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#22d3ee" stop-opacity=".45"/>
                    <stop offset="1" stop-color="#22d3ee" stop-opacity="0"/>
                  </linearGradient>
                  <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stop-color="#2563eb"/><stop offset="1" stop-color="#22d3ee"/>
                  </linearGradient>
                </defs>
                <g stroke="rgba(148,180,214,.14)" stroke-width="1">
                  <line x1="0" y1="45" x2="600" y2="45"/><line x1="0" y1="95" x2="600" y2="95"/>
                  <line x1="0" y1="145" x2="600" y2="145"/><line x1="0" y1="195" x2="600" y2="195"/>
                </g>
                <path d="M0,170 C50,150 80,120 130,128 C180,136 210,80 260,88 C310,96 340,60 390,66 C440,72 470,40 520,48 C560,54 580,38 600,42 L600,220 L0,220 Z" fill="url(#ga)"/>
                <path d="M0,170 C50,150 80,120 130,128 C180,136 210,80 260,88 C310,96 340,60 390,66 C440,72 470,40 520,48 C560,54 580,38 600,42" fill="none" stroke="url(#gl)" stroke-width="3"/>
                <path d="M0,190 C60,186 110,170 160,174 C210,178 260,158 310,162 C360,166 420,150 470,154 C520,158 570,146 600,148" fill="none" stroke="#f87171" stroke-width="2" stroke-dasharray="6 5" opacity=".8"/>
                <circle cx="520" cy="48" r="5" fill="#22d3ee"/><circle cx="520" cy="48" r="10" fill="#22d3ee" opacity=".25"/>
              </svg>
            </div>
          </div>
          <div class="card" style="flex:1; display:flex; flex-direction:column;">
            <h2><span class="dot"></span>Live Alerts</h2>
            <div class="list">
              <div class="li2"><div class="ic"></div><div class="tx"><b>Latency spike · EU-west</b><span>2 minutes ago · api-gateway</span></div><span class="tag rd">Critical</span></div>
              <div class="li2"><div class="ic"></div><div class="tx"><b>Queue depth rising</b><span>8 minutes ago · workers</span></div><span class="tag wt">Warning</span></div>
              <div class="li2"><div class="ic"></div><div class="tx"><b>Deploy finished · v2.14.3</b><span>21 minutes ago · production</span></div><span class="tag ok">Resolved</span></div>
              <div class="li2"><div class="ic"></div><div class="tx"><b>Certificate renews in 14d</b><span>1 hour ago · edge</span></div><span class="tag bl">Info</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>`,
);

const commerce = shell(
  "commerce",
  `<div class="app">
    <aside class="side">
      <div class="brand"><div class="logo"></div><div><b>Storefront</b><span>Commerce Admin</span></div></div>
      <div class="nav on"><i></i>Products</div>
      <div class="nav"><i></i>Orders</div>
      <div class="nav"><i></i>Inventory</div>
      <div class="nav"><i></i>Customers</div>
      <div class="nav-h">MERCHANDISING</div>
      <div class="nav"><i></i>Collections</div>
      <div class="nav"><i></i>Promotions</div>
      <div class="nav"><i></i>Storefront Themes</div>
      <div class="nav-h">CHANNELS</div>
      <div class="nav"><i></i>Online Store</div>
      <div class="nav"><i></i>Marketplaces</div>
    </aside>
    <div class="main">
      <div class="top"><div><h1>Products</h1></div><span class="crumb">142 products · 3 stores</span>
        <span class="ghost">Filter ▾</span><span class="pill">+ Add Product</span></div>
      <div class="content">
        <div class="kpis" style="grid-template-columns:repeat(4,1fr);">
          <div class="kpi"><div class="lbl">Gross Sales</div><div class="val">৳482k</div><div class="dlt">▲ 18.4% this week</div></div>
          <div class="kpi"><div class="lbl">Orders</div><div class="val">1,937</div><div class="dlt">▲ 6.7%</div></div>
          <div class="kpi"><div class="lbl">Conversion</div><div class="val">3.8%</div><div class="dlt">▲ 0.4 pt</div></div>
          <div class="kpi"><div class="lbl">Low Stock</div><div class="val">24</div><div class="dlt dn">needs re-order</div></div>
        </div>
        <div class="row">
          <div class="card" style="flex:2.2; display:flex; flex-direction:column;">
            <h2><span class="dot"></span>Top Products</h2>
            <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:14px;">
              ${[["Aurora Desk Lamp", "৳2,450", "128 sold", "ok", "In stock"],
                 ["Ceramic Pour-Over", "৳1,190", "96 sold", "ok", "In stock"],
                 ["Linen Throw Blanket", "৳3,750", "74 sold", "wt", "Low stock"],
                 ["Walnut Desk Organiser", "৳2,090", "61 sold", "ok", "In stock"],
                 ["Stoneware Mug Set", "৳1,450", "55 sold", "rd", "Out of stock"],
                 ["Brass Task Light", "৳4,200", "48 sold", "wt", "Low stock"]]
                .map(([n, p, s, cls, st]) => `
                <div style="border:1px solid ${C.line}; border-radius:12px; overflow:hidden; background:rgba(23,51,79,.4);">
                  <div style="height:74px; background:linear-gradient(135deg,rgba(37,99,235,.5),rgba(34,211,238,.28)); position:relative;">
                    <span style="position:absolute; right:8px; top:8px;" class="tag ${cls}">${st}</span>
                  </div>
                  <div style="padding:10px 12px;">
                    <div style="font-size:12.5px; font-weight:600;">${n}</div>
                    <div style="display:flex; justify-content:space-between; margin-top:5px; font-size:11.5px; color:${C.muted};">
                      <span style="color:${C.cyan}; font-weight:700;">${p}</span><span>${s}</span>
                    </div>
                  </div>
                </div>`).join("")}
            </div>
          </div>
          <div class="card" style="flex:1; display:flex; flex-direction:column;">
            <h2><span class="dot"></span>Checkout Funnel</h2>
            <div style="display:flex; flex-direction:column; gap:12px;">
              ${[["Cart", 100, "4,820"], ["Checkout started", 62, "2,988"], ["Shipping", 44, "2,121"], ["Payment", 33, "1,590"], ["Purchase", 26, "1,254"]]
                .map(([l, w, n], i) => `
                <div>
                  <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:5px;">
                    <span>${l}</span><span style="color:${C.muted}; font-family:Consolas,monospace;">${n}</span></div>
                  <div style="height:12px; border-radius:999px; background:rgba(30,58,95,.8); overflow:hidden;">
                    <div style="height:100%; width:${w}%; border-radius:999px;
                      background:linear-gradient(90deg,${C.royal},${C.cyan}); opacity:${1 - i * 0.13};"></div>
                  </div>
                </div>`).join("")}
            </div>
            <div style="margin-top:auto; padding-top:14px; border-top:1px solid ${C.line}; display:flex; justify-content:space-between; font-size:12px;">
              <span style="color:${C.muted};">Cart → Purchase</span><b style="color:${C.cyan};">26.0%</b>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>`,
);

const mobile = shell(
  "mobile",
  `<div class="app" style="align-items:center; justify-content:center; gap:40px; padding:0 60px;">
    <div style="position:absolute; left:60px; top:70px;">
      <div style="font-size:11px; letter-spacing:.22em; color:${C.cyan};">FIELD OPERATIONS</div>
      <div style="font-size:38px; font-weight:800; margin-top:12px; line-height:1.15;">Technician<br/>Mobile App</div>
      <div style="font-size:14.5px; color:${C.muted}; margin-top:14px; max-width:360px; line-height:1.65;">
        Offline-first job scheduling, route planning and field reporting — syncs the moment connectivity returns.</div>
      <div style="display:flex; gap:10px; margin-top:22px;">
        <span class="tag cy">Offline sync</span><span class="tag bl">GPS routing</span><span class="tag ok">Photo capture</span>
      </div>
    </div>
    ${[
      { x: 660, rot: -4, screen: `
        <div style="padding:16px 15px;">
          <div style="display:flex; justify-content:space-between; align-items:center; font-size:11px; color:${C.muted};">
            <span>9:41</span><span>◉ ▮▮▮</span></div>
          <div style="font-size:19px; font-weight:700; margin-top:14px;">Today's Jobs</div>
          <div style="font-size:11.5px; color:${C.muted}; margin-top:3px;">Tuesday · 6 assigned · 2 done</div>
          <div style="display:flex; gap:7px; margin-top:14px;">
            <span class="tag cy" style="font-size:10px;">All 6</span>
            <span class="tag bl" style="font-size:10px;">In progress 2</span>
            <span class="tag ok" style="font-size:10px;">Done 2</span></div>
          <div style="display:flex; flex-direction:column; gap:9px; margin-top:14px;">
            ${[["08:30", "AC servicing", "Gulshan Ave · Unit 4B", "ok", "Done"],
               ["10:15", "Meter inspection", "Banani Road 11", "cy", "En route"],
               ["13:00", "Panel repair", "Karwan Bazar", "bl", "Scheduled"],
               ["15:45", "Site survey", "Motijheel DPQC", "wt", "Pending"]]
              .map(([t, j, a, cls, st]) => `
              <div style="border:1px solid ${C.line}; border-radius:12px; padding:11px 12px; background:rgba(23,51,79,.5);">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <b style="font-size:13px;">${j}</b><span class="tag ${cls}" style="font-size:9.5px;">${st}</span></div>
                <div style="font-size:11px; color:${C.muted}; margin-top:4px;">${t} · ${a}</div>
              </div>`).join("")}
          </div>
        </div>` },
      { x: 985, rot: 4, screen: `
        <div style="padding:16px 15px;">
          <div style="display:flex; justify-content:space-between; align-items:center; font-size:11px; color:${C.muted};">
            <span>9:41</span><span>◉ ▮▮▮</span></div>
          <div style="font-size:19px; font-weight:700; margin-top:14px;">Route Map</div>
          <div style="position:relative; height:250px; border-radius:14px; overflow:hidden; margin-top:12px;
            background:linear-gradient(160deg,#0d2138,#123052);">
            <svg viewBox="0 0 260 250" style="position:absolute; inset:0; width:100%; height:100%;">
              <g stroke="rgba(148,180,214,.22)" stroke-width="10" fill="none" stroke-linecap="round">
                <path d="M-10,60 L90,60 L90,150 L200,150 L200,230"/>
                <path d="M40,-10 L40,60"/><path d="M150,60 L150,-10"/>
                <path d="M200,150 L270,150"/><path d="M90,210 L200,210" stroke-width="7"/>
              </g>
              <path d="M45,225 L45,150 L90,150 L90,60 L150,60" fill="none" stroke="#22d3ee" stroke-width="4"
                stroke-dasharray="9 7" stroke-linecap="round"/>
              <circle cx="45" cy="225" r="8" fill="#2563eb" stroke="#fff" stroke-width="3"/>
              <circle cx="150" cy="60" r="8" fill="#22d3ee" stroke="#fff" stroke-width="3"/>
              <circle cx="90" cy="150" r="7" fill="#fbbf24" stroke="#fff" stroke-width="3"/>
            </svg>
            <div style="position:absolute; left:10px; top:10px; background:rgba(7,20,38,.85); border:1px solid ${C.line};
              border-radius:10px; padding:7px 11px; font-size:11px;">ETA <b style="color:${C.cyan};">24 min</b></div>
          </div>
          <div style="display:flex; gap:9px; margin-top:13px;">
            <div style="flex:1; border:1px solid ${C.line}; border-radius:12px; padding:10px; background:rgba(23,51,79,.5);">
              <div style="font-size:10px; color:${C.muted};">STOPS LEFT</div>
              <div style="font-size:19px; font-weight:700; margin-top:3px;">3</div></div>
            <div style="flex:1; border:1px solid ${C.line}; border-radius:12px; padding:10px; background:rgba(23,51,79,.5);">
              <div style="font-size:10px; color:${C.muted};">DISTANCE</div>
              <div style="font-size:19px; font-weight:700; margin-top:3px;">18km</div></div>
          </div>
          <div style="margin-top:12px; border-radius:12px; padding:12px 14px; color:#fff; font-size:13px; font-weight:600;
            background:linear-gradient(135deg,${C.royal},${C.royalL}); text-align:center;">Start Next Job</div>
        </div>` },
    ].map((p) => `
      <div style="position:absolute; left:${p.x}px; top:118px; width:270px; height:664px; transform:rotate(${p.rot}deg);
        border-radius:38px; border:3px solid rgba(200,220,245,.35); background:${C.navy8};
        box-shadow:0 34px 70px rgba(0,0,0,.55); overflow:hidden;">
        <div style="position:absolute; left:50%; top:9px; transform:translateX(-50%); width:96px; height:22px;
          background:${C.navy}; border-radius:999px; z-index:2;"></div>
        ${p.screen}
      </div>`).join("")}
  </div>`,
);

const portal = shell(
  "portal",
  `<div class="app">
    <aside class="side">
      <div class="brand"><div class="logo"></div><div><b>MemberPortal</b><span>Self-Service</span></div></div>
      <div class="nav on"><i></i>My Requests</div>
      <div class="nav"><i></i>New Request</div>
      <div class="nav"><i></i>Documents</div>
      <div class="nav"><i></i>Messages</div>
      <div class="nav-h">ACCOUNT</div>
      <div class="nav"><i></i>Profile</div>
      <div class="nav"><i></i>Billing</div>
      <div class="nav"><i></i>Notifications</div>
    </aside>
    <div class="main">
      <div class="top"><div><h1>Service Request · SR-20418</h1></div><span class="crumb">Membership › Requests</span>
        <span class="ghost">Download PDF</span><span class="pill">+ New Request</span></div>
      <div class="content">
        <div class="card">
          <h2><span class="dot"></span>Request Progress</h2>
          <div style="display:flex; align-items:center; gap:0;">
            ${[["Submitted", "ok"], ["Under review", "ok"], ["Documents", "active"], ["Approval", "future"], ["Completed", "future"]]
              .map(([l, s], i, arr) => `
              <div style="flex:1; display:flex; flex-direction:column; align-items:center; position:relative;">
                <div style="display:flex; align-items:center; width:100%;">
                  <div style="flex:1; height:3px; ${i === 0 ? "visibility:hidden" : ""};
                    background:${arr[i - 1] && (arr[i - 1][1] === "ok" || arr[i - 1][1] === "active")
                      ? `linear-gradient(90deg,${C.royal},${C.cyan})` : "rgba(148,180,214,.2)"};"></div>
                  <div style="width:26px; height:26px; border-radius:50%; flex:none; display:flex; align-items:center;
                    justify-content:center; font-size:12px; font-weight:700;
                    background:${s === "ok" ? `linear-gradient(135deg,${C.royal},${C.cyan})` : s === "active" ? C.navy : "#12294a"};
                    color:${s === "future" ? "#5b7695" : "#fff"};
                    border:2px solid ${s === "active" ? C.cyan : s === "ok" ? "transparent" : "rgba(148,180,214,.3)"};">
                    ${s === "ok" ? "✓" : i + 1}</div>
                  <div style="flex:1; height:3px; ${i === arr.length - 1 ? "visibility:hidden" : ""};
                    background:${s === "ok" ? `linear-gradient(90deg,${C.royal},${C.cyan})` : "rgba(148,180,214,.2)"};"></div>
                </div>
                <span style="font-size:11px; margin-top:9px; color:${s === "future" ? "#5b7695" : C.ink};">${l}</span>
              </div>`).join("")}
          </div>
        </div>
        <div class="row">
          <div class="card" style="flex:1.35; display:flex; flex-direction:column;">
            <h2><span class="dot"></span>Request Details</h2>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:13px 22px; font-size:13px;">
              ${[["Request type", "Address change"], ["Reference", "SR-20418"], ["Submitted", "12 Nov 2026 · 10:24"],
                 ["Priority", "Standard"], ["Assigned to", "Regional Desk B"], ["SLA due", "16 Nov 2026"]]
                .map(([k, v]) => `
                <div><div style="font-size:10.5px; letter-spacing:.1em; color:#5b7695; text-transform:uppercase;">${k}</div>
                <div style="margin-top:4px; color:#dce9f7;">${v}</div></div>`).join("")}
            </div>
            <div style="margin-top:16px; padding:13px 15px; border-radius:11px; font-size:12.5px; line-height:1.6;
              background:rgba(37,99,235,.14); border:1px solid rgba(59,130,246,.4); color:#cfe1f8;">
              Your identity documents have been verified. The reviewer will confirm the address update within one business day.</div>
          </div>
          <div class="card" style="flex:1; display:flex; flex-direction:column;">
            <h2><span class="dot"></span>Documents</h2>
            <div class="list">
              ${[["National ID (front)", "PDF · 1.2 MB", "ok", "Verified"],
                 ["National ID (back)", "PDF · 1.1 MB", "ok", "Verified"],
                 ["Proof of address", "JPG · 840 KB", "wt", "In review"],
                 ["Signed form", "PDF · 220 KB", "bl", "Uploaded"]]
                .map(([n, m, cls, st]) => `
                <div class="li2"><div class="ic"></div><div class="tx"><b>${n}</b><span>${m}</span></div>
                <span class="tag ${cls}">${st}</span></div>`).join("")}
            </div>
            <div style="margin-top:auto; border:1.5px dashed rgba(148,180,214,.4); border-radius:12px;
              padding:16px; text-align:center; font-size:12.5px; color:${C.muted};">
              Drop files here or <b style="color:${C.cyan};">browse</b></div>
          </div>
        </div>
      </div>
    </div>
  </div>`,
);

const automation = shell(
  "automation",
  `<div class="app">
    <aside class="side">
      <div class="brand"><div class="logo"></div><div><b>FlowForge</b><span>Automation Studio</span></div></div>
      <div class="nav on"><i></i>Workflows</div>
      <div class="nav"><i></i>Runs &amp; History</div>
      <div class="nav"><i></i>Templates</div>
      <div class="nav-h">CONFIG</div>
      <div class="nav"><i></i>Triggers</div>
      <div class="nav"><i></i>Escalation Rules</div>
      <div class="nav"><i></i>Integrations</div>
      <div class="nav-h">GOVERNANCE</div>
      <div class="nav"><i></i>Audit Log</div>
    </aside>
    <div class="main">
      <div class="top"><div><h1>Purchase Approval · v4</h1></div><span class="crumb">Draft saved 2m ago</span>
        <span class="ghost">Test run</span><span class="pill">Publish</span></div>
      <div class="content">
        <div class="row" style="flex:2.4;">
          <div class="card" style="flex:1; display:flex; flex-direction:column; min-width:0;">
            <h2><span class="dot"></span>Workflow Canvas</h2>
            <div style="flex:1; display:flex; flex-direction:column; justify-content:center; gap:0; padding:6px 0;">
              ${[
                [["Trigger", "New request", C.cyan, "145px"], ["Condition", "Amount > ৳50,000?", "#fbbf24", "185px"]],
                [["Action", "Auto-approve", "#34d399", "175px"], ["Approval", "Manager review", C.cyan, "185px"], ["Action", "Notify finance", C.royalL, "155px"]],
                [["Action", "Create PO", C.royalL, "165px"], ["Escalation", "SLA 24h → PMO", "#f87171", "185px"]],
              ].map((row, ri) => `
                <div style="display:flex; justify-content:center; align-items:stretch; gap:34px;">
                  ${row.map(([t, s, c, w]) => `
                    <div style="width:${w}; background:rgba(15,37,64,.95); border:1.5px solid rgba(148,180,214,.3);
                      border-left:4px solid ${c}; border-radius:11px; padding:11px 14px;
                      box-shadow:0 10px 26px rgba(0,0,0,.4);">
                      <div style="font-size:9.5px; letter-spacing:.14em; color:${c}; text-transform:uppercase;">${t}</div>
                      <div style="font-size:13px; font-weight:600; margin-top:4px; white-space:nowrap;">${s}</div>
                    </div>`).join("")}
                </div>
                ${ri < 2 ? `
                <div style="display:flex; justify-content:center; align-items:center; gap:14px; padding:14px 0;">
                  <span style="width:2px; height:26px; border-left:2.5px dashed ${C.cyan}; opacity:.85;"></span>
                  <span style="width:2px; height:26px; border-left:2.5px dashed ${C.royalL}; opacity:.7;"></span>
                  <span style="width:2px; height:26px; border-left:2.5px dashed ${C.cyan}; opacity:.85;"></span>
                </div>` : ""}
              `).join("")}
            </div>
          </div>
          <div style="flex:.75; display:flex; flex-direction:column; gap:18px; min-width:0;">
            <div class="card" style="flex:none;">
              <h2><span class="dot"></span>Last 7 Runs</h2>
              <div style="display:flex; flex-direction:column; gap:9px; font-size:12.5px;">
                ${[["run_8821", "ok", "1.2s"], ["run_8820", "ok", "0.9s"], ["run_8819", "rd", "timeout"],
                   ["run_8818", "ok", "1.4s"], ["run_8817", "ok", "1.1s"]]
                  .map(([r, cls, d]) => `
                  <div style="display:flex; justify-content:space-between; align-items:center;
                    padding:9px 11px; border:1px solid ${C.line}; border-radius:9px; background:rgba(23,51,79,.45);">
                    <span style="font-family:Consolas,monospace; font-size:12px;">${r}</span>
                    <span style="display:flex; gap:8px; align-items:center;">
                      <span style="font-size:11px; color:${C.muted};">${d}</span>
                      <span class="tag ${cls}">${cls === "ok" ? "Passed" : "Failed"}</span></span>
                  </div>`).join("")}
              </div>
            </div>
            <div class="card" style="flex:1; display:flex; flex-direction:column;">
              <h2><span class="dot"></span>Audit Trail</h2>
              <div class="list" style="gap:8px;">
                <div class="li2"><div class="ic"></div><div class="tx"><b>Step approved</b><span>r.haque · 11:04</span></div></div>
                <div class="li2"><div class="ic"></div><div class="tx"><b>Rule updated</b><span>admin · 10:52</span></div></div>
                <div class="li2"><div class="ic"></div><div class="tx"><b>Escalation fired</b><span>system · 09:30</span></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>`,
);

const dataConsole = shell(
  "data",
  `<div class="app">
    <aside class="side">
      <div class="brand"><div class="logo"></div><div><b>MasterData Hub</b><span>Governance Console</span></div></div>
      <div class="nav on"><i></i>Records</div>
      <div class="nav"><i></i>Schemas</div>
      <div class="nav"><i></i>Sources</div>
      <div class="nav"><i></i>Sync Jobs</div>
      <div class="nav-h">QUALITY</div>
      <div class="nav"><i></i>Validation Rules</div>
      <div class="nav"><i></i>Duplicates</div>
      <div class="nav"><i></i>Change Log</div>
    </aside>
    <div class="main">
      <div class="top"><div><h1>Customer Records</h1></div><span class="crumb">master · 48,210 rows</span>
        <span class="ghost">Validate all</span><span class="pill">Publish dataset</span></div>
      <div class="content">
        <div class="kpis">
          <div class="kpi"><div class="lbl">Records</div><div class="val">48,210</div><div class="dlt">▲ 1,204 this week</div></div>
          <div class="kpi"><div class="lbl">Valid</div><div class="val" style="color:#34d399;">96.4%</div><div class="dlt">▲ 1.8 pt</div></div>
          <div class="kpi"><div class="lbl">Duplicates</div><div class="val" style="color:#fbbf24;">312</div><div class="dlt dn">queued for merge</div></div>
          <div class="kpi"><div class="lbl">Synced Sources</div><div class="val">7 / 8</div><div class="dlt dn">1 delayed</div></div>
        </div>
        <div class="row">
          <div class="card" style="flex:2.3; display:flex; flex-direction:column;">
            <h2><span class="dot"></span>Validation Queue</h2>
            <table>
              <thead><tr><th>Record</th><th>Source</th><th>Rule</th><th>Status</th></tr></thead>
              <tbody>
                ${[["CUS-10482 · Asha Rahman", "CRM", "Email format", "ok", "Valid"],
                   ["CUS-10481 · Karim Uddin", "Web form", "Phone E.164", "wt", "Warning"],
                   ["CUS-10480 · —", "Import CSV", "Required fields", "rd", "Failed"],
                   ["CUS-10479 · Nabila Hasan", "CRM", "Duplicate check", "wt", "Review"],
                   ["CUS-10478 · Tanvir Ahmed", "Partner API", "Email format", "ok", "Valid"],
                   ["CUS-10477 · Farhana Islam", "Web form", "Postal code", "ok", "Valid"],
                   ["CUS-10476 · —", "Import CSV", "Date parse", "bl", "Retrying"]]
                  .map(([r, s, rule, cls, st]) => `
                  <tr><td>${r}</td><td style="color:${C.muted};">${s}</td>
                  <td style="color:${C.muted};">${rule}</td><td><span class="tag ${cls}">${st}</span></td></tr>`).join("")}
              </tbody>
            </table>
          </div>
          <div style="flex:.85; display:flex; flex-direction:column; gap:18px; min-width:0;">
            <div class="card" style="flex:none;">
              <h2><span class="dot"></span>Data Health</h2>
              <div style="display:flex; align-items:center; gap:22px;">
                <div class="ring"><div class="in"><b>96%</b><span>healthy</span></div></div>
                <div class="legend">
                  <div class="li"><span class="sw" style="background:${C.cyan};"></span>Valid · 46,482</div>
                  <div class="li"><span class="sw" style="background:${C.royal};"></span>Warnings · 1,416</div>
                  <div class="li"><span class="sw" style="background:#1e3a5f;"></span>Invalid · 312</div>
                </div>
              </div>
            </div>
            <div class="card" style="flex:1; display:flex; flex-direction:column;">
              <h2><span class="dot"></span>Connected Systems</h2>
              <div class="list" style="gap:9px;">
                <div class="li2"><div class="ic"></div><div class="tx"><b>CRM</b><span>synced 4m ago</span></div><span class="tag ok">Live</span></div>
                <div class="li2"><div class="ic"></div><div class="tx"><b>Billing API</b><span>synced 12m ago</span></div><span class="tag ok">Live</span></div>
                <div class="li2"><div class="ic"></div><div class="tx"><b>Web forms</b><span>synced 1h ago</span></div><span class="tag wt">Delayed</span></div>
                <div class="li2"><div class="ic"></div><div class="tx"><b>Partner feed</b><span>synced 2h ago</span></div><span class="tag ok">Live</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>`,
);

const shots = [
  ["operations-command-dashboard", opsDashboard],
  ["retail-commerce-platform", commerce],
  ["field-service-mobile-app", mobile],
  ["institutional-services-portal", portal],
  ["workflow-automation-suite", automation],
  ["unified-data-console", dataConsole],
];

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--font-render-hinting=none", "--force-device-scale-factor=1"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1.5 });

for (const [name, html] of shots) {
  await page.setContent(html, { waitUntil: "load", timeout: 15000 });
  await new Promise((r) => setTimeout(r, 350));
  await page.screenshot({ path: `${OUT}/${name}.png` });
  console.log("shot:", name);
}

await browser.close();
console.log("done");
