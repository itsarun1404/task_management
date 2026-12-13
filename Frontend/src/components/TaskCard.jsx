import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MoreVertical, Calendar } from "lucide-react";
import Avatar from "./Avatar";
import { PriorityBadge } from "./Badges";
import { STATUSES } from "../utils/constants";
import { formatDate, taskCode } from "../utils/helpers";

export default function TaskCard({ task, admin, onStatusChange, onDelete }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div className="task" onClick={() => navigate(`/tasks/${task.id}`)}>
      <div className="task__top">
        <h4>{task.title}</h4>
        <div className="menu" ref={ref} onClick={(e) => e.stopPropagation()}>
          <button className="icon-btn" onClick={() => setOpen((o) => !o)}><MoreVertical size={18} /></button>
          {open && (
            <ul className="menu__list">
              <li onClick={() => navigate(`/tasks/${task.id}`)}>View details</li>
              {admin && <li onClick={() => navigate(`/tasks/${task.id}/edit`)}>Edit task</li>}
              {STATUSES.filter((s) => s !== task.status).map((s) => (
                <li key={s} onClick={() => { setOpen(false); onStatusChange(task, s); }}>Move to {s}</li>
              ))}
              {admin && <li className="danger" onClick={() => { setOpen(false); onDelete(task); }}>Delete</li>}
            </ul>
          )}
        </div>
      </div>
      <p className="task__desc">{task.description}</p>
      <div className="task__meta">
        <Avatar name={task.assigneeName} />
        <PriorityBadge value={task.priority} />
        <span className="task__date"><Calendar size={16} /> {formatDate(task.dueDate)}</span>
        <span className="task__code">{taskCode(task.id)}</span>
      </div>
    </div>
  );
}
