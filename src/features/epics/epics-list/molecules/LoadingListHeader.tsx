import AddIcon from "@/assets/Addicon.svg";

export default function LoadingListHeader() {
  return (
    <div className="mb-10 animate-pulse">
      {/* Breadcrumbs */}
      <div className="ml-8 hidden items-center gap-3 sm:flex">
        <div className="bg-palette-002 h-4 w-14 rounded" />
        <AddIcon width={3.7} height={6} />
        <div className="bg-palette-002 h-4 w-16 rounded" />
      </div>

      {/* Title, Search and Button */}
      <div className="mt-4 ml-8 flex items-center justify-between max-[800px]:mx-auto max-[800px]:justify-center">
        <div className="bg-palette-002 h-8 w-40 rounded max-[800px]:hidden" />

        <div className="flex w-full items-center justify-end gap-1 max-[800px]:max-w-md">
          <div className="bg-palette-002 mr-8 ml-2 hidden h-10 w-40 rounded-sm min-[800px]:block" />
          <div className="bg-palette-002 mr-8 ml-2 hidden h-10 w-40 rounded-sm min-[800px]:block" />
        </div>
      </div>
    </div>
  );
}
