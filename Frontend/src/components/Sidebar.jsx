import { NavLink } from "react-router-dom";
import { Home, CheckCircle2, List, Users, Settings, Info } from "lucide-react";
import Logo from "./Logo";
import { useAuth } from "../context/AuthContext";
import { isAdmin } from "../utils/helpers";

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth();
  const links = [
    { to: "/", label: "Dashboard", icon: Home, end: true },
    { to: "/my-tasks", label: "My Tasks", icon: CheckCircle2 },
    ...(isAdmin(user)
      ? [{ to: "/tasks", label: "All Tasks", icon: List }, { to: "/team", label: "Team Members", icon: Users }]
      : []),
    { to: "/settings", label: "Settings", icon: Settings },
  ];

  return (
    <>
      {open && <div className="overlay" onClick={onClose} />}
      <aside className={`sidebar ${open ? "sidebar--open" : ""}`}>
        <Logo />
        <nav>
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={onClose} className="nav-link">
              <Icon size={22} /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="help">
          <Info className="help__icon" size={22} />
          <strong>Need help?</strong>
          <p>Contact your administrator for support.</p>
          <button className="btn btn--outline btn--block">Get Support</button>
        </div>
      </aside>
    </>
  );
}
