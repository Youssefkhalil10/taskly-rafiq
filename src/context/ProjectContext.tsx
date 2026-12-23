"use client";

import { getProjects } from "@/features/projects/logic/getProjects";
import { Project } from "@/features/projects/types/project";
import { useParams } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";

//create type of context
type projectContextType = {
  currentProject: Project | null;
  isLoading: boolean;
};

type projectProviderProps = {
  children: React.ReactNode;
};

//create context
const projectContext = createContext<projectContextType | null>(null);

function ProjectProvider({ children }: projectProviderProps) {
  const { projectId } = useParams<{ projectId?: string }>();
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [loadedProjectId, setLoadedProjectId] = useState<string | undefined>(
    undefined,
  );

  useEffect(() => {
    if (!projectId) return;

    async function getCurrentProject() {
      try {
        const data = await getProjects(1000, 0);
        const project = data.projects.find(
          (project: { id: string | undefined }) => project.id === projectId,
        );
        setCurrentProject(project ?? null);
      } catch {
        setCurrentProject(null);
      } finally {
        setLoadedProjectId(projectId);
      }
    }
    getCurrentProject();
  }, [projectId]);
  return (
    <projectContext.Provider
      value={{
        currentProject: loadedProjectId === projectId ? currentProject : null,
        isLoading: Boolean(projectId) && loadedProjectId !== projectId,
      }}
    >
      {children}
    </projectContext.Provider>
  );
}

function useProject() {
  const context = useContext(projectContext);
  if (context === null)
    throw new Error("useContext cannot use outside provider");
  return context;
}

export { useProject, ProjectProvider };
