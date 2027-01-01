"use client";
import EpicListHeader from "../molecules/EpicListHeader";
import AddIcon from "@/assets/Cross.svg";
import Search from "@/assets/Search.svg";
import Link from "next/link";
import { useParams } from "next/navigation";

type ListHeaderProps = {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
};
export default function ListHeader({
  searchTerm,
  setSearchTerm,
}: ListHeaderProps) {
  const params = useParams<{ projectId: string }>();
  const projectId = params.projectId;
  return (
    <div className="mb-10">
      <EpicListHeader />

      <div className="mt-4 ml-8 flex items-center justify-between max-[800px]:mx-auto max-[800px]:justify-center">
        <h2 className="text-heading-h1 text-primary max-[800px]:hidden">
          Project Epics
        </h2>

        <div className="flex items-center justify-center gap-1 max-[800px]:w-full max-[800px]:max-w-md">
          <div className="relative w-[90%] min-w-0 sm:w-full">
            <Search width={10} height={10} className="absolute top-4 left-2" />

            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              type="search"
              className="bg-palette-002 h-10 w-full rounded-sm pr-3 pl-7 outline-none"
              placeholder="Search epics..."
              name=""
              id=""
            />
          </div>

          <Link
            href={`/project/${projectId}/epics/new`}
            className="text-background bg-palette-058-20 text-label-medium mr-8 ml-2 w-full rounded-sm px-4 py-3 hover:cursor-pointer max-[800px]:hidden min-[800px]:w-40"
          >
            <span className="flex items-center justify-center gap-1">
              <AddIcon width={11} height={11} />
              New Epic
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
