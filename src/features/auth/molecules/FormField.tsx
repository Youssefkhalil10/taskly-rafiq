import Input from "@/components/ui/atoms/Input";
import type { FieldValues, UseFormRegister, Path } from "react-hook-form";
import { twMerge } from "tailwind-merge";
type FormFieldProps<T extends FieldValues> = {
  label: string;
  name: Path<T>;
  type: "text" | "password" | "email" | "Job Title " | "confirmPassword";

  placeholder: string;
  optional?: boolean;
  error?: string;
  register: UseFormRegister<T>;
};
export default function FormField<T extends FieldValues>({
  label,
  type,
  name,
  placeholder,
  optional,
  error,
  register,
}: FormFieldProps<T>) {
  return (
    <div className="flex flex-col justify-start">
      <label
        className="text-palette-012 text-caption mb-1 gap-1"
        htmlFor={name}
      >
        {label}
        {optional && (
          <span className="text-caption text-palette-007">(OPTIONAL)</span>
        )}
      </label>
      <Input
        id={name}
        type={type}
        placeholder={placeholder}
        register={register(name)}
      />
      {error && (
        <p className="text-label-medium-2 text-status-error">{error}</p>
      )}
    </div>
  );
}
