/**
 * Card Component
 * Reusable card container with optional hover effects
 */

import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
  padding?: "none" | "small" | "medium" | "large";
}

const Card: React.FC<CardProps> = ({
  children,
  className = "",
  hover = false,
  onClick,
  padding = "medium",
}) => {
  const baseStyles =
    "bg-white rounded-2xl shadow-md shadow-gray-200/50 border border-gray-100";
  const hoverStyles = hover
    ? "hover:shadow-xl hover:shadow-purple-200/50 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
    : "";

  const paddingStyles = {
    none: "",
    small: "p-4",
    medium: "p-6",
    large: "p-8",
  };

  return (
    <div
      className={`${baseStyles} ${hoverStyles} ${paddingStyles[padding]} ${className}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </div>
  );
};

export default Card;
