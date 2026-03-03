/**
 * Quest Management Page
 * Oversee all quests and moderate content
 */

import React, { useState } from "react";
import { Eye, Flag, Trash2 } from "lucide-react";
import AdminLayout from "@/admin/components/layout/AdminLayout";
import DataTable, { TableColumn } from "@/admin/components/common/DataTable";
import FilterBar from "@/admin/components/common/FilterBar";
import StatusBadge from "@/admin/components/common/StatusBadge";
import { PlatformQuest } from "@/admin/types/admin.types";
import { formatDate, formatCurrency } from "@/utils/helpers";

const QuestManagement: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // Mock quest data
  const quests: PlatformQuest[] = [
    {
      id: "1",
      title: "Design Social Media Graphics",
      category: "Design",
      creator: { id: "2", name: "Karma Dorji" },
      payment: 75,
      status: "active",
      postedDate: new Date("2024-06-15"),
      deadline: new Date("2024-07-15"),
      applicantsCount: 8,
      reportsCount: 0,
      isFlagged: false,
      completionRate: 95,
    },
    {
      id: "2",
      title: "Write Blog Posts About Tourism",
      category: "Writing",
      creator: { id: "2", name: "Karma Dorji" },
      payment: 150,
      status: "in_progress",
      postedDate: new Date("2024-06-10"),
      deadline: new Date("2024-07-10"),
      applicantsCount: 12,
      reportsCount: 0,
      isFlagged: false,
      completionRate: 88,
    },
    {
      id: "3",
      title: "Suspicious Quest - Quick Money",
      category: "Other",
      creator: { id: "5", name: "Unknown User" },
      payment: 1000,
      status: "flagged",
      postedDate: new Date("2024-06-18"),
      deadline: new Date("2024-06-25"),
      applicantsCount: 2,
      reportsCount: 5,
      isFlagged: true,
      flagReason: "Multiple reports for potential scam",
    },
  ];

  const getStatusColor = (
    status: string,
  ): "success" | "warning" | "info" | "danger" | "gray" => {
    switch (status) {
      case "active":
        return "success";
      case "in_progress":
        return "info";
      case "flagged":
        return "danger";
      case "completed":
        return "gray";
      default:
        return "gray";
    }
  };

  const columns: TableColumn<PlatformQuest>[] = [
    {
      header: "Quest ID",
      accessor: "id",
      sortable: true,
      width: "80px",
    },
    {
      header: "Title",
      accessor: (quest) => (
        <div>
          <p className="font-semibold">{quest.title}</p>
          <p className="text-xs text-gray-500">by {quest.creator.name}</p>
        </div>
      ),
      sortable: true,
    },
    {
      header: "Category",
      accessor: (quest) => <StatusBadge status={quest.category} color="info" />,
    },
    {
      header: "Payment",
      accessor: (quest) => (
        <span className="font-semibold text-green-600">
          {formatCurrency(quest.payment)}
        </span>
      ),
      sortable: true,
    },
    {
      header: "Status",
      accessor: (quest) => (
        <StatusBadge
          status={quest.status.replace("_", " ")}
          color={getStatusColor(quest.status)}
        />
      ),
      sortable: true,
    },
    {
      header: "Posted",
      accessor: (quest) => formatDate(quest.postedDate),
      sortable: true,
    },
    {
      header: "Applicants",
      accessor: "applicantsCount",
      sortable: true,
    },
    {
      header: "Reports",
      accessor: (quest) => (
        <span
          className={
            quest.reportsCount > 0
              ? "text-red-600 font-semibold"
              : "text-gray-600"
          }
        >
          {quest.reportsCount}
        </span>
      ),
      sortable: true,
    },
    {
      header: "Actions",
      accessor: (quest) => (
        <div className="flex gap-2">
          <button
            className="p-1 hover:bg-gray-100 rounded"
            title="View Details"
          >
            <Eye size={16} className="text-gray-600" />
          </button>
          <button
            className={`p-1 rounded ${
              quest.isFlagged ? "bg-red-50" : "hover:bg-yellow-50"
            }`}
            title="Flag Quest"
          >
            <Flag
              size={16}
              className={quest.isFlagged ? "text-red-600" : "text-yellow-600"}
            />
          </button>
          <button className="p-1 hover:bg-red-50 rounded" title="Remove Quest">
            <Trash2 size={16} className="text-red-600" />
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
            Quest Management
          </h1>
          <p className="text-gray-600">
            Oversee all quests and moderate content
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-blue-900 text-sm font-semibold">Total Quests</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">245</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-900 text-sm font-semibold">Active</p>
            <p className="text-2xl font-bold text-green-600 mt-1">156</p>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-yellow-900 text-sm font-semibold">In Progress</p>
            <p className="text-2xl font-bold text-yellow-600 mt-1">45</p>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-900 text-sm font-semibold">Flagged</p>
            <p className="text-2xl font-bold text-red-600 mt-1">8</p>
          </div>
        </div>

        {/* Filter Bar */}
        <FilterBar
          searchPlaceholder="Search by quest title, ID, or creator..."
          searchValue={searchTerm}
          onSearchChange={setSearchTerm}
          filters={[
            {
              label: "Category",
              value: categoryFilter,
              onChange: setCategoryFilter,
              options: [
                { label: "Design", value: "design" },
                { label: "Writing", value: "writing" },
                { label: "Development", value: "development" },
                { label: "Data Entry", value: "data_entry" },
              ],
            },
            {
              label: "Status",
              value: statusFilter,
              onChange: setStatusFilter,
              options: [
                { label: "Active", value: "active" },
                { label: "In Progress", value: "in_progress" },
                { label: "Flagged", value: "flagged" },
                { label: "Completed", value: "completed" },
              ],
            },
          ]}
          actions={
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
              View Flagged Only
            </button>
          }
        />

        {/* Quests Table */}
        <DataTable
          columns={columns}
          data={quests}
          keyExtractor={(quest) => quest.id}
          onRowClick={(quest) => console.log("View quest:", quest)}
        />
      </div>
    </AdminLayout>
  );
};

export default QuestManagement;
