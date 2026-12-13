import { useAuth } from "../context/AuthContext";
import Avatar from "../components/Avatar";

export default function SettingsPage() {
  const { user } = useAuth();
  return (
    <div className="panel panel--narrow">
      <h1>Settings</h1>
      <div className="row"><Avatar name={user?.name} size={56} />
        <div><h4>{user?.name}</h4><p className="task__desc">{user?.email}</p></div>
      </div>
      <dl className="detail__grid">
        <div><dt>Role</dt><dd>{user?.role}</dd></div>
        <div><dt>User ID</dt><dd>{user?.id}</dd></div>
      </dl>
    </div>
  );
}
