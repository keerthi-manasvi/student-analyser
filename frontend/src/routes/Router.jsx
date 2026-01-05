import { Routes, Route, Navigate, Link } from 'react-router-dom';
import Login from './Login';
import Dashboard from './Dashboard';
import UploadMarks from './UploadMarks';
import Analytics from './Analytics';
import Results from './Results';
import Reports from './Reports';
import Notifications from './Notifications.jsx';
import { ProtectedRoute } from '../components/ProtectedRoute';

export function Router() {
  return (
    <>
      <nav className="navbar navbar-expand bg-white border-bottom mb-3">
        <div className="container">
          <Link to="/" className="navbar-brand fw-semibold">Result Analyser</Link>
          <ul className="navbar-nav">
            <li className="nav-item"><Link to="/dashboard" className="nav-link">Dashboard</Link></li>
            <li className="nav-item"><Link to="/upload" className="nav-link">Upload</Link></li>
            <li className="nav-item"><Link to="/analytics" className="nav-link">Analytics</Link></li>
            <li className="nav-item"><Link to="/results" className="nav-link">Results</Link></li>
            <li className="nav-item"><Link to="/reports" className="nav-link">Reports</Link></li>
            <li className="nav-item"><Link to="/notifications" className="nav-link">Notifications</Link></li>
          </ul>
        </div>
      </nav>
      <div className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={
            <ProtectedRoute roles={['ADMIN','FACULTY','STUDENT']}>
              <Dashboard />
            </ProtectedRoute>} />
          <Route path="/upload" element={
            <ProtectedRoute roles={['FACULTY','ADMIN']}>
              <UploadMarks />
            </ProtectedRoute>} />
          <Route path="/analytics" element={
            <ProtectedRoute roles={['ADMIN','FACULTY','STUDENT']}>
              <Analytics />
            </ProtectedRoute>} />
          <Route path="/results" element={
            <ProtectedRoute roles={['ADMIN','FACULTY','STUDENT']}>
              <Results />
            </ProtectedRoute>} />
          <Route path="/reports" element={
            <ProtectedRoute roles={['ADMIN','FACULTY']}>
              <Reports />
            </ProtectedRoute>} />
          <Route path="/notifications" element={
            <ProtectedRoute roles={['ADMIN','FACULTY','STUDENT']}>
              <Notifications />
            </ProtectedRoute>} />
          <Route path="*" element={<div>404</div>} />
        </Routes>
      </div>
    </>
  );
}
