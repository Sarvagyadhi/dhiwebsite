// Button.js
import React from "react";

export function Button({ children, onClick, className, variant }) {
  const base = "px-4 py-2 font-semibold focus:outline-none transition";
  const style =
    variant === "outline"
      ? "border border-gray-400 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
      : "bg-indigo-600 text-white rounded-lg hover:bg-indigo-700";

  return (
    <button onClick={onClick} className={`${base} ${style} ${className}`}>
      {children}
    </button>
  );
}
