import Project1 from "@/assets/project-1.svg";
import Project2 from "@/assets/project-2.svg";
import Project3 from "@/assets/project-3.svg";
import Button from "@/components/ui/atoms/Button";
import Link from "next/link";

export default function ProjectsEmpty() {
  return (
    <div className="mx-auto mt-45 w-full max-w-xl text-center">
      <div className="bg-palette-003 relative mx-auto mb-11 h-72 w-72 rounded-xl p-4">
        <Project1 className="absolute top-4 right-0" width={100} height={48} />

        <div className="bg-palette-002 absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl px-9 py-6.5">
          <Project2 width={25} height={42.31} />
        </div>

        <Project3 className="absolute bottom-4 left-4" width={45} height={40} />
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
