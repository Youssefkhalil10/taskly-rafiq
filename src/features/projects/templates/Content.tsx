"use client";
import { useEffect, useState } from "react";
import { getProjects } from "../logic/getProjects";
import ErrorPage from "../molecules/ErrorPage";
import LoadingProjects from "../molecules/LoadingProjects";
import ProjectsEmpty from "../molecules/ProjectsEmpty";
import ProjectHeader from "../organisms/ProjectHeader";
import ProjectList from "../organisms/ProjectList";
import { Project } from "../types/project";

export default function Content() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);
  useEffect(() => {
    let isActive = true;
    async function loadProjects() {
      setError(false);
      setIsLoading(true);

      try {
        const data = await getProjects();
        if (isActive) {
          setProjects(data);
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
    loadProjects();
    return () => {
      isActive = false;
    };
  }, [retryCount]);

  function handleRetry() {
    setError(false);
    setIsLoading(true);
    setRetryCount((prev) => prev + 1);
  }

  return (
    <div className="flex flex-1 flex-col overflow-y-auto">
      {isLoading ? (
        <>
          <ProjectHeader isLoading={isLoading} />
          <LoadingProjects />
        </>
      ) : error ? (
        <ErrorPage onRetry={handleRetry} />
      ) : projects.length === 0 ? (
        <ProjectsEmpty />
      ) : (
        <>
          <ProjectHeader isLoading={isLoading} />

          <ProjectList projects={projects} />
        </>
      )}
    </div>
  );
}
