"use client";

import { useState } from "react";

import Sidebar from "../organisms/Sidebar";
import Navbar from "../organisms/Navbar";
import MobileView from "../molecules/MobileView";

type DashboardTemplateProps = {
  children: React.ReactNode;
};

export default function DashboardTemplate({
  children,
}: DashboardTemplateProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleMenuClick() {
    setIsMenuOpen((prev) => !prev);
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar isMenuOpen={isMenuOpen} onMenuClick={handleMenuClick} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar isMenuOpen={isMenuOpen} onMenuClick={handleMenuClick} />

        <main className="flex-1">{children}</main>

        <div className="sm:hidden">
          <MobileView isMenuOpen={isMenuOpen} />
        </div>
      </div>
    </div>
  );
}
