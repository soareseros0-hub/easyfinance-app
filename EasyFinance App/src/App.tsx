import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';
import PreparingDashboard from './pages/PreparingDashboard';
import Dashboard from './pages/Dashboard';
import AccountsReports from './pages/AccountsReports';
import AIAssistant from './pages/AIAssistant';
import PRD from './pages/PRD';
import Profile from './pages/Profile';
import Reports from './pages/Reports';
import Transactions from './pages/Transactions';
import Goals from './pages/Goals';
import Features from './pages/Features';
import Pricing from './pages/Pricing';
import Security from './pages/Security';
import Legal from './pages/Legal';
import { useAuth } from './hooks/useAuth';
import { useProfile } from './hooks/useData';

const ProtectedRoute = ({ children, requireOnboarding = true }: { children: React.ReactNode, requireOnboarding?: boolean }) => {
  const { user, loading: authLoading } = useAuth();
  const { profile, loading: profileLoading } = useProfile();

  if (authLoading || profileLoading) return <div className="min-h-screen flex items-center justify-center bg-surface text-primary font-black uppercase tracking-widest animate-pulse">Carregando...</div>;
  if (!user) return <Navigate to="/login" />;
  if (requireOnboarding && profile && !profile.onboarding_completed) return <Navigate to="/onboarding" />;
  
  return <>{children}</>;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/prd" element={<PRD />} />
        <Route path="/features" element={<Features />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/security" element={<Security />} />
        <Route path="/legal/:doc" element={<Legal />} />
        
        {/* Onboarding only requires auth, not finished onboarding */}
        <Route path="/onboarding" element={
          <ProtectedRoute requireOnboarding={false}>
            <Onboarding />
          </ProtectedRoute>
        } />

        <Route path="/preparing" element={
          <ProtectedRoute>
            <PreparingDashboard />
          </ProtectedRoute>
        } />

        {/* Private Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Layout><Dashboard /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/accounts" element={
          <ProtectedRoute>
            <Layout><AccountsReports /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/reports" element={
          <ProtectedRoute>
            <Layout><Reports /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/transactions" element={
          <ProtectedRoute>
            <Layout><Transactions /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/goals" element={
          <ProtectedRoute>
            <Layout><Goals /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute>
            <Layout><Profile /></Layout>
          </ProtectedRoute>
        } />
        <Route path="/ai-assistant" element={
          <ProtectedRoute>
            <Layout><AIAssistant /></Layout>
          </ProtectedRoute>
        } />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
