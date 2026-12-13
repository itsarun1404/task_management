import { Search, ChevronDown, RefreshCw } from "lucide-react";
import { STATUSES, PRIORITIES, SORT_OPTIONS } from "../utils/constants";

export default function TaskFilters({ filters, onChange, onRefresh }) {
  const set = (key) => (e) => onChange({ ...filters, [key]: e.target.value });

  return (
    <div className="filters">
      <label className="filters__search">
        <Search size={18} />
        <input placeholder="Search tasks by title..." value={filters.search} onChange={set("search")} />
      </label>

      <div className="select">
        <select value={filters.status} onChange={set("status")}>
          <option value="">All Statuses</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <ChevronDown size={16} />
      </div>

      <div className="select">
        <select value={filters.priority} onChange={set("priority")}>
          <option value="">All Priorities</option>
          {PRIORITIES.map((p) => <option key={p}>{p}</option>)}
        </select>
        <ChevronDown size={16} />
      </div>

      <div className="select">
        <select value={filters.sortBy} onChange={set("sortBy")}>
          {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>Sort by: {o.label}</option>)}
        </select>
        <ChevronDown size={16} />
      </div>

      <button className="btn btn--outline btn--icon" onClick={onRefresh} title="Refresh">
        <RefreshCw size={18} />
      </button>
    </div>
  );
}
