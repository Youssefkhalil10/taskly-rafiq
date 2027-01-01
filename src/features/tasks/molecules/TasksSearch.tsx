"use client";
import AddIcon from "@/assets/Cross.svg";
import Search from "@/assets/Search.svg";

import TasksHeader from "./TasksHeader";
import Link from "next/link";
export default function TasksSearch() {
  return (
    <div className="mb-10">
      <TasksHeader />

      <div className="mt-4 flex flex-col items-start justify-between gap-4 min-[801px]:flex-row min-[801px]:items-center sm:ml-8">
        <div>
          <h2 className="text-heading-h1 text-primary ml-18 sm:ml-0">
            Active Workboard
          </h2>

          <span className="text-body-medium-2 text-palette-009 max-[825px]:hidden">
            Curating Project Alpha&apos;s production pipeline and milestones.
          </span>
        </div>

        <div className="flex w-full items-center justify-center min-[801px]:w-auto">
          <div className="relative w-full min-w-0 min-[801px]:mr-7 min-[801px]:w-87.5">
            <Search width={10} height={10} className="absolute top-4 left-2" />

            <input
              value={""}
              type="search"
              className="bg-palette-002 h-10 w-full rounded-sm pr-3 pl-7 outline-none sm:w-[95%]"
              placeholder="Search tasks..."
              name=""
              id=""
            />
          </div>
        </div>

        <Link
          href={``}
          className="text-background bg-palette-058-20 text-label-medium mx-auto flex w-full justify-center rounded-sm py-3 hover:cursor-pointer sm:hidden"
        >
          <span className="flex items-center justify-center gap-1">
            <AddIcon width={11} height={11} />
            Add new Task
          </span>
        </Link>
      </div>
    </div>
  );
}
