"use client";

import { useState } from "react";
import Link from "next/link";

interface Query {
  id: number;
  name: string;
  business: string;
  phone: string;
  solution: string;
  date: string;
  status: "pending" | "resolved";
}

const initialQueries: Query[] = [
  { id: 1, name: "Sadhna Sharma", business: "Restaurant", phone: "9876543210", solution: "Restaurant", date: "2026-04-22", status: "pending" },
  { id: 2, name: "Rahul Mehta", business: "Construction & Real Estate", phone: "9812345678", solution: "Construction", date: "2026-04-22", status: "pending" },
  { id: 3, name: "Priya Kapoor", business: "IT & Software", phone: "9988776655", solution: "CRM", date: "2026-04-21", status: "resolved" },
  { id: 4, name: "Amit Verma", business: "Education", phone: "9765432100", solution: "School Software Management", date: "2026-04-21", status: "pending" },
  { id: 5, name: "Neha Singh", business: "Finance & Banking", phone: "9654321098", solution: "HR Payroll / Attendance", date: "2026-04-20", status: "resolved" },
  { id: 6, name: "Vikram Joshi", business: "Healthcare", phone: "9543210987", solution: "HR Payroll / Attendance", date: "2026-04-20", status: "resolved" },
  { id: 7, name: "Sunita Patel", business: "Restaurant / Food & Beverage", phone: "9432109876", solution: "Restaurant", date: "2026-04-19", status: "pending" },
  { id: 8, name: "Deepak Rao", business: "Manufacturing", phone: "9321098765", solution: "CRM", date: "2026-04-19", status: "pending" },
];

const solutionOptions = ["All", "Restaurant", "Construction", "CRM", "HR Payroll / Attendance", "School Software Management"];
const navItems = [
  { label: "Dashboard", icon: "📊", id: "dashboard" },
  { label: "Queries", icon: "📋", id: "queries" },
];

export default function AdminDashboard() {
  const [queries, setQueries] = useState<Query[]>(initialQueries);
  const [search, setSearch] = useState("");
  const [filterSolution, setFilterSolution] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [activeNav, setActiveNav] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const markResolved = (id: number) => {
    setQueries((prev) =>
      prev.map((q) => (q.id === id ? { ...q, status: "resolved" } : q))
    );
  };

  const markPending = (id: number) => {
    setQueries((prev) =>
      prev.map((q) => (q.id === id ? { ...q, status: "pending" } : q))
    );
  };

  const filtered = queries.filter((q) => {
    const matchSearch =
      q.name.toLowerCase().includes(search.toLowerCase()) ||
      q.business.toLowerCase().includes(search.toLowerCase()) ||
      q.phone.includes(search);
    const matchSolution = filterSolution === "All" || q.solution === filterSolution;
    const matchStatus =
      filterStatus === "All" ||
      (filterStatus === "Pending" && q.status === "pending") ||
      (filterStatus === "Resolved" && q.status === "resolved");
    return matchSearch && matchSolution && matchStatus;
  });

  const total = queries.length;
  const newToday = queries.filter((q) => q.date === "2026-04-22").length;
  const resolved = queries.filter((q) => q.status === "resolved").length;
  const pending = queries.filter((q) => q.status === "pending").length;

  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* ── Sidebar ── */}
      <aside
        className={`
          ${sidebarOpen ? "w-60" : "w-16"} 
          flex-shrink-0 bg-gradient-to-b from-violet-700 to-indigo-800
          flex flex-col transition-all duration-300 ease-in-out
          shadow-xl
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10">
          <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center text-white font-bold text-base flex-shrink-0">
            B
          </div>
          {sidebarOpen && (
            <span className="text-white font-bold text-base truncate">BizSolutions</span>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-4 space-y-1 px-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                transition-all duration-200
                ${activeNav === item.id
                  ? "bg-white/20 text-white shadow-sm"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
                }
              `}
            >
              <span className="text-lg flex-shrink-0">{item.icon}</span>
              {sidebarOpen && <span className="truncate">{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="px-2 pb-5">
          <Link
            href="/admin-login"
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-white/70 hover:bg-white/10 hover:text-white transition-all duration-200"
          >
            <span className="text-lg flex-shrink-0">🚪</span>
            {sidebarOpen && <span>Logout</span>}
          </Link>
        </div>
      </aside>

      {/* ── Main content ── */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Topbar */}
        <header className="bg-white border-b border-gray-100 shadow-sm px-6 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen((v) => !v)}
              className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-violet-100 flex items-center justify-center text-gray-600 hover:text-violet-600 transition-colors"
              aria-label="Toggle sidebar"
            >
              ☰
            </button>
            <div>
              <h1 className="text-lg font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-xs text-gray-400">Welcome back, Admin</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-gray-400 hidden sm:block">April 22, 2026</span>
            <div className="w-8 h-8 bg-violet-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
              A
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 space-y-6">

          {/* ── Stats Cards ── */}
          <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Total Queries", value: total, icon: "📬", color: "bg-violet-50 border-violet-200", text: "text-violet-700", sub: "All time" },
              { label: "New Today", value: newToday, icon: "🆕", color: "bg-blue-50 border-blue-200", text: "text-blue-700", sub: "Today" },
              { label: "Pending", value: pending, icon: "⏳", color: "bg-yellow-50 border-yellow-200", text: "text-yellow-700", sub: "Awaiting action" },
              { label: "Resolved", value: resolved, icon: "✅", color: "bg-green-50 border-green-200", text: "text-green-700", sub: "Completed" },
            ].map((stat, i) => (
              <div key={i} className={`${stat.color} border rounded-2xl p-5 flex items-center gap-4 shadow-sm`}>
                <div className="text-3xl">{stat.icon}</div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">{stat.label}</p>
                  <p className={`text-3xl font-extrabold ${stat.text}`}>{stat.value}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{stat.sub}</p>
                </div>
              </div>
            ))}
          </section>

          {/* ── Queries Table ── */}
          <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Table header */}
            <div className="px-6 py-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
              <h2 className="text-base font-bold text-gray-900">Client Queries</h2>
              <div className="flex flex-col sm:flex-row gap-2">
                {/* Search */}
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
                  <input
                    type="text"
                    placeholder="Search name, business, phone…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-8 pr-3 py-2 text-sm text-gray-900 placeholder-gray-400 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400 w-56"
                  />
                </div>
                {/* Solution filter */}
                <select
                  value={filterSolution}
                  onChange={(e) => setFilterSolution(e.target.value)}
                  className="px-3 py-2 text-sm text-gray-900 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400"
                >
                  {solutionOptions.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                {/* Status filter */}
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-2 text-sm text-gray-900 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400"
                >
                  {["All", "Pending", "Resolved"].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-left">
                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">#</th>
                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Business Type</th>
                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Phone</th>
                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Solution</th>
                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-6 py-12 text-center text-gray-400 text-sm">
                        No queries match your filters.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((q, idx) => (
                      <tr key={q.id} className="hover:bg-violet-50/40 transition-colors">
                        <td className="px-6 py-4 text-gray-400 font-medium">{idx + 1}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
                              {q.name.charAt(0)}
                            </div>
                            <span className="font-medium text-gray-900">{q.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-600">{q.business}</td>
                        <td className="px-6 py-4 text-gray-600 font-mono">{q.phone}</td>
                        <td className="px-6 py-4">
                          <span className="text-xs font-semibold bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full">
                            {q.solution}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-gray-500 text-xs">{q.date}</td>
                        <td className="px-6 py-4">
                          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                            q.status === "resolved"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}>
                            {q.status === "resolved" ? "✓ Resolved" : "⏳ Pending"}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {q.status === "pending" ? (
                            <button
                              onClick={() => markResolved(q.id)}
                              className="px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-semibold rounded-lg transition-colors"
                            >
                              Mark Done
                            </button>
                          ) : (
                            <button
                              onClick={() => markPending(q.id)}
                              className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs font-semibold rounded-lg transition-colors"
                            >
                              Reopen
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Table footer */}
            <div className="px-6 py-3 border-t border-gray-100 bg-gray-50 text-xs text-gray-400">
              Showing {filtered.length} of {total} queries
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
