import { STATUSES } from '../pages/Dashboard';

export default function JobCard({ job, onEdit, onDelete, onMove }) {
  return (
    <div className="card job">
      <div className="job-head">
        <div>
          <h3>{job.role}</h3>
          <div className="muted">{job.company}{job.location && ` · ${job.location}`}</div>
        </div>
        <span className={`badge ${job.status.toLowerCase()}`}>{job.status}</span>
      </div>
      {job.notes && <p className="notes">{job.notes}</p>}
      <div className="muted small">Applied {new Date(job.appliedOn).toLocaleDateString()}</div>
      <div className="job-foot">
        <select value={job.status} onChange={(e) => onMove(e.target.value)}>
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <div className="row">
          {job.link && (
            <a className="btn small" href={job.link} target="_blank" rel="noreferrer">Open</a>
          )}
          <button className="btn small" onClick={onEdit}>Edit</button>
          <button className="btn small danger" onClick={onDelete}>Delete</button>
        </div>
      </div>
    </div>
  );
}
