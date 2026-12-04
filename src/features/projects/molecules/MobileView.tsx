import Projects from "@/assets/projects.svg";
import Epics from "@/assets/Epics.svg";
import Tasks from "@/assets/Tasks.svg";
import Members from "@/assets/members.svg";
import Details from "@/assets/details.svg";
type MobileViewProps = {
  isMenuOpen: boolean;
};
export default function MobileView({ isMenuOpen }: MobileViewProps) {
  return (
    <>
      {isMenuOpen ? (
        ""
      ) : (
        <div className="text-palette-005-70 text-caption-2 flex w-full items-center">
          <button className="flex flex-1 flex-col items-center justify-center px-1 py-2">
            <div className="flex h-5 items-center justify-center">
              <Epics width={20} height={18} />
            </div>
            <span>Epics</span>
          </button>

          <button className="flex flex-1 flex-col items-center justify-center px-1 py-2">
            <div className="flex h-5 items-center justify-center">
              <Tasks width={20} height={15} />
            </div>
            <span>Tasks</span>
          </button>

          <button className="text-primary flex flex-1 flex-col items-center justify-center px-1 py-2">
            <div className="flex h-5 items-center justify-center">
              <Projects width={22} height={15.87} />
            </div>
            <span>Projects</span>
          </button>

          <button className="flex flex-1 flex-col items-center justify-center px-1 py-2">
            <div className="flex h-5 items-center justify-center">
              <Members width={22} height={16} />
            </div>
            <span>Members</span>
          </button>

          <button className="flex flex-1 flex-col items-center justify-center px-1 py-2">
            <div className="flex h-5 items-center justify-center">
              <Details width={20} height={20} />
            </div>
            <span>Details</span>
          </button>
        </div>
      )}
    </>
  );
}
