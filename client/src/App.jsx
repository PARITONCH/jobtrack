import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './AuthContext';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';

function Private({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="center">Loading...</div>;
  return user ? children : <Navigate to="/login" replace />;
}

function Public({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="center">Loading...</div>;
  return user ? <Navigate to="/" replace /> : children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Private><Dashboard /></Private>} />
      <Route path="/login" element={<Public><Auth mode="login" /></Public>} />
      <Route path="/register" element={<Public><Auth mode="register" /></Public>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
