import type { UseFormRegisterReturn } from "react-hook-form";
type InputProps = {
  id: string;
  type: string;
  placeholder: string;
  register: UseFormRegisterReturn;
};
export default function Input({ id, type, placeholder, register }: InputProps) {
  return (
    <>
      <input
        className="bg-palette-002 w-full rounded-sm border-gray-300 px-3 py-2 outline-none focus:border-0"
        id={id}
        type={type}
        placeholder={placeholder}
        {...register}
      />
    </>
  );
}
