/**
 * Centralized API client for BizSolutions admin backend.
 * Base URL is read from NEXT_PUBLIC_API_BASE_URL env variable.
 */

const BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://b36krvsv-5000.inc1.devtunnels.ms/api";

// ── Types ──────────────────────────────────────────────────────────────────────

export interface ApiQuery {
  _id: string;
  fullname?: string;
  name?: string;
  email?: string;
  phone?: string;
  city?: string;
  location?: string;
  businessType?: string;
  website?: string;
  budgetrange?: string;
  projecttimeline?: string;
  projectrequirement?: string;
  additionalmessage?: string;
  reference?: string;
  paymentstatus?: string;
  status?: string;
  submitrequest?: string;
  fileupload?: string;
  date?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiStats {
  total?: number;
  pending?: number;
  resolved?: number;
  newToday?: number;
  [key: string]: unknown;
}

// ── Helpers ────────────────────────────────────────────────────────────────────

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("admin_token");
}

function authHeaders(): HeadersInit {
  const token = getToken();
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

// ── Admin Auth ─────────────────────────────────────────────────────────────────

export async function adminLogin(
  username: string,
  password: string
): Promise<{ success: boolean; token?: string; message?: string }> {
  const res = await fetch(`${BASE_URL}/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const json = await res.json();
  if (json.token) {
    localStorage.setItem("admin_token", json.token);
  }
  return json;
}

export function adminLogout() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("admin_token");
  }
}

// ── Queries ────────────────────────────────────────────────────────────────────

/** GET /query/admin/queries — fetch all queries */
export async function getAllQueries(): Promise<ApiQuery[]> {
  const res = await fetch(`${BASE_URL}/query/admin/queries`, {
    headers: authHeaders(),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Failed to fetch queries: ${res.status}`);
  const json = await res.json();
  return json.data ?? [];
}

/** GET /query/admin/stats — fetch dashboard stats */
export async function getStats(): Promise<ApiStats> {
  const res = await fetch(`${BASE_URL}/query/admin/stats`, {
    headers: authHeaders(),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Failed to fetch stats: ${res.status}`);
  const json = await res.json();
  return json.data ?? json;
}

/** PUT /query/admin/query/:id — update status or payment */
export async function updateQuery(
  id: string,
  payload: { status?: string; paymentstatus?: string }
): Promise<{ success: boolean; message?: string }> {
  const res = await fetch(`${BASE_URL}/query/admin/query/${id}`, {
    method: "PUT",
    headers: authHeaders(),
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Failed to update query: ${res.status}`);
  return res.json();
}

/** DELETE /query/admin/query/:id — delete a query */
export async function deleteQuery(
  id: string
): Promise<{ success: boolean; message?: string }> {
  const res = await fetch(`${BASE_URL}/query/admin/query/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  if (!res.ok) throw new Error(`Failed to delete query: ${res.status}`);
  return res.json();
}

/** POST /query/create — submit a new query from the public form */
export async function createQuery(
  payload: Record<string, unknown>
): Promise<{ success: boolean; message?: string }> {
  const res = await fetch(`${BASE_URL}/query/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Failed to create query: ${res.status}`);
  return res.json();
}
