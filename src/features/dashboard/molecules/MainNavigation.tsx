import Vector from "@/assets/Vector.svg";
import Projects from "@/assets/projects.svg";
import Link from "next/link";
type MainNavigationProps = {
  isCollapsed: boolean;
};
export default function MainNavigation({ isCollapsed }: MainNavigationProps) {
  return (
    <div className="text-primary">
      <Link
        href={"/project/add"}
        className={`bg-background mt-9 flex items-center gap-1 rounded-sm px-3 py-2.5 hover:cursor-pointer ${isCollapsed ? "mb-2 w-fit justify-center px-0" : ""}`}
      >
        <Projects width={22} height={15.87} />
        {!isCollapsed && <span className="ml-1">Projects</span>}
      </Link>

      <div className="flex items-center gap-3 rounded-md px-3 py-2.5">
        <Vector width={13.87} height={13.87} />
        {!isCollapsed && <span className="gap-1">My Statistics</span>}
      </div>

      <div className="border-palette-004/20 mb-5 border-[0.5px]"></div>
    </div>
  );
}
