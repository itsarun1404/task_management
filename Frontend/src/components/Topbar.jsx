import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Bell, ChevronDown, ChevronRight, Menu, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { initials } from "../utils/helpers";

const TITLES = { "/": "Task Management", "/my-tasks": "My Tasks", "/tasks": "All Tasks", "/team": "Team Members", "/settings": "Settings" };

export default function Topbar({ onMenu }) {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const title = TITLES[pathname] || "Task Details";

  return (
    <header className="topbar">
      {/* <button className="icon-btn topbar__burger" onClick={onMenu}><Menu size={22} /></button> */}
      <div className="crumbs">
        {/* <Link to="/">Home</Link> */}
         {/* <ChevronRight size={16} /> */}
          <h4><strong>{title}</strong></h4>
      </div>
      <div className="topbar__right">
        {/* <span className="bell"><Bell size={22} /><i /></span> */}
        <div className="profile" ref={ref}>
          <button className="profile__btn" onClick={() => setOpen((o) => !o)}>
            <span className="profile__avatar">{initials(user?.name)}</span>
            <ChevronDown size={16} />
          </button>
          {open && (
            <div className="menu__list profile__menu">
              <div className="profile__info"><strong>{user?.name}</strong><small>{user?.email}</small><small>{user?.role}</small></div>
              <li onClick={() => { logout(); navigate("/login"); }}><LogOut size={15} /> Logout</li>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
