import React from "react";

/**
 * Reusable Button component
 * @param {"primary"|"secondary"|"outline"} variant
 * @param {"sm"|"md"|"lg"} size
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  type = "button",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-all duration-200 cursor-pointer select-none";

  const variants = {
    primary:
      "bg-[#3b3dbf] text-white hover:bg-[#2b2da0] shadow-md hover:shadow-lg active:scale-[0.98]",
    secondary:
      "bg-white text-[#3b3dbf] border border-[#3b3dbf] hover:bg-[#eeeeff] active:scale-[0.98]",
    outline:
      "bg-transparent text-[#3b3dbf] border border-[#3b3dbf] hover:bg-[#eeeeff] active:scale-[0.98]",
    ghost:
      "bg-transparent text-[#3b3dbf] hover:bg-[#eeeeff] active:scale-[0.98]",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-2.5 text-sm",
    lg: "px-8 py-3.5 text-base",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
