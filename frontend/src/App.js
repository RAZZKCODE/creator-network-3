import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider } from './contexts/UserContext';
import { Toaster } from './components/ui/sonner';

// Auth Pages
import Login from './pages/Login';
import Signup from './pages/Signup';

// Creator Pages
import Dashboard from './pages/Dashboard';
import Explore from './pages/Explore';
import Campaigns from './pages/Campaigns';
import CampaignDetails from './pages/CampaignDetails';
import CampaignOverview from './pages/CampaignOverview';
import Wallet from './pages/Wallet';
import Accounts from './pages/Accounts';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminUsers from './pages/admin/Users';
import AdminCampaigns from './pages/admin/Campaigns';
import AdminSubmissions from './pages/admin/Submissions';
import AdminPayouts from './pages/admin/Payouts';
import AdminAnalytics from './pages/admin/Analytics';
import AdminSupport from './pages/admin/Support';
import AdminSettings from './pages/admin/Settings';

// Route Guards
import PrivateRoute from './utils/PrivateRoute';
import AdminPrivateRoute from './utils/AdminPrivateRoute';

// Layouts
import Layout from './components/Layout';
import AdminLayout from './components/admin/ALayout';

function App() {
  return (
    <UserProvider>
      <Router>
        <div className="min-h-screen bg-background">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            
            {/* Creator Routes */}
            <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="explore" element={<Explore />} />
              <Route path="campaigns" element={<Campaigns />} />
              <Route path="campaigns/:id" element={<CampaignDetails />} />
              <Route path="campaigns/:id/overview" element={<CampaignOverview />} />
              <Route path="wallet" element={<Wallet />} />
              <Route path="accounts" element={<Accounts />} />
              <Route path="profile" element={<Profile />} />
              <Route path="settings" element={<Settings />} />
            </Route>
            
            {/* Admin Routes */}
            <Route path="/admin" element={<AdminPrivateRoute><AdminLayout /></AdminPrivateRoute>}>
              <Route index element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="users" element={<AdminUsers />} />
              <Route path="campaigns" element={<AdminCampaigns />} />
              <Route path="submissions" element={<AdminSubmissions />} />
              <Route path="payouts" element={<AdminPayouts />} />
              <Route path="analytics" element={<AdminAnalytics />} />
              <Route path="support" element={<AdminSupport />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>
            
            {/* Fallback */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
          <Toaster position="top-right" richColors />
        </div>
      </Router>
    </UserProvider>
  );
}

export default App;