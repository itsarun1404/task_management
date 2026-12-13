
export const unwrap = (res) => res?.data?.data ?? res?.data ?? null;

export const getErrorMessage = (err) =>
  err?.response?.data?.message ||
  err?.response?.data?.errors?.[0]?.message ||
  err?.message ||
  "Something went wrong";

export const isAdmin = (user) => String(user?.role || "").toLowerCase() === "admin";

export const normalizeTask = (t = {}) => {
  const a = t.assignee || t.assignedUser || t.assigned_user || t.User || t.user || t.assignedTo || null;
  const assigneeObj = a && typeof a === "object" ? a : null;
  return {
    id: t.id ?? t._id,
    title: t.title || "",
    description: t.description || "",
    priority: t.priority || "Low",
    status: t.status || "Pending",
    dueDate: t.due_date || t.dueDate || null,
    createdAt: t.created_at || t.createdAt || null,
    assigneeId: t.assigned_to ?? t.assignedTo ?? assigneeObj?.id ?? null,
    assigneeName: assigneeObj?.name || t.assigned_to_name || "",
  };
};

export const normalizeList = (payload) => {
  const list = Array.isArray(payload)
    ? payload
    : payload?.tasks || payload?.items || payload?.rows || payload?.data || [];
  const p = payload?.pagination || payload?.meta || {};
  const total = p.total ?? p.totalItems ?? payload?.total ?? payload?.count ?? list.length;
  const limit = p.limit ?? payload?.limit ?? 10;
  return {
    items: list.map(normalizeTask),
    total,
    page: Number(p.page ?? p.currentPage ?? payload?.page ?? 1),
    totalPages: p.totalPages ?? payload?.totalPages ?? Math.max(1, Math.ceil(total / limit)),
  };
};

export const normalizeStats = (s = {}) => ({
  total: s.total ?? s.totalTasks ?? 0,
  pending: s.pending ?? s.pendingTasks ?? 0,
  inProgress: s.inProgress ?? s.in_progress ?? s.inProgressTasks ?? 0,
  completed: s.completed ?? s.completedTasks ?? 0,
  highPriority: s.highPriority ?? s.high_priority ?? s.highPriorityTasks ?? 0,
});

export const parseDate = (d) => (d ? new Date(String(d).slice(0, 10) + "T00:00:00") : null);

export const formatDate = (d) => {
  const date = parseDate(d);
  if (!date || isNaN(date)) return "—";
  return date.toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
};

export const toInputDate = (d) => (d ? String(d).slice(0, 10) : "");
export const todayStr = () => new Date().toISOString().slice(0, 10);
export const taskCode = (id) => `#T-${String(id).padStart(3, "0")}`;
export const initials = (name = "") =>
  name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "U";
