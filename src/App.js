import './App.css';
import Home from './components/Home';
import { Signup } from './components/Signup';
import ComplaintRegister from './components/ComplaintRegister';
import ComplaintStatus from './components/ComplaintStatus';
import Login from './components/Login';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import AdminDashboard from './components/AdminDashboard';
import Heatmap from './components/Heatmap';
import SpeedLimits from './components/SpeedLimits';
import RoadSafetyRules from './components/RoadSafetyRules';
import AwarenessVideos from './components/AwarenessVideos';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route path="/complaint" element={<ProtectedRoute><ComplaintRegister /></ProtectedRoute>} />
        <Route path="/status" element={<ProtectedRoute><ComplaintStatus /></ProtectedRoute>} />
        <Route path="/speed-limits" element={<ProtectedRoute><SpeedLimits /></ProtectedRoute>} />
        <Route path="/road-safety-rules" element={<ProtectedRoute><RoadSafetyRules /></ProtectedRoute>} />
        <Route path="/awareness-videos" element={<ProtectedRoute><AwarenessVideos /></ProtectedRoute>} />
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
        <Route
          path="/heatmap"
          element={
            <AdminRoute>
              <Heatmap />
            </AdminRoute>
          }
        />
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
