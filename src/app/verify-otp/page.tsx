"use client";

import { Suspense, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import { ShieldCheck, AlertTriangle } from "lucide-react";
import AuthShell from "@/components/auth/AuthShell";
import Button from "@/components/ui/Button";
import { useAppDispatch } from "@/redux/hooks";
import { verifyOtp } from "@/redux/slices/authSlice";

function OtpForm() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const params = useSearchParams();
  const userId = params.get("userId") || "";
  const email = params.get("email") || "your email";
  const missingUserId = !userId;

  const [digits, setDigits] = useState(Array(6).fill(""));
  const [loading, setLoading] = useState(false);
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  function handleChange(index: number, value: string) {
    if (!/^[0-9]?$/.test(value)) return;
    const next = [...digits];
    next[index] = value;
    setDigits(next);
    if (value && index < 5) inputsRef.current[index + 1]?.focus();
  }

  function handleKeyDown(index: number, e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (missingUserId) {
      toast.error("Missing account id — please register again to get a fresh code");
      return;
    }
    const otp = digits.join("");
    if (otp.length !== 6) {
      toast.error("Enter the full 6-digit code");
      return;
    }
    setLoading(true);
    try {
      await dispatch(verifyOtp({ userId, otp })).unwrap();
      toast.success("Email verified — you can log in now");
      router.push("/login");
    } catch (err: any) {
      toast.error(err || "Invalid or expired OTP");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell
      eyebrow="Step 2 of 2"
      title="Verify your email"
      subtitle={`Enter the 6-digit code we sent to ${email}.`}
    >
      {missingUserId && (
        <div className="mb-6 flex items-start gap-2.5 rounded border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            We couldn&apos;t find your account id for this link, so verification will fail.{" "}
            <Link href="/register" className="font-semibold underline">
              Register again
            </Link>{" "}
            to get a fresh code.
          </span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="flex justify-between gap-2">
          {digits.map((digit, i) => (
            <input
              key={i}
              ref={(el) => {
                inputsRef.current[i] = el;
              }}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              inputMode="numeric"
              maxLength={1}
              disabled={missingUserId}
              className="h-14 w-12 rounded border border-sand-200 dark:border-white/10 bg-white text-center text-xl font-bold text-ink dark:text-sand-50 outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100 disabled:cursor-not-allowed disabled:opacity-50"
            />
          ))}
        </div>

        <Button
          type="submit"
          loading={loading}
          fullWidth
          size="lg"
          icon={<ShieldCheck className="h-4 w-4" />}
          disabled={missingUserId}
        >
          Verify & continue
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-ink/55 dark:text-sand-50/55">
        Didn&apos;t get a code? Check your spam folder or try registering again.
      </p>
    </AuthShell>
  );
}

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={null}>
      <OtpForm />
    </Suspense>
  );
}
