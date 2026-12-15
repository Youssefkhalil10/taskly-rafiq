"use client";

import { useState } from "react";

import Sidebar from "../organisms/Sidebar";
import Navbar from "../organisms/Navbar";
import MobileView from "../molecules/MobileView";
import { ProjectProvider } from "@/context/ProjectContext";

type DashboardTemplateProps = {
  children: React.ReactNode;
  user: {
    name: string;
    job_title: string;
  } | null;
};

export default function DashboardTemplate({
  children,
  user,
}: DashboardTemplateProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleMenuClick() {
    setIsMenuOpen((prev) => !prev);
  }
  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <ProjectProvider>
      <div className="flex h-screen overflow-hidden">
        <Sidebar isMenuOpen={isMenuOpen} onMenuClick={closeMenu} />

        <div className="flex min-w-0 flex-1 flex-col">
          <Navbar
            isMenuOpen={isMenuOpen}
            onMenuClick={handleMenuClick}
            user={user}
          />

          <main className="min-h-0 flex-1 overflow-y-auto">{children}</main>

          <div className="sm:hidden">
            <MobileView isMenuOpen={isMenuOpen} />
          </div>
        </div>
      </div>
    </ProjectProvider>
  );
}
