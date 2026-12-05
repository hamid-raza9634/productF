export default function StatCard({ label, value, note, icon: Icon, accent = "blue", compact = false }) {
  return (
    <article className={`stat-card stat-${accent}`}>
      <div className="stat-top"><span>{label}</span><div className="stat-icon"><Icon size={18} /></div></div>
      <div className={`stat-value ${compact ? "stat-value-compact" : ""}`}>{value}</div>
      <div className="stat-note"><span className="stat-note-dot" />{note}</div>
    </article>
  );
}
