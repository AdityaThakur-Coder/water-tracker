export default function UsageList({ usage }) {
  if (!usage.length) return <p>No usage recorded yet.</p>;

  return (
    <div className="card">
      <h3>Water Usage Log</h3>
      <ul>
        {usage.map((u) => (
          <li key={u.id}>
            {u.activity} → {u.liters} L
          </li>
        ))}
      </ul>
    </div>
  );
}
