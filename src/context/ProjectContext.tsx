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
  const [isLoading, setIsLoading] = useState(false);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!projectId) return;

    async function getCurrentProject() {
      try {
        const projects = await getProjects();
        const project = projects.find(
          (project: { id: string | undefined }) => project.id === projectId,
        );
        setCurrentProject(project ?? null);
      } catch {
        setCurrentProject(null);
      } finally {
        setIsLoading(false);
      }
    }
    getCurrentProject();
  }, [projectId]);
  return (
    <projectContext.Provider
      value={{ currentProject: projectId ? currentProject : null, isLoading }}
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
