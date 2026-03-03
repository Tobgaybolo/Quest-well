/**
 * Analytics & Insights Page
 * Deep dive into platform metrics and trends
 */

import React, { useState } from "react";
import { Users, Briefcase, DollarSign, MessageCircle } from "lucide-react";
import AdminLayout from "@/admin/components/layout/AdminLayout";
import StatCard from "@/admin/components/common/StatCard";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { CHART_COLORS, DATE_RANGE_PRESETS } from "@/admin/utils/adminConstants";

const AnalyticsInsights: React.FC = () => {
  const [timeRange, setTimeRange] = useState("month");

  // Mock analytics data
  const userGrowthData = [
    { date: "Week 1", newUsers: 45, activeUsers: 320 },
    { date: "Week 2", newUsers: 58, activeUsers: 380 },
    { date: "Week 3", newUsers: 72, activeUsers: 450 },
    { date: "Week 4", newUsers: 89, activeUsers: 540 },
  ];

  const questData = [
    { category: "Design", posted: 85, completed: 72 },
    { category: "Writing", posted: 65, completed: 58 },
    { category: "Development", posted: 45, completed: 38 },
    { category: "Data Entry", posted: 40, completed: 35 },
    { category: "Marketing", posted: 30, completed: 25 },
  ];

  const revenueData = [
    { month: "Jan", revenue: 3200 },
    { month: "Feb", revenue: 4100 },
    { month: "Mar", revenue: 5200 },
    { month: "Apr", revenue: 6800 },
    { month: "May", revenue: 8500 },
    { month: "Jun", revenue: 9200 },
  ];

  return (
    <AdminLayout>
      <div>
        {/* Page Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Analytics & Insights
            </h1>
            <p className="text-gray-600">
              Deep dive into platform metrics and trends
            </p>
          </div>

          {/* Time Range Selector */}
          <div>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {DATE_RANGE_PRESETS.map((preset) => (
                <option key={preset.value} value={preset.value}>
                  {preset.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Users"
            value="2,845"
            icon={Users}
            color="blue"
            trend={{ value: 15, isPositive: true }}
          />
          <StatCard
            title="Quests Posted"
            value="245"
            icon={Briefcase}
            color="purple"
            trend={{ value: 8, isPositive: true }}
          />
          <StatCard
            title="Transaction Volume"
            value="$45,230"
            icon={DollarSign}
            color="green"
            trend={{ value: 12, isPositive: true }}
          />
          <StatCard
            title="AI Chat Sessions"
            value="1,234"
            icon={MessageCircle}
            color="orange"
            trend={{ value: 22, isPositive: true }}
          />
        </div>

        {/* User Analytics */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            User Analytics
          </h3>

          <div className="grid grid-cols-3 gap-6 mb-6">
            <div>
              <p className="text-sm text-gray-600 mb-1">New Registrations</p>
              <p className="text-2xl font-bold text-gray-900">264</p>
              <p className="text-sm text-green-600">↑ 15% from last month</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Active Users (MAU)</p>
              <p className="text-2xl font-bold text-gray-900">2,180</p>
              <p className="text-sm text-green-600">↑ 8% from last month</p>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">Retention Rate</p>
              <p className="text-2xl font-bold text-gray-900">76%</p>
              <p className="text-sm text-red-600">↓ 2% from last month</p>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={userGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" stroke="#666" />
              <YAxis stroke="#666" />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="newUsers"
                stroke={CHART_COLORS.primary}
                strokeWidth={2}
                name="New Users"
              />
              <Line
                type="monotone"
                dataKey="activeUsers"
                stroke={CHART_COLORS.success}
                strokeWidth={2}
                name="Active Users"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Quest Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              Quest Activity by Category
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={questData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="category" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="posted"
                  fill={CHART_COLORS.purple}
                  name="Posted"
                />
                <Bar
                  dataKey="completed"
                  fill={CHART_COLORS.success}
                  name="Completed"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h3 className="text-xl font-bold text-gray-900 mb-6">
              Revenue Trend
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" stroke="#666" />
                <YAxis stroke="#666" />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke={CHART_COLORS.success}
                  strokeWidth={3}
                  name="Revenue ($)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Engagement Metrics */}
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            Engagement Metrics
          </h3>

          <div className="grid grid-cols-4 gap-6">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-900 text-sm font-semibold mb-2">
                Avg Session Duration
              </p>
              <p className="text-2xl font-bold text-blue-600">8.5 min</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-900 text-sm font-semibold mb-2">
                Pages per Session
              </p>
              <p className="text-2xl font-bold text-green-600">5.2</p>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <p className="text-purple-900 text-sm font-semibold mb-2">
                Bounce Rate
              </p>
              <p className="text-2xl font-bold text-purple-600">32%</p>
            </div>
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <p className="text-orange-900 text-sm font-semibold mb-2">
                AI Chat Usage
              </p>
              <p className="text-2xl font-bold text-orange-600">68%</p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AnalyticsInsights;
