"use client";
import Burger from "@/assets/Burger.svg";
import { useEffect, useState } from "react";

type NavbarProps = {
  isMenuOpen: boolean;
  onMenuClick: () => void;
};

export default function Navbar({ onMenuClick, isMenuOpen }: NavbarProps) {
  const [fullName, setFullName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  useEffect(() => {
    async function getUserData() {
      try {
        const response = await fetch("/api/auth/user");
        const data = await response.json();
        if (!response.ok) {
          return;
        }
        setFullName(data.user.name);
        setJobTitle(data.user.job_title);
      } catch {
        return;
      }
    }

    getUserData();
  }, []);

  function getInitials(name: string) {
    const words = name.trim().split(/\s+/);

    if (words.length === 1) {
      return words[0].slice(0, 2).toUpperCase();
    }

    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return (
    <>
      {isMenuOpen ? (
        ""
      ) : (
        <div className="bg-background flex items-center justify-between gap-4 px-6 py-3 sm:justify-end">
          <div className="flex w-full items-center gap-4 sm:hidden">
            <button onClick={onMenuClick} className="hover:cursor-pointer">
              <Burger width={18} height={12} />
            </button>
            <h3 className="text-heading-h3 text-primary">TASKLY</h3>
          </div>
          <div className="hidden sm:block">
            <h2 className="text-label-medium text-primary">{fullName}</h2>
            <p className="text-primary text-label-medium-2 text-right">
              {jobTitle}
            </p>
          </div>

          <div className="bg-primary text-label-large text-background rounded-xl p-3">
            {getInitials(fullName)}
          </div>
        </div>
      )}

      <div className="border-palette-004/20 mb-5 border-[0.5px]"></div>
    </>
  );
}
