"use client";
import AddTask from "@/assets/addTask.svg";
import NoTasks from "@/assets/NoTasks.svg";
import Cross from "@/assets/Cross.svg";
import Link from "next/link";
import { useParams } from "next/navigation";
export default function TasksDetails() {
  const { projectId } = useParams();
  return (
    <div>
      <div className="mb-6 flex justify-between">
        <h2 className="text-primary text-heading-h5">TASKS</h2>
        <h2 className="text-primary text-label-medium flex items-center justify-center gap-1 hover:cursor-pointer">
          <span>
            <AddTask width={11.5} height={11.5} />
          </span>
          Add Task
        </h2>
      </div>

      <div className="bg-palette-060-30 flex flex-col items-center text-center">
        <span className="mt-12">
          <NoTasks width={45} height={45} />
        </span>

        <h2 className="text-primary text-label-large mt-3">
          No tasks have been added to this epic yet
        </h2>

        <Link
          href={`/project/${projectId}/tasks`}
          className="text-background text-label-medium mt-4 mb-10 flex w-fit items-center justify-center gap-1 rounded-sm bg-[linear-gradient(135deg,#003D9B_0%,#0052CC_100%)] p-3"
        >
          <span>
            <Cross width={12.5} height={12.5} />
          </span>
          Add Task
        </Link>
      </div>

      {/* TASKS */}

      {/* <div className="border-palette-003 flex items-center justify-between rounded-xl border-[0.5px] p-3">
        <div className="flex-col items-center">
          <h3 className="text-primary text-label-medium sm:text-label-large">
            Initial architectural wireframes
          </h3>

          <div className="flex items-center gap-1">
            <span className="bg-primary text-background text-caption rounded-2xl p-2">
              JD
            </span>
            <span className="text-palette-026-60 text-body-small-2">
              John Doe
            </span>
          </div>
        </div>

        <div className="flex-col items-center pr-3">
          <p className="text-palette-026-60 text-caption">Due Date</p>
          <span className="text-palette-005-70 text-body-small">
            12 Oct 2025
          </span>
        </div>
      </div> */}
    </div>
  );
}
