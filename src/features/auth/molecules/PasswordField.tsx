"use client";
import Input from "@/components/ui/atoms/Input";
import {
  UseFormRegister,
  FieldValues,
  FieldPathByValue,
} from "react-hook-form";
import EyeIcone from "@/assets/Icon.svg";
import HiddenIcon from "@/assets/hidden.svg";
import { useState } from "react";

type PasswordFieldProps<T extends FieldValues> = {
  error?: string;
  register: UseFormRegister<T>;
  name: FieldPathByValue<T, string>;
  title?: string;
};
export default function PasswordField<T extends FieldValues>({
  error,
  register,
  name,
  title,
}: PasswordFieldProps<T>) {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="order-1 w-full">
      <label htmlFor="password" className="text-palette-012 text-caption gap-1">
        {title} Password
      </label>
      <div className="relative w-full">
        <Input
          id="password"
          register={register(name)}
          type={!showPassword ? "password" : "text"}
          placeholder="password"
        />

        <button
          className="absolute top-[40%] right-6 mt-1 -translate-y-1/2 cursor-pointer sm:right-3"
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          aria-label={showPassword ? "hide-password" : "show-password"}
        >
          {showPassword ? (
            <HiddenIcon width={24} height={24} />
          ) : (
            <EyeIcone width={24} height={24} />
          )}
        </button>
        {error && (
          <p className="text-status-error text-label-medium-2">{error}</p>
        )}
      </div>
    </div>
  );
}
