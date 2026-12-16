import React from "react";
import AddProjectHeader from "../../components/shared/AddProjectHeader";
import EditForm from "../organisms/EditForm";

export default function EditProjectPage() {
  return (
    <div>
      <AddProjectHeader title="Edit Project" />
      <EditForm />
    </div>
  );
}
