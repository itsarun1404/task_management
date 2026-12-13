import { useCallback, useEffect, useState } from "react";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import Avatar from "../components/Avatar";
import { getUsersApi } from "../api/userApi";
import { getErrorMessage } from "../utils/helpers";

export default function TeamMembersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try { setUsers(await getUsersApi()); }
    catch (err) { setError(getErrorMessage(err)); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  return (
    <>
      <div className="page-head"><div><h1>Team Members</h1><p>People you can assign tasks to</p></div></div>
      {loading ? <Loader /> : error ? <ErrorState message={error} onRetry={load} /> :
        users.length === 0 ? <EmptyState title="No team members" text="No users were returned by the server." /> : (
          <div className="grid">
            {users.map((u) => (
              <div className="task row" key={u.id}>
                <Avatar name={u.name} size={44} />
                <div><h4>{u.name}</h4><p className="task__desc">{u.email}</p></div>
              </div>
            ))}
          </div>
        )}
    </>
  );
}
