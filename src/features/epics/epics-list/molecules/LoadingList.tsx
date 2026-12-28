export default function LoadingEpics() {
  return (
    <div className="grid w-full grid-cols-1 gap-6 px-4 lg:grid-cols-2">
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="bg-background rounded-xll before:bg-palette-002 relative w-full min-w-0 animate-pulse p-4 before:absolute before:top-0 before:bottom-0 before:left-0 before:w-1 before:rounded-l-full"
        >
          {/* Epic Number */}
          <div className="bg-palette-002 mb-4 h-6 w-20 rounded" />

          {/* Epic Title */}
          <div className="bg-palette-002 mb-3 h-7 w-3/4 rounded" />

          {/* Assignee */}
          <div className="mb-2 flex items-center gap-3">
            <div className="bg-palette-002 size-12 shrink-0 rounded-xl" />

            <div className="flex flex-col gap-2">
              <div className="bg-palette-002 h-3 w-16 rounded" />
              <div className="bg-palette-002 h-4 w-28 rounded" />
            </div>
          </div>

          {/* Divider */}
          <div className="bg-palette-002 mb-2 h-px w-full" />

          {/* Created By and Deadline */}
          <div className="flex items-center justify-between gap-2">
            <div className="bg-palette-002 h-4 w-36 rounded" />
            <div className="bg-palette-002 h-4 w-24 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}
