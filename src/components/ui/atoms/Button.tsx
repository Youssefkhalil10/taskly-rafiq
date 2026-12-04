import React, { ReactNode } from "react";

type ButtonPorps = {
  children: ReactNode;
};
export default function Button({ children }: ButtonPorps) {
  return (
    <button
      type="submit"
      className="text-label-large w-full rounded-lg bg-gradient-to-r from-[#003D9B] to-[#0052CC] px-6 py-3 text-white hover:cursor-pointer"
    >
      {children}
    </button>
  );
}
