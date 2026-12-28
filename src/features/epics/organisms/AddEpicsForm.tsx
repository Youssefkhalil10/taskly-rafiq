"use client";
import RequireIcon from "@/assets/requireIcon.svg";
import Select from "react-select";
import { useEffect, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AddEpicFormData, addEpicSchema } from "../schemas/addEpicsSchema";
import { createEpic } from "../logic/createEpic";
import { toast } from "sonner";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { getMembers } from "@/features/members/logic/getMembers";

type MemberOption = {
  value: string;
  label: string;
};

export default function AddEpicsForm() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({ resolver: zodResolver(addEpicSchema) });
  const description = useWatch({
    control,
    name: "description",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [options, setOptions] = useState<MemberOption[]>([]);
  const [isLoadingMembers, setIsLoadingMembers] = useState(false);
  const router = useRouter();
  const params = useParams();
  const projectIdParam = params.projectId;
  const projectId = Array.isArray(projectIdParam)
    ? projectIdParam[0]
    : projectIdParam;

  const onSubmit = async (data: AddEpicFormData) => {
    try {
      setIsSubmitting(true);

      await createEpic({
        ...data,
        project_id: projectId,
      });

      toast.success("Epic created successfully");
      router.push(`/project/${projectId}/epics`);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (!projectId) return;
    const fetchMembers = async () => {
      try {
        setIsLoadingMembers(true);
        const members = await getMembers(projectId);

        const formattedOptions = members.map((member) => ({
          value: member.user_id,
          label: member.name || member.email || "Unknown member",
        }));

        setOptions(formattedOptions);
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Unable to get members",
        );
      } finally {
        setIsLoadingMembers(false);
      }
    };

    fetchMembers();
  }, [projectId]);

  return (
    <div className="mt-10 ml-1 flex h-auto w-full min-w-0 justify-start px-4 sm:ml-1 sm:px-8 lg:ml-10 lg:w-212">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-background w-212 rounded-lg"
      >
        {/* Title */}
        <div className="mt-10 mb-8 flex w-full max-w-[95%] flex-col items-start justify-between gap-3 px-5 min-[800px]:flex-row sm:px-0">
          <label
            htmlFor="title"
            className="text-caption text-palette-012 min-[800px]:ml-8"
          >
            TITLE <span className="text-status-error">*</span>
          </label>

          <div className="flex w-full min-w-0 flex-col justify-between px-2 min-[800px]:ml-2 min-[800px]:flex-1 min-[800px]:px-0">
            <input
              className="bg-palette-002 w-full min-w-0 rounded-sm border-gray-300 px-2 py-3 outline-none focus:border-0 min-[800px]:ml-34 min-[800px]:w-[80%]"
              type="text"
              id="title"

              {...register("title")}
              placeholder="e.g. Structural Foundation Phase"
            />

            {errors.title && (
              <span className="text-status-error text-label-medium-2 mt-1 flex items-center gap-1 min-[800px]:ml-34">
                <RequireIcon width={11} height={11} />
                Title is required (minimum 3 characters)
              </span>
            )}
          </div>
        </div>

        {/* Description */}
        <div className="mt-10 mb-8 flex w-full max-w-[95%] flex-col items-start gap-3 px-5 min-[800px]:flex-row min-[800px]:justify-start sm:px-0">
          <div className="flex items-center gap-2 min-[800px]:ml-8">
            <label
              htmlFor="description"
              className="text-caption text-palette-012"
            >
              Description
            </label>

            <span className="text-palette-052-60 text-caption-2">Optional</span>
          </div>

          <div className="flex w-full min-w-0 flex-col px-2 min-[800px]:ml-2 min-[800px]:flex-1 min-[800px]:px-0">
            <textarea
              id="description"
              maxLength={500}
              {...register("description")}

              className="bg-palette-002 text-body-large placeholder:text-body-large placeholder:text-palette-048-50 h-30 w-full min-w-0 resize-none rounded-lg border border-gray-300 px-4 pt-3 outline-none min-[800px]:ml-16 min-[800px]:w-[90%]"
              placeholder="Describe the scope and objectives of this epic..."
            />

            {errors.description ? (
              <p className="text-status-error text-body-small mt-2">Error</p>
            ) : (
              <span className="text-caption-2 text-palette-012 mt-1 self-end">
                {description?.length ?? 0}/ 500 characters
              </span>
            )}
          </div>
        </div>

        {/* Assignee & Deadline */}
        <div className="mt-8 mb-8 flex w-full flex-col gap-5 px-5 min-[800px]:ml-8 min-[800px]:flex-row min-[800px]:gap-6 min-[800px]:pr-8">
          <div className="flex w-full min-w-0 flex-col gap-2 min-[800px]:flex-1">
            <label
              htmlFor="assignee"
              className="text-label-medium-2 text-palette-001"
            >
              Assignee
            </label>

            <div className="bg-palette-002">
              <Controller
                name="assignee_id"
                control={control}
                render={({ field }) => (
                  <Select
                    isLoading={isLoadingMembers}
                    loadingMessage={() => "Loading members..."}
                    options={options}
                    value={
                      options.find((option) => option.value === field.value) ??
                      null
                    }
                    onChange={(selectedOption) =>
                      field.onChange(selectedOption?.value ?? null)
                    }
                    onBlur={field.onBlur}
                    placeholder="Select a member"
                    isClearable
                  />
                )}
              />
            </div>
          </div>

          <div className="flex w-full min-w-0 flex-col gap-2 min-[800px]:flex-1">
            <label
              htmlFor="deadline"
              className="text-label-medium-2 text-palette-001"
            >
              Deadline
            </label>

            <input
              type="date"
              id="deadline"
              {...register("deadline")}
              disabled={isSubmitting}
              className="bg-palette-002 w-full min-w-0 rounded-md p-2"
            />
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-8 mr-3 mb-8 flex w-full flex-col-reverse gap-3 px-5 min-[800px]:flex-row min-[800px]:items-center min-[800px]:justify-end">
          <Link
            href={"/project"}
            className="mr-2 w-full rounded-lg py-3 text-center hover:cursor-pointer min-[800px]:w-auto"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={isSubmitting}
            className="text-background bg-palette-058-20 text-label-medium w-full rounded-lg px-4 py-3 hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 min-[800px]:w-40"
          >
            {isSubmitting ? "Creating..." : "Create Epic"}
          </button>
        </div>
      </form>
    </div>
  );
}
