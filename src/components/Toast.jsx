import { useState, useEffect } from "react";
import { IoCheckmarkCircle, IoAlertCircle } from "react-icons/io5";

const Toast = ({ message, type = "success", duration = 2000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const bgColor = type === "success" ? "bg-green-500" : "bg-red-500";
  const Icon = type === "success" ? IoCheckmarkCircle : IoAlertCircle;

  return (
    <div
      className={`fixed bottom-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-bounce z-50`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-semibold">{message}</span>
    </div>
  );
};

export default Toast;
