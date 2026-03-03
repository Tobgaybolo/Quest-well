/**
 * Reports & Moderation Page
 * Handle user reports and content moderation
 */

import React, { useState } from "react";
import { Eye, CheckCircle, XCircle, AlertTriangle } from "lucide-react";
import AdminLayout from "@/admin/components/layout/AdminLayout";
import DataTable, { TableColumn } from "@/admin/components/common/DataTable";
import FilterBar from "@/admin/components/common/FilterBar";
import StatusBadge from "@/admin/components/common/StatusBadge";
import { Report } from "@/admin/types/admin.types";
import {
  REPORT_STATUS_LABELS,
  TICKET_PRIORITY_LABELS,
} from "@/admin/utils/adminConstants";
import { formatDate } from "@/utils/helpers";

const ReportsModeration: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");

  // Mock report data
  const reports: Report[] = [
    {
      id: "1",
      type: "user",
      reportedBy: {
        id: "1",
        name: "Tenzin Wangmo",
        email: "tenzin.w@email.com",
      },
      reportedAgainst: { id: "3", name: "Sonam Tshering", type: "user" },
      reason: "Harassment",
      category: "harassment",
      description: "User has been sending inappropriate messages",
      priority: "high",
      status: "pending",
      createdAt: new Date("2024-06-18"),
      updatedAt: new Date("2024-06-18"),
    },
    {
      id: "2",
      type: "quest",
      reportedBy: { id: "2", name: "Karma Dorji", email: "karma.d@email.com" },
      reportedAgainst: { id: "15", name: undefined, type: "quest" },
      reason: "Scam",
      category: "scam",
      description: "Quest promises unrealistic payment for minimal work",
      priority: "high",
      status: "reviewed",
      reviewedBy: "Admin User",
      createdAt: new Date("2024-06-17"),
      updatedAt: new Date("2024-06-18"),
    },
    {
      id: "3",
      type: "payment",
      reportedBy: { id: "4", name: "Pema Lhamo", email: "pema.l@email.com" },
      reportedAgainst: { id: "6", name: undefined, type: "quest" },
      reason: "Payment Issue",
      category: "payment_issue",
      description: "Creator refuses to release payment despite completed work",
      priority: "medium",
      status: "resolved",
      reviewedBy: "Admin User",
      resolution: "Payment released manually",
      createdAt: new Date("2024-06-15"),
      updatedAt: new Date("2024-06-16"),
    },
  ];

  const getTypeColor = (
    type: string,
  ): "info" | "warning" | "danger" | "success" => {
    switch (type) {
      case "user":
        return "info";
      case "quest":
        return "warning";
      case "payment":
        return "danger";
      default:
        return "info";
    }
  };

  const columns: TableColumn<Report>[] = [
    {
      header: "ID",
      accessor: "id",
      sortable: true,
      width: "60px",
    },
    {
      header: "Type",
      accessor: (report) => (
        <StatusBadge
          status={report.type.toUpperCase()}
          color={getTypeColor(report.type)}
        />
      ),
    },
    {
      header: "Reported By",
      accessor: (report) => (
        <div>
          <p className="font-semibold text-sm">{report.reportedBy.name}</p>
          <p className="text-xs text-gray-500">{report.reportedBy.email}</p>
        </div>
      ),
    },
    {
      header: "Reason",
      accessor: (report) => (
        <div>
          <p className="font-semibold text-sm">{report.reason}</p>
          <p className="text-xs text-gray-600 line-clamp-1">
            {report.description}
          </p>
        </div>
      ),
    },
    {
      header: "Priority",
      accessor: (report) => {
        const priorityInfo = TICKET_PRIORITY_LABELS[report.priority];
        return (
          <StatusBadge
            status={priorityInfo.label}
            color={priorityInfo.color as any}
          />
        );
      },
      sortable: true,
    },
    {
      header: "Status",
      accessor: (report) => {
        const statusInfo = REPORT_STATUS_LABELS[report.status];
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
      header: "Date",
      accessor: (report) => formatDate(report.createdAt),
      sortable: true,
    },
    {
      header: "Actions",
      accessor: (report) => (
        <div className="flex gap-2">
          <button
            className="p-1 hover:bg-gray-100 rounded"
            title="View Details"
          >
            <Eye size={16} className="text-gray-600" />
          </button>
          {report.status === "pending" && (
            <>
              <button className="p-1 hover:bg-green-50 rounded" title="Resolve">
                <CheckCircle size={16} className="text-green-600" />
              </button>
              <button className="p-1 hover:bg-red-50 rounded" title="Dismiss">
                <XCircle size={16} className="text-red-600" />
              </button>
            </>
          )}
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
            Reports & Moderation
          </h1>
          <p className="text-gray-600">
            Handle user reports and moderate content
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <AlertTriangle size={18} className="text-yellow-600" />
              <p className="text-yellow-900 text-sm font-semibold">Pending</p>
            </div>
            <p className="text-2xl font-bold text-yellow-600">12</p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <Eye size={18} className="text-blue-600" />
              <p className="text-blue-900 text-sm font-semibold">Reviewed</p>
            </div>
            <p className="text-2xl font-bold text-blue-600">28</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <CheckCircle size={18} className="text-green-600" />
              <p className="text-green-900 text-sm font-semibold">Resolved</p>
            </div>
            <p className="text-2xl font-bold text-green-600">156</p>
          </div>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-1">
              <AlertTriangle size={18} className="text-red-600" />
              <p className="text-red-900 text-sm font-semibold">
                High Priority
              </p>
            </div>
            <p className="text-2xl font-bold text-red-600">5</p>
          </div>
        </div>

        {/* Filter Bar */}
        <FilterBar
          searchPlaceholder="Search reports..."
          searchValue={searchTerm}
          onSearchChange={setSearchTerm}
          filters={[
            {
              label: "Type",
              value: typeFilter,
              onChange: setTypeFilter,
              options: [
                { label: "User", value: "user" },
                { label: "Quest", value: "quest" },
                { label: "Payment", value: "payment" },
                { label: "Chat", value: "chat" },
              ],
            },
            {
              label: "Status",
              value: statusFilter,
              onChange: setStatusFilter,
              options: [
                { label: "Pending", value: "pending" },
                { label: "Reviewed", value: "reviewed" },
                { label: "Resolved", value: "resolved" },
                { label: "Dismissed", value: "dismissed" },
              ],
            },
            {
              label: "Priority",
              value: priorityFilter,
              onChange: setPriorityFilter,
              options: [
                { label: "High", value: "high" },
                { label: "Medium", value: "medium" },
                { label: "Low", value: "low" },
              ],
            },
          ]}
          actions={
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
              High Priority Only
            </button>
          }
        />

        {/* Reports Table */}
        <DataTable
          columns={columns}
          data={reports}
          keyExtractor={(report) => report.id}
          onRowClick={(report) => console.log("View report:", report)}
        />
      </div>
    </AdminLayout>
  );
};

export default ReportsModeration;
