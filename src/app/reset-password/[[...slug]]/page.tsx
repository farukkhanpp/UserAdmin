"use client";

import { FormEvent, Suspense, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import { Lock, AlertTriangle, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import AuthShell from "@/components/auth/AuthShell";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useAppDispatch } from "@/redux/hooks";
import { resetPassword } from "@/redux/slices/authSlice";

function ResetPasswordForm() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const params = useParams<{ slug?: string[] }>();
  const searchParams = useSearchParams();

  // Accepts every shape a backend might put in the reset email:
  //   /reset-password/<id>/<token>
  //   /reset-password/<token>              (id comes from ?id=... instead)
  //   /reset-password?id=<id>&token=<token>
  const slug = params.slug || [];
  const id = slug.length > 1 ? slug[0] : searchParams.get("id") || searchParams.get("userId") || "";
  const token =
    slug.length > 1 ? slug[1] : slug.length === 1 ? slug[0] : searchParams.get("token") || "";

  const linkIsUsable = Boolean(id && token) || Boolean(token);

  const [form, setForm] = useState({ password: "", confirm_password: "" });
  const [errors, setErrors] = useState<{ password?: string; confirm_password?: string }>({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  function validate() {
    const next: typeof errors = {};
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
      await dispatch(resetPassword({ id, token, payload: form })).unwrap();
      toast.success("Password set successfully — please log in");
      router.push("/login");
    } catch (err: any) {
      toast.error(err || "This reset link is invalid or has expired");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      eyebrow="Account recovery"
      title="Set a new password"
      subtitle="Choose a strong password you haven't used before."
    >
      {!linkIsUsable && (
        <div className="mb-6 flex items-start gap-2.5 rounded border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            This reset link looks incomplete.{" "}
            <Link href="/forgot-password" className="font-semibold underline">
              Request a new one
            </Link>
            .
          </span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="New password"
          type={showPassword ? "text" : "password"}
          icon={<Lock className="h-4 w-4" />}
          value={form.password}
          error={errors.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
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
        <Input
          label="Confirm new password"
          type={showConfirm ? "text" : "password"}
          icon={<Lock className="h-4 w-4" />}
          value={form.confirm_password}
          error={errors.confirm_password}
          onChange={(e) => setForm({ ...form, confirm_password: e.target.value })}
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
        <Button type="submit" loading={loading} fullWidth size="lg" className="mt-2" disabled={!linkIsUsable}>
          Reset password
        </Button>
      </form>
    </AuthShell>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={null}>
      <ResetPasswordForm />
    </Suspense>
  );
}
