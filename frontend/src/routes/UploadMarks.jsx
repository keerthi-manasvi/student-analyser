import { useState } from 'react';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import { api } from '../lib/api';
import Table from '../components/Table';

export default function UploadMarks() {
  const [rows, setRows] = useState([]);
  const [errors, setErrors] = useState([]);
  const [course, setCourse] = useState('');
  const [semester, setSemester] = useState(1);

  function validate(data) {
    const errs = [];
    const cleaned = data.filter(Boolean).map((r, i) => {
      const max = Number(r.maxMarks || 100);
      const marks = Number(r.obtainedMarks);
      if (isNaN(marks)) errs.push(`Row ${i+1}: obtainedMarks invalid`);
      if (marks > max) errs.push(`Row ${i+1}: marks exceed max (${marks} > ${max})`);
      return { ...r, maxMarks: max, obtainedMarks: marks, courseCode: r.courseCode, rollNo: r.rollNo, component: r.component || 'TOTAL' };
    });
    setRows(cleaned);
    setErrors(errs);
  }

  async function handleFile(file) {
    const ext = file.name.split('.').pop().toLowerCase();
    if (ext === 'csv') {
      Papa.parse(file, { header: true, complete: (res) => validate(res.data) });
    } else if (ext === 'xlsx' || ext === 'xls') {
      const reader = new FileReader();
      reader.onload = e => {
        const wb = XLSX.read(e.target.result, { type: 'binary' });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const data = XLSX.utils.sheet_to_json(ws);
        validate(data);
      };
      reader.readAsBinaryString(file);
    } else if (ext === 'pdf') {
      const fd = new FormData();
      fd.append('file', file);
      const { data } = await api.post('/marks/parse-pdf', fd);
      validate(data.rows);
    } else setErrors(['Unsupported file format']);
  }

  async function commit() {
    const payload = { semester, courseCode: course, rows };
    await api.post('/marks/upload', payload);
    alert('Uploaded and computed results.');
  }

  return (
    <div className="container mt-4">
      <h1 className="mb-4">Upload Marks</h1>
      <div className="row mb-3">
        <div className="col">
          <input placeholder="Course code" value={course} onChange={e=>setCourse(e.target.value)} className="form-control" />
        </div>
        <div className="col">
          <input placeholder="Semester" type="number" value={semester} onChange={e=>setSemester(Number(e.target.value))} className="form-control" />
        </div>
      </div>
      <input type="file" className="form-control mb-3" accept=".csv,.xlsx,.xls,.pdf" onChange={(e)=> e.target.files && handleFile(e.target.files[0])} />
      {errors.length > 0 && <div className="alert alert-danger">{errors.map(e => <div key={e}>{e}</div>)}</div>}
      <Table rows={rows} />
      {rows.length > 0 && <button onClick={commit} className="btn btn-success mt-3">Commit</button>}
    </div>
  );
}
