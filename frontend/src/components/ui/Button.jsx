import React from "react";

const Button = ({ children, variant = "primary", ...props }) => {
  const base =
    "inline-flex items-center justify-center rounded-md px-4 py-2 font-medium focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
    destructive: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
    ghost: "bg-transparent text-gray-700 hover:bg-gray-100",
    success: "bg-green-600 text-white hover:bg-green-700 focus:ring-green-500",
  };

  return (
    <button
      className={`${base} ${variants[variant] || variants.primary}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
