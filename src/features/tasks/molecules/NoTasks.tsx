import NoTasksIcon from "@/assets/NoTasks-v1.svg";

export default function NoTasks() {
  return (
    <div
      className={`bg-palette-003 border-palette-008-60/50 mt-3 flex h-157.5 w-full flex-col items-center rounded-md border border-dashed px-10 py-50 text-center md:ml-10 md:w-[288px]`}
    >
      <NoTasksIcon width={27} height={30} />
      <span className="text-palette-004 text-label-medium-2 mt-3">
        No Tasks
      </span>
    </div>
  );
}
