import React from "react";

export const Button = ({ children, onClick, className, ...props }) => {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded font-medium focus:outline-none ${className || ""}`}
      {...props}
    >
      {children}
    </button>
  );
};
