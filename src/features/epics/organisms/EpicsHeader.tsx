"use client";
import Link from "next/link";
import AddIcon from "@/assets/Addicon.svg";
import { useProject } from "@/context/ProjectContext";
export default function EpicsHeader() {
  const { isLoading, currentProject } = useProject();

  return (
    <>
      <div className="ml-8 hidden gap-1 text-center sm:ml-17 sm:flex">
        <Link
          href={"/project"}
          className="text-palette-008-60 text-label-medium-2 mr-2 hover:cursor-pointer"
        >
          Projects
        </Link>
        <span className="mt-1">
          <AddIcon width={3.7} height={6} />
        </span>
        <span className="text-palette-008-60 text-label-medium-2 mr-2 hover:cursor-pointer">
          {isLoading || !currentProject ? "Loading..." : currentProject.name}
        </span>
        <span className="mt-1">
          <AddIcon width={3.7} height={6} />
        </span>
        <span className="text-palette-008-60 text-label-medium-2 ml-2">
          Epics
        </span>
        <span className="mt-1 ml-2">
          <AddIcon width={3.7} height={6} />
        </span>
        <span className="text-primary text-label-medium-2 ml-2">New Epic</span>
      </div>

      <div className="mb-8 ml-10 flex items-center justify-between py-4 sm:ml-11">
        <div className="ml-7 text-start">
          <h2 className="text-heading-h1 text-primary">Create New Epics</h2>
          <span className="text-body-large text-palette-001">
            Define a major project phase or high-level milestone to group <br />
            related tasks and track architectural progress.
          </span>
        </div>
      </div>
    </>
  );
}
