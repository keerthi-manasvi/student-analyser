export default function Table({ rows }) {
  if (!rows || rows.length === 0) return <div className="alert alert-secondary">No data</div>;
  const headers = Object.keys(rows[0]);
  return (
    <div className="table-responsive">
      <table className="table table-sm">
        <thead>
          <tr>
            {headers.map((h) => <th key={h}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {headers.map((h) => <td key={h}>{String(r[h])}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
