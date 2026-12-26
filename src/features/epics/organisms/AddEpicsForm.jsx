"use client";

import { useState } from "react";
import AddFormFields from "@/features/projects/components/shared/AddFormFields";
import AddFormHeader from "@/features/projects/components/shared/AddFormHeader";
import { useForm } from "react-hook-form";
import EpicsFields from "./EpicsFields";

export default function AddEpicsForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  async function onSubmit() {}
  return (
    <div className="mt-10 ml-1 flex h-auto w-full min-w-0 justify-start px-4 sm:ml-1 sm:px-8 lg:ml-10 lg:w-212">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-background w-212 rounded-lg"
      >
        <EpicsFields />
      </form>
    </div>
  );
}
