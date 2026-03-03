/**
 * User Management Page
 * Manage all platform users
 */

import React, { useState } from "react";
import { Eye, Ban, CheckCircle, Mail } from "lucide-react";
import AdminLayout from "@/admin/components/layout/AdminLayout";
import DataTable, { TableColumn } from "@/admin/components/common/DataTable";
import FilterBar from "@/admin/components/common/FilterBar";
import StatusBadge from "@/admin/components/common/StatusBadge";
import { PlatformUser } from "@/admin/types/admin.types";
import { USER_STATUS_LABELS } from "@/admin/utils/adminConstants";
import { formatDate } from "@/utils/helpers";

const UserManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [userTypeFilter, setUserTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // Mock user data
  const users: PlatformUser[] = [
    {
      id: "1",
      fullName: "Tenzin Wangmo",
      email: "tenzin.w@email.com",
      role: "quest_taker",
      status: "active",
      registrationDate: new Date("2024-01-15"),
      lastActive: new Date(),
      isVerified: true,
      completedQuests: 12,
      totalEarnings: 850,
      rating: 4.8,
      reviewCount: 10,
      reportsAgainst: 0,
      reportsBy: 2,
    },
    {
      id: "2",
      fullName: "Karma Dorji",
      email: "karma.d@email.com",
      role: "quest_creator",
      status: "active",
      registrationDate: new Date("2024-02-01"),
      lastActive: new Date(),
      isVerified: true,
      postedQuests: 8,
      totalSpent: 1200,
      rating: 4.9,
      reviewCount: 7,
      reportsAgainst: 0,
      reportsBy: 0,
    },
    {
      id: "3",
      fullName: "Sonam Tshering",
      email: "sonam.t@email.com",
      role: "quest_creator",
      status: "suspended",
      registrationDate: new Date("2024-03-10"),
      lastActive: new Date("2024-06-15"),
      isVerified: false,
      postedQuests: 2,
      totalSpent: 150,
      rating: 3.2,
      reviewCount: 3,
      reportsAgainst: 3,
      reportsBy: 0,
    },
  ];

  const columns: TableColumn<PlatformUser>[] = [
    {
      header: "User ID",
      accessor: "id",
      sortable: true,
      width: "80px",
    },
    {
      header: "Name",
      accessor: (user) => (
        <div>
          <p className="font-semibold">{user.fullName}</p>
          <p className="text-xs text-gray-500">{user.email}</p>
        </div>
      ),
      sortable: true,
    },
    {
      header: "Type",
      accessor: (user) => (
        <StatusBadge
          status={user.role === "quest_taker" ? "Taker" : "Creator"}
          color={user.role === "quest_taker" ? "info" : "success"}
        />
      ),
    },
    {
      header: "Status",
      accessor: (user) => {
        const statusInfo = USER_STATUS_LABELS[user.status];
        return (
          <StatusBadge
            status={statusInfo.label}
            color={statusInfo.color as any}
          />
        );
      },
      sortable: true,
    },
    {
      header: "Registered",
      accessor: (user) => formatDate(user.registrationDate),
      sortable: true,
    },
    {
      header: "Quests",
      accessor: (user) => user.completedQuests || user.postedQuests || 0,
      sortable: true,
    },
    {
      header: "Rating",
      accessor: (user) => (
        <div className="flex items-center gap-1">
          <span className="font-semibold">⭐ {user.rating.toFixed(1)}</span>
          <span className="text-xs text-gray-500">({user.reviewCount})</span>
        </div>
      ),
      sortable: true,
    },
    {
      header: "Actions",
      accessor: (user) => (
        <div className="flex gap-2">
          <button
            className="p-1 hover:bg-gray-100 rounded"
            title="View Details"
          >
            <Eye size={16} className="text-gray-600" />
          </button>
          <button className="p-1 hover:bg-red-50 rounded" title="Suspend User">
            <Ban size={16} className="text-red-600" />
          </button>
          <button className="p-1 hover:bg-blue-50 rounded" title="Send Message">
            <Mail size={16} className="text-blue-600" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <AdminLayout>
      <div>
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            User Management
          </h1>
          <p className="text-gray-600">
            Manage all platform users and their accounts
          </p>
        </div>

        {/* Filter Bar */}
        <FilterBar
          searchPlaceholder="Search by name, email, or user ID..."
          searchValue={searchTerm}
          onSearchChange={setSearchTerm}
          filters={[
            {
              label: "User Type",
              value: userTypeFilter,
              onChange: setUserTypeFilter,
              options: [
                { label: "Quest Taker", value: "quest_taker" },
                { label: "Quest Creator", value: "quest_creator" },
              ],
            },
            {
              label: "Status",
              value: statusFilter,
              onChange: setStatusFilter,
              options: [
                { label: "Active", value: "active" },
                { label: "Suspended", value: "suspended" },
                { label: "Banned", value: "banned" },
              ],
            },
          ]}
          actions={
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Export Users
            </button>
          }
        />

        {/* Users Table */}
        <DataTable
          columns={columns}
          data={users}
          keyExtractor={(user) => user.id}
          onRowClick={(user) => console.log("View user:", user)}
        />
      </div>
    </AdminLayout>
  );
};

export default UserManagement;
