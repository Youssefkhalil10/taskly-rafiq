import RequireIcon from "@/assets/requireIcon.svg";
import { FieldErrors, UseFormRegister } from "react-hook-form";
import { AddProjectValues } from "../../add-project/schemas/addProjectSchema";
import Link from "next/link";

type AddFormFieldsProps = {
  register: UseFormRegister<AddProjectValues>;
  errors: FieldErrors<AddProjectValues>;
  isSubmitting: boolean;
  description: string;
  title: string;
  type?: string;
};
export default function AddFormFields({
  register,
  errors,
  isSubmitting,
  description,
  title,
  type,
}: AddFormFieldsProps) {
  return (
    <>
      <div className="mb-8">
        <label htmlFor="name" className="text-caption text-palette-012">
          PROJECT TITLE <span className="text-status-error">*</span>
        </label>
        <input
          className="bg-palette-002 w-full rounded-sm border-gray-300 px-3 py-2 outline-none focus:border-0"
          type="text"
          id="name"
          disabled={isSubmitting}
          {...register("name")}
          placeholder="project title"
        />
        {errors.name && (
          <div className="text-status-error text-body-small mt-2 mb-8 flex items-center gap-1">
            <RequireIcon width={13.33} height={13.33} />
            <span>Project title must be at least 3 characters.</span>
          </div>
        )}
      </div>

      <div className="">
        <div className="flex justify-between">
          <label
            htmlFor="description"
            className="text-caption text-palette-012"
          >
            Description
          </label>
          <span className="text-palette-052-60 text-caption-2">Optional</span>
        </div>
        <div className="flex w-full flex-col items-end">
          <textarea
            id="description"
            {...register("description")}
            disabled={isSubmitting}
            className="bg-palette-002 text-body-large placeholder:text-body-large placeholder:text-palette-048-50 mt-2 h-37 w-full resize-none rounded-lg border border-gray-300 px-4 pt-3 outline-none"
            placeholder="Provide a high-level overview of the project's architectural objectives and key milestones..."
          />

          <span className="text-label-medium-2 text-palette-012 mt-1">
            {description.length}/ 500 characters
          </span>
        </div>
        {errors.description && (
          <p className="text-status-error text-body-small mt-2">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="mt-8 mb-8 flex flex-col-reverse gap-3 px-5 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href={"/project"}
          className="w-full rounded-lg py-3 hover:cursor-pointer sm:w-auto"
        >
          {type ? type : "Back"}
        </Link>

        <button
          type="submit"
          disabled={isSubmitting}
          className="text-background bg-palette-058-20 text-label-medium w-full rounded-lg px-4 py-3 hover:cursor-pointer sm:w-40"
        >
          {title === "Add"
            ? isSubmitting
              ? "Creating..."
              : "Create Project"
            : isSubmitting
              ? "Editing..."
              : "Save Changes"}
        </button>
      </div>
    </>
  );
}
