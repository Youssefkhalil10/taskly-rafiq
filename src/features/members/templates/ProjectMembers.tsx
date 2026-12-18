"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import { ProjectProvider } from "@/context/ProjectContext";
import Members from "../organisms/Members";
import MembersHeader from "../molecules/MembersHeader";
import LoadingMembers from "../organisms/LoadingMembers";
import ErrorPage from "@/features/projects/molecules/ErrorPage";
import { getMembers } from "../logic/getMembers";
import { Member } from "../schemas/membersSchema";

export default function ProjectMembers() {
  const { projectId } = useParams<{ projectId: string }>();

  const [members, setMembers] = useState<Member[]>([]);
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isActive = true;

    async function loadMembers() {
      setError(false);
      setIsLoading(true);

      try {
        const data = await getMembers(projectId);

        if (isActive) {
          setMembers(data);
        }
      } catch {
        if (isActive) {
          setError(true);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    loadMembers();

    return () => {
      isActive = false;
    };
  }, [projectId, retryCount]);

  function handleRetry() {
    setError(false);
    setIsLoading(true);
    setRetryCount((prev) => prev + 1);
  }

  return (
    <div>
      <ProjectProvider>
        {isLoading ? (
          <>
            <LoadingMembers />
          </>
        ) : error ? (
          <ErrorPage onRetry={handleRetry} title="project members" />
        ) : (
          <>
            <MembersHeader title="Project Members" />
            <Members members={members} />
          </>
        )}
      </ProjectProvider>
    </div>
  );
}
