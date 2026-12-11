import Collapse from "@/assets/collaspe.svg";
import Close from "@/assets/close.svg";

export default function Pagination() {
  return (
    <div className="text-palette-001 text-label-large mt-60 mr-3 flex items-center justify-end gap-2">
      <div className="flex size-8 items-center justify-center">
        <Collapse width={18} height={18} />
      </div>

      <div className="border-palette-006-30 bg-primary text-background flex size-8 items-center justify-center rounded-[2px] border px-0 pt-[6.5px] pb-[7.5px]">
        1
      </div>

      <div className="border-palette-006-30 flex size-8 items-center justify-center rounded-[2px]">
        2
      </div>

      <div className="border-palette-006-30 flex size-8 items-center justify-center rounded-[2px]">
        3
      </div>

      <div className="border-palette-006-30 flex size-8 items-center justify-center">
        ...
      </div>

      <div className="border-palette-006-30 flex size-8 items-center justify-center rounded-[2px]">
        15
      </div>

      <div className="border-palette-006-30 flex size-8 items-center justify-center">
        <Close width={18} height={18} />
      </div>
    </div>
  );
}
