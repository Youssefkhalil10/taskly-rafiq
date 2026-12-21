"use client";
import Button from "@/components/ui/atoms/Button";
import FormField from "../molecules/FormField";
import { useForm, useWatch } from "react-hook-form";
import ForgetBack from "@/assets/ForgetBack.svg";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import PasswordField from "../molecules/PasswordField";
import {
  resetPasswordSchema,
  resetPasswordValues,
} from "../schemas/resetPassword";
import RequirePassword from "../molecules/RequirePassword";
import { resetPassword } from "../logic/resetPassword";
import { useRouter } from "next/navigation";
export default function ResetForm() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<resetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
    },
  });
  const [error, setError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isRecoveryLoading, setIsRecoveryLoading] = useState(true);
  const [isRecoveryReady, setIsRecoveryReady] = useState(false);
  const [remain, setRemain] = useState(0);
  const router = useRouter();

  useEffect(() => {
    if (!isSuccess) return;

    if (remain === 0) {
      router.replace("/login");
      return;
    }
    const timer = setTimeout(() => {
      setRemain((prev) => prev - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [isSuccess, remain, router]);
  useEffect(() => {
    async function handleRecoverySession() {
      const hash = window.location.hash;

      if (!hash) {
        setError(true);
        setIsRecoveryLoading(false);
        return;
      }

      const params = new URLSearchParams(hash.slice(1));

      const accessToken = params.get("access_token");
      const type = params.get("type");

      if (!accessToken || type !== "recovery") {
        setError(true);
        return;
      }

      try {
        const response = await fetch("/api/auth/recovery-session", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ accessToken }),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message);
        }

        window.history.replaceState(null, "", window.location.pathname);
        setIsRecoveryReady(true);
        setError(false);
      } catch {
        setError(true);
      } finally {
        setIsRecoveryLoading(false);
      }
    }

    handleRecoverySession();
  }, []);
  async function onSubmit(formValues: resetPasswordValues) {
    try {
      setError(false);
      await resetPassword(formValues);
      setIsSuccess(true);
      setRemain(3);
    } catch {
      setError(true);
    }
  }

  const passwordValue =
    useWatch({
      control,
      name: "password",
    }) || "";
  const hasMinLength = passwordValue.length >= 8;
  const hasCharsAndNumber =
    /[A-Z]/.test(passwordValue) &&
    /[a-z]/.test(passwordValue) &&
    /[0-9]/.test(passwordValue);
  const hasSpecialChar = /[!@#$%^&*]/.test(passwordValue);
  const hasNoWhitespace =
    passwordValue.length > 0 && /^\S*$/.test(passwordValue);
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full">
      <div className="mt-4 gap-1.5 text-center md:text-start">
        <h2 className="text-primary text-heading-h2 mb-5">
          Create a New Password
        </h2>
        <p className="text-palette-001 text-body-medium-2 mb-6">
          Create a new, strong password to secure your workstation{" "}
          <br className="hidden md:block" />
          access.
        </p>
      </div>
      <div className="w-[96%]">
        <p className="text-palette-012 mb-6">
          <PasswordField
            error={errors.password?.message}
            register={register}
            title="New"
            name="password"
          />
        </p>
        <span className="text-palette-012">
          <FormField
            label="Confirm Password"
            placeholder="Enter your confirm password"
            type="password"
            name="confirmPassword"
            register={register}
            error={errors.confirmPassword?.message}
          />
        </span>

        <div className="mt-6">
          <RequirePassword
            hasCharsAndNumber={hasCharsAndNumber}
            hasMinLength={hasMinLength}
            hasSpecialChar={hasSpecialChar}
            hasNoWhitespace={hasNoWhitespace}
          />
        </div>

        <div className="flex flex-col-reverse md:block">
          <div className="mt-2 mb-2 md:mt-6 md:mb-6">
            <Button
              disabled={
                isSubmitting ||
                isRecoveryLoading ||
                !isRecoveryReady ||
                isSuccess
              }
              type="submit"
              className="disabled:from-[#94A3B8] disabled:to-[#94A3B8]"
            >
              {isRecoveryLoading
                ? "Verifying..."
                : isSubmitting
                  ? "Updating..."
                  : "Update Password"}
            </Button>
          </div>
          {error && (
            <p className="text-status-error text-body-small mt-2">
              Something went wrong. Please try again.
            </p>
          )}
          {isSuccess && (
            <p className="text-status-success text-body-small mt-3">
              Your password has been updated successfully. You can now log in{" "}
              {remain} seconds...
            </p>
          )}
        </div>

        <div>
          <Link className="mt-4 flex justify-center gap-1" href={"/login"}>
            <ForgetBack width={16} height={16} className={"mt-6.5 md:mt-1"} />
            <span className="text-body-medium mt-6 md:mt-0">
              Back to log in
            </span>
          </Link>
        </div>
      </div>
    </form>
  );
}
