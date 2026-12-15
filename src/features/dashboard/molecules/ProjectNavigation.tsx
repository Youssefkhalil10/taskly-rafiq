"use client";
import Link from "next/link";
import Project from "@/assets/project.svg";
import Epics from "@/assets/Epics.svg";
import Tasks from "@/assets/Tasks.svg";
import Members from "@/assets/members.svg";
import Details from "@/assets/details.svg";
import VectorUp from "@/assets/VectorUp.svg";
import { useState } from "react";
import { useParams, usePathname } from "next/navigation";
import { useProject } from "@/context/ProjectContext";

type ProjectNavigationProps = {
  isCollapsed: boolean;
  onMenuClose: () => void;
};

export default function ProjectNavigation({
  isCollapsed,
}: ProjectNavigationProps) {
  const { projectId } = useParams<{ projectId?: string }>();
  const pathName = usePathname();

  const [isMenuOpen, setIsMenuOpen] = useState(true);

  const { currentProject, isLoading } = useProject();
  if (!projectId) return null;

  const navigationItems = [
    {
      label: "Epics",
      href: `/project/${projectId}/epics`,
      Icon: Epics,
      width: 20,
      height: 18,
    },
    {
      label: "Tasks",
      href: `/project/${projectId}/tasks`,
      Icon: Tasks,
      width: 20,
      height: 15,
    },
    {
      label: "Members",
      href: `/project/${projectId}/members`,
      Icon: Members,
      width: 22,
      height: 16,
    },
    {
      label: "Details",
      href: `/project/${projectId}/edit`,
      Icon: Details,
      width: 20,
      height: 20,
    },
  ];

  return (
    <div className="text-primary">
      <div
        className={`bg-palette-002 text-label-medium flex items-center justify-between gap-3 rounded-md px-3 py-2.5 ${
          isCollapsed ? "bg-palette-003 justify-center" : ""
        }`}
      >
        <div className="relative">
          <button
            className="flex items-center gap-2 hover:cursor-pointer"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <Project width={20} height={20} />
            {!isCollapsed && (
              <span>
                {isLoading
                  ? "Loading..."
                  : currentProject?.name
                    ? `${currentProject.name.slice(0, 15)}...`
                    : "Project not found"}
              </span>
            )}
          </button>

          {isCollapsed && isMenuOpen && (
            <div className="bg-palette-002 text-body-medium absolute top-0 left-full z-50 ml-2 w-48 rounded-md p-2 shadow-lg">
              {navigationItems.map(({ label, href, Icon, width, height }) => {
                return (
                  <Link
                    key={label}
                    href={href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-md px-3 py-2 ${
                      pathName === href ? "bg-palette-002" : ""
                    }`}
                  >
                    <Icon width={width} height={height} />
                    <span>{label}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>

        {!isCollapsed && (
          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="hover:cursor-pointer"
          >
            <VectorUp width={10.5} height={4.8} />
          </button>
        )}
      </div>

      {!isCollapsed && isMenuOpen && (
        <div className="bg-background flex flex-col gap-1 px-2 py-2">
          {navigationItems.map(({ label, href, Icon, width, height }) => (
            <Link
              key={label}
              href={href}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 ${
                pathName === href ? "bg-palette-002" : ""
              }`}
            >
              <Icon width={width} height={height} />
              <span>{label}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
