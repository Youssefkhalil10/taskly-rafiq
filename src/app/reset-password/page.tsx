import Brand from "@/components/ui/molecules/Brand";
import ResetForm from "@/features/auth/organisms/ResetForm";
import ResetTemplate from "@/features/auth/templates/ResetTemplate";

export default function page() {
  return (
    <div className="bg-background min-h-screen">
      <div className="ml-4 md:ml-8">
        <Brand isCollapsed={false} />
      </div>

      <div className="mx-auto mt-31.5 flex min-h-screen w-full max-w-lg flex-col px-4">
        <ResetTemplate>
          <ResetForm />
        </ResetTemplate>
      </div>
    </div>
  );
}
