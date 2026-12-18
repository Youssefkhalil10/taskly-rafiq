import React from "react";
import AddProjectHeader from "../../components/shared/AddProjectHeader";
import AddForm from "../organisms/AddForm";

export default function AddProjectPage() {
  return (
    <div>
      <AddProjectHeader title="Add New Project" />
      <AddForm />
    </div>
  );
}
