import AddTask from "@/assets/AddTask-v1.svg";
import TaskTemplate from "../molecules/TaskTemplate";
import NoTasks from "../molecules/NoTasks";
const taskStatuses = [
  { name: "TODO", color: "bg-palette-004", task: true },
  { name: "In Progress", color: "bg-primary" },
  {
    name: "Blocked",
    color: "bg-status-error",
    background: "bg-palette-030",
    text: "text-palette-033",
  },
  { name: "In Review", color: "bg-palette-012" },
  { name: "Ready for QA", color: "bg-primary" },
  { name: "Reopened", color: "bg-status-error" },
  { name: "Ready for Prod", color: "bg-palette-020" },
  {
    name: "Done",
    color: "bg-palette-020",
    background: "bg-status-success",
  },
];
export default function TasksTable() {
  return (
    <div className="h-full min-h-0 w-full min-w-0 overflow-hidden">
      <div className="flex h-full min-h-0 flex-col gap-4 overflow-y-auto md:flex-row md:overflow-x-auto md:overflow-y-auto">
        {taskStatuses.map((status) => (
          <div key={status.name} className="w-full shrink-0 md:w-[288px]">
            {/* TODO Column */}
            <div className="ml-10 flex items-center gap-2">
              <div className={`${status.color} h-2 w-2 rounded-full`} />
              <span className="text-palette-009 text-label-medium-2">
                {status.name}
              </span>
              <span
                className={`${status.text ? status.text : "text-primary"} ${status.background ? status.background : "bg-palette-014"} text-label-medium-2 rounded-sm px-2 py-1`}
              >
                0
              </span>
            </div>

            {/* Add New Task */}
            <div className="border-palette-008-60/50 mt-4 w-full rounded-md border border-dashed p-2 px-10 md:ml-10 md:w-[288px]">
              <p className="text-palette-008-60 text-label-medium-2 flex items-center justify-center gap-1">
                <AddTask width={11} height={11} />
                Add New Task
              </p>
            </div>

            {/* No Tasks */}
            {status.task ? <TaskTemplate /> : <NoTasks />}
          </div>
        ))}
      </div>
    </div>
  );
}
