import Link from "next/link";
import AddIcon from "@/assets/Addicon.svg";
export default function EpicListHeader() {
  return (
    <div className="ml-8 hidden gap-1 text-center sm:flex">
      <Link
        href={"/project"}
        className="text-palette-008-60 text-label-medium-2 mr-2 hover:cursor-pointer"
      >
        Projects
      </Link>
      <span className="mt-1">
        <AddIcon width={3.7} height={6} />
      </span>
      <span className="text-palette-008-60 text-label-medium-2 mr-2 hover:cursor-pointer">
        Rafiq
      </span>
      <span className="mt-1">
        <AddIcon width={3.7} height={6} />
      </span>
      <span className="text-palette-008-60 text-label-medium-2 ml-2">
        Epics
      </span>
    </div>
  );
}
