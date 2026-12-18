import NewProject from "@/assets/NewProject.svg";
type AddFormHeaderProps = {
  title: string;
};
export default function AddFormHeader({ title }: AddFormHeaderProps) {
  return (
    <div className="flex gap-4 p-8">
      <div className="mt-1 hidden sm:block">
        <NewProject width={46} height={44} />
      </div>
      <div>
        <h3 className="text-heading-h2 text-primary">{title} Project</h3>
        <p className="text-palette-012 text-body-medium-2 mb-10">
          Define the scope and foundational details of your project.
        </p>
      </div>
    </div>
  );
}
