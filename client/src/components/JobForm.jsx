import { useState } from 'react';
import { STATUSES } from '../pages/Dashboard';

const toDate = (d) => (d ? new Date(d).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10));

export default function JobForm({ initial, onSave, onClose }) {
  const [form, setForm] = useState({
    company: initial?.company || '',
    role: initial?.role || '',
    location: initial?.location || '',
    link: initial?.link || '',
    notes: initial?.notes || '',
    status: initial?.status || 'Applied',
    appliedOn: toDate(initial?.appliedOn)
  });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await onSave(form);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save');
      setBusy(false);
    }
  };

  return (
    <div className="modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="card form" onSubmit={submit}>
        <h2>{initial ? 'Edit application' : 'New application'}</h2>
        <input name="company" placeholder="Company" value={form.company} onChange={change} required />
        <input name="role" placeholder="Role" value={form.role} onChange={change} required />
        <input name="location" placeholder="Location" value={form.location} onChange={change} />
        <input name="link" type="url" placeholder="Job link" value={form.link} onChange={change} />
        <div className="row">
          <select name="status" value={form.status} onChange={change}>
            {STATUSES.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <input name="appliedOn" type="date" value={form.appliedOn} onChange={change} />
        </div>
        <textarea name="notes" rows="3" placeholder="Notes" value={form.notes} onChange={change} />
        {error && <div className="error">{error}</div>}
        <div className="row end">
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button className="btn primary" disabled={busy}>{busy ? 'Saving...' : 'Save'}</button>
        </div>
      </form>
    </div>
  );
}
