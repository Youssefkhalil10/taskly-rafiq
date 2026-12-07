"use client";
import MobileView from "@/features/projects/molecules/MobileView";
import Content from "@/features/projects/templates/Content";
import Navbar from "@/features/projects/templates/Navbar";
import Sidebar from "@/features/projects/templates/Sidebar";
import { useState } from "react";

export default function Page() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div className="flex h-dvh flex-col sm:flex-row">
      <Sidebar
        isMenuOpen={isMenuOpen}
        onMenuClick={() => {
          setIsMenuOpen(false);
        }}
      />

      <main className="flex min-h-0 flex-1 flex-col">
        <Navbar
          isMenuOpen={isMenuOpen}
          onMenuClick={() => {
            setIsMenuOpen((prev) => !prev);
          }}
        />

        <div className="flex-1 overflow-y-auto">
          <Content isMenuOpen={isMenuOpen} />
        </div>
      </main>

      <footer className="sm:hidden">
        <MobileView isMenuOpen={isMenuOpen} />
      </footer>
    </div>
  );
}
