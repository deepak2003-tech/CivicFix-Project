import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from 'react-router-dom';

import Home from './Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ReportComplaint from './pages/ReportComplaint.jsx';
import Notifications from './pages/Notifications.jsx';
import ComplaintDetails from './pages/ComplaintDetails.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';

import ProtectedRoute from './components/ProtectedRoute.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Pages */}
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        {/* Citizen Pages */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/report" element={<ReportComplaint />} />

          <Route path="/notifications" element={<Notifications />} />

          <Route
            path="/complaints/:id"
            element={<ComplaintDetails />}
          />
        </Route>

        {/* Admin Pages */}
        <Route element={<ProtectedRoute adminOnly />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>

        {/* Unknown Routes */}
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
