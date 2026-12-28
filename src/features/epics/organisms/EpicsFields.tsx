"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import RequireIcon from "@/assets/requireIcon.svg";
import Link from "next/link";

export default function EpicsFields() {
  const {
    register,
    formState: { errors },
  } = useForm();

  const [isSubmitting, setIsSubmitting] = useState(false);

  return (
    <div className="w-full min-w-0">
      {/* Title */}
      <div className="mt-10 mb-8 flex w-full max-w-[95%] flex-col items-start justify-between gap-3 px-5 min-[800px]:flex-row sm:px-0">
        <label
          htmlFor="name"
          className="text-caption text-palette-012 min-[800px]:ml-8"
        >
          TITLE <span className="text-status-error">*</span>
        </label>

        <div className="flex w-full min-w-0 flex-col justify-between px-2 min-[800px]:ml-2 min-[800px]:flex-1 min-[800px]:px-0">
          <input
            className="bg-palette-002 w-full min-w-0 rounded-sm border-gray-300 px-2 py-3 outline-none focus:border-0 min-[800px]:ml-34 min-[800px]:w-[80%]"
            type="text"
            id="name"
            disabled={isSubmitting}
            {...register("name")}
            placeholder="e.g. Structural Foundation Phase"
          />

          <span className="text-status-error text-label-medium-2 mt-1 flex items-center gap-1 min-[800px]:ml-34">
            <RequireIcon width={11} height={11} />
            Title is required (minimum 3 characters)
          </span>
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
            {...register("description")}
            disabled={isSubmitting}
            className="bg-palette-002 text-body-large placeholder:text-body-large placeholder:text-palette-048-50 h-30 w-full min-w-0 resize-none rounded-lg border border-gray-300 px-4 pt-3 outline-none min-[800px]:ml-16 min-[800px]:w-[90%]"
            placeholder="Describe the scope and objectives of this epic..."
          />

          {errors.description ? (
            <p className="text-status-error text-body-small mt-2">Error</p>
          ) : (
            <span className="text-caption-2 text-palette-012 mt-1 self-end">
              0/ 500 characters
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

          <select
            name="assignee"
            id="assignee"
            className="bg-palette-002 w-full min-w-0 rounded-md p-2"
          >
            <option value="1">Select a member</option>
          </select>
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
            name="deadline"
            id="deadline"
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
          className="text-background bg-palette-058-20 text-label-medium w-full rounded-lg px-4 py-3 hover:cursor-pointer min-[800px]:w-40"
        >
          Create Epic
        </button>
      </div>
    </div>
  );
}
