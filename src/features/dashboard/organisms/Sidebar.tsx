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
      className={` ${isMenuOpen ? "fixed inset-0 z-50 flex w-full" : "hidden"} text-body-medium bg-palette-003 h-dvh flex-col px-3 sm:static sm:z-auto sm:flex sm:h-auto ${isCollapsed ? "sm:w-20" : "sm:w-64"}`}
    >
      <div className="flex">
        <Brand isCollapsed={isCollapsed} />
        {isMenuOpen && (
          <button onClick={onMenuClick}>
            <Close width={14} height={14} />
          </button>
        )}
      </div>

      <MainNavigation isCollapsed={isCollapsed} onMenuClose={onMenuClick} />

      <div className="flex flex-1 flex-col justify-between">
        <div className="min-h-50">
          <ProjectNavigation
            isCollapsed={isCollapsed}
            onMenuClose={onMenuClick}
          />
        </div>

        <SidebarActions
          isCollapsed={isCollapsed}
          onToggle={() => setIscollapsed(!isCollapsed)}
          isMenuOpen={isMenuOpen}
        />
      </div>
    </div>
  );
}
