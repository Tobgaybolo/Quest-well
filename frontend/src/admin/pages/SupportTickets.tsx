/**
 * Support Tickets Page
 * Help users who contact support
 */

import React, { useState } from "react";
import { Eye, CheckCircle, User } from "lucide-react";
import AdminLayout from "@/admin/components/layout/AdminLayout";
import DataTable, { TableColumn } from "@/admin/components/common/DataTable";
import FilterBar from "@/admin/components/common/FilterBar";
import StatusBadge from "@/admin/components/common/StatusBadge";
import { SupportTicket } from "@/admin/types/admin.types";
import { TICKET_PRIORITY_LABELS } from "@/admin/utils/adminConstants";
import { formatDate } from "@/utils/helpers";

const SupportTickets: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");

  // Mock ticket data
  const tickets: SupportTicket[] = [
    {
      id: "1",
      ticketNumber: "TICKET-2024-0001",
      subject: "Cannot receive payment",
      user: { id: "1", name: "Tenzin Wangmo", email: "tenzin.w@email.com" },
      category: "payment",
      priority: "high",
      status: "open",
      messages: [],
      createdAt: new Date("2024-06-18"),
      updatedAt: new Date("2024-06-18"),
    },
    {
      id: "2",
      ticketNumber: "TICKET-2024-0002",
      subject: "How to verify my account?",
      user: { id: "2", name: "Karma Dorji", email: "karma.d@email.com" },
      category: "account",
      priority: "medium",
      status: "in_progress",
      messages: [],
      assignedTo: { id: "admin1", name: "Admin User" },
      createdAt: new Date("2024-06-17"),
      updatedAt: new Date("2024-06-18"),
    },
    {
      id: "3",
      ticketNumber: "TICKET-2024-0003",
      subject: "Quest posting not working",
      user: { id: "3", name: "Sonam Tshering", email: "sonam.t@email.com" },
      category: "technical",
      priority: "low",
      status: "resolved",
      messages: [],
      assignedTo: { id: "admin1", name: "Admin User" },
      createdAt: new Date("2024-06-15"),
      updatedAt: new Date("2024-06-16"),
      resolvedAt: new Date("2024-06-16"),
    },
  ];

  const getStatusColor = (
    status: string,
  ): "warning" | "info" | "success" | "gray" => {
    switch (status) {
      case "open":
        return "warning";
      case "in_progress":
        return "info";
      case "resolved":
        return "success";
      case "closed":
        return "gray";
      default:
        return "gray";
    }
  };

  const getCategoryColor = (
    category: string,
  ): "danger" | "info" | "warning" | "gray" => {
    switch (category) {
      case "payment":
        return "danger";
      case "technical":
        return "info";
      case "account":
        return "warning";
      default:
        return "gray";
    }
  };

  const columns: TableColumn<SupportTicket>[] = [
    {
      header: "Ticket #",
      accessor: "ticketNumber",
      sortable: true,
    },
    {
      header: "Subject",
      accessor: (ticket) => (
        <div>
          <p className="font-semibold text-sm">{ticket.subject}</p>
          <p className="text-xs text-gray-500">{ticket.user.name}</p>
        </div>
      ),
      sortable: true,
    },
    {
      header: "Category",
      accessor: (ticket) => (
        <StatusBadge
          status={ticket.category.toUpperCase()}
          color={getCategoryColor(ticket.category)}
        />
      ),
    },
    {
      header: "Priority",
      accessor: (ticket) => {
        const priorityInfo = TICKET_PRIORITY_LABELS[ticket.priority];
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
      accessor: (ticket) => (
        <StatusBadge
          status={ticket.status.replace("_", " ")}
          color={getStatusColor(ticket.status)}
        />
      ),
      sortable: true,
    },
    {
      header: "Created",
      accessor: (ticket) => formatDate(ticket.createdAt),
      sortable: true,
    },
    {
      header: "Assigned To",
      accessor: (ticket) =>
        ticket.assignedTo ? (
          <div className="flex items-center gap-2">
            <User size={14} className="text-gray-400" />
            <span className="text-sm">{ticket.assignedTo.name}</span>
          </div>
        ) : (
          <span className="text-sm text-gray-400">Unassigned</span>
        ),
    },
    {
      header: "Actions",
      accessor: (ticket) => (
        <div className="flex gap-2">
          <button className="p-1 hover:bg-gray-100 rounded" title="View Ticket">
            <Eye size={16} className="text-gray-600" />
          </button>
          {ticket.status !== "resolved" && ticket.status !== "closed" && (
            <button
              className="p-1 hover:bg-green-50 rounded"
              title="Mark as Resolved"
            >
              <CheckCircle size={16} className="text-green-600" />
            </button>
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
            Support Tickets
          </h1>
          <p className="text-gray-600">Help users who contact support</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-yellow-900 text-sm font-semibold">Open</p>
            <p className="text-2xl font-bold text-yellow-600 mt-1">5</p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-blue-900 text-sm font-semibold">In Progress</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">8</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-900 text-sm font-semibold">
              Resolved Today
            </p>
            <p className="text-2xl font-bold text-green-600 mt-1">12</p>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <p className="text-gray-900 text-sm font-semibold">
              Avg Response Time
            </p>
            <p className="text-2xl font-bold text-gray-600 mt-1">2.5h</p>
          </div>
        </div>

        {/* Filter Bar */}
        <FilterBar
          searchPlaceholder="Search tickets by subject or user..."
          searchValue={searchTerm}
          onSearchChange={setSearchTerm}
          filters={[
            {
              label: "Status",
              value: statusFilter,
              onChange: setStatusFilter,
              options: [
                { label: "Open", value: "open" },
                { label: "In Progress", value: "in_progress" },
                { label: "Resolved", value: "resolved" },
                { label: "Closed", value: "closed" },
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
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              My Tickets
            </button>
          }
        />

        {/* Tickets Table */}
        <DataTable
          columns={columns}
          data={tickets}
          keyExtractor={(ticket) => ticket.id}
          onRowClick={(ticket) => console.log("View ticket:", ticket)}
        />
      </div>
    </AdminLayout>
  );
};

export default SupportTickets;
