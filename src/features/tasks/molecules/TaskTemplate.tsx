import DateIcon from "@/assets/Date.svg";

export default function TaskTemplate() {
  return (
    <>
      <div className="border-palette-016-10 mx-0 w-full min-w-0 rounded-lg border shadow-[0px_2px_8px_0px_#00000005] md:ml-10 md:w-[288px]">
        <div>
          <p className="text-primary text-body-medium mt-4 mb-4 p-2">
            Incorporate stakeholder feedback from v1.2 Review
          </p>
        </div>

        <div className="flex items-center justify-between p-2">
          <span className="text-palette-004 text-caption ml-2 flex items-center justify-center gap-2">
            <DateIcon width={9} height={10} />
            OCT 12
          </span>

          <span className="bg-primary text-background text-caption mr-2 rounded-full p-1">
            YK
          </span>
        </div>
      </div>
      <div className="border-palette-016-10 mx-0 w-full min-w-0 rounded-lg border shadow-[0px_2px_8px_0px_#00000005] md:ml-10 md:w-[288px]">
        <div>
          <p className="text-primary text-body-medium mt-4 mb-4 p-2">
            Incorporate stakeholder feedback from v1.2 Review
          </p>
        </div>

        <div className="flex items-center justify-between p-2">
          <span className="text-palette-004 text-caption ml-2 flex items-center justify-center gap-2">
            <DateIcon width={9} height={10} />
            OCT 12
          </span>

          <span className="bg-primary text-background text-caption mr-2 rounded-full p-1">
            YK
          </span>
        </div>
      </div>
    </>
  );
}
