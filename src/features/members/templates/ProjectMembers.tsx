import { ProjectProvider } from "@/context/ProjectContext";
import React from "react";
import Members from "../organisms/Members";
import MembersHeader from "../molecules/MembersHeader";
import LoadingMembers from "../organisms/LoadingMembers";

export default function ProjectMembers() {
  return (
    <div>
      <ProjectProvider>
        <MembersHeader title="Project Members" />
        <Members />
        {/* <LoadingMembers /> */}
      </ProjectProvider>
    </div>
  );
}
