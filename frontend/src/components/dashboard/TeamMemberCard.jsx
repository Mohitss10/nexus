
import React from "react";

const TeamMemberCard = ({ member }) => {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[#30313B] py-3 last:border-0">
      <div className="flex min-w-0 items-center gap-3">
        <div className="relative">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold text-white ${member.color}`}
          >
            {member.initials}
          </div>

          <span
            className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#1B1C22] ${
              member.online ? "bg-green-400" : "bg-gray-500"
            }`}
          />
        </div>

        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-[#F1F0F7]">
            {member.name}
          </p>
          <p className="truncate text-[10px] text-[#A4A3B0]">
            {member.role}
          </p>
        </div>
      </div>

      <span className="shrink-0 rounded-full border border-[#393747] bg-[#252430] px-2 py-1 text-[10px] text-[#C3B5FF]">
        {member.projects} projects
      </span>
    </div>
  );
};

export default TeamMemberCard;
