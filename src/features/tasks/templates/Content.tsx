import React from "react";
import TasksSearch from "../molecules/TasksSearch";
import TasksTable from "../organisms/TasksTable";

export default function Content() {
  return (
    <div className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden">
      <div className="shrink-0">
        <TasksSearch />
      </div>

      <div className="min-h-0 min-w-0 flex-1 overflow-hidden">
        <TasksTable />
      </div>
    </div>
  );
}
