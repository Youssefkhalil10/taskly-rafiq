"use client";
import Collaspe from "@/assets/collaspe.svg";
import LogOut from "@/assets/logout.svg";
import Back from "@/assets/back.svg";
import { useRouter } from "next/navigation";
import { useState } from "react";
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
  const [isPending, setIsPending] = useState(false);

  async function logOut() {
    setIsPending(true);
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });
      if (!response.ok) {
        setIsPending(false);
        return;
      }
      router.replace("/login");
      router.refresh();
    } catch {
      setIsPending(false);
    }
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
      <div
        className={
          "flex items-center gap-3 rounded-md px-3 py-2.5 hover:cursor-pointer"
        }
      >
        <LogOut width={18} height={18} />
        {!isCollapsed && (
          <button onClick={logOut} className="hover:cursor-pointer">
            {isPending ? "Logging out..." : "Log Out"}
          </button>
        )}
      </div>
    </div>
  );
}
