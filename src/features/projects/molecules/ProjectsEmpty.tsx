import Project1 from "@/assets/project-1.svg";
import Project2 from "@/assets/project-2.svg";
import Project3 from "@/assets/project-3.svg";
import Button from "@/components/ui/atoms/Button";
import EmptyProject from "@/assets/EmptyProject.svg";
import Link from "next/link";

export default function ProjectsEmpty() {
  return (
    <div className="mx-auto w-full max-w-xl text-center">
      <div className="relative mx-auto mt-48 mb-11 h-72 w-72 rounded-xl p-4">
        <EmptyProject width={288} height={288} />
      </div>

      <div>
        <h1 className="text-heading-h1 text-primary mb-4">No Projects</h1>

        <p className="text-heading-h5 text-palette-001 mb-11">
          You don’t have any projects yet. Start by defining <br /> your first
          architectural workspace to begin <br /> tracking tasks and epics.
        </p>
      </div>

      <div className="mx-auto mb-15 w-55">
        <Button type="button">
          <Link href={"/project/add"}>Create a new Project</Link>
        </Button>
      </div>
    </div>
  );
}
