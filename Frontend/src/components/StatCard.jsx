export default function StatCard({ label, value, icon: Icon, tone, loading }) {
  return (
    <div className="stat">
      <div className={`stat__icon stat__icon--${tone}`}><Icon size={26} /></div>
      <div>
        <span className="stat__label">{label}</span>
        <strong className="stat__value">{loading ? "–" : value}</strong>
      </div>
    </div>
  );
}
