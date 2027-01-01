import AddProject from "../molecules/AddProject";
import Pagenation from "../molecules/Pagenation";
import ProjectCard from "../molecules/ProjectCard";
import { Project } from "../types/project";

type ProjectListProps = {
  projects: Project[];
  totalPage: number;
  currentPage: number;
  observerRef: React.RefObject<HTMLDivElement | null>;
  isFetchingMore: boolean;
};

export default function ProjectList({
  projects,
  totalPage,
  currentPage,
  isFetchingMore,
  observerRef,
}: ProjectListProps) {
  return (
    <>
      <div className="mb-13 grid h-auto grid-cols-1 gap-x-4 gap-y-5 px-4 sm:grid-cols-2 lg:grid-cols-3 lg:pl-7">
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
        <div ref={observerRef} className="h-5 w-full sm:hidden" />

        {isFetchingMore && (
          <p className="col-span-full text-center sm:hidden">
            Loading more projects...
          </p>
        )}
      </div>

      <div className="mt-20 mb-5 hidden sm:block">
        <Pagenation
          totalPage={totalPage}
          currentPage={currentPage}
          basePath={"/project"}
        />
      </div>
    </>
  );
}
