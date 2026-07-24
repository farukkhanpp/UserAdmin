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
import { registerUser } from "@/redux/slices/authSlice";
import { extractUserId } from "@/utils/extractUserId";

const initialForm = {
  first_name: "",
  last_name: "",
  email: "",
  address: "",
  password: "",
  confirm_password: "",
};

export default function RegisterPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  function update(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function validate() {
    const next: Record<string, string> = {};
    if (!form.first_name.trim()) next.first_name = "Required";
    if (!form.last_name.trim()) next.last_name = "Required";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "Enter a valid email address";
    if (!form.address.trim()) next.address = "Required";
    if (form.password.length < 6) next.password = "At least 6 characters";
    if (form.confirm_password !== form.password) next.confirm_password = "Passwords do not match";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const result = await dispatch(registerUser(form)).unwrap();
      const userId = extractUserId(result) || "";
      if (!userId) {
        console.error(
          "[MediCare] Could not find a userId in the register response. Raw response:",
          result
        );
        toast.error(
          "Account created, but we couldn't read your account id from the server response — OTP verification may not work. Please contact support if it fails."
        );
      } else {
        toast.success("Account created — check your email for the OTP");
      }
      router.push(`/verify-otp?userId=${encodeURIComponent(userId)}&email=${encodeURIComponent(form.email)}`);
    } catch (err: any) {
      toast.error(err || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      eyebrow="Step 1 of 2"
      title="Create your account"
      subtitle="We'll send a one-time code to verify your email next."
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-7">
        <div className="grid grid-cols-2 gap-5">
          <FloatingInput
            label="First name"
            value={form.first_name}
            error={errors.first_name}
            onChange={(e) => update("first_name", e.target.value)}
          />
          <FloatingInput
            label="Last name"
            value={form.last_name}
            error={errors.last_name}
            onChange={(e) => update("last_name", e.target.value)}
          />
        </div>
        <FloatingInput
          label="Email address"
          type="email"
          value={form.email}
          error={errors.email}
          onChange={(e) => update("email", e.target.value)}
        />
        <FloatingInput
          label="Address"
          value={form.address}
          error={errors.address}
          onChange={(e) => update("address", e.target.value)}
        />
        <div className="grid grid-cols-2 gap-5">
          <FloatingInput
            label="Password"
            type={showPassword ? "text" : "password"}
            value={form.password}
            error={errors.password}
            onChange={(e) => update("password", e.target.value)}
            rightSlot={
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="text-ink/40 hover:text-ink/70 dark:text-sand-50/40 dark:hover:text-sand-50/70"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
          />
          <FloatingInput
            label="Confirm password"
            type={showConfirm ? "text" : "password"}
            value={form.confirm_password}
            error={errors.confirm_password}
            onChange={(e) => update("confirm_password", e.target.value)}
            rightSlot={
              <button
                type="button"
                onClick={() => setShowConfirm((s) => !s)}
                className="text-ink/40 hover:text-ink/70 dark:text-sand-50/40 dark:hover:text-sand-50/70"
                tabIndex={-1}
              >
                {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
          />
        </div>

        <motion.div whileTap={{ scale: 0.98 }} className="mt-1">
          <Button type="submit" loading={loading} fullWidth size="lg">
            Create account
          </Button>
        </motion.div>
      </form>

      <p className="mt-8 text-center text-sm text-ink/55 dark:text-sand-50/55">
        Already registered?{" "}
        <Link href="/login" className="font-semibold text-coral-500 hover:text-coral-600">
          Log in
        </Link>
      </p>
    </AuthShell>
  );
}
