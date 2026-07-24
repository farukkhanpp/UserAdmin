"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";
import { Loader2 } from "lucide-react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  icon?: ReactNode;
  fullWidth?: boolean;
}

const variants = {
  primary:
    "bg-coral-500 text-white hover:bg-coral-600 shadow-pop disabled:bg-coral-200",
  secondary:
    "bg-teal-700 text-white hover:bg-teal-800 disabled:bg-teal-200",
  ghost:
    "bg-transparent text-teal-700 hover:bg-teal-50 border border-teal-200 dark:text-teal-300 dark:border-teal-400/30 dark:hover:bg-white/5",
  danger: "bg-red-500 text-white hover:bg-red-600 disabled:bg-red-200",
};

const sizes = {
  sm: "text-xs px-3 py-1.5 gap-1.5",
  md: "text-sm px-4 py-2.5 gap-2",
  lg: "text-base px-6 py-3 gap-2",
};

export default function Button({
  variant = "primary",
  size = "md",
  loading,
  icon,
  fullWidth,
  children,
  className = "",
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center rounded font-semibold tracking-wide transition-all duration-150 active:scale-[0.98] disabled:cursor-not-allowed disabled:active:scale-100 ${variants[variant]} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className}`}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : icon}
      {children}
    </button>
  );
}
