"use client";
import Project from "@/assets/project.svg";
import Epics from "@/assets/Epics.svg";
import Tasks from "@/assets/Tasks.svg";
import Members from "@/assets/members.svg";
import Details from "@/assets/details.svg";
import VectorUp from "@/assets/VectorUp.svg";
import { useState } from "react";

type ProjectNavigationProps = {
  isCollapsed: boolean;
};

export default function ProjectNavigation({
  isCollapsed,
}: ProjectNavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div className="text-primary">
      <div
        className={`bg-palette-002 text-label-medium flex items-center justify-between gap-3 rounded-md px-3 py-2.5 ${isCollapsed ? "bg-palette-003 justify-center" : "justify-between"}`}
      >
        <div className="relative">
          <button
            className="flex items-center gap-2 hover:cursor-pointer"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <Project width={20} height={20} />
            {!isCollapsed && <span>Active Project Na...</span>}
          </button>

          {isCollapsed && isMenuOpen && (
            <div className="bg-palette-002 text-body-medium absolute top-0 left-full z-50 ml-2 w-48 rounded-md p-2 shadow-lg">
              <div>
                <button className="flex items-center gap-3 rounded-md px-3 py-2 hover:cursor-pointer">
                  <Epics width={20} height={18} />
                  <span>Epics</span>
                </button>
              </div>

              <div>
                <button className="flex items-center gap-3 rounded-md px-3 py-2 hover:cursor-pointer">
                  <Tasks width={20} height={15} />
                  <span>Tasks</span>
                </button>
              </div>

              <div>
                <button className="flex items-center gap-3 rounded-md px-3 py-2 hover:cursor-pointer">
                  <Members width={22} height={16} />
                  <span>Members</span>
                </button>
              </div>

              <div>
                <button className="flex items-center gap-3 rounded-md px-3 py-2 hover:cursor-pointer">
                  <Details width={20} height={20} />
                  <span>Details</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {!isCollapsed && (
          <button className="">
            <VectorUp width={10.5} height={4.8} />
          </button>
        )}
      </div>
      <div className={`bg-background ${isCollapsed ? "bg-palette-003" : ""}`}>
        {!isCollapsed && (
          <div className="flex items-center gap-3 rounded-md px-3 py-2">
            <Epics width={20} height={18} />
            <span>Epics</span>
          </div>
        )}

        {!isCollapsed && (
          <div className="flex items-center gap-3 rounded-md px-3 py-2">
            <Tasks width={20} height={15} />
            <span>Tasks</span>
          </div>
        )}

        {!isCollapsed && (
          <div className="flex items-center gap-3 rounded-md px-3 py-2">
            <Members width={22} height={16} />
            <span>Members</span>
          </div>
        )}

        {!isCollapsed && (
          <div className="flex items-center gap-3 rounded-md px-3 py-2">
            <Details width={20} height={20} />
            <span>Details</span>
          </div>
        )}
      </div>
    </div>
  );
}
