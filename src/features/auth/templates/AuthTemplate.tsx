import React, { ReactNode } from "react";
import { twMerge } from "tailwind-merge";
type formProps = {
  children: ReactNode;
  className?: string;
};

export default function AuthTemplate({ children, className }: formProps) {
  return (
    <div className="w-full px-4">
      <div
        className={twMerge(
          "mx-auto mt-6 w-full rounded-lg bg-white p-6 shadow-[0px_24px_48px_0px_#041B3C0F] sm:max-w-xl sm:p-12",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}
