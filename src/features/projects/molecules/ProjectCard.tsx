import Epics from "@/assets/Epics.svg";
import Tasks from "@/assets/Tasks.svg";
import Members from "@/assets/members.svg";
import Edit from "@/assets/Edit.svg";
import Link from "next/link";

type ProjectCardProps = {
  title: string;
  description: string;
  id: string;
};

const today = new Date();

const formattedDate = today
  .toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
  .toUpperCase();

export default function ProjectCard({
  title,
  description,
  id,
}: ProjectCardProps) {
  return (
    <div className="bg-background border-palette-021-20 h-full min-w-0 rounded-md border">
      <div className="flex h-full flex-col p-4 sm:p-5">
        <h2 className="text-heading-h5 text-primary mb-2 line-clamp-2">
          {title}
        </h2>

        <p className="text-palette-001 text-body-medium-2 mb-2 line-clamp-3">
          {description}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-3">
          <div className="flex flex-1 items-center justify-center gap-1 sm:flex-none sm:justify-start">
            <Epics width={20} height={18} />
            <Link
              href={`/project/${id}/epics`}
              className="text-caption text-primary"
            >
              Epics
            </Link>
          </div>

          <div className="flex flex-1 items-center justify-center gap-1 sm:flex-none sm:justify-start">
            <Tasks width={20} height={18} />
            <Link
              href={`/project/${id}/tasks`}
              className="text-caption text-primary"
            >
              Tasks
            </Link>
          </div>

          <div className="flex flex-1 items-center justify-center gap-1 sm:flex-none sm:justify-start">
            <Members width={20} height={18} />
            <Link
              href={`/project/${id}/members`}
              className="text-caption text-primary"
            >
              Members
            </Link>
          </div>

          <div className="hidden items-center gap-1 sm:flex">
            <Edit width={20} height={18} />
            <Link
              href={`/project/${id}/edit`}
              className="text-caption text-primary"
            >
              Edit
            </Link>
          </div>
        </div>

        <div className="border-palette-001/10 mt-4 border-t" />

        <div className="mt-3 flex items-center justify-between gap-2">
          <p className="text-palette-007 text-label-medium-2">CREATED AT</p>

          <p className="text-palette-001 text-body-medium-3 whitespace-nowrap">
            {formattedDate}
          </p>
        </div>
      </div>
    </div>
  );
}
