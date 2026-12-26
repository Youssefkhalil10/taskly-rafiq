"use client";
import Button from "@/components/ui/atoms/Button";
import EmptyListIllustration from "@/assets/EmptyList.svg";
import Flash from "@/assets/Flash.svg";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function EmptyList() {
  const { projectId } = useParams<{ projectId: string }>();
  return (
    <div className="mx-auto ml-auto w-full max-w-xl text-center">
      <div className="relative mt-38 mb-11 flex h-72 w-auto items-center rounded-xl p-4">
        <EmptyListIllustration />
      </div>

      <div>
        <h1 className="text-heading-h1 text-primary mb-4">
          No epics in this project <br /> yet.
        </h1>

        <p className="text-heading-h5 text-palette-001 mb-11">
          Break down your large project into <br /> manageable <br /> epics to
          track progress better and maintain <br /> architectural clarity.
        </p>
      </div>

      <div className="mx-auto mb-15 flex w-55 justify-center">
        <Button type="button">
          <Link
            href={`/project/${projectId}/epics/new`}
            className="flex items-center gap-2"
          >
            <Flash width={16} height={20} />
            Create First Epic
          </Link>
        </Button>
      </div>
    </div>
  );
}
