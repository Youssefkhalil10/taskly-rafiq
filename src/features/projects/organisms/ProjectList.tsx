import AddProject from "../molecules/AddProject";
import Pagenation from "../molecules/Pagenation";
import ProjectCard from "../molecules/ProjectCard";
import { Project } from "../types/project";

type ProjectListProps = {
  projects: Project[];
};

export default function ProjectList({ projects }: ProjectListProps) {
  return (
    <>
      <div className="mb-13 grid grid-cols-1 gap-x-4 gap-y-5 px-4 sm:grid-cols-2 lg:grid-cols-3 lg:pl-7">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            id={project.id}
            title={project.name}
            description={project.description}
            created_at={project.created_at}
          />
        ))}
        <AddProject />
      </div>

      <div className="hidden sm:block">
        <Pagenation />
      </div>
    </>
  );
}
