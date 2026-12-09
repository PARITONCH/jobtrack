const items = [
  ['total', 'Total'],
  ['Applied', 'Applied'],
  ['Interview', 'Interview'],
  ['Offer', 'Offer'],
  ['Rejected', 'Rejected']
];

export default function Stats({ stats }) {
  return (
    <div className="stats">
      {items.map(([key, label]) => (
        <div key={key} className={`card stat ${key.toLowerCase()}`}>
          <span className="num">{stats[key]}</span>
          <span className="muted">{label}</span>
        </div>
      ))}
    </div>
  );
}
