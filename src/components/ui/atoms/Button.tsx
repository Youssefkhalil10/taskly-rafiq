import React, { ReactNode } from "react";

type ButtonPorps = {
  children: ReactNode;
  disabled?: boolean;
};
export default function Button({ children, disabled }: ButtonPorps) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="text-label-large w-full rounded-md bg-gradient-to-r from-[#003D9B] to-[#0052CC] px-6 py-3 text-white hover:cursor-pointer disabled:cursor-not-allowed"
    >
      {children}
    </button>
  );
}
