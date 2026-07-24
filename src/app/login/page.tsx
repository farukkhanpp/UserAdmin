"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import { Eye, EyeOff } from "lucide-react";
import AuthShell from "@/components/auth/AuthShell";
import FloatingInput from "@/components/ui/FloatingInput";
import Button from "@/components/ui/Button";
import { useAppDispatch } from "@/redux/hooks";
import { loginUser } from "@/redux/slices/authSlice";
import { tokenStorage } from "@/utils/tokenStorage";

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  function validate() {
    const next: typeof errors = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address";
    if (form.password.length < 6) next.password = "Password must be at least 6 characters";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      await dispatch(loginUser(form)).unwrap();
      toast.success("Welcome back! Login successful");
      const role = tokenStorage.getRole();
      router.replace(role === "admin" ? "/admin/dashboard" : "/dashboard");
    } catch (err: any) {
      toast.error(err || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Log in to your account"
      subtitle="Enter your details to reach your dashboard."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-7">
        <FloatingInput
          label="Email address"
          type="email"
          value={form.email}
          error={errors.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          autoComplete="email"
        />
        <FloatingInput
          label="Password"
          type={showPassword ? "text" : "password"}
          value={form.password}
          error={errors.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          autoComplete="current-password"
          rightSlot={
            <motion.button
              type="button"
              whileTap={{ scale: 0.85 }}
              onClick={() => setShowPassword((s) => !s)}
              className="text-ink/40 hover:text-ink/70"
              tabIndex={-1}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </motion.button>
          }
        />

        <div className="flex items-center justify-end">
          <Link href="/forgot-password" className="text-xs font-semibold text-teal-600 hover:text-teal-700">
            Forgot password?
          </Link>
        </div>

        <motion.div whileTap={{ scale: 0.98 }}>
          <Button type="submit" loading={loading} fullWidth size="lg">
            Log in
          </Button>
        </motion.div>
      </form>

      <p className="mt-8 text-center text-sm text-ink/55 dark:text-sand-50/55">
        New to MediCare?{" "}
        <Link href="/register" className="font-semibold text-coral-500 hover:text-coral-600">
          Register
        </Link>
      </p>
    </AuthShell>
  );
}
