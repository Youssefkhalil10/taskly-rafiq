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
  const [epicDetails, setEpicDetails] = useState<EpicDetailsTyes | null>(null);
  useEffect(() => {
    async function loadEpic() {
      try {
        setIsLoading(true);

        const data = await getEpicDetails(projectId, id);
        setEpicDetails(data);
      } catch (error) {
        console.error("Failed to load epic:", error);
      } finally {
        setIsLoading(false);
      }
    }

    loadEpic();
  }, [projectId, id]);
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-xs sm:items-center sm:p-4">
      <div className="max-h-[95vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white p-6">
        {isLoading && (
          <p className="text-status-success mt-8 text-center">Loading...</p>
        )}
        {epicDetails && (
          <EpicsDetails
            epicDetails={epicDetails}
            setSelectedEpicId={setSelectedEpicId}
          />
        )}
        <TasksDetails />
      </div>
    </div>
  );
}
