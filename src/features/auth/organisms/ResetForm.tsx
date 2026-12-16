"use client";
import Button from "@/components/ui/atoms/Button";
import FormField from "../molecules/FormField";
import { useForm, useWatch } from "react-hook-form";
import ForgetBack from "@/assets/ForgetBack.svg";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import PasswordField from "../molecules/PasswordField";
import {
  resetPasswordSchema,
  resetPasswordValues,
} from "../schemas/resetPassword";
import RequirePassword from "../molecules/RequirePassword";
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

  async function onSubmit(formValues: resetPasswordValues) {}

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
          />
        </div>

        <div className="flex flex-col-reverse md:block">
          <div className="mt-2 mb-2 md:mt-6 md:mb-6">
            <Button
              disabled={isSubmitting}
              type="submit"
              className="disabled:from-[#94A3B8] disabled:to-[#94A3B8]"
            >
              {isSubmitting ? "Updating..." : "Update Password"}
            </Button>
          </div>
          {error && (
            <p className="text-status-error text-body-small mt-2">
              Something went wrong. Please try again.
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
