"use client";
import Button from "@/components/ui/atoms/Button";
import FormField from "../molecules/FormField";
import { useForm } from "react-hook-form";
import ForgetBack from "@/assets/ForgetBack.svg";
import Link from "next/link";
import SuccessForm from "../molecules/SuccessForm";
export default function ForgetForm() {
  const { register } = useForm();
  return (
    <form className="ml-2 h-fit w-auto md:w-md">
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
          />
        </span>

        <div className="flex flex-col-reverse md:block">
          <div className="mt-2 mb-2 md:mt-6 md:mb-6">
            <Button type="submit">Send Reset Link</Button>
          </div>
          <SuccessForm />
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
