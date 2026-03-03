/**
 * Payments & Transactions Page
 * Monitor financial transactions and handle disputes
 */

import React, { useState } from "react";
import { Eye, RefreshCw, AlertTriangle } from "lucide-react";
import AdminLayout from "@/admin/components/layout/AdminLayout";
import DataTable, { TableColumn } from "@/admin/components/common/DataTable";
import FilterBar from "@/admin/components/common/FilterBar";
import StatusBadge from "@/admin/components/common/StatusBadge";
import StatCard from "@/admin/components/common/StatCard";
import { Transaction } from "@/admin/types/admin.types";
import { TRANSACTION_STATUS_LABELS } from "@/admin/utils/adminConstants";
import { formatDate, formatCurrency } from "@/utils/helpers";
import { DollarSign, TrendingUp, Clock } from "lucide-react";

const PaymentsTransactions: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // Mock transaction data
  const transactions: Transaction[] = [
    {
      id: "1",
      transactionNumber: "TXN-2024-0001",
      date: new Date("2024-06-18"),
      payer: { id: "2", name: "Karma Dorji", email: "karma.d@email.com" },
      payee: { id: "1", name: "Tenzin Wangmo", email: "tenzin.w@email.com" },
      questId: "1",
      questTitle: "Design Social Media Graphics",
      amount: 75,
      platformFee: 7.5,
      netAmount: 67.5,
      status: "success",
      paymentMethod: "card",
    },
    {
      id: "2",
      transactionNumber: "TXN-2024-0002",
      date: new Date("2024-06-17"),
      payer: { id: "5", name: "Sonam Tshering", email: "sonam.t@email.com" },
      payee: { id: "4", name: "Pema Lhamo", email: "pema.l@email.com" },
      questId: "6",
      questTitle: "Write Blog Posts",
      amount: 150,
      platformFee: 15,
      netAmount: 135,
      status: "disputed",
      paymentMethod: "bank_transfer",
      disputeReason: "Work not completed as agreed",
    },
    {
      id: "3",
      transactionNumber: "TXN-2024-0003",
      date: new Date("2024-06-16"),
      payer: { id: "6", name: "NGO Organization", email: "ngo@email.com" },
      payee: { id: "7", name: "Tashi Dorji", email: "tashi.d@email.com" },
      questId: "8",
      questTitle: "Data Entry Project",
      amount: 200,
      platformFee: 20,
      netAmount: 180,
      status: "success",
      paymentMethod: "mobile_money",
    },
  ];

  const columns: TableColumn<Transaction>[] = [
    {
      header: "Transaction #",
      accessor: "transactionNumber",
      sortable: true,
    },
    {
      header: "Date",
      accessor: (txn) => formatDate(txn.date),
      sortable: true,
    },
    {
      header: "Payer",
      accessor: (txn) => (
        <div>
          <p className="font-semibold text-sm">{txn.payer.name}</p>
          <p className="text-xs text-gray-500">{txn.payer.email}</p>
        </div>
      ),
    },
    {
      header: "Payee",
      accessor: (txn) => (
        <div>
          <p className="font-semibold text-sm">{txn.payee.name}</p>
          <p className="text-xs text-gray-500">{txn.payee.email}</p>
        </div>
      ),
    },
    {
      header: "Quest",
      accessor: (txn) => <p className="text-sm">{txn.questTitle}</p>,
    },
    {
      header: "Amount",
      accessor: (txn) => (
        <div>
          <p className="font-semibold text-green-600">
            {formatCurrency(txn.amount)}
          </p>
          <p className="text-xs text-gray-500">
            Fee: {formatCurrency(txn.platformFee)}
          </p>
        </div>
      ),
      sortable: true,
    },
    {
      header: "Status",
      accessor: (txn) => {
        const statusInfo = TRANSACTION_STATUS_LABELS[txn.status];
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
      header: "Actions",
      accessor: (txn) => (
        <div className="flex gap-2">
          <button
            className="p-1 hover:bg-gray-100 rounded"
            title="View Details"
          >
            <Eye size={16} className="text-gray-600" />
          </button>
          {txn.status === "disputed" && (
            <button className="p-1 hover:bg-red-50 rounded" title="Refund">
              <RefreshCw size={16} className="text-red-600" />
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
            Payments & Transactions
          </h1>
          <p className="text-gray-600">
            Monitor all financial transactions and handle disputes
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
          <StatCard
            title="Total Revenue"
            value="$45,230"
            icon={DollarSign}
            color="green"
            trend={{ value: 12, isPositive: true }}
          />
          <StatCard
            title="Pending Payments"
            value="$2,340"
            icon={Clock}
            color="orange"
          />
          <StatCard
            title="Disputed"
            value="5"
            icon={AlertTriangle}
            color="red"
          />
          <StatCard
            title="Successful Today"
            value="28"
            icon={TrendingUp}
            color="blue"
            trend={{ value: 8, isPositive: true }}
          />
        </div>

        {/* Filter Bar */}
        <FilterBar
          searchPlaceholder="Search by transaction #, user, or quest..."
          searchValue={searchTerm}
          onSearchChange={setSearchTerm}
          filters={[
            {
              label: "Status",
              value: statusFilter,
              onChange: setStatusFilter,
              options: [
                { label: "Success", value: "success" },
                { label: "Pending", value: "pending" },
                { label: "Failed", value: "failed" },
                { label: "Disputed", value: "disputed" },
                { label: "Refunded", value: "refunded" },
              ],
            },
          ]}
          actions={
            <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
              View Disputes
            </button>
          }
        />

        {/* Transactions Table */}
        <DataTable
          columns={columns}
          data={transactions}
          keyExtractor={(txn) => txn.id}
          onRowClick={(txn) => console.log("View transaction:", txn)}
        />
      </div>
    </AdminLayout>
  );
};

export default PaymentsTransactions;
