import GradePolicyForm from '../components/GradePolicyForm';

export default function Dashboard() {
  return (
    <div className="container mt-4">
      <div className="row g-4">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h2 className="card-title">Quick actions</h2>
              <ul className="list-group list-group-flush">
                <li className="list-group-item">Upload marks</li>
                <li className="list-group-item">View analytics</li>
                <li className="list-group-item">Generate reports</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <GradePolicyForm />
        </div>
      </div>
    </div>
  );
}
