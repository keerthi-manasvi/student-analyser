import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

export default function Analytics() {
  const { data: classStats } = useQuery({
    queryKey: ['class-stats'],
    queryFn: async () => (await api.get('/analytics/class')).data
  });
  const { data: studentTrend } = useQuery({
    queryKey: ['student-trend'],
    queryFn: async () => (await api.get('/analytics/student-trend')).data
  });

  const colors = ['#0d6efd','#198754','#ffc107','#dc3545'];

  return (
    <div className="container mt-4">
      <div className="row g-4">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h2 className="card-title">Class averages</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={classStats?.courses ?? []}>
                  <XAxis dataKey="courseCode" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="average" fill="#0d6efd" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h2 className="card-title">Pass/Fail</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={classStats?.passFail ?? []} dataKey="value" nameKey="label" outerRadius={120}>
                    {(classStats?.passFail ?? []).map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="col-12">
          <div className="card">
            <div className="card-body">
              <h2 className="card-title">Student trend</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={studentTrend?.semesters ?? []}>
                  <XAxis dataKey="semester" />
                  <YAxis domain={[0, 10]} />
                  <Tooltip />
                  <Line type="monotone" dataKey="sgpa" stroke="#0d6efd" />
                  <Line type="monotone" dataKey="cgpa" stroke="#198754" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
