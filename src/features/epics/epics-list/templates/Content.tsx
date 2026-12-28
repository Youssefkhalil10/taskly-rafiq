"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import ListHeader from "../organisms/ListHeader";
import EpicsList from "../organisms/EpicsList";

import { getEpics } from "../logic/getEpics";
import EmptyList from "../molecules/EmptyList";
import ErrorPage from "@/features/projects/molecules/ErrorPage";
import LoadingList from "../molecules/LoadingList";
import LoadingListHeader from "../molecules/LoadingListHeader";
import { getMembers } from "@/features/members/logic/getMembers";

export default function Content() {
  const { projectId } = useParams<{ projectId: string }>();

  const [epics, setEpics] = useState<Awaited<ReturnType<typeof getEpics>>>([]);
  const [members, setMembers] = useState<
    Awaited<ReturnType<typeof getMembers>>
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(false);

        const [epicsData, membersData] = await Promise.all([
          getEpics(projectId),
          getMembers(projectId),
        ]);

        setEpics(epicsData);
        setMembers(membersData);
      } catch {
        setError(true);
      } finally {
        setIsLoading(false);
      }
    };

    if (projectId) {
      fetchData();
    }
  }, [projectId, retryCount]);

  return (
    <div>
      {isLoading ? (
        <>
          <LoadingListHeader />
          <LoadingList />
        </>
      ) : error ? (
        <ErrorPage onRetry={() => setRetryCount((prev) => prev + 1)} />
      ) : epics.length === 0 ? (
        <EmptyList />
      ) : (
        <>
          <ListHeader />
          <EpicsList epics={epics} members={members} />
        </>
      )}
    </div>
  );
}
