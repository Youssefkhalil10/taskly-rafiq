export default function LoadingMembers() {
  const skeletonStyle =
    "animate-pulse rounded-md bg-[linear-gradient(90deg,#E8EDFF_25%,#F1F3FF_50%,#E8EDFF_75%)]";

  return (
    <>
      <div className="mt-6 ml-8">
        <div className="hidden items-center gap-2 sm:flex">
          <div className={`${skeletonStyle} h-4 w-16`} />

          <span className="text-palette-041 mt-1">/</span>

          <div className={`${skeletonStyle} h-4 w-32`} />
        </div>

        <div className="flex items-center justify-between gap-4 px-0 md:flex-row md:gap-2 md:px-0">
          <div className="flex flex-col gap-3">
            <div
              className={`${skeletonStyle} mt-3 h-5 w-40 md:mt-0 md:h-10 md:w-52`}
            />

            <div
              className={`${skeletonStyle} hidden h-4 w-75 max-w-96 rounded-sm md:block`}
            />
          </div>

          <div className="hidden sm:block md:mr-6">
            <div
              className={`${skeletonStyle} mt-3 h-10 w-40 rounded-md sm:w-44 md:w-50`}
            />
          </div>
        </div>
      </div>

      <div className="bg-background mx-auto mt-7 w-full max-w-144.25 px-3 sm:mt-7 sm:px-4 md:mt-21 md:px-0">
        <div className="hidden grid-cols-[2fr_1fr] rounded-md px-3 md:grid">
          <div className="ml-3 flex items-center gap-2 py-5">
            <div className={`${skeletonStyle} h-4 w-4`} />
            <div className={`${skeletonStyle} h-4 w-20`} />
          </div>

          <div className="py-5">
            <div className={`${skeletonStyle} h-4 w-12`} />
          </div>
        </div>

        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="bg-background mb-1 grid w-full grid-cols-[minmax(0,2fr)_minmax(0,1fr)] items-center border-b border-gray-200 px-2 sm:px-3"
          >
            <div className="flex min-w-0 items-center gap-2 py-5 sm:gap-3">
              <span
                className={`${skeletonStyle} ml-1 size-10 shrink-0 rounded-xl sm:ml-3 sm:size-12`}
              />

              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className={`${skeletonStyle} h-7 w-3/4`} />
              </div>
            </div>

            <div className="ml-12 flex items-center justify-start md:ml-0">
              <div className={`${skeletonStyle} h-4 w-40 rounded-md`} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
