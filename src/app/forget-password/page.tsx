import Brand from "@/components/ui/molecules/Brand";
import ForgetForm from "@/features/auth/organisms/ForgetForm";
import ForgetTemplate from "@/features/auth/templates/ForgetTemplate";

export default function page() {
  return (
    <div className="bg-background">
      <div className="ml-4 md:ml-8">
        <Brand isCollapsed={false} />
      </div>
      <div className="mx-auto mt-15 flex min-h-screen w-fit max-w-md flex-col">
        <ForgetTemplate>
          <ForgetForm />
        </ForgetTemplate>
      </div>
    </div>
  );
}
