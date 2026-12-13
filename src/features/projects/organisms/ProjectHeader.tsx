import Button from "@/components/ui/atoms/Button";
import Link from "next/link";
type ProjectHeaderProps = {
  isLoading: boolean;
};
export default function ProjectHeader({ isLoading }: ProjectHeaderProps) {
  return (
    <div className="mb-10 ml-8 flex items-center justify-between py-4">
      <div className="text-start">
        <h2 className="text-heading-h2 text-primary">Projects</h2>
        <span className="text-body-large text-palette-001">
          Manage and curate your projects
        </span>
      </div>
      <div className="mr-3 hidden max-w-50 sm:block">
        {isLoading ? (
          <div className="bg-palette-017/30 h-10 w-50 animate-pulse rounded-md" />
        ) : (
          <Button type="button">
            <Link href={"/project/add"}>Create New Project</Link>
          </Button>
        )}
      </div>
    </div>
  );
}
