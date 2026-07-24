"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { Mail, MailCheck } from "lucide-react";
import AuthShell from "@/components/auth/AuthShell";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useAppDispatch } from "@/redux/hooks";
import { requestResetLink } from "@/redux/slices/authSlice";

export default function ForgotPasswordPage() {
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Enter a valid email address");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await dispatch(requestResetLink({ email })).unwrap();
      toast.success("Reset link sent — check your inbox");
      setSent(true);
    } catch (err: any) {
      toast.error(err || "Could not send reset link");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      eyebrow="Account recovery"
      title="Forgot your password?"
      subtitle="Enter your email and we'll send you a link to reset it."
    >
      {sent ? (
        <div className="flex flex-col items-center gap-3 rounded border border-teal-100 bg-teal-50 px-6 py-10 text-center">
          <MailCheck className="h-8 w-8 text-teal-600" />
          <p className="font-semibold text-ink">Check your email</p>
          <p className="text-sm text-ink/60">
            We&apos;ve sent a password reset link to <span className="font-medium">{email}</span>.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            label="Email address"
            type="email"
            placeholder="you@example.com"
            icon={<Mail className="h-4 w-4" />}
            value={email}
            error={error}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button type="submit" loading={loading} fullWidth size="lg" className="mt-2">
            Send reset link
          </Button>
        </form>
      )}

      <p className="mt-8 text-center text-sm text-ink/55 dark:text-sand-50/55">
        Remembered it?{" "}
        <Link href="/login" className="font-semibold text-coral-500 hover:text-coral-600">
          Back to login
        </Link>
      </p>
    </AuthShell>
  );
}
