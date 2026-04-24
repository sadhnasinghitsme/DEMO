"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { getAllQueries, updateQuery, deleteQuery, type ApiQuery } from "../lib/api";

const navItems = [
  { label: "Dashboard", icon: "📊", href: "/admin-dashboard" },
  { label: "Queries",   icon: "📋", href: "/admin-queries" },
];

// Normalise inconsistent field names from the API
function normaliseName(q: ApiQuery): string {
  return q.fullname || q.name || "—";
}

function normaliseStatus(s?: string): string {
  if (!s) return "pending";
  return s.toLowerCase();
}

function normalisePayment(s?: string): string {
  if (!s) return "pending";
  return s.toLowerCase();
}

// ── Badges ─────────────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    pending:     "bg-yellow-100 text-yellow-700",
    "in-progress": "bg-blue-100 text-blue-700",
    "in progress": "bg-blue-100 text-blue-700",
    resolved:    "bg-green-100 text-green-700",
    rejected:    "bg-red-100 text-red-600",
    automated:   "bg-purple-100 text-purple-700",
  };
  const labels: Record<string, string> = {
    pending:     "⏳ Pending",
    "in-progress": "🔄 In Progress",
    "in progress": "🔄 In Progress",
    resolved:    "✓ Resolved",
    rejected:    "✗ Rejected",
    automated:   "⚡ Automated",
  };
  const key = status.toLowerCase();
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${map[key] ?? "bg-gray-100 text-gray-600"}`}>
      {labels[key] ?? status}
    </span>
  );
}

function PaymentBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    paid:    "bg-green-100 text-green-700",
    pending: "bg-yellow-100 text-yellow-700",
    failed:  "bg-red-100 text-red-600",
  };
  const labels: Record<string, string> = {
    paid:    "✓ Paid",
    pending: "⏳ Pending",
    failed:  "✗ Failed",
  };
  const key = status.toLowerCase();
  return (
    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${map[key] ?? "bg-gray-100 text-gray-600"}`}>
      {labels[key] ?? status}
    </span>
  );
}

// ── Skeleton row ───────────────────────────────────────────────────────────────
function SkeletonRow() {
  return (
    <tr className="animate-pulse">
      {Array.from({ length: 9 }).map((_, i) => (
        <td key={i} className="px-6 py-4">
          <div className="h-3 bg-gray-200 rounded-full w-full" />
        </td>
      ))}
    </tr>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function AdminQueriesPage() {
  const [queries, setQueries]           = useState<ApiQuery[]>([]);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState<string | null>(null);
  const [search, setSearch]             = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterLeadSource, setFilterLeadSource] = useState("All");
  const [filterBusinessType, setFilterBusinessType] = useState("All");
  const [filterPayment, setFilterPayment] = useState("All");
  const [sidebarOpen, setSidebarOpen]   = useState(true);
  const [selectedQuery, setSelectedQuery] = useState<ApiQuery | null>(null);
  const [currentPage, setCurrentPage]   = useState(1);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const itemsPerPage = 10;

  // ── Fetch ──────────────────────────────────────────────────────────────────
  const fetchQueries = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllQueries();
      setQueries(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load queries");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchQueries(); }, [fetchQueries]);

  // ── Filters ────────────────────────────────────────────────────────────────
  const filtered = queries.filter((q) => {
    const name = normaliseName(q).toLowerCase();
    const matchSearch =
      name.includes(search.toLowerCase()) ||
      (q.phone ?? "").includes(search) ||
      (q.businessType ?? "").toLowerCase().includes(search.toLowerCase());

    const status = normaliseStatus(q.status);
    const matchStatus =
      filterStatus === "All" ||
      status === filterStatus.toLowerCase() ||
      status === filterStatus.toLowerCase().replace(" ", "-");

    const matchLeadSource =
      filterLeadSource === "All" ||
      (q.reference ?? "").toLowerCase() === filterLeadSource.toLowerCase();

    const matchBusinessType =
      filterBusinessType === "All" ||
      (q.businessType ?? "").toLowerCase() === filterBusinessType.toLowerCase();

    const matchPayment =
      filterPayment === "All" ||
      normalisePayment(q.paymentstatus) === filterPayment.toLowerCase();

    return matchSearch && matchStatus && matchLeadSource && matchBusinessType && matchPayment;
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated  = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // ── Actions ────────────────────────────────────────────────────────────────
  const handleUpdateStatus = async (id: string, status: string) => {
    setActionLoading(id + "-status");
    try {
      await updateQuery(id, { status });
      setQueries((prev) => prev.map((q) => (q._id === id ? { ...q, status } : q)));
      if (selectedQuery?._id === id) setSelectedQuery({ ...selectedQuery, status });
    } catch {
      alert("Failed to update status. Please try again.");
    } finally {
      setActionLoading(null);
    }
  };

  const handleUpdatePayment = async (id: string, paymentstatus: string) => {
    setActionLoading(id + "-payment");
    try {
      await updateQuery(id, { paymentstatus });
      setQueries((prev) => prev.map((q) => (q._id === id ? { ...q, paymentstatus } : q)));
      if (selectedQuery?._id === id) setSelectedQuery({ ...selectedQuery, paymentstatus });
    } catch {
      alert("Failed to update payment. Please try again.");
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this query?")) return;
    setActionLoading(id + "-delete");
    try {
      await deleteQuery(id);
      setQueries((prev) => prev.filter((q) => q._id !== id));
      if (selectedQuery?._id === id) setSelectedQuery(null);
    } catch {
      alert("Failed to delete query. Please try again.");
    } finally {
      setActionLoading(null);
    }
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-60" : "w-16"} flex-shrink-0 bg-gradient-to-b from-violet-700 to-indigo-800 flex flex-col transition-all duration-300 ease-in-out shadow-xl`}>
        <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10">
          <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center text-white font-bold text-base flex-shrink-0">B</div>
          {sidebarOpen && <span className="text-white font-bold text-base truncate">BizSolutions</span>}
        </div>
        <nav className="flex-1 py-4 space-y-1 px-2">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                item.href === "/admin-queries" ? "bg-white/20 text-white shadow-sm" : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}>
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
              <h1 className="text-lg font-bold text-gray-900">Queries / Leads Management</h1>
              <p className="text-xs text-gray-400">Manage and track all client inquiries</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={fetchQueries}
              className="px-3 py-1.5 text-xs font-semibold text-violet-600 bg-violet-50 hover:bg-violet-100 rounded-lg transition-colors flex items-center gap-1.5">
              🔄 Refresh
            </button>
            <div className="w-8 h-8 bg-violet-600 rounded-full flex items-center justify-center text-white text-xs font-bold">A</div>
          </div>
        </header>

        <main className="flex-1 p-6">

          {/* Error banner */}
          {error && (
            <div className="mb-4 flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
              <span>⚠️</span>
              <span>{error}</span>
              <button onClick={fetchQueries} className="ml-auto text-xs font-semibold underline">Retry</button>
            </div>
          )}

          {/* Filters */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-6">
            <div className="flex flex-col lg:flex-row gap-3">
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
                <input type="text" placeholder="Search by name, phone, business…"
                  value={search} onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-9 pr-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400" />
              </div>
              {[
                { value: filterStatus,       setter: setFilterStatus,       options: ["All","Pending","In Progress","Resolved","Rejected","Automated"] },
                { value: filterLeadSource,   setter: setFilterLeadSource,   options: ["All","Instagram","YouTube","Facebook","Google Search","Friend / Referral","Other"] },
                { value: filterBusinessType, setter: setFilterBusinessType, options: ["All","Restaurant","CRM","Construction","HR","Education","Manufacturing"] },
                { value: filterPayment,      setter: setFilterPayment,      options: ["All","Paid","Pending","Failed"] },
              ].map((f, i) => (
                <select key={i} value={f.value}
                  onChange={(e) => { f.setter(e.target.value); setCurrentPage(1); }}
                  className="px-3 py-2.5 text-sm text-gray-900 border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400">
                  {f.options.map((o) => <option key={o}>{o}</option>)}
                </select>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-left">
                    {["Name","Business Type","Phone","Lead Source","Payment","Date","Status","Actions"].map((h) => (
                      <th key={h} className="px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {loading ? (
                    Array.from({ length: 6 }).map((_, i) => <SkeletonRow key={i} />)
                  ) : paginated.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-6 py-16 text-center">
                        <div className="flex flex-col items-center gap-3">
                          <div className="text-5xl">📭</div>
                          <p className="text-gray-400 text-sm font-medium">No queries found</p>
                          <p className="text-gray-400 text-xs">Try adjusting your filters or refresh</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    paginated.map((q) => (
                      <tr key={q._id} className="hover:bg-violet-50/40 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
                              {normaliseName(q).charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-medium text-gray-900 text-sm">{normaliseName(q)}</p>
                              <p className="text-xs text-gray-400">{q.email ?? ""}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-600 text-xs">{q.businessType ?? "—"}</td>
                        <td className="px-6 py-4 text-gray-600 font-mono text-xs">{q.phone ?? "—"}</td>
                        <td className="px-6 py-4 text-gray-600 text-xs capitalize">{q.reference ?? "—"}</td>
                        <td className="px-6 py-4"><PaymentBadge status={normalisePayment(q.paymentstatus)} /></td>
                        <td className="px-6 py-4 text-gray-500 text-xs">
                          {q.date ? new Date(q.date).toLocaleDateString("en-IN") : "—"}
                        </td>
                        <td className="px-6 py-4"><StatusBadge status={normaliseStatus(q.status)} /></td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1.5">
                            <button onClick={() => setSelectedQuery(q)}
                              className="px-2.5 py-1.5 bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold rounded-lg transition-colors">
                              View
                            </button>
                            {normaliseStatus(q.status) !== "resolved" && (
                              <button
                                onClick={() => handleUpdateStatus(q._id, "resolved")}
                                disabled={actionLoading === q._id + "-status"}
                                className="px-2.5 py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-semibold rounded-lg transition-colors disabled:opacity-50">
                                {actionLoading === q._id + "-status" ? "…" : "Done"}
                              </button>
                            )}
                            <button
                              onClick={() => handleDelete(q._id)}
                              disabled={actionLoading === q._id + "-delete"}
                              className="px-2.5 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold rounded-lg transition-colors disabled:opacity-50">
                              {actionLoading === q._id + "-delete" ? "…" : "🗑"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="px-6 py-3 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
              <p className="text-xs text-gray-400">
                {loading ? "Loading…" : `Showing ${filtered.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1}–${Math.min(currentPage * itemsPerPage, filtered.length)} of ${filtered.length} queries`}
              </p>
              {totalPages > 1 && (
                <div className="flex items-center gap-2">
                  <button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1}
                    className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                    ‹ Prev
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button key={page} onClick={() => setCurrentPage(page)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                        currentPage === page ? "bg-violet-600 text-white" : "text-gray-600 bg-white border border-gray-200 hover:bg-gray-50"
                      }`}>
                      {page}
                    </button>
                  ))}
                  <button onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}
                    className="px-3 py-1.5 text-xs font-semibold text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">
                    Next ›
                  </button>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      {/* Detail Drawer */}
      {selectedQuery && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSelectedQuery(null)} />
          <div className="relative w-full max-w-lg h-full bg-white shadow-2xl overflow-y-auto">
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-5 flex items-center justify-between z-10">
              <div>
                <h2 className="text-lg font-bold text-white">Query Details</h2>
                <p className="text-white/70 text-xs font-mono">ID: {selectedQuery._id}</p>
              </div>
              <button onClick={() => setSelectedQuery(null)}
                className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors">
                ✕
              </button>
            </div>

            <div className="p-6 space-y-5">

              {/* Personal */}
              <Section title="Personal Information">
                <Row label="Name"  value={normaliseName(selectedQuery)} />
                <Row label="Email" value={selectedQuery.email} />
                <Row label="Phone" value={selectedQuery.phone} mono />
                <Row label="City"  value={selectedQuery.city} />
                <Row label="Location" value={selectedQuery.location} />
              </Section>

              {/* Business */}
              <Section title="Business Information">
                <Row label="Business Type" value={selectedQuery.businessType} />
                <Row label="Website"       value={selectedQuery.website} />
                <Row label="Lead Source"   value={selectedQuery.reference} capitalize />
              </Section>

              {/* Project */}
              <Section title="Project Details">
                <Row label="Budget"   value={selectedQuery.budgetrange} />
                <Row label="Timeline" value={selectedQuery.projecttimeline} />
                {selectedQuery.projectrequirement && (
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Requirements</p>
                    <p className="text-sm text-gray-900 leading-relaxed">{selectedQuery.projectrequirement}</p>
                  </div>
                )}
                {selectedQuery.additionalmessage && (
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Additional Message</p>
                    <p className="text-sm text-gray-900 leading-relaxed">{selectedQuery.additionalmessage}</p>
                  </div>
                )}
              </Section>

              {/* Attachment */}
              {selectedQuery.fileupload && (
                <Section title="Attachment">
                  <a href={selectedQuery.fileupload} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-violet-600 hover:text-violet-700 font-semibold underline">
                    📎 View uploaded file
                  </a>
                </Section>
              )}

              {/* Status & Payment */}
              <Section title="Status & Payment">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Status</span>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={normaliseStatus(selectedQuery.status)} />
                    <select
                      value={selectedQuery.status ?? "pending"}
                      onChange={(e) => handleUpdateStatus(selectedQuery._id, e.target.value)}
                      disabled={actionLoading === selectedQuery._id + "-status"}
                      className="px-2 py-1 text-xs font-semibold text-gray-900 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-violet-400 disabled:opacity-50">
                      <option value="pending">Pending</option>
                      <option value="in-progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span className="text-sm text-gray-500">Payment</span>
                  <div className="flex items-center gap-2">
                    <PaymentBadge status={normalisePayment(selectedQuery.paymentstatus)} />
                    <select
                      value={selectedQuery.paymentstatus ?? "Pending"}
                      onChange={(e) => handleUpdatePayment(selectedQuery._id, e.target.value)}
                      disabled={actionLoading === selectedQuery._id + "-payment"}
                      className="px-2 py-1 text-xs font-semibold text-gray-900 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-violet-400 disabled:opacity-50">
                      <option value="Pending">Pending</option>
                      <option value="Paid">Paid</option>
                      <option value="Failed">Failed</option>
                    </select>
                  </div>
                </div>
              </Section>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => handleUpdateStatus(selectedQuery._id, "resolved")}
                  disabled={actionLoading === selectedQuery._id + "-status"}
                  className="flex-1 px-4 py-3 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-xl transition-colors disabled:opacity-50">
                  {actionLoading === selectedQuery._id + "-status" ? "Updating…" : "Mark as Resolved"}
                </button>
                <button
                  onClick={() => handleDelete(selectedQuery._id)}
                  disabled={actionLoading === selectedQuery._id + "-delete"}
                  className="px-4 py-3 bg-red-50 hover:bg-red-100 text-red-600 text-sm font-semibold rounded-xl transition-colors disabled:opacity-50">
                  {actionLoading === selectedQuery._id + "-delete" ? "…" : "🗑 Delete"}
                </button>
                <button onClick={() => setSelectedQuery(null)}
                  className="px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold rounded-xl transition-colors">
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Small helper components ────────────────────────────────────────────────────
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-sm font-bold text-gray-900 mb-2">{title}</h3>
      <div className="bg-gray-50 rounded-xl p-4 space-y-2.5">{children}</div>
    </div>
  );
}

function Row({ label, value, mono, capitalize }: { label: string; value?: string; mono?: boolean; capitalize?: boolean }) {
  if (!value) return null;
  return (
    <div className="flex justify-between text-sm">
      <span className="text-gray-500">{label}</span>
      <span className={`font-semibold text-gray-900 text-right max-w-[60%] break-words ${mono ? "font-mono" : ""} ${capitalize ? "capitalize" : ""}`}>
        {value}
      </span>
    </div>
  );
}
