import CreatedBy from "@/assets/createdBy.svg";
import DateIcon from "@/assets/Date.svg";

import type { getEpics } from "../logic/getEpics";

type EpicsListProps = {
  epics: Awaited<ReturnType<typeof getEpics>>["epics"];

  observerRef: React.RefObject<HTMLDivElement | null>;
  isFetchingMore: boolean;
  setSelectedEpicTitle: React.Dispatch<React.SetStateAction<string | null>>;
};

export default function EpicsList({
  epics,
  observerRef,
  isFetchingMore,
  setSelectedEpicTitle,
}: EpicsListProps) {
  return (
    <div className="grid w-full grid-cols-1 gap-6 px-4 lg:grid-cols-2">
      {epics.map((epic) => {
        const assignee = epic.assignee;
        const assigneeName = assignee?.name || "Unassigned";

        const initials =
          assigneeName !== "Unassigned"
            ? assigneeName
                .split(" ")
                .map((name) => name[0])
                .join("")
                .slice(0, 2)
                .toUpperCase()
            : "—";

        const creatorName = epic.created_by?.name || "Unknown member";

        return (
          <div
            key={epic.id}
            className="bg-background rounded-xll before:bg-primary relative w-full min-w-0 p-4 before:absolute before:top-0 before:bottom-0 before:left-0 before:w-1 before:rounded-l-full"
          >
            <div className="text-caption text-primary bg-palette-002 mb-4 w-fit p-1">
              EPIC-{epic.epic_number}
            </div>

            <h4
              onClick={() => setSelectedEpicTitle(epic.title)}
              className="text-heading-h3 text-primary mb-3 hover:cursor-pointer"
            >
              {epic.title}
            </h4>

            <div className="mb-2 flex">
              <div className="bg-primary text-label-large text-background mr-3 flex size-12 shrink-0 items-center justify-center rounded-xl p-3">
                {initials}
              </div>

              <div>
                <p className="text-palette-001 text-body-medium">Assignee</p>
                <p className="text-primary text-label-medium">{assigneeName}</p>
              </div>
            </div>

            <div className="border-palette-001/20 mb-1 border-[0.5px]"></div>

            <div className="flex w-full items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <CreatedBy width={11} height={9} />

                <span className="text-palette-001 text-body-small-2 flex gap-1">
                  Created by:
                  <span className="text-primary text-label-medium">
                    {creatorName}
                  </span>
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <DateIcon width={10} height={9} />

                <span className="text-palette-011-80 text-label-medium">
                  {epic.deadline
                    ? new Intl.DateTimeFormat("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })
                        .format(new Date(epic.deadline))
                        .toUpperCase()
                    : "No deadline"}
                </span>
              </div>
            </div>
          </div>
        );
      })}
      <div ref={observerRef} className="h-5 w-full sm:hidden" />

      {isFetchingMore && (
        <p className="col-span-full text-center sm:hidden">
          Loading more epics...
        </p>
      )}
    </div>
  );
}
