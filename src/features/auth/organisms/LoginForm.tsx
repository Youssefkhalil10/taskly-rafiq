"use client";
import { useForm } from "react-hook-form";
import { loginInput, loginSchema, loginValues } from "../schemas/logInSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";

import FormField from "../molecules/FormField";
import PasswordField from "../molecules/PasswordField";
import Button from "@/components/ui/atoms/Button";
import { useState } from "react";
import Link from "next/link";
export default function LoginForm() {
  const [errorForm, setErrorForm] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<loginInput, undefined, loginValues>({
    resolver: zodResolver(loginSchema),
  });

  const router = useRouter();

  async function onSubmit(formValues: loginValues) {
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formValues.email,
          password: formValues.password,
          rememberMe: formValues.rememberMe,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setErrorForm(errorData.message);
        return;
      }
      router.push("/project");
    } catch {
      setErrorForm("Somthing went wrong. please try again.");
    }
  }
  return (
    <>
      <div className="">
        <div className="mb-10 text-center">
          <h2 className="text-heading-h2 text-primary mb-2">Welcome Back</h2>
          <span className="text-palette-012 text-body-medium-2">
            Please enter your details to access your workspace.
          </span>
        </div>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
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

        <div className="row-start-1 w-full sm:col-start-1 sm:row-start-1 sm:w-auto">
          <PasswordField
            error={errors.password?.message}
            register={register}
            name="password"
          />
          {errorForm && (
            <p className="text-status-error text-micro">{errorForm}</p>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <div className="">
            <input
              type="checkbox"
              id="rememberMe"
              className="hover:cursor-pointer"
              {...register("rememberMe")}
            />
            <label
              className="text-palette-001 text-body-medium-3 ml-1"
              htmlFor="rememberMe"
            >
              Remeber Me
            </label>
          </div>

          <Link
            href="/forget-password"
            className="text-primary text-body-medium-3"
          >
            Forget Password?
          </Link>
        </div>

        <div className="mt-6 text-center hover:cursor-pointer">
          <Button disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Log in"}
          </Button>
        </div>

        <div className="mt-4 text-center">
          <span className="text-body-medium-2 text-palette-012">
            Dont have an account?
          </span>
          <Link
            href="/sign-up"
            className="text-primary text-label-medium mt-7 ml-1"
          >
            Sign up
          </Link>
        </div>
      </form>
    </>
  );
}
