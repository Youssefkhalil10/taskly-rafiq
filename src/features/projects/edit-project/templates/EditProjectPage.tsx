"use client";
import Link from "next/link";
import AddProjectHeader from "../../components/shared/AddProjectHeader";
import EditForm from "../organisms/EditForm";
import { ProjectProvider, useProject } from "@/context/ProjectContext";

export default function EditProjectPage() {
  const { isLoading, currentProject } = useProject();
  if (isLoading) {
    return <p className="text-primary">Loading...</p>;
  }
  if (!currentProject)
    return (
      <p className="text-status-error p-4">
        Can not find your project, please check if the project is already exist.{" "}
        {
          <Link href={"/project"} className="text-primary">
            Back to projects.
          </Link>
        }
      </p>
    );
  return (
    <div>
      <ProjectProvider>
        <AddProjectHeader title="Edit Project" />
        <EditForm />
      </ProjectProvider>
    </div>
  );
}
