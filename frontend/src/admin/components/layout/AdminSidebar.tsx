/**
 * Admin Sidebar Navigation
 */

import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Flag,
  DollarSign,
  BarChart3,
  MessageSquare,
  Settings,
  LogOut,
} from "lucide-react";
import { ADMIN_ROUTES } from "@/admin/utils/adminConstants";

interface NavItem {
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  path: string;
  badge?: number;
}

const AdminSidebar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems: NavItem[] = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      path: ADMIN_ROUTES.ADMIN_DASHBOARD,
    },
    {
      label: "User Management",
      icon: Users,
      path: ADMIN_ROUTES.USER_MANAGEMENT,
    },
    {
      label: "Quest Management",
      icon: Briefcase,
      path: ADMIN_ROUTES.QUEST_MANAGEMENT,
    },
    {
      label: "Reports",
      icon: Flag,
      path: ADMIN_ROUTES.REPORTS,
      badge: 12,
    },
    {
      label: "Payments",
      icon: DollarSign,
      path: ADMIN_ROUTES.PAYMENTS,
    },
    {
      label: "Analytics",
      icon: BarChart3,
      path: ADMIN_ROUTES.ANALYTICS,
    },
    {
      label: "Support Tickets",
      icon: MessageSquare,
      path: ADMIN_ROUTES.SUPPORT_TICKETS,
      badge: 5,
    },
    {
      label: "Settings",
      icon: Settings,
      path: ADMIN_ROUTES.SETTINGS,
    },
  ];

  const handleLogout = () => {
    // Clear admin session
    navigate("/admin/login");
  };

  return (
    <div className="w-64 bg-slate-900 text-white h-screen flex flex-col fixed left-0 top-0">
      {/* Logo */}
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-lg font-bold">Q</span>
          </div>
          <div>
            <h1 className="text-lg font-bold">QuestWell</h1>
            <p className="text-xs text-slate-400">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <li key={item.path}>
                <button
                  onClick={() => navigate(item.path)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <Icon size={20} />
                  <span className="flex-1 text-left font-medium">
                    {item.label}
                  </span>
                  {item.badge && (
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-red-600 hover:text-white transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
