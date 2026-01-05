import { useAuth } from '../store/useAuth';
import { Navigate } from 'react-router-dom';

export function ProtectedRoute({ roles, children }) {
  const { token, role } = useAuth();
  if (!token) return <Navigate to="/login" replace />;
  if (roles && role && !roles.includes(role)) return <Navigate to="/login" replace />;
  return children;
}
