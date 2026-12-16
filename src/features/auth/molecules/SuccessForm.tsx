import SuccessState from "@/assets/Success_State.svg";

type SuccessFormProps = {
  time: string;
  remainTime: number;
};
export default function SuccessForm({ time, remainTime }: SuccessFormProps) {
  return (
    <div className="bg-palette-054-30 mt-2 mb-1 rounded-sm p-4 md:mt-0 md:mb-6">
      <div className="flex gap-3">
        <SuccessState width={20} height={20} />
        <span className="text-palette-044 text-body-small">
          If an account exists with this email,
          <br className="hidden" />
          we&apos;ve sent
          <br className="hidden md:block" /> a password reset link.
        </span>
      </div>

      <div className="border-palette-004/20 mt-2 border-[0.5px]"></div>

      <div className="flex justify-between">
        <span className="text-palette-056-60 text-caption mt-3">
          Didn&apos;t receive email?
        </span>
        <span className="text-primary text-caption mt-3">
          {remainTime > 0 ? `Resend in ${time}` : `You can resend now`}
        </span>
      </div>
    </div>
  );
}
