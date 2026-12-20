"use client";
import DoneIcon from "@/assets/done.svg";
import RequireIcon from "@/assets/requir.svg";
type RequirePasswordProps = {
  hasMinLength: boolean;
  hasCharsAndNumber: boolean;
  hasSpecialChar: boolean;
  hasNoWhitespace: boolean;
};
export default function RequirePassword({
  hasMinLength,
  hasCharsAndNumber,
  hasSpecialChar,
  hasNoWhitespace,
}: RequirePasswordProps) {
  return (
    <div className="bg-palette-017 text-palette-001 text-caption-2 row-start-2 w-full rounded-md p-4 sm:col-span-2 sm:col-start-1 sm:row-start-2">
      <div className="mb-1 flex gap-1">
        {hasMinLength ? (
          <DoneIcon width={11.67} height={11.67} />
        ) : (
          <RequireIcon width={11.67} height={11.67} />
        )}
        <span>At least 8 characters</span>
      </div>
      <div className="mb-1 flex gap-1">
        {hasCharsAndNumber ? (
          <DoneIcon width={11.67} height={11.67} />
        ) : (
          <RequireIcon width={11.67} height={11.67} />
        )}
        <span>One uppercase, lowercase, and digit</span>
      </div>
      <div className="mb-1 flex gap-1">
        {hasNoWhitespace ? (
          <DoneIcon width={11.67} height={11.67} />
        ) : (
          <RequireIcon width={11.67} height={11.67} />
        )}
        <span>No white space </span>
      </div>

      <div className="flex gap-1">
        {hasSpecialChar ? (
          <DoneIcon width={11.67} height={11.67} />
        ) : (
          <RequireIcon width={11.67} height={11.67} />
        )}
        <span>One special character</span>
      </div>
    </div>
  );
}
