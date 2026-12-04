import AuthTemplate from "@/features/auth/templates/AuthTemplate";
import SignUpForm from "../../features/auth/organisms/SignUpForm";
import Brand from "@/components/ui/molecules/Brand";
export default function SignUp() {
  return (
    <>
      <div className="flex min-h-screen flex-col items-center">
        <Brand isCollapsed={false} />
        <AuthTemplate>
          <SignUpForm />
        </AuthTemplate>
      </div>
    </>
  );
}
