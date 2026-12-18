"use client";
import AddFormHeader from "../../components/shared/AddFormHeader";
import AddFormFields from "../../components/shared/AddFormFields";
import ProTip from "../molecules/ProTip";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  addProjectSchema,
  AddProjectValues,
} from "../schemas/addProjectSchema";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { creatProject } from "../../logic/createProject";

export default function AddForm() {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<AddProjectValues>({
    resolver: zodResolver(addProjectSchema),
    defaultValues: {
      name: "",
      description: "",
    },
  });
  const [error, setError] = useState("");
  const description = useWatch({
    control,
    name: "description",
  });
  const router = useRouter();
  async function onSubmit(formValues: AddProjectValues) {
    setError("");
    try {
      await creatProject(formValues);

      reset();
      toast.success("Successfully created project!");
      router.push("/project");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong, please try again.",
      );
    }
  }
  return (
    <div className="mt-10 flex w-full justify-center px-0 sm:px-8">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-background h-fit w-full max-w-2xl rounded-lg"
      >
        <AddFormHeader title="Initialize New" />

        <div className="flex-1 px-4 sm:px-8">
          <AddFormFields
            description={description}
            register={register}
            errors={errors}
            isSubmitting={isSubmitting}
            title="Add"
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
