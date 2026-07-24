"use client";

import { InputHTMLAttributes, ReactNode, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
  rightSlot?: ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, rightSlot, className = "", id, ...rest }, ref) => {
    const inputId = id || rest.name;
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-ink/80 dark:text-sand-50/80">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {icon && (
            <span className="pointer-events-none absolute left-3 text-ink/40 dark:text-sand-50/40">{icon}</span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={`w-full rounded border bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:bg-white/5 dark:text-sand-50 dark:placeholder:text-sand-50/30 dark:focus:ring-teal-400/10 ${
              icon ? "pl-10" : ""
            } ${rightSlot ? "pr-10" : ""} ${
              error ? "border-red-400" : "border-sand-200 dark:border-white/10"
            } ${className}`}
            {...rest}
          />
          {rightSlot && <span className="absolute right-3">{rightSlot}</span>}
        </div>
        {error && <span className="text-xs font-medium text-red-500">{error}</span>}
      </div>
    );
  }
);
Input.displayName = "Input";

export default Input;
