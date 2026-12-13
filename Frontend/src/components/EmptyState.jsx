import { Inbox } from "lucide-react";

export default function EmptyState({ title = "No tasks found", text = "Try changing your search or filters." }) {
  return (
    <div className="state">
      <Inbox size={32} />
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
