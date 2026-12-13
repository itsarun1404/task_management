import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";
import { getUsersApi } from "../api/userApi";
import { createTaskApi, getTaskByIdApi, updateTaskApi } from "../api/taskApi";
import { PRIORITIES, STATUSES } from "../utils/constants";
import { getErrorMessage, toInputDate, todayStr } from "../utils/helpers";

const EMPTY = { title: "", description: "", assignedTo: "", priority: "Medium", status: "Pending", dueDate: "" };

export default function TaskFormPage() {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [original, setOriginal] = useState(null);
  const [users, setUsers] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const userRes = await getUsersApi();

      if (userRes) {
          setUsers(userRes.filter((item) => item.role != "admin"));
      }

        if (isEdit) {
          const t = await getTaskByIdApi(id);
          const f = { title: t.title, description: t.description, assignedTo: String(t.assigneeId ?? ""), priority: t.priority, status: t.status, dueDate: toInputDate(t.dueDate) };
          setForm(f); setOriginal(f);
        }
      } catch (err) { setLoadError(getErrorMessage(err)); }
      finally { setLoading(false); }
    })();
  }, [id, isEdit]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = "Title is required";
    else if (form.title.trim().length < 3) e.title = "Title must be at least 3 characters";
    if (!form.description.trim()) e.description = "Description is required";
    if (!form.assignedTo) e.assignedTo = "Please assign the task to a team member";
    if (!form.dueDate) e.dueDate = "Due date is required";
    else if (form.dueDate < todayStr() && form.dueDate !== original?.dueDate) e.dueDate = "Due date cannot be in the past";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      console.log("createTaskApi___",form)
      isEdit ? await updateTaskApi(id, form) : await createTaskApi(form);
      toast.success(isEdit ? "Task updated" : "Task created");
      navigate("/tasks");
    } catch (err) { toast.error(getErrorMessage(err)); }
    finally { setSaving(false); }
  };

  if (loading) return <Loader />;
  // if (loadError) return <ErrorState message={loadError} />;

  return (
    <div className="panel panel--narrow">
      <h1>{isEdit ? "Edit Task" : "Create New Task"}</h1>
      <form className="form" onSubmit={submit} noValidate>
        <label>Title</label>
        <input className="input" value={form.title} onChange={set("title")} placeholder="e.g. Implement login API" />
        {errors.title && <span className="field-error">{errors.title}</span>}

        <label>Description</label>
        <textarea className="input" rows={4} value={form.description} onChange={set("description")} />
        {errors.description && <span className="field-error">{errors.description}</span>}

        <label>Assign To</label>
        <select className="input" value={form.assignedTo} onChange={set("assignedTo")}>
          <option value="">Select team member</option>
          {users.map((u) => <option key={u.id} value={u.id}>{u.name} ({u.email})</option>)}
        </select>
        {errors.assignedTo && <span className="field-error">{errors.assignedTo}</span>}

        <div className="form__row">
          <div>
            <label>Priority</label>
            <select className="input" value={form.priority} onChange={set("priority")}>
              {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label>Status</label>
            <select className="input" value={form.status} onChange={set("status")}>
              {STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label>Due Date</label>
            <input className="input" type="date" min={isEdit ? undefined : todayStr()} value={form.dueDate} onChange={set("dueDate")} />
            {errors.dueDate && <span className="field-error">{errors.dueDate}</span>}
          </div>
        </div>

        <div className="row">
          <button type="button" className="btn btn--outline" onClick={() => navigate(-1)}>Cancel</button>
          <button className="btn btn--primary" disabled={saving}>{saving ? "Saving..." : isEdit ? "Update Task" : "Create Task"}</button>
        </div>
      </form>
    </div>
  );
}
