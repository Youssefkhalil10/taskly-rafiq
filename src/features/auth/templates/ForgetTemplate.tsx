import { ReactNode } from "react";

type ForgetTemplateProps = {
  children: ReactNode;
};
export default function ForgetTemplate({ children }: ForgetTemplateProps) {
  return (
    <div className="mx-auto w-full rounded-lg bg-white p-4 shadow-[0px_24px_48px_-12px_#041B3C0F] sm:p-6">
      {children}
    </div>
  );
}
