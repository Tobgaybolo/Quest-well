/**
 * Toast Notification Component
 * Notification toast for success/error messages
 */

import React, { useEffect } from "react";
import { CheckCircle, XCircle, Info, AlertTriangle, X } from "lucide-react";

export type ToastType = "success" | "error" | "info" | "warning";

interface ToastProps {
  type: ToastType;
  message: string;
  onClose: () => void;
  duration?: number;
}

const Toast: React.FC<ToastProps> = ({
  type,
  message,
  onClose,
  duration = 5000,
}) => {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const icons = {
    success: <CheckCircle size={24} />,
    error: <XCircle size={24} />,
    info: <Info size={24} />,
    warning: <AlertTriangle size={24} />,
  };

  const styles = {
    success: "bg-success-50 border-success-500 text-success-800",
    error: "bg-red-50 border-red-500 text-red-800",
    info: "bg-accent-50 border-accent-500 text-accent-800",
    warning: "bg-yellow-50 border-yellow-500 text-yellow-800",
  };

  return (
    <div
      className={`
        fixed top-4 right-4 z-50 max-w-md w-full
        flex items-center gap-3 p-4 rounded-lg border-l-4 shadow-lg
        ${styles[type]}
        animate-slide-in
      `}
      role="alert"
    >
      <div className="flex-shrink-0">{icons[type]}</div>

      <p className="flex-1 text-sm font-medium">{message}</p>

      <button
        onClick={onClose}
        className="flex-shrink-0 hover:opacity-70 transition-opacity"
      >
        <X size={20} />
      </button>
    </div>
  );
};

// Toast Container Component
interface ToastContainerProps {
  toasts: Array<{ id: string; type: ToastType; message: string }>;
  onRemove: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({
  toasts,
  onRemove,
}) => {
  return (
    <>
      {toasts.map((toast, index) => (
        <div
          key={toast.id}
          style={{ top: `${index * 80 + 16}px` }}
          className="fixed right-4 z-50"
        >
          <Toast
            type={toast.type}
            message={toast.message}
            onClose={() => onRemove(toast.id)}
          />
        </div>
      ))}
    </>
  );
};

export default Toast;
