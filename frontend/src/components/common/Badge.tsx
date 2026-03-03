/**
 * Badge Component
 * Small status/category indicator badge
 */

import React from "react";

export type BadgeVariant =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "gray";

export type BadgeSize = "small" | "medium" | "large";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "primary",
  size = "medium",
  className = "",
}) => {
  const variants: Record<BadgeVariant, string> = {
    primary: "bg-purple-100 text-purple-700 border border-purple-200",
    secondary: "bg-pink-100 text-pink-700 border border-pink-200",
    success: "bg-green-100 text-green-700 border border-green-200",
    warning: "bg-orange-100 text-orange-700 border border-orange-200",
    danger: "bg-red-100 text-red-700 border border-red-200",
    info: "bg-blue-100 text-blue-700 border border-blue-200",
    gray: "bg-gray-100 text-gray-700 border border-gray-200",
  };

  const sizes: Record<BadgeSize, string> = {
    small: "px-2 py-1 text-xs",
    medium: "px-3 py-1 text-sm",
    large: "px-4 py-2 text-base",
  };

  return (
    <span
      className={`
        inline-flex items-center font-medium rounded-full
        ${variants[variant]} ${sizes[size]} ${className}
      `}
    >
      {children}
    </span>
  );
};

export default Badge;
