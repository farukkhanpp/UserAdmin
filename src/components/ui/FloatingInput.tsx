"use client";

import { InputHTMLAttributes, ReactNode, forwardRef, useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/contexts/ThemeProvider";

interface FloatingInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  rightSlot?: ReactNode;
}

const FloatingInput = forwardRef<HTMLInputElement, FloatingInputProps>(
  ({ label, error, rightSlot, className = "", id, value, onFocus, onBlur, ...rest }, ref) => {
    const [focused, setFocused] = useState(false);
    const { theme } = useTheme();
    const inputId = id || rest.name;
    const hasValue = Boolean(value);
    const isActive = focused || hasValue;
    const restColor = theme === "dark" ? "#FBFAF799" : "#0E2A2B80";
    const focusColor = theme === "dark" ? "#5FBFB8" : "#1F6F6B";

    return (
      <div className="flex flex-col gap-1.5">
        <div className="relative">
          <motion.label
            htmlFor={inputId}
            initial={false}
            animate={{
              y: isActive ? -22 : 0,
              scale: isActive ? 0.82 : 1,
              color: error ? "#ef4444" : focused ? focusColor : restColor,
            }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            style={{ originX: 0 }}
            className="pointer-events-none absolute left-0 top-2.5 select-none text-sm font-medium"
          >
            {label}
          </motion.label>

          <input
            ref={ref}
            id={inputId}
            value={value}
            onFocus={(e) => {
              setFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              onBlur?.(e);
            }}
            className={`w-full border-0 border-b-2 bg-transparent px-0 pb-2 pt-6 text-sm text-ink outline-none transition-colors dark:text-sand-50 ${
              error ? "border-red-400" : focused ? "border-teal-500" : "border-sand-200 dark:border-white/15"
            } ${rightSlot ? "pr-9" : ""} ${className}`}
            {...rest}
          />

          {rightSlot && <span className="absolute right-0 top-6">{rightSlot}</span>}

          <motion.span
            initial={false}
            animate={{ scaleX: focused ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            style={{ originX: 0 }}
            className="pointer-events-none absolute -bottom-0.5 left-0 h-0.5 w-full bg-teal-500"
          />
        </div>
        {error && <span className="text-xs font-medium text-red-500">{error}</span>}
      </div>
    );
  }
);
FloatingInput.displayName = "FloatingInput";

export default FloatingInput;
