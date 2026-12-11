import Add from "@/assets/Add.svg";
import Link from "next/link";
export default function AddProject() {
  return (
    <div className="bg-background border-palette-021-20 h-60.5 w-full rounded-md border">
      <Link href={"/project/add"} className="text-center">
        <div className="bg-palette-003 mx-auto mt-19 mb-4 flex size-12 items-center justify-center rounded-xl">
          <Add width={40} height={40} className={"mt-5 ml-3.5"} />
        </div>
        <h5 className="text-palette-001 text-label-medium text-center">
          ADD PROJECT
        </h5>
      </Link>
    </div>
  );
}
