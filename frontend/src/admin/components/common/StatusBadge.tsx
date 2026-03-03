/**
 * Status Badge Component for Admin
 * Displays colored badges for various statuses
 */

import React from "react";

interface StatusBadgeProps {
  status: string;
  color: "success" | "warning" | "danger" | "info" | "gray";
}

const colorClasses = {
  success: "bg-green-100 text-green-800",
  warning: "bg-yellow-100 text-yellow-800",
  danger: "bg-red-100 text-red-800",
  info: "bg-blue-100 text-blue-800",
  gray: "bg-gray-100 text-gray-800",
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, color }) => {
  return (
    <span
      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${colorClasses[color]}`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
