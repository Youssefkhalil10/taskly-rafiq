import Logo from "@/assets/logo.svg";

type BrandProps = {
  isCollapsed: boolean;
};
export default function Brand({ isCollapsed }: BrandProps) {
  return (
    <div className="mt-5 flex w-full items-center gap-2 px-3">
      <Logo width={18} height={20} />
      {!isCollapsed && <h3 className="text-heading-h3 text-primary">TASKLY</h3>}
    </div>
  );
}
