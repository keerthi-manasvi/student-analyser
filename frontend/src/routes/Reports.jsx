import { useState } from 'react';
import { api } from '../lib/api';

export default function Reports() {
  const [semester, setSemester] = useState(1);

  async function genPDF() {
    const res = await api.get(`/reports/pdf?semester=${semester}`, { responseType: 'blob' });
    const url = URL.createObjectURL(res.data);
    const a = document.createElement('a');
    a.href = url;
    a.download = `report-card-sem-${semester}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function genExcel() {
    const res = await api.get(`/reports/excel?semester=${semester}`, { responseType: 'blob' });
    const url = URL.createObjectURL(res.data);
    const a = document.createElement('a');
    a.href = url;
    a.download = `merit-list-sem-${semester}.xlsx`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="container mt-4">
      <h1>Reports</h1>
      <div className="row g-3 mt-2">
        <div className="col-md-3">
          <input type="number" value={semester} onChange={(e)=>setSemester(Number(e.target.value))} className="form-control" />
        </div>
        <div className="col-md-9 d-flex gap-2">
          <button onClick={genPDF} className="btn btn-primary">PDF report cards</button>
          <button onClick={genExcel} className="btn btn-success">Excel merit list</button>
        </div>
      </div>
    </div>
  );
}
