import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, CheckSquare, Clock, Play, Check, AlertCircle } from "lucide-react";
import toast from "react-hot-toast";
import StatCard from "../components/StatCard";
import TaskFilters from "../components/TaskFilters";
import TaskCard from "../components/TaskCard";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";
import ConfirmModal from "../components/ConfirmModal";
import useDebounce from "../hooks/useDebounce";
import { useAuth } from "../context/AuthContext";
import { getDashboardStatsApi } from "../api/dashboardApi";
import { getTasksApi, updateTaskStatusApi, deleteTaskApi } from "../api/taskApi";
import { STATUSES } from "../utils/constants";
import { getErrorMessage, isAdmin } from "../utils/helpers";

const COLUMNS = [
  { status: "PENDING", tone: "orange", key: "pending" },
  { status: "IN_PROGRESS", tone: "blue", key: "inProgress" },
  { status: "COMPLETE", tone: "green", key: "completed" },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const admin = isAdmin(user);
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ search: "", status: "", priority: "", sortBy: "due_date" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const search = useDebounce(filters.search);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      // Stats and tasks both come from the backend
      const [s, t] = await Promise.all([
        getDashboardStatsApi(),
        getTasksApi({ search, status: filters.status, priority: filters.priority, sortBy: filters.sortBy, order: "asc", page: 1, limit: 100 }),
      ]);
      setStats(s);
      console.log('ttttt__',t)
      setTasks(t.items);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [search, filters.status, filters.priority, filters.sortBy]);

  useEffect(() => { load(); }, [load]);

  const handleStatus = async (task, status) => {
    try {
      await updateTaskStatusApi(task.id, status.toUpperCase() );
      toast.success(`Moved to ${status}`);
      load();
    } catch (err) { toast.error(getErrorMessage(err)); }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteTaskApi(toDelete.id);
      toast.success("Task deleted");
      setToDelete(null);
      load();
    } catch (err) { toast.error(getErrorMessage(err)); }
    finally { setDeleting(false); }
  };

  const filtered = !!(search || filters.priority);
  const visibleColumns = COLUMNS.filter((c) => !filters.status || c.status === filters.status);

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Task Management</h1>
          <p>Track, manage and collaborate on tasks efficiently</p>
        </div>
        {admin && (
          <button className="btn btn--primary" onClick={() => navigate("/tasks/new")}>
            <Plus size={20} /> New Task
          </button>
        )}
      </div>

      <div className="stats">
        <StatCard label="Total Tasks" value={stats?.total} icon={CheckSquare} tone="blue" loading={!stats} />
        <StatCard label="Pending" value={stats?.pending} icon={Clock} tone="orange" loading={!stats} />
        <StatCard label="In Progress" value={stats?.inProgress} icon={Play} tone="purple" loading={!stats} />
        <StatCard label="Completed" value={stats?.completed} icon={Check} tone="green" loading={!stats} />
        <StatCard label="High Priority" value={stats?.highPriority} icon={AlertCircle} tone="red" loading={!stats} />
      </div>

      <TaskFilters filters={filters} onChange={setFilters} onRefresh={load} />

      {loading && !tasks.length ? <Loader /> : error ? <ErrorState message={error} onRetry={load} /> : (
        <div className="board">
          {visibleColumns.map((col) => {
            const items = tasks.filter((t) => t.status === col.status);
            const count = !filtered && stats ? stats[col.key] : items.length;
            return (
              <section key={col.status} className={`col col--${col.tone}`}>
                <header className="col__head">
                  <span><i className="dot" /> {col.status}</span>
                  <b>{count}</b>
                </header>
                <div className="col__body">
                  {items.length === 0 && <p className="col__empty">No tasks</p>}
                  {items.map((t) => (
                    <TaskCard key={t.id} task={t} admin={admin} onStatusChange={handleStatus} onDelete={setToDelete} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}

      <ConfirmModal open={!!toDelete} title="Delete task?" loading={deleting}
        message={`"${toDelete?.title}" will be permanently deleted.`}
        onConfirm={confirmDelete} onCancel={() => setToDelete(null)} />
    </>
  );
}
