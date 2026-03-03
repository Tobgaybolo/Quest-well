/**
 * Admin Dashboard Page
 * Main overview of platform health and metrics
 */

import React from "react";
import {
  Users,
  Briefcase,
  DollarSign,
  Flag,
  UserPlus,
  AlertTriangle,
} from "lucide-react";
import AdminLayout from "@/admin/components/layout/AdminLayout";
import StatCard from "@/admin/components/common/StatCard";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { CHART_COLORS } from "@/admin/utils/adminConstants";

const AdminDashboard: React.FC = () => {
  // Mock data for charts
  const userGrowthData = [
    { month: "Jan", users: 120 },
    { month: "Feb", users: 180 },
    { month: "Mar", users: 250 },
    { month: "Apr", users: 320 },
    { month: "May", users: 450 },
    { month: "Jun", users: 580 },
  ];

  const questActivityData = [
    { name: "Posted", value: 245 },
    { name: "Completed", value: 189 },
  ];

  const categoryData = [
    { name: "Design", value: 450 },
    { name: "Writing", value: 320 },
    { name: "Data Entry", value: 230 },
    { name: "Development", value: 250 },
    { name: "Marketing", value: 180 },
  ];

  const COLORS = [
    CHART_COLORS.primary,
    CHART_COLORS.success,
    CHART_COLORS.warning,
    CHART_COLORS.purple,
    CHART_COLORS.pink,
  ];

  // Recent activity mock data
  const recentActivity = [
    { id: 1, type: "registration", user: "Tenzin Wangmo", time: "5 min ago" },
    {
      id: 2,
      type: "quest",
      user: 'Karma Dorji posted "Design Logo"',
      time: "12 min ago",
    },
    {
      id: 3,
      type: "report",
      user: "Report filed against user #1234",
      time: "25 min ago",
    },
    {
      id: 4,
      type: "payment",
      user: "Payment dispute resolved",
      time: "1 hour ago",
    },
    {
      id: 5,
      type: "ticket",
      user: "New support ticket #5621",
      time: "2 hours ago",
    },
  ];

  return (
    <AdminLayout>
      <div>
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">
            Welcome back! Here's what's happening with QuestWell today.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Users"
            value="2,845"
            icon={Users}
            color="blue"
            trend={{ value: 12, isPositive: true }}
          />
          <StatCard
            title="Active Quests"
            value="156"
            icon={Briefcase}
            color="purple"
          />
          <StatCard
            title="Total Earnings"
            value="$45,230"
            icon={DollarSign}
            color="green"
            trend={{ value: 8, isPositive: true }}
          />
          <StatCard
            title="Pending Reports"
            value="12"
            icon={Flag}
            color="red"
          />
        </div>

        {/* Quick Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <UserPlus className="text-blue-600" size={24} />
              <span className="text-2xl font-bold text-blue-900">24</span>
            </div>
            <p className="text-blue-900 font-semibold">New Signups Today</p>
            <p className="text-blue-600 text-sm mt-1">View all new users →</p>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <AlertTriangle className="text-orange-600" size={24} />
              <span className="text-2xl font-bold text-orange-900">8</span>
            </div>
            <p className="text-orange-900 font-semibold">Flagged Content</p>
            <p className="text-orange-600 text-sm mt-1">Review now →</p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="text-green-600" size={24} />
              <span className="text-2xl font-bold text-green-900">$2,340</span>
            </div>
            <p className="text-green-900 font-semibold">Today's Revenue</p>
            <p className="text-green-600 text-sm mt-1">View transactions →</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* User Growth Chart */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              User Growth
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke={CHART_COLORS.primary}
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Quest Activity Chart */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Quest Activity
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={questActivityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill={CHART_COLORS.success} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Category Distribution */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Quest Categories
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => entry.name}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Recent Activity Feed */}
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Recent Activity
            </h3>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"
                >
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900 font-medium">
                      {activity.user}
                    </p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 text-blue-600 text-sm font-semibold hover:text-blue-700">
              View All Activity →
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
