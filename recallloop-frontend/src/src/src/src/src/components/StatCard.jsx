export default function StatCard({ label, value, highlight }) {
  return (
    <div className="stat-card">
      <div className="stat-label">{label}</div>
      <div className="stat-num" style={{ color: highlight ? "var(--ink)" : undefined }}>
        {value}
      </div>
    </div>
  );
}