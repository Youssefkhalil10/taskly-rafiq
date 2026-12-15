"use client";
import AddFormHeader from "../molecules/AddFormHeader";
import AddFormFields from "../molecules/AddFormFields";
import ProTip from "../molecules/ProTip";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  addProjectSchema,
  AddProjectValues,
} from "../schemas/addProjectSchema";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
export default function AddForm() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<AddProjectValues>({
    resolver: zodResolver(addProjectSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });
  const [error, setError] = useState("");
  const description = watch("description");
  const router = useRouter();
  async function onSubmit(formValues: AddProjectValues) {
    setError("");
    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formValues),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result?.message || "Failed to create project.");
        return;
      }

      reset();
      toast.success("Successfully created project!");
      router.push("/project");
    } catch {
      setError("something went wrong, please try again.");
    }
  }
  return (
    <div className="mt-10 flex w-full justify-center px-0 sm:px-8">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-background h-fit w-full max-w-2xl rounded-lg"
      >
        <AddFormHeader />

        <div className="flex-1 px-4 sm:px-8">
          <AddFormFields
            description={description}
            register={register}
            errors={errors}
            isSubmitting={isSubmitting}
          />
        </div>

        {error && (
          <p className="text-status-error text-body-small mt-8 mb-10 text-center">
            Failed To Add New Project, Try Again Later
          </p>
        )}

        <ProTip />
      </form>
    </div>
  );
}
