"use client";
import AddIcon from "@/assets/Addicon.svg";
import Button from "@/components/ui/atoms/Button";
import { useProject } from "@/context/ProjectContext";
import Link from "next/link";
import InviteMember from "@/assets/Invite Member.svg";
type MembersHeaderProps = {
  title: string;
};

export default function MembersHeader({ title }: MembersHeaderProps) {
  const { isLoading, currentProject } = useProject();
  return (
    <div className="mt-6 ml-8">
      <div className="hidden gap-1 text-center sm:flex">
        <Link
          href={"/project"}
          className="text-palette-008-60 text-label-medium-2 mr-2 hover:cursor-pointer"
        >
          PROJECTS
        </Link>
        <span className="mt-1">
          <AddIcon width={3.7} height={6} />
        </span>
        <span className="text-palette-008-60 text-label-medium-2 ml-2">
          {isLoading ? "Loading.." : currentProject?.name}
        </span>
        <span className="mt-1 ml-2">
          <AddIcon width={3.7} height={6} />
        </span>
        <span className="text-primary text-label-medium-2 ml-2">Members</span>
      </div>

      <div className="flex items-center justify-between gap-4 px-0 md:flex-row md:gap-2 md:px-0">
        <h1 className="text-primary text-heading-h2 md:text-heading-h1 mt-3 whitespace-nowrap md:mt-0">
          {title}
        </h1>

        <div className="hidden sm:block md:mr-6">
          {isLoading ? (
            <div className="bg-palette-017/30 h-10 w-50 animate-pulse rounded-md" />
          ) : (
            <button
              type="button"
              className="text-label-medium-2 md:text-label-large mt-3 w-full max-w-50 rounded-md bg-gradient-to-r from-[#003D9B] to-[#0052CC] px-3 py-3 text-white hover:cursor-pointer sm:px-4 md:px-6"
            >
              <span className="flex items-center justify-center gap-1 whitespace-nowrap">
                <InviteMember
                  width={18.33}
                  height={13.33}
                  className="shrink-0"
                />
                <Link href="">Invite Member</Link>
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
