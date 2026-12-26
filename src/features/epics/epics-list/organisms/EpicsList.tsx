import CreatedBy from "@/assets/createdBy.svg";
import Date from "@/assets/Date.svg";

export default function EpicsList() {
  return (
    <div className="grid w-full grid-cols-1 gap-6 px-4 lg:grid-cols-2">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="bg-background rounded-xll before:bg-primary relative w-full min-w-0 p-4 before:absolute before:top-0 before:bottom-0 before:left-0 before:w-1 before:rounded-l-full"
        >
          <div className="text-caption text-primary bg-palette-002 mb-4 w-fit p-1">
            EPIC-102
          </div>

          <h4 className="text-heading-h3 text-primary mb-3">
            Sustainable Materials Integration
          </h4>

          <div className="mb-2 flex">
            <div className="bg-primary text-label-large text-background mr-3 size-12 shrink-0 rounded-xl p-3 text-center">
              AM
            </div>

            <div>
              <p className="text-palette-001 text-body-medium">Assignee</p>
              <p className="text-primary text-label-medium">Alice Moore</p>
            </div>
          </div>

          <div className="border-palette-001/20 mb-1 border-[0.5px]"></div>

          <div className="flex w-full items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <CreatedBy width={11} height={9} />

              <span className="text-palette-001 text-body-small-2 flex gap-1">
                Created by:
                <span className="text-primary text-label-medium">
                  Sarah jenkis
                </span>
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <Date width={10} height={9} />

              <span className="text-palette-011-80 text-label-medium">
                22 OCT 2026
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
