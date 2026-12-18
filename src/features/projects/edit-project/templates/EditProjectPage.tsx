import React from "react";
import AddProjectHeader from "../../components/shared/AddProjectHeader";
import EditForm from "../organisms/EditForm";
import { ProjectProvider } from "@/context/ProjectContext";

export default function EditProjectPage() {
  return (
    <div>
      <ProjectProvider>
        <AddProjectHeader title="Edit Project" />
        <EditForm />
      </ProjectProvider>
    </div>
  );
}
