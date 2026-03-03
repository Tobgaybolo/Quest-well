/**
 * Admin Layout Wrapper
 * Wraps admin pages with sidebar and header
 */

import React from "react";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar />
      <AdminHeader />

      {/* Main content area */}
      <main className="ml-64 mt-16 p-8">{children}</main>
    </div>
  );
};

export default AdminLayout;
