import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Pencil, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";
import Avatar from "../components/Avatar";
import ConfirmModal from "../components/ConfirmModal";
import { PriorityBadge, StatusBadge } from "../components/Badges";
import { useAuth } from "../context/AuthContext";
import { getTaskByIdApi, updateTaskStatusApi, deleteTaskApi } from "../api/taskApi";
import { STATUSES } from "../utils/constants";
import { formatDate, getErrorMessage, isAdmin, taskCode } from "../utils/helpers";

export default function TaskDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const admin = isAdmin(user);
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try { setTask(await getTaskByIdApi(id)); }
    catch (err) { setError(err.response?.status === 403 || err.response?.status === 404 ? "Task not found or you don't have access to it." : getErrorMessage(err)); }
    finally { setLoading(false); }
  }, [id]);

  useEffect(() => { load(); }, [load]);

  const changeStatus = async (e) => {
    try { await updateTaskStatusApi(id, e.target.value.toUpperCase() ); toast.success("Status updated"); load(); }
    catch (err) { toast.error(getErrorMessage(err)); }
  };

  const remove = async () => {
    setBusy(true);
    try { await deleteTaskApi(id); toast.success("Task deleted"); navigate("/tasks"); }
    catch (err) { toast.error(getErrorMessage(err)); setBusy(false); }
  };

  if (loading) return <Loader />;
  if (error) return <ErrorState message={error} onRetry={load} />;

  return (
    <div className="panel">
      <button className="btn btn--outline" onClick={() => navigate(-1)}><ArrowLeft size={16} /> Back</button>
      <div className="detail__head">
        <div>
          <span className="task__code">{taskCode(task.id)}</span>
          <h1>{task.title}</h1>
        </div>
        {admin && (
          <div className="row">
            <button className="btn btn--outline" onClick={() => navigate(`/tasks/${id}/edit`)}><Pencil size={16} /> Edit</button>
            <button className="btn btn--danger" onClick={() => setConfirm(true)}><Trash2 size={16} /> Delete</button>
          </div>
        )}
      </div>

      <p className="detail__desc">{task.description || "No description provided."}</p>

      <dl className="detail__grid">
        <div><dt>Status</dt><dd><StatusBadge value={task.status} /></dd></div>
        <div><dt>Priority</dt><dd><PriorityBadge value={task.priority} /></dd></div>
        <div><dt>Due Date</dt><dd>{formatDate(task.dueDate)}</dd></div>
        <div><dt>Assigned To</dt><dd className="row"><Avatar name={task.assigneeName} size={28} /> {task.assigneeName || "—"}</dd></div>
        <div><dt>Created</dt><dd>{formatDate(task.createdAt)}</dd></div>
        <div>
          <dt>Update Status</dt>
          <dd>
            <select className="input" value={task.status} onChange={changeStatus}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </dd>
        </div>
      </dl>

      <ConfirmModal open={confirm} title="Delete task?" message="This action cannot be undone."
        loading={busy} onConfirm={remove} onCancel={() => setConfirm(false)} />
    </div>
  );
}
