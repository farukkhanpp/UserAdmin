"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { HeartPulse, LogOut, LayoutDashboard } from "lucide-react";
import Button from "@/components/ui/Button";
import ThemeToggle from "@/components/layout/ThemeToggle";
import { tokenStorage } from "@/utils/tokenStorage";
import { useAppDispatch } from "@/redux/hooks";
import { logoutUser } from "@/redux/slices/authSlice";

export default function LandingNavbar() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [authed, setAuthed] = useState<boolean | null>(null);

  useEffect(() => {
    setAuthed(Boolean(tokenStorage.getAccessToken()));
  }, []);

  async function handleLogout() {
    try {
      await dispatch(logoutUser()).unwrap();
    } catch {
      // local session clears regardless
    } finally {
      tokenStorage.clear();
      setAuthed(false);
      toast.success("Logged out successfully");
      router.refresh();
    }
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 border-b border-sand-200/70 bg-sand-50/80 backdrop-blur-md dark:border-white/10 dark:bg-ink/80"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded bg-coral-500">
            <HeartPulse className="h-5 w-5 text-white" />
          </div>
          <span className="font-display text-lg font-bold text-ink dark:text-sand-50">MediCare</span>
        </Link>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          {authed === null ? null : authed ? (
            <>
              <Link href="/dashboard">
                <Button size="sm" variant="ghost" icon={<LayoutDashboard className="h-3.5 w-3.5" />}>
                  Dashboard
                </Button>
              </Link>
              <Button size="sm" variant="danger" icon={<LogOut className="h-3.5 w-3.5" />} onClick={handleLogout}>
                Log out
              </Button>
            </>
          ) : (
            <Link href="/login">
              <Button size="sm">Login</Button>
            </Link>
          )}
        </div>
      </div>
    </motion.header>
  );
}
