"use client";
import Collaspe from "@/assets/collaspe.svg";
import LogOut from "@/assets/logout.svg";
import Back from "@/assets/back.svg";
import { supabase } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
type SidebarActions = {
  isCollapsed: boolean;
  onToggle: () => void;
  isMenuOpen: boolean;
};
export default function SidebarActions({
  isCollapsed,
  onToggle,
  isMenuOpen,
}: SidebarActions) {
  const router = useRouter();

  async function logOut() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      return;
    }

    router.push("/login");
  }
  return (
    <div>
      <div className="border-palette-004/10 mb-3 border-[0.5px]"></div>
      <div className="">
        <button
          onClick={onToggle}
          className={`${isMenuOpen ? "hidden" : ""} flex items-center gap-3 rounded-md px-3 py-2.5 hover:cursor-pointer`}
        >
          {isCollapsed ? (
            <Back width={11} height={20} />
          ) : (
            <Collaspe width={11} height={20} />
          )}
          {!isCollapsed && <span>Collapse</span>}
        </button>
      </div>
      <div className={"flex items-center gap-3 rounded-md px-3 py-2.5"}>
        <LogOut width={18} height={18} />
        {!isCollapsed && (
          <button onClick={logOut} className="hover:cursor-pointer">
            Log Out
          </button>
        )}
      </div>
    </div>
  );
}
