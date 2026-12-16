import { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  disabled?: boolean;
  type?: "submit" | "button" | "reset";
  className?: string;
};
export default function Button({
  children,
  disabled,
  type = "submit",
  className,
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={`text-label-large w-full rounded-md bg-gradient-to-r from-[#003D9B] to-[#0052CC] px-6 py-3 text-white hover:cursor-pointer disabled:cursor-not-allowed ${className}`}
    >
      {children}
    </button>
  );
}
