/**
 * Main App Component
 * Sets up routing and context providers
 */

import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { QuestProvider } from "@/context/QuestContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ROUTES } from "@/utils/constants";

// User Pages
import Landing from "@/pages/Landing";
import SignupChoice from "@/pages/SignupChoice";
import Signup from "@/pages/Signup";
import Login from "@/pages/Login";
import BrowseQuests from "@/pages/BrowseQuests";
import QuestDetail from "@/pages/QuestDetail";
import CreateQuest from "@/pages/CreateQuest";
import EditQuest from "@/pages/EditQuest";
import AIChat from "@/pages/AIChat";
import Dashboard from "@/pages/Dashboard";
import MyApplications from "@/pages/MyApplications";
import MyQuests from "@/pages/MyQuests";
import Applications from "@/pages/Applications";
import Profile from "@/pages/Profile";
import Settings from "@/pages/Settings";

// Admin Pages
import AdminLogin from "@/admin/pages/AdminLogin";
import AdminDashboard from "@/admin/pages/AdminDashboard";
import UserManagement from "@/admin/pages/UserManagement";
import QuestManagement from "@/admin/pages/QuestManagement";
import ReportsModeration from "@/admin/pages/ReportsModeration";
import PaymentsTransactions from "@/admin/pages/PaymentsTransactions";
import AnalyticsInsights from "@/admin/pages/AnalyticsInsights";
import PlatformSettings from "@/admin/pages/PlatformSettings";
import SupportTickets from "@/admin/pages/SupportTickets";
import { ADMIN_ROUTES } from "@/admin/utils/adminConstants";

/**
 * Protected Route wrapper
 * Redirects to login if user is not authenticated
 */
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return <>{children}</>;
};

/**
 * Layout wrapper with Header and Footer
 */
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

/**
 * App Routes Component
 */
const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Admin Routes - No Header/Footer */}
      <Route path={ADMIN_ROUTES.ADMIN_LOGIN} element={<AdminLogin />} />
      <Route path={ADMIN_ROUTES.ADMIN_DASHBOARD} element={<AdminDashboard />} />
      <Route path={ADMIN_ROUTES.USER_MANAGEMENT} element={<UserManagement />} />
      <Route
        path={ADMIN_ROUTES.QUEST_MANAGEMENT}
        element={<QuestManagement />}
      />
      <Route path={ADMIN_ROUTES.REPORTS} element={<ReportsModeration />} />
      <Route path={ADMIN_ROUTES.PAYMENTS} element={<PaymentsTransactions />} />
      <Route path={ADMIN_ROUTES.ANALYTICS} element={<AnalyticsInsights />} />
      <Route path={ADMIN_ROUTES.SETTINGS} element={<PlatformSettings />} />
      <Route path={ADMIN_ROUTES.SUPPORT_TICKETS} element={<SupportTickets />} />

      {/* Public Routes */}
      <Route path={ROUTES.HOME} element={<Landing />} />
      <Route
        path={ROUTES.SIGNUP_CHOICE}
        element={
          <Layout>
            <SignupChoice />
          </Layout>
        }
      />
      <Route
        path={ROUTES.SIGNUP}
        element={
          <Layout>
            <Signup />
          </Layout>
        }
      />
      <Route
        path={ROUTES.LOGIN}
        element={
          <Layout>
            <Login />
          </Layout>
        }
      />

      {/* Protected Routes */}
      <Route
        path={ROUTES.BROWSE_QUESTS}
        element={
          <Layout>
            <ProtectedRoute>
              <BrowseQuests />
            </ProtectedRoute>
          </Layout>
        }
      />
      <Route
        path={ROUTES.QUEST_DETAIL}
        element={
          <Layout>
            <ProtectedRoute>
              <QuestDetail />
            </ProtectedRoute>
          </Layout>
        }
      />
      <Route
        path={ROUTES.CREATE_QUEST}
        element={
          <Layout>
            <ProtectedRoute>
              <CreateQuest />
            </ProtectedRoute>
          </Layout>
        }
      />
      <Route
        path={ROUTES.EDIT_QUEST}
        element={
          <Layout>
            <ProtectedRoute>
              <EditQuest />
            </ProtectedRoute>
          </Layout>
        }
      />
      <Route
        path={ROUTES.AI_CHAT}
        element={
          <Layout>
            <ProtectedRoute>
              <AIChat />
            </ProtectedRoute>
          </Layout>
        }
      />
      <Route
        path={ROUTES.DASHBOARD}
        element={
          <Layout>
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          </Layout>
        }
      />
      <Route
        path={ROUTES.MY_APPLICATIONS}
        element={
          <Layout>
            <ProtectedRoute>
              <MyApplications />
            </ProtectedRoute>
          </Layout>
        }
      />
      <Route
        path={ROUTES.MY_QUESTS}
        element={
          <Layout>
            <ProtectedRoute>
              <MyQuests />
            </ProtectedRoute>
          </Layout>
        }
      />
      <Route
        path={ROUTES.APPLICATIONS}
        element={
          <Layout>
            <ProtectedRoute>
              <Applications />
            </ProtectedRoute>
          </Layout>
        }
      />
      <Route
        path={ROUTES.MY_PROFILE}
        element={
          <Layout>
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          </Layout>
        }
      />
      <Route
        path={ROUTES.PROFILE}
        element={
          <Layout>
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          </Layout>
        }
      />
      <Route
        path={ROUTES.SETTINGS}
        element={
          <Layout>
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          </Layout>
        }
      />

      {/* Catch-all redirect */}
      <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
    </Routes>
  );
};

/**
 * Main App Component
 */
const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <QuestProvider>
          <AppRoutes />
        </QuestProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
