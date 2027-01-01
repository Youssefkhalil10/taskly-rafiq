"use client";
import PopDetail from "@/assets/popDetail.svg";
import CopyLink from "@/assets/copyLink.svg";
import Close from "@/assets/close.svg";
import DateIcon from "@/assets/Date.svg";
import { EpicDetailsTyes } from "../types/EpicDeatilsTypes";
import { usePathname, useSearchParams } from "next/navigation";
import { useState } from "react";
type EpicsDetailsProps = {
  epicDetails: EpicDetailsTyes;
  setSelectedEpicId: React.Dispatch<React.SetStateAction<string | null>>;
};
export default function EpicsDetails({
  epicDetails,

  setSelectedEpicId,
}: EpicsDetailsProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isCopied, setIsCopied] = useState(false);

  const handleCopyLink = async () => {
    try {
      const params = new URLSearchParams(searchParams.toString());

      params.set("epicId", epicDetails.id);

      const url = `${window.location.origin}${pathname}?${params.toString()}`;

      await navigator.clipboard.writeText(url);

      setIsCopied(true);

      setTimeout(() => {
        setIsCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Failed to copy link:", error);
    }
  };
  return (
    <div className="mb-8">
      <div className="bg-palette-006-30 mx-auto mt-3 mb-5 h-1 w-12 rounded-full sm:hidden" />
      {/* section 1 */}
      <div className="mb-4 flex justify-between">
        <div className="flex items-center gap-2">
          <PopDetail width={20} height={14} />
          <p className="text-palette-026-60 text-label-medium-2">
            Epic-{epicDetails.epic_number}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div
            className="flex items-center gap-1 hover:cursor-pointer"
            onClick={handleCopyLink}
          >
            <CopyLink width={15} height={7.5} />
            <span className="text-palette-001 text-body-medium">
              {isCopied ? "Copied!" : "Copy Link"}
            </span>
          </div>
          <span
            className="hover:cursor-pointer"
            onClick={() => setSelectedEpicId(null)}
          >
            <Close width={14} height={14} />
          </span>
        </div>
      </div>

      {/* section 2 */}
      <div>
        <h2 className="text-primary text-heading-h3 border-palette-002 mb-3 rounded-xl border-[0.5px] p-2">
          {epicDetails.title}
        </h2>
        <textarea
          name="description"
          id="desctiption"
          defaultValue={epicDetails.description || "no description provided"}
          className="border-palette-002 outline-palette-002 text-primary text-body-large mt-5 mb-8 w-full resize-none rounded-xl border-[0.5px] p-2"
        />
      </div>

      {/* section 3 */}
      <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
        {/* Assignee */}
        <div className="flex flex-col">
          <label className="text-palette-015-40 text-caption">Assignee</label>

          <select className="border-palette-002 outline-palette-002 mt-2 rounded-sm border-[0.5px] p-2">
            <option className="text-primary text-body-medium">
              {epicDetails.assignee?.name || "Unassigned"}
            </option>
          </select>
        </div>

        {/* Deadline */}
        <div className="flex flex-col">
          <label className="text-palette-015-40 text-caption">Deadline</label>
          <p className="border-palette-002 outline-palette-002 text-body-medium text-primary mt-2 flex items-center gap-1 rounded-sm border-[0.5px] p-2">
            <span>
              <DateIcon width={13.5} height={15} />{" "}
            </span>
            {new Date(epicDetails.deadline).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </div>

        {/* Created By */}
        <div className="flex flex-col">
          <label className="text-palette-015-40 text-caption">Created By</label>

          <p className="border-palette-002 text-primary outline-palette-002 text-body-medium mt-2 rounded-sm border-[0.5px] p-2">
            <span className="bg-primary text-background text-caption rounded-2xl p-2">
              {epicDetails.created_by.name
                .split(" ")
                .slice(0, 2)
                .map((name) => name[0])
                .join("") || ""}
            </span>
            {"  "}
            {epicDetails.created_by.name}
          </p>
        </div>

        {/* Created At */}
        <div className="flex flex-col">
          <label className="text-palette-015-40 text-caption">Created At</label>

          <p className="border-palette-002 outline-palette-002 text-body-medium text-primary mt-2 flex items-center gap-1 rounded-sm border-[0.5px] p-2">
            <span>
              <DateIcon width={13.5} height={15} />{" "}
            </span>
            {new Date(epicDetails.created_at).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
