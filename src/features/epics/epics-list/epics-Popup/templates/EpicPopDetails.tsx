import EpicsDetails from "../organisms/EpicsDetails";
import TasksDetails from "../organisms/TasksDetails";
type EpicDetailsProps = {
  title: string;
  //------------------: type about setter use when we sent a setter function when we change the value or rely on old value
  setSelectedEpicTitle: React.Dispatch<React.SetStateAction<string | null>>;
};
export default function EpicPopDetails({
  title,
  setSelectedEpicTitle,
}: EpicDetailsProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-xs sm:items-center sm:p-4">
      <div className="max-h-[95vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white p-6">
        <EpicsDetails
          title={title}
          setSelectedEpicTitle={setSelectedEpicTitle}
        />
        <TasksDetails />
      </div>
    </div>
  );
}
