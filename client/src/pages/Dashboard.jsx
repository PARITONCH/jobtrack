import { useCallback, useEffect, useState } from 'react';
import api from '../api';
import { useAuth } from '../AuthContext';
import Stats from '../components/Stats';
import JobForm from '../components/JobForm';
import JobCard from '../components/JobCard';

export const STATUSES = ['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected'];

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState(null);
  const [status, setStatus] = useState('All');
  const [q, setQ] = useState('');
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const [j, s] = await Promise.all([
      api.get('/jobs', { params: { status, q } }),
      api.get('/jobs/stats')
    ]);
    setJobs(j.data);
    setStats(s.data);
    setLoading(false);
  }, [status, q]);

  useEffect(() => {
    const t = setTimeout(load, 250);
    return () => clearTimeout(t);
  }, [load]);

  const save = async (data) => {
    if (editing) await api.put(`/jobs/${editing._id}`, data);
    else await api.post('/jobs', data);
    setShowForm(false);
    setEditing(null);
    load();
  };

  const remove = async (id) => {
    if (!window.confirm('Delete this application?')) return;
    await api.delete(`/jobs/${id}`);
    load();
  };

  const move = async (job, next) => {
    await api.put(`/jobs/${job._id}`, { status: next });
    load();
  };

  return (
    <div className="container">
      <header className="top">
        <div>
          <h1>JobTrack</h1>
          <span className="muted">Hi, {user.name}</span>
        </div>
        <div className="row">
          <button
            className="btn primary"
            onClick={() => {
              setEditing(null);
              setShowForm(true);
            }}
          >
            + Add job
          </button>
          <button className="btn" onClick={logout}>Logout</button>
        </div>
      </header>

      {stats && <Stats stats={stats} />}

      <div className="toolbar">
        <input
          placeholder="Search company, role, location..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <div className="chips">
          {['All', ...STATUSES].map((s) => (
            <button key={s} className={`chip ${status === s ? 'active' : ''}`} onClick={() => setStatus(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="center">Loading...</div>
      ) : jobs.length === 0 ? (
        <div className="empty card">No applications found. Add your first one.</div>
      ) : (
        <div className="grid">
          {jobs.map((job) => (
            <JobCard
              key={job._id}
              job={job}
              onEdit={() => {
                setEditing(job);
                setShowForm(true);
              }}
              onDelete={() => remove(job._id)}
              onMove={(s) => move(job, s)}
            />
          ))}
        </div>
      )}

      {showForm && (
        <JobForm
          initial={editing}
          onSave={save}
          onClose={() => {
            setShowForm(false);
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}
