import InviteMember from "@/assets/Invite Member.svg";
import type { Member } from "../schemas/membersSchema";

type MembersProps = {
  members: Member[];
};

export default function Members({ members }: MembersProps) {
  const role = ["admin", "owner", "viewer", "member"];
  return (
    <>
      <div className="bg-palette-060-30 mx-auto mt-7 w-full max-w-144.25 px-3 sm:mt-7 sm:px-4 md:mt-21 md:px-0">
        <div className="text-label-medium-2 text-palette-001 hidden grid-cols-[2fr_1fr] rounded-md px-3 md:grid">
          <p className="ml-3 py-5">MEMBER</p>
          <p className="py-5">ROLE</p>
        </div>

        {members.map((member) => (
          <div
            key={member.id}
            className="bg-background mb-1 grid w-full grid-cols-[minmax(0,2fr)_minmax(0,1fr)] items-center border-b border-gray-200 px-2 sm:px-3"
          >
            <div className="flex min-w-0 items-center gap-2 py-5 sm:gap-3">
              <span className="bg-palette-018 text-label-large text-primary ml-1 flex size-10 shrink-0 items-center justify-center rounded-xl sm:ml-3 sm:size-12">
                {member.name
                  ? member.name
                      .split(" ")
                      .map((word) => word[0])
                      .slice(0, 2)
                      .join("")
                      .toUpperCase()
                  : "?"}
              </span>

              <div className="min-w-0">
                <p className="text-label-medium text-primary truncate">
                  {member.name ?? "Unknown"}
                </p>

                <span className="text-palette-001 text-body-small-2 block truncate">
                  {member.email ?? "No email"}
                </span>
              </div>
            </div>

            <div className="ml-12 flex items-center justify-start md:ml-0">
              <span className="bg-primary text-caption text-background h-6 w-fit shrink-0 rounded-xl px-2 py-1 sm:px-3">
                {role.includes(member.role)
                  ? member.role.toLocaleUpperCase()
                  : "UNKNOWN"}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex justify-end sm:hidden">
        <button
          type="button"
          className="mr-4 flex size-10 items-center justify-center rounded-xl bg-linear-to-r from-[#003D9B] to-[#0052CC]"
        >
          <InviteMember width={18.33} height={13.33} />
        </button>
      </div>
    </>
  );
}
