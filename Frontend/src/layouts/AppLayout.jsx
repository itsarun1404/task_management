import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

export default function AppLayout() {
  const [navOpen, setNavOpen] = useState(false);
  return (
    <div className="layout">
      <Sidebar open={navOpen} onClose={() => setNavOpen(false)} />
      <div className="layout__main">
        <Topbar onMenu={() => setNavOpen(true)} />
        <main className="content"><Outlet /></main>
      </div>
    </div>
  );
}
