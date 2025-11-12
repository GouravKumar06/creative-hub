import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { ClientDashboard } from './pages/ClientDashboard';
import { DesignerDashboard } from './pages/DesignerDashboard';
import { DeveloperDashboard } from './pages/DeveloperDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { Toaster } from './components/ui/toaster';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/client/*" element={<ClientDashboard />} />
          <Route path="/designer/*" element={<DesignerDashboard />} />
          <Route path="/developer/*" element={<DeveloperDashboard />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster />
      </div>
    </Router>
  );
}

export default App;
