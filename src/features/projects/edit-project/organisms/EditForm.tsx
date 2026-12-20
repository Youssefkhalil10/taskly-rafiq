"use client";
import { useEffect, useState } from "react";
import AddFormHeader from "../../components/shared/AddFormHeader";
import AddFormFields from "../../components/shared/AddFormFields";
import { useForm, useWatch } from "react-hook-form";
import { useRouter } from "next/navigation";
import {
  addProjectSchema,
  AddProjectValues,
} from "../../add-project/schemas/addProjectSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import ProTip from "../../add-project/molecules/ProTip";
import { useProject } from "@/context/ProjectContext";
import { updateProject } from "../logic/updateProject";
export default function EditForm() {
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
  const { isLoading, currentProject } = useProject();

  const [error, setError] = useState("");
  const description = useWatch({
    control,
    name: "description",
  });
  const router = useRouter();
  async function onSubmit(formValues: AddProjectValues) {
    try {
      setError("");
      if (!currentProject?.id) {
        throw new Error("Project ID not found");
      }
      if (
        formValues.name === currentProject.name &&
        formValues.description === currentProject.description
      ) {
        return toast.error("You need to change the values before Save Changes");
      }

      await updateProject(formValues, currentProject.id);

      toast.success("Project updated successfully");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? `Failed to update project: ${error.message}`
          : "Failed to update project",
      );
    }
  }

  useEffect(() => {
    if (currentProject && !isLoading) {
      reset({
        name: currentProject.name,
        description: currentProject.description ?? "",
      });
    }
  }, [reset, currentProject, isLoading]);
  return (
    <div className="mt-10 flex w-full justify-center px-0 sm:px-8">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-background h-fit w-full max-w-2xl rounded-lg"
      >
        <AddFormHeader title="Edit" />

        <div className="flex-1 px-4 sm:px-8">
          <AddFormFields
            description={description}
            register={register}
            errors={errors}
            isSubmitting={isSubmitting}
            title="Edit"
            type="Cancel"
          />
        </div>

        {error && (
          <p className="text-status-error text-body-small mt-8 mb-10 text-center">
            Failed To Edit Project, Try Again Later
          </p>
        )}

        <ProTip />
      </form>
    </div>
  );
}
