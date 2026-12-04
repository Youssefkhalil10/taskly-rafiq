"use client";
import { useState } from "react";
import MainNavigation from "../molecules/MainNavigation";
import ProjectNavigation from "../molecules/ProjectNavigation";
import SidebarActions from "../molecules/SidebarActions";
import Brand from "@/components/ui/molecules/Brand";
import Close from "@/assets/close.svg";
type SidebarProps = {
  isMenuOpen: boolean;
  onMenuClick: () => void;
};
export default function Sidebar({ isMenuOpen, onMenuClick }: SidebarProps) {
  const [isCollapsed, setIscollapsed] = useState(false);
  return (
    <div
      className={`${isMenuOpen ? "flex" : "hidden"} text-body-medium bg-palette-003 sh-full flex-col px-3 sm:flex`}
    >
      <div className="flex">
        <Brand isCollapsed={isCollapsed} />
        {isMenuOpen && (
          <button onClick={onMenuClick}>
            <Close width={14} height={14} />
          </button>
        )}
      </div>

      <MainNavigation isCollapsed={isCollapsed} />

      <div
        className={` ${isMenuOpen ? "" : ""} flex flex-1 flex-col justify-between`}
      >
        <ProjectNavigation isCollapsed={isCollapsed} />
        <SidebarActions
          isCollapsed={isCollapsed}
          onToggle={() => setIscollapsed(!isCollapsed)}
          isMenuOpen={isMenuOpen}
        />
      </div>
    </div>
  );
}
