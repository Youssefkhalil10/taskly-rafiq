import LoginForm from "@/features/auth/organisms/LoginForm";
import AuthTemplate from "@/features/auth/templates/AuthTemplate";
import Brand from "@/components/ui/molecules/Brand";
export default function page() {
  return (
    <div className="flex min-h-screen flex-col items-center">
      <Brand isCollapsed={false} />
      <AuthTemplate className="sm:max-w-md">
        <LoginForm />
      </AuthTemplate>
    </div>
  );
}
