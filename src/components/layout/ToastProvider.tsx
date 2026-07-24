"use client";

import { ToastContainer } from "react-toastify";
import { useTheme } from "@/contexts/ThemeProvider";

export default function ToastProvider() {
  const { theme } = useTheme();

  return (
    <ToastContainer
      position="top-right"
      autoClose={false}
      hideProgressBar={false}
      newestOnTop
      closeOnClick
      pauseOnHover
      draggable={false}
      theme={theme}
      toastClassName="!rounded !font-body !text-sm"
    />
  );
}
