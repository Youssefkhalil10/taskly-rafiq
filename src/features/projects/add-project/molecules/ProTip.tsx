import Tip from "@/assets/Tip.svg";
export default function ProTip() {
  return (
    <div className="bg-palette-003 mx-4 flex items-center justify-center gap-2 rounded-lg px-3 sm:mx-0 sm:rounded-b-lg">
      <div className="hidden sm:block">
        <Tip width={11.25} height={15} />
      </div>

      <p className="text-palette-012 text-body-small-2 py-6">
        <span className="text-caption">Pro Tip:</span>
        You can invite project members and assign epics immediately after the
        initial creation process.
      </p>
    </div>
  );
}
