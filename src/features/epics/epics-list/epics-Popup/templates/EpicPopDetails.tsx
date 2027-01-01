"use client";
import { useEffect, useState } from "react";
import EpicsDetails from "../organisms/EpicsDetails";
import TasksDetails from "../organisms/TasksDetails";
import { getEpicDetails } from "../logic/getEpicDetails";
import { useParams } from "next/navigation";
import { EpicDetailsTyes } from "../types/EpicDeatilsTypes";

type EpicDetailsProps = {
  id: string;
  //------------------: type about setter use when we sent a setter function when we change the value or rely on old value
  setSelectedEpicId: React.Dispatch<React.SetStateAction<string | null>>;
};
export default function EpicPopDetails({
  id,
  setSelectedEpicId,
}: EpicDetailsProps) {
  const { projectId } = useParams<{ projectId: string }>();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [epicDetails, setEpicDetails] = useState<EpicDetailsTyes | null>(null);
  useEffect(() => {
    async function loadEpic() {
      try {
        setIsLoading(true);

        const data = await getEpicDetails(projectId, id);
        setEpicDetails(data);
      } catch (error) {
        setError(
          error instanceof Error ? error.message : "Something went wrong.",
        );
      } finally {
        setIsLoading(false);
      }
    }

    loadEpic();
  }, [projectId, id]);
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={() => setSelectedEpicId(null)}
    >
      <div
        className="max-h-[95vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {isLoading && (
          <p className="text-primary mt-8 text-center">Loading...</p>
        )}
        {error && <p className="text-status-error mt-8 text-center">{error}</p>}
        {epicDetails && (
          <EpicsDetails
            epicDetails={epicDetails}
            setSelectedEpicId={setSelectedEpicId}
          />
        )}
        {!isLoading && !error && <TasksDetails />}
      </div>
    </div>
  );
}
