"use client";
import AddIcon from "@/assets/Addicon.svg";
import { useProject } from "@/context/ProjectContext";
import Link from "next/link";
type AddProjectHeaderProps = {
  title: string;
};

export default function AddProjectHeader({ title }: AddProjectHeaderProps) {
  const { isLoading, currentProject } = useProject();
  return (
    <div className="mt-6 ml-8 hidden sm:block">
      {title === "Add New Project" ? (
        <div className="flex gap-1 text-center">
          <Link
            href={"/project"}
            className="text-palette-008-60 text-label-medium-2 mr-2 hover:cursor-pointer"
          >
            PROJECTS
          </Link>
          <span className="mt-1">
            <AddIcon width={3.7} height={6} />
          </span>
          <span className="text-primary text-label-medium-2 ml-2">
            ADD NEW PROJECT
          </span>
        </div>
      ) : (
        <div className="flex gap-1 text-center">
          <Link
            href={"/project"}
            className="text-palette-008-60 text-label-medium-2 mr-2 hover:cursor-pointer"
          >
            PROJECTS
          </Link>
          <span className="mt-1">
            <AddIcon width={3.7} height={6} />
          </span>
          <span className="text-palette-008-60 text-label-medium-2 ml-2">
            {isLoading ? "Loading.." : currentProject?.name}
          </span>
          <span className="mt-1 ml-2">
            <AddIcon width={3.7} height={6} />
          </span>
          <span className="text-primary text-label-medium-2 ml-2">EDIT</span>
        </div>
      )}

      <div>
        <h1 className="text-primary text-heading-h1 mt-4">{title}</h1>
      </div>
    </div>
  );
}
