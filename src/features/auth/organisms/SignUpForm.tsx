"use client";
import { useForm, useWatch } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useState } from "react";

import {
  signUpSchema,
  SignUpValues,
} from "@/features/auth/schemas/signUpSchema";
import { zodResolver } from "@hookform/resolvers/zod";

import FormField from "../molecules/FormField";
import PasswordField from "../molecules/PasswordField";
import Button from "@/components/ui/atoms/Button";
import DoneIcon from "@/assets/done.svg";
import RequireIcon from "@/assets/requir.svg";
import Link from "next/link";
function SignUpForm() {
  const [serverError, setServerError] = useState<string>("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    control,
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
  });

  const router = useRouter();
  async function onSubmit(formValues: SignUpValues) {
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formValues.email,
          password: formValues.password,
          data: {
            name: formValues.name,
            job_title: formValues.jobTitle,
          },
        }),
      });
      const result = await response.json();
      if (!response.ok) {
        setServerError(result.message || "Sign up failed");
        return;
      }
      router.push("/login");
    } catch {
      setServerError("Something went wrong. please try again");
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
  return (
    <>
      <div className="">
        <div className="mb-10 text-center">
          <h2 className="text-heading-h2 text-primary mb-2">
            Create your workspace
          </h2>
          <span className="text-palette-012 text-body-medium-2">
            Join the editorial approach to task management.
          </span>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-6">
            <FormField
              label={"Name"}
              name={"name"}
              type="text"
              error={errors.name?.message}
              placeholder="Enter your full name"
              register={register}
            />
            <span className="text-palette-041 text-caption-2">
              3-50 characters, letters only.
            </span>
          </div>

          <div className="mb-6">
            <FormField
              label="Email"
              name="email"
              type="email"
              error={errors.email?.message}
              placeholder="yourname@company.com"
              register={register}
            />
          </div>

          <div className="mb-6">
            <FormField
              label="Job Title  "
              name="jobTitle"
              type="text"
              optional
              placeholder="e.g. Project Manager"
              register={register}
            />
          </div>

          <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="row-start-1 w-full sm:col-start-1 sm:row-start-1 sm:w-auto">
              <PasswordField
                name="password"
                error={errors.password?.message}
                register={register}
              />
            </div>

            <div className="row-start-3 mt-2 w-full sm:col-start-2 sm:row-start-1 sm:w-auto">
              <FormField
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                error={errors.confirmPassword?.message}
                placeholder="Repeat your password"
                register={register}
              />
            </div>
            <div className="bg-palette-017 text-palette-001 text-caption-2 row-start-2 w-full rounded-md p-4 sm:col-span-2 sm:col-start-1 sm:row-start-2">
              <div className="mb-1 flex gap-1">
                {hasMinLength ? (
                  <DoneIcon width={11.67} height={11.67} />
                ) : (
                  <RequireIcon width={11.67} height={11.67} />
                )}
                <span>At least 8 characters</span>
              </div>
              <div className="mb-1 flex gap-1">
                {hasCharsAndNumber ? (
                  <DoneIcon width={11.67} height={11.67} />
                ) : (
                  <RequireIcon width={11.67} height={11.67} />
                )}
                <span>One uppercase, lowercase, and digit</span>
              </div>

              <div className="flex gap-1">
                {hasSpecialChar ? (
                  <DoneIcon width={11.67} height={11.67} />
                ) : (
                  <RequireIcon width={11.67} height={11.67} />
                )}
                <span>One special character</span>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Button disabled={isSubmitting}>
              {isSubmitting ? "Creating account..." : "Create Account"}
            </Button>
          </div>
          <div>
            {serverError && <p className="text-status-error">{serverError}</p>}
          </div>
        </form>

        <div className="mt-4 text-center">
          <span className="text-body-medium-2 text-palette-012">
            Already have an account?
          </span>
          <Link
            href="/login"
            className="text-primary text-label-medium mt-7 ml-1"
          >
            Log in
          </Link>
        </div>
      </div>
    </>
  );
}

export default SignUpForm;
