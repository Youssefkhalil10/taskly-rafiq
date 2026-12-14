"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

import Projects from "@/assets/projects.svg";
import Epics from "@/assets/Epics.svg";
import Tasks from "@/assets/Tasks.svg";
import Members from "@/assets/members.svg";
import Details from "@/assets/details.svg";

type MobileViewProps = {
  isMenuOpen: boolean;
};

export default function MobileView({ isMenuOpen }: MobileViewProps) {
  const pathname = usePathname();
  const { projectId } = useParams<{ projectId?: string }>();

  const isAddProjectPage = pathname === "/project/add";

  if (isMenuOpen) return null;

  return (
    <div className="text-palette-005-70 text-caption-2 flex w-full items-center">
      {!projectId || isAddProjectPage ? (
        <Link
          href="/project"

          className="text-primary flex flex-1 flex-col items-center justify-center px-1 py-2"
        >
          <div className="flex h-5 items-center justify-center">
            <Projects width={22} height={15.87} />
          </div>
          <span>Projects</span>
        </Link>
      ) : (
        <>
          <Link
            href={`/project/${projectId}/epics`}
            className="flex flex-1 flex-col items-center justify-center px-1 py-2"
          >
            <div className="flex h-5 items-center justify-center">
              <Epics width={20} height={18} />
            </div>
            <span>Epics</span>
          </Link>

          <Link
            href={`/project/${projectId}/tasks`}
            className="flex flex-1 flex-col items-center justify-center px-1 py-2"
          >
            <div className="flex h-5 items-center justify-center">
              <Tasks width={20} height={15} />
            </div>
            <span>Tasks</span>
          </Link>

          <Link
            href="/project"
            className={`flex flex-1 flex-col items-center justify-center px-1 py-2 ${
              pathname === "/project" ? "text-primary" : ""
            }`}
          >
            <div className="flex h-5 items-center justify-center">
              <Projects width={22} height={15.87} />
            </div>
            <span>Projects</span>
          </Link>

          <Link
            href={`/project/${projectId}/members`}
            className="flex flex-1 flex-col items-center justify-center px-1 py-2"
          >
            <div className="flex h-5 items-center justify-center">
              <Members width={22} height={16} />
            </div>
            <span>Members</span>
          </Link>

          <Link
            href={`/project/${projectId}/details`}
            className="flex flex-1 flex-col items-center justify-center px-1 py-2"
          >
            <div className="flex h-5 items-center justify-center">
              <Details width={20} height={20} />
            </div>
            <span>Details</span>
          </Link>
        </>
      )}
    </div>
  );
}
