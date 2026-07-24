"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchUserDashboard, hydrateFromCookies, logoutUser } from "@/redux/slices/authSlice";
import { tokenStorage } from "@/utils/tokenStorage";

export function useAuth(options?: { protect?: boolean; redirectTo?: string }) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { user, isAuthenticated, loading } = useAppSelector((state) => state.auth);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    dispatch(hydrateFromCookies());
    const token = tokenStorage.getAccessToken();

    if (!token) {
      setChecking(false);
      if (options?.protect) {
        router.replace(options.redirectTo || "/login");
      }
      return;
    }

    dispatch(fetchUserDashboard())
      .unwrap()
      .catch(() => {
        if (options?.protect) {
          router.replace(options.redirectTo || "/login");
        }
      })
      .finally(() => setChecking(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const logout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
    } catch {
      // local session is cleared regardless
    } finally {
      tokenStorage.clear();
      toast.success("Logged out successfully");
      router.replace("/login");
    }
  };

  return { user, isAuthenticated, loading, checking, logout };
}
