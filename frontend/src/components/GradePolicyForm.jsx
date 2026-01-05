import { useState } from 'react';
import { api } from '../lib/api';

export default function GradePolicyForm() {
  const [scheme, setScheme] = useState('ABSOLUTE');
  const [bands, setBands] = useState([
    { grade: 'O', min: 90, max: 100, gp: 10 },
    { grade: 'A+', min: 80, max: 89, gp: 9 },
    { grade: 'A', min: 70, max: 79, gp: 8 },
    { grade: 'B', min: 60, max: 69, gp: 7 },
    { grade: 'C', min: 50, max: 59, gp: 6 },
    { grade: 'D', min: 40, max: 49, gp: 5 },
    { grade: 'F', min: 0, max: 39, gp: 0 }
  ]);
  const [saving, setSaving] = useState(false);

  function updateBand(idx, key, value) {
    const next = [...bands];
    next[idx][key] = key === 'grade' ? value : Number(value);
    setBands(next);
  }

  async function save() {
    setSaving(true);
    try {
      await api.post('/grade-policy', { scheme, config: { bands } });
      alert('Saved');
    } finally { setSaving(false); }
  }

  return (
    <div className="card">
      <div className="card-body">
        <h2 className="card-title mb-3">Grade policy</h2>
        <div className="mb-3">
          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" checked={scheme==='ABSOLUTE'} onChange={()=>setScheme('ABSOLUTE')} />
            <label className="form-check-label">Absolute</label>
          </div>
          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" checked={scheme==='RELATIVE'} onChange={()=>setScheme('RELATIVE')} />
            <label className="form-check-label">Relative</label>
          </div>
        </div>
        {scheme==='ABSOLUTE' && (
          <div className="vstack gap-2">
            {bands.map((b, i) => (
              <div key={i} className="row g-2">
                <div className="col">
                  <input className="form-control" value={b.grade} onChange={e=>updateBand(i,'grade',e.target.value)} />
                </div>
                <div className="col">
                  <input className="form-control" type="number" value={b.min} onChange={e=>updateBand(i,'min',e.target.value)} />
                </div>
                <div className="col">
                  <input className="form-control" type="number" value={b.max} onChange={e=>updateBand(i,'max',e.target.value)} />
                </div>
                <div className="col">
                  <input className="form-control" type="number" value={b.gp} onChange={e=>updateBand(i,'gp',e.target.value)} />
                </div>
              </div>
            ))}
          </div>
        )}
        <button onClick={save} disabled={saving} className="btn btn-primary mt-3">
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>
    </div>
  );
}
