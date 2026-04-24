"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { getAllQueries, type ApiQuery } from "../lib/api";

// ── Chart data ─────────────────────────────────────────────────────────────────
const trendData = [
  { day: "Mon", count: 2 },
  { day: "Tue", count: 4 },
  { day: "Wed", count: 3 },
  { day: "Thu", count: 6 },
  { day: "Fri", count: 5 },
  { day: "Sat", count: 7 },
  { day: "Sun", count: 4 },
];

const leadSourceData = [
  { label: "Instagram",        pct: 40, color: "#a78bfa" },
  { label: "YouTube",          pct: 25, color: "#60a5fa" },
  { label: "Facebook",         pct: 20, color: "#34d399" },
  { label: "Google Search",    pct: 10, color: "#fbbf24" },
  { label: "Other",            pct: 5,  color: "#f87171" },
];

const businessTypeData = [
  { label: "Restaurant",  count: 5, color: "#a78bfa" },
  { label: "CRM",         count: 3, color: "#60a5fa" },
  { label: "Construction",count: 2, color: "#34d399" },
  { label: "HR Payroll",  count: 2, color: "#fbbf24" },
  { label: "School",      count: 1, color: "#f87171" },
];

const navItems = [
  { label: "Dashboard", icon: "📊", href: "/admin-dashboard" },
  { label: "Queries",   icon: "📋", href: "/admin-queries" },
];

// ── Smooth Line Chart ──────────────────────────────────────────────────────────
function LineChart() {
  const W = 480, H = 140, padL = 28, padR = 16, padT = 16, padB = 28;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const maxVal = Math.max(...trendData.map((d) => d.count));

  const pts = trendData.map((d, i) => ({
    x: padL + (i / (trendData.length - 1)) * innerW,
    y: padT + innerH - (d.count / maxVal) * innerH,
    ...d,
  }));

  // Smooth bezier path
  const path = pts.reduce((acc, pt, i) => {
    if (i === 0) return `M ${pt.x},${pt.y}`;
    const prev = pts[i - 1];
    const cpx = (prev.x + pt.x) / 2;
    return `${acc} C ${cpx},${prev.y} ${cpx},${pt.y} ${pt.x},${pt.y}`;
  }, "");

  // Area fill path
  const areaPath = `${path} L ${pts[pts.length - 1].x},${padT + innerH} L ${pts[0].x},${padT + innerH} Z`;

  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: 160 }}>
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Grid lines */}
      {[0, 0.25, 0.5, 0.75, 1].map((t, i) => (
        <line
          key={i}
          x1={padL} y1={padT + innerH * t}
          x2={padL + innerW} y2={padT + innerH * t}
          stroke="#f1f5f9" strokeWidth="1"
        />
      ))}

      {/* Area fill */}
      <path d={areaPath} fill="url(#lineGrad)" />

      {/* Line */}
      <path d={path} fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Dots */}
      {pts.map((pt, i) => (
        <g key={i} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)} style={{ cursor: "pointer" }}>
          <circle cx={pt.x} cy={pt.y} r={hovered === i ? 6 : 4} fill="white" stroke="#7c3aed" strokeWidth="2.5" />
          {hovered === i && (
            <g>
              <rect x={pt.x - 18} y={pt.y - 26} width={36} height={18} rx={5} fill="#7c3aed" />
              <text x={pt.x} y={pt.y - 13} textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">{pt.count}</text>
            </g>
          )}
        </g>
      ))}

      {/* X labels */}
      {pts.map((pt, i) => (
        <text key={i} x={pt.x} y={H - 6} textAnchor="middle" fill="#94a3b8" fontSize="10">{pt.day}</text>
      ))}

      {/* Y labels */}
      {[0, Math.round(maxVal / 2), maxVal].map((v, i) => (
        <text key={i} x={padL - 4} y={padT + innerH - (v / maxVal) * innerH + 4} textAnchor="end" fill="#94a3b8" fontSize="9">{v}</text>
      ))}
    </svg>
  );
}

// ── Donut / Pie Chart ──────────────────────────────────────────────────────────
function PieChart() {
  const [hovered, setHovered] = useState<number | null>(null);
  const cx = 80, cy = 80, r = 60, innerR = 36;
  const total = leadSourceData.reduce((s, d) => s + d.pct, 0);

  let cumAngle = -Math.PI / 2;
  const slices = leadSourceData.map((d) => {
    const angle = (d.pct / total) * 2 * Math.PI;
    const startAngle = cumAngle;
    cumAngle += angle;
    const endAngle = cumAngle;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const ix1 = cx + innerR * Math.cos(startAngle);
    const iy1 = cy + innerR * Math.sin(startAngle);
    const ix2 = cx + innerR * Math.cos(endAngle);
    const iy2 = cy + innerR * Math.sin(endAngle);
    const large = angle > Math.PI ? 1 : 0;
    const midAngle = startAngle + angle / 2;
    return { ...d, path: `M ${ix1} ${iy1} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} L ${ix2} ${iy2} A ${innerR} ${innerR} 0 ${large} 0 ${ix1} ${iy1} Z`, midAngle };
  });

  return (
    <div className="flex items-center gap-4">
      <svg viewBox="0 0 160 160" className="flex-shrink-0" style={{ width: 140, height: 140 }}>
        {slices.map((s, i) => (
          <path
            key={i}
            d={s.path}
            fill={s.color}
            opacity={hovered === null || hovered === i ? 1 : 0.5}
            className="transition-opacity duration-200 cursor-pointer"
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          />
        ))}
        <text x={cx} y={cy - 6} textAnchor="middle" fill="#374151" fontSize="13" fontWeight="bold">
          {hovered !== null ? `${leadSourceData[hovered].pct}%` : "Leads"}
        </text>
        <text x={cx} y={cy + 10} textAnchor="middle" fill="#94a3b8" fontSize="9">
          {hovered !== null ? leadSourceData[hovered].label : "by source"}
        </text>
      </svg>
      <ul className="space-y-2 flex-1">
        {leadSourceData.map((d, i) => (
          <li
            key={i}
            className="flex items-center gap-2 text-xs cursor-pointer"
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: d.color }} />
            <span className="text-gray-600 flex-1 truncate">{d.label}</span>
            <span className="font-bold text-gray-800">{d.pct}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── Bar Chart ──────────────────────────────────────────────────────────────────
function BarChart() {
  const [hovered, setHovered] = useState<number | null>(null);
  const maxVal = Math.max(...businessTypeData.map((d) => d.count));
  const W = 280, H = 130, padL = 8, padR = 8, padT = 16, padB = 28;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const barW = (innerW / businessTypeData.length) * 0.55;
  const gap = innerW / businessTypeData.length;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: 140 }}>
      {/* Grid */}
      {[0, 0.5, 1].map((t, i) => (
        <line key={i} x1={padL} y1={padT + innerH * t} x2={W - padR} y2={padT + innerH * t} stroke="#f1f5f9" strokeWidth="1" />
      ))}

      {businessTypeData.map((d, i) => {
        const barH = (d.count / maxVal) * innerH;
        const x = padL + gap * i + (gap - barW) / 2;
        const y = padT + innerH - barH;
        const isHov = hovered === i;
        return (
          <g key={i} onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)} style={{ cursor: "pointer" }}>
            <rect x={x} y={y} width={barW} height={barH} rx={4} fill={d.color} opacity={isHov ? 1 : 0.8} className="transition-opacity duration-150" />
            {isHov && (
              <g>
                <rect x={x + barW / 2 - 12} y={y - 22} width={24} height={16} rx={4} fill={d.color} />
                <text x={x + barW / 2} y={y - 10} textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">{d.count}</text>
              </g>
            )}
            <text x={x + barW / 2} y={H - 6} textAnchor="middle" fill="#94a3b8" fontSize="8.5">{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const [queries, setQueries] = useState<ApiQuery[]>([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const fetchQueries = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getAllQueries();
      setQueries(data);
    } catch {
      // silent fail — show empty state
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchQueries(); }, [fetchQueries]);

  const normaliseName = (q: ApiQuery) => q.fullname || q.name || "—";
  const normaliseStatus = (s?: string): "pending" | "in-progress" | "resolved" => {
    if (!s) return "pending";
    const lower = s.toLowerCase();
    if (lower === "in-progress" || lower === "in progress") return "in-progress";
    if (lower === "resolved") return "resolved";
    return "pending";
  };

  const total    = queries.length;
  const newToday = queries.filter((q) => q.date && new Date(q.date).toDateString() === new Date().toDateString()).length;
  const resolved = queries.filter((q) => normaliseStatus(q.status) === "resolved").length;
  const pending  = queries.filter((q) => normaliseStatus(q.status) === "pending").length;

  const getStatusBadge = (status: "pending" | "in-progress" | "resolved") => {
    const map = {
      pending:     "bg-yellow-100 text-yellow-700",
      "in-progress": "bg-blue-100 text-blue-700",
      resolved:    "bg-green-100 text-green-700",
    };
    const labels = { pending: "⏳ Pending", "in-progress": "🔄 In Progress", resolved: "✓ Resolved" };
    return <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${map[status]}`}>{labels[status]}</span>;
  };

  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-60" : "w-16"} flex-shrink-0 bg-gradient-to-b from-violet-700 to-indigo-800 flex flex-col transition-all duration-300 shadow-xl`}>
        <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10">
          <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center text-white font-bold text-base flex-shrink-0">B</div>
          {sidebarOpen && <span className="text-white font-bold text-base truncate">BizSolutions</span>}
        </div>
        <nav className="flex-1 py-4 space-y-1 px-2">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                item.href === "/admin-dashboard" ? "bg-white/20 text-white shadow-sm" : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span className="text-lg flex-shrink-0">{item.icon}</span>
              {sidebarOpen && <span className="truncate">{item.label}</span>}
            </Link>
          ))}
        </nav>
        <div className="px-2 pb-5">
          <Link href="/admin-login" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-all duration-200">
            <span className="text-lg flex-shrink-0">🚪</span>
            {sidebarOpen && <span>Logout</span>}
          </Link>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Topbar */}
        <header className="bg-white border-b border-gray-100 shadow-sm px-6 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen((v) => !v)}
              className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-violet-100 flex items-center justify-center text-gray-600 hover:text-violet-600 transition-colors">
              ☰
            </button>
            <div>
              <h1 className="text-lg font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-xs text-gray-400">Welcome back, Admin</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400 hidden sm:block">April 22, 2026</span>
            <div className="w-8 h-8 bg-violet-600 rounded-full flex items-center justify-center text-white text-xs font-bold">A</div>
          </div>
        </header>

        <main className="flex-1 p-6 space-y-6">

          {/* ── Stats Cards ── */}
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Total Queries", value: total,    icon: "📬", bg: "bg-violet-50 border-violet-200", text: "text-violet-700", sub: "All time" },
              { label: "New Today",     value: newToday, icon: "🆕", bg: "bg-blue-50 border-blue-200",     text: "text-blue-700",   sub: "Today" },
              { label: "Pending",       value: pending,  icon: "⏳", bg: "bg-yellow-50 border-yellow-200", text: "text-yellow-700", sub: "Awaiting action" },
              { label: "Resolved",      value: resolved, icon: "✅", bg: "bg-green-50 border-green-200",   text: "text-green-700",  sub: "Completed" },
            ].map((s, i) => (
              <div key={i} className={`${s.bg} border rounded-2xl p-5 flex items-center gap-4 shadow-sm`}>
                <div className="text-3xl">{s.icon}</div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">{s.label}</p>
                  <p className={`text-3xl font-extrabold ${s.text}`}>{s.value}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{s.sub}</p>
                </div>
              </div>
            ))}
          </section>

          {/* ── Charts Row ── */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">

            {/* Queries Trend — spans 2 cols */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-sm font-bold text-gray-900">Queries Trend</h2>
                  <p className="text-xs text-gray-400 mt-0.5">Daily queries this week</p>
                </div>
                <span className="text-xs font-semibold text-violet-600 bg-violet-50 px-3 py-1 rounded-full">This Week</span>
              </div>
              <LineChart />
            </div>

            {/* Lead Source Pie */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <div className="mb-4">
                <h2 className="text-sm font-bold text-gray-900">Lead Sources</h2>
                <p className="text-xs text-gray-400 mt-0.5">Where clients come from</p>
              </div>
              <PieChart />
            </div>
          </section>

          {/* ── Bottom Row ── */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">

            {/* Business Type Bar */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <div className="mb-3">
                <h2 className="text-sm font-bold text-gray-900">Business Types</h2>
                <p className="text-xs text-gray-400 mt-0.5">Queries by industry</p>
              </div>
              <BarChart />
              <ul className="mt-2 space-y-1.5">
                {businessTypeData.map((d, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs">
                    <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ backgroundColor: d.color }} />
                    <span className="text-gray-600 flex-1">{d.label}</span>
                    <span className="font-bold text-gray-800">{d.count}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recent Queries — spans 2 cols */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-sm font-bold text-gray-900">Recent Queries</h2>
                  <p className="text-xs text-gray-400 mt-0.5">Latest client inquiries</p>
                </div>
                <Link href="/admin-queries" className="text-xs font-semibold text-violet-600 hover:text-violet-700 transition-colors">
                  View all →
                </Link>
              </div>

              <div className="space-y-2">
                {(loading ? [] : queries).slice(0, 6).map((q) => (
                  <div key={q._id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {normaliseName(q).charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">{normaliseName(q)}</p>
                      <p className="text-xs text-gray-400 truncate">{q.businessType ?? "—"}</p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {getStatusBadge(normaliseStatus(q.status))}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="space-y-2">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-xl animate-pulse">
                        <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0" />
                        <div className="flex-1 space-y-1.5">
                          <div className="h-3 bg-gray-200 rounded-full w-32" />
                          <div className="h-2.5 bg-gray-200 rounded-full w-20" />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {!loading && queries.length === 0 && (
                  <p className="text-center text-gray-400 text-sm py-6">No queries yet</p>
                )}
              </div>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}
