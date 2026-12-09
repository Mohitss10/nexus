
import React from "react";
import {
  FolderKanban,
  Smartphone,
  Rocket,
  Megaphone,
  CalendarDays,
  ArrowRight,
} from "lucide-react";

const icons = {
  Design: FolderKanban,
  Development: Smartphone,
  Launch: Rocket,
  Marketing: Megaphone,
};

const ProjectCard = ({ project, onOpen }) => {
  const Icon = icons[project.category] || FolderKanban;

  return (
    <div className="rounded-xl border border-[#30313B] bg-[#1B1C22] p-4 transition hover:border-[#8B78FF]/60">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#383746] bg-[#24232F] text-[#A895FF]">
            <Icon size={18} />
          </div>
          <h3 className="truncate text-sm font-semibold text-[#F1F0F7]">
            {project.name}
          </h3>
        </div>

        <span className="shrink-0 rounded-full border border-[#51447D] bg-[#302747] px-2 py-1 text-[10px] font-medium text-[#C1B2FF]">
          {project.status}
        </span>
      </div>

      <p className="mt-3 min-h-8 text-xs leading-5 text-[#A4A3B0]">
        {project.description}
      </p>

      <div className="mt-3 flex items-center justify-between text-xs">
        <span className="text-[#C0BFCA]">
          {project.completed} / {project.tasks} tasks
        </span>
        <span className="font-semibold text-[#E4E1F2]">
          {project.progress}%
        </span>
      </div>

      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#34343E]">
        <div
          className="h-full rounded-full bg-[#927CFF]"
          style={{ width: `${project.progress}%` }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#30313B] pt-3">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {project.members.slice(0, 3).map((member, index) => (
              <div
                key={member.initials}
                title={member.name}
                className={`flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#1B1C22] text-[9px] font-semibold text-white ${
                  ["bg-indigo-700", "bg-teal-700", "bg-rose-700"][index % 3]
                }`}
              >
                {member.initials}
              </div>
            ))}
          </div>

          <span className="flex items-center gap-1 text-[11px] text-[#B2B0BF]">
            <CalendarDays size={12} />
            {project.dueDate}
          </span>
        </div>

        <button
          onClick={() => onOpen?.(project.id)}
          className="flex items-center gap-1 text-[11px] font-medium text-[#B6A5FF] transition hover:text-white"
        >
          Open Project <ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
};

export default ProjectCard;
