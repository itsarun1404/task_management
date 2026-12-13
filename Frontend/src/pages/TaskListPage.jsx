import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus } from "lucide-react";
import toast from "react-hot-toast";
import TaskFilters from "../components/TaskFilters";
import TaskCard from "../components/TaskCard";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import Pagination from "../components/Pagination";
import ConfirmModal from "../components/ConfirmModal";
import useDebounce from "../hooks/useDebounce";
import { useAuth } from "../context/AuthContext";
import { getTasksApi, updateTaskStatusApi, deleteTaskApi } from "../api/taskApi";
import { getErrorMessage, isAdmin } from "../utils/helpers";

const LIMIT = 9;

// mine = "My Tasks" page.  Members always get only their tasks from the backend;
// for Admin the list is narrowed to tasks assigned to the admin.
export default function TaskListPage({ mine = false }) {
  const { user } = useAuth();
  const admin = isAdmin(user);
  const navigate = useNavigate();

  const [filters, setFilters] = useState({ search: "", status: "", priority: "", sortBy: "due_date" });
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ items: [], totalPages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const search = useDebounce(filters.search);

  useEffect(() => { setPage(1); }, [search, filters.status, filters.priority, filters.sortBy, mine]);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getTasksApi({
        search, status: filters.status, priority: filters.priority,
        sortBy: filters.sortBy, order: "asc", page, limit: LIMIT,
      });
      if (mine && admin) res.items = res.items.filter((t) => String(t.assigneeId) === String(user.id));
      setData(res);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [search, filters.status, filters.priority, filters.sortBy, page, mine, admin, user?.id]);

  useEffect(() => { load(); }, [load]);

  const handleStatus = async (task, status) => {
    try { await updateTaskStatusApi(task.id, status.toUpperCase()); toast.success(`Moved to ${status}`); load(); }
    catch (err) { toast.error(getErrorMessage(err)); }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try { await deleteTaskApi(toDelete.id); toast.success("Task deleted"); setToDelete(null); load(); }
    catch (err) { toast.error(getErrorMessage(err)); }
    finally { setDeleting(false); }
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h1>{mine ? "My Tasks" : "All Tasks"}</h1>
          <p>{mine ? "Tasks assigned to you" : "Browse and manage every task"}</p>
        </div>
        {admin && <button className="btn btn--primary" onClick={() => navigate("/tasks/new")}><Plus size={20} /> New Task</button>}
      </div>

      <TaskFilters filters={filters} onChange={setFilters} onRefresh={load} />

      {loading ? <Loader /> : error ? <ErrorState message={error} onRetry={load} /> :
        data.items.length === 0 ? <EmptyState /> : (
          <>
            <div className="grid">
              {data.items.map((t) => (
                <TaskCard key={t.id} task={t} admin={admin} onStatusChange={handleStatus} onDelete={setToDelete} />
              ))}
            </div>
            <Pagination page={page} totalPages={data.totalPages} onChange={setPage} />
          </>
        )}

      <ConfirmModal open={!!toDelete} title="Delete task?" loading={deleting}
        message={`"${toDelete?.title}" will be permanently deleted.`}
        onConfirm={confirmDelete} onCancel={() => setToDelete(null)} />
    </>
  );
}
