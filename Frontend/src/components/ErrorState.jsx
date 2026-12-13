import { AlertTriangle } from "lucide-react";

export default function ErrorState({ message, onRetry }) {
  return (
    <div className="state state--error">
      <AlertTriangle size={32} />
      <h3>Couldn't load data</h3>
      <p>{message}</p>
      {onRetry && <button className="btn btn--outline" onClick={onRetry}>Try again</button>}
    </div>
  );
}
