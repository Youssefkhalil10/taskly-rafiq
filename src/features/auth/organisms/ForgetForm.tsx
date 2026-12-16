"use client";
import Button from "@/components/ui/atoms/Button";
import FormField from "../molecules/FormField";
import { useForm } from "react-hook-form";
import ForgetBack from "@/assets/ForgetBack.svg";
import Link from "next/link";
import SuccessForm from "../molecules/SuccessForm";
import {
  forgetPasswordSchema,
  ForgetPasswordValues,
} from "../schemas/forgetPassword";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgetPassword } from "../logic/forgetPassword";
import { useEffect, useState } from "react";
export default function ForgetForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgetPasswordValues>({
    resolver: zodResolver(forgetPasswordSchema),
    defaultValues: {
      email: "",
    },
  });
  const [error, setError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [remainTime, setRemainTime] = useState(0);
  const [attemp, setAttemp] = useState(0);

  async function onSubmit(formValues: ForgetPasswordValues) {
    try {
      await forgetPassword(formValues);
      setAttemp((prev) => prev + 1);
      setIsSuccess(true);
      setError(false);
      setRemainTime(300);
    } catch {
      setError(true);
    }
  }
  useEffect(() => {
    if (!isSuccess || remainTime <= 0) return;

    const timer = setTimeout(() => {
      setRemainTime((prev) => prev - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [isSuccess, remainTime]);

  const mins = Math.floor(remainTime / 60);
  const secs = remainTime % 60;

  const time = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="ml-2 h-fit w-auto md:w-md"
    >
      <div className="mt-5 mb-8 gap-1.5 text-center md:text-start">
        <h2 className="text-primary text-heading-h1 mb-2">Forget Password?</h2>
        <p className="text-palette-001 text-body-medium-2">
          No worries, we&apos;ll send you reset{" "}
          <br className="hidden max-[400px]:block" /> instructions.
        </p>
      </div>
      <div className="mx-auto w-[90%] max-w-sm px-2 sm:w-full md:mx-0">
        <span className="text-palette-012">
          <FormField
            label="Email address"
            placeholder="Enter your email"
            type="email"
            name="email"
            register={register}
            error={errors.email?.message}
          />
        </span>

        <div className="flex flex-col-reverse md:block">
          <div className="mt-2 mb-2 md:mt-6 md:mb-6">
            <Button
              disabled={
                isSubmitting || (isSuccess && remainTime > 0) || attemp >= 3
              }
              type="submit"
              className="disabled:from-[#94A3B8] disabled:to-[#94A3B8]"
            >
              {isSubmitting
                ? "Sending..."
                : isSuccess
                  ? "Resend"
                  : "Send Reset Link"}
            </Button>
          </div>
          {isSuccess && <SuccessForm time={time} remainTime={remainTime} />}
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
