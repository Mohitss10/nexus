
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";import {
  Search,
  Bell,
  Plus,
  Users,
  FolderKanban,
  CheckCircle2,
  Clock3,
  CalendarDays,
  ListTodo,
  Activity,
  Video,
  FileText,
  MessageSquare,
  Rocket,
  ChevronDown,
  LayoutGrid,
  List,
  Filter,
  ArrowUpRight,
  LogOut,
} from "lucide-react";

import ProjectCard from "../components/dashboard/ProjectCard";
import TeamMemberCard from "../components/dashboard/TeamMemberCard";

// SAMPLE PROJECT DATA
const projects = [
  {
    id: "1",
    name: "Website Redesign",
    description: "Complete brand refresh, marketing site overhaul, and interactive product demos.",
    category: "Design",
    status: "Active",
    progress: 78,
    tasks: 23,
    completed: 18,
    dueDate: "Oct 28, 2026",
    members: [
      { name: "Sophia", initials: "SV" },
      { name: "Marcus", initials: "MR" },
      { name: "Elena", initials: "EZ" },
    ],
  },
  {
    id: "2",
    name: "Mobile App Development",
    description: "iOS & Android v2.0 release with offline sync and push notifications.",
    category: "Development",
    status: "In Progress",
    progress: 62,
    tasks: 45,
    completed: 28,
    dueDate: "Nov 12, 2026",
    members: [
      { name: "Marcus", initials: "MR" },
      { name: "David", initials: "DK" },
    ],
  },
  {
    id: "3",
    name: "Product Launch",
    description: "Q4 enterprise launch, press kit, onboarding flows, and customer webinars.",
    category: "Launch",
    status: "In Review",
    progress: 90,
    tasks: 40,
    completed: 36,
    dueDate: "Nov 02, 2026",
    members: [
      { name: "Sophia", initials: "SV" },
      { name: "Elena", initials: "EZ" },
      { name: "David", initials: "DK" },
    ],
  },
  {
    id: "4",
    name: "Marketing Campaign",
    description: "Paid acquisition assets, social media calendar, and Product Hunt launch.",
    category: "Marketing",
    status: "Active",
    progress: 45,
    tasks: 31,
    completed: 14,
    dueDate: "Nov 20, 2026",
    members: [
      { name: "Marcus", initials: "MR" },
      { name: "Elena", initials: "EZ" },
    ],
  },
];

// SAMPLE TEAM MEMBERS
const members = [
  { name: "Sophia Vance", role: "Product Lead", initials: "SV", projects: 5, online: true, color: "bg-orange-800" },
  { name: "Marcus Rivera", role: "Sr Fullstack", initials: "MR", projects: 4, online: true, color: "bg-blue-800" },
  { name: "Elena Zhao", role: "Product Designer", initials: "EZ", projects: 6, online: true, color: "bg-pink-800" },
  { name: "Devon Lane", role: "Frontend Eng", initials: "DL", projects: 3, online: false, color: "bg-teal-800" },
  { name: "David K.", role: "Staff Infra", initials: "DK", projects: 2, online: true, color: "bg-purple-800" },
];

// SAMPLE ACTIVITY
const activities = [
  { icon: FolderKanban, text: <>New project created <b className="text-[#B9A8FF]">"Marketing Campaign"</b></>, time: "12m ago" },
  { icon: CheckCircle2, text: <>Task completed <b>"API Auth Middleware"</b> by Marcus</>, time: "45m ago" },
  { icon: ListTodo, text: <>Task assigned <b>"Hero Illustrations"</b> to Elena</>, time: "2h ago" },
  { icon: Users, text: <>Team member invited <b>"Alex Chen"</b> joined</>, time: "4h ago" },
  { icon: FileText, text: <>Document uploaded <b className="text-[#B9A8FF]">Q4_Launch_Spec.pdf</b></>, time: "Yesterday" },
  { icon: MessageSquare, text: <>Comment added on <b>"Website Redesign"</b></>, time: "Yesterday" },
];

// SAMPLE DEADLINES AND MEETINGS
const upcomingItems = [
  { title: "Design Token Sync", type: "Task Deadline", date: "Tomorrow", icon: CalendarDays },
  { title: "Product Launch Beta", type: "Project Milestone", date: "Nov 02", icon: Rocket },
  { title: "Weekly Design Crit", type: "Scheduled Meeting", date: "Today 2:00 PM", icon: Video },
  { title: "Sprint Planning", type: "Scheduled Meeting", date: "Tomorrow 10:00 AM", icon: Video },
];

const DashboardPage = ({
  userName = "Sophia",
  workspaceName = "Acme Workspace",
  onOpenProject,
  onCreateProject,
  onInviteMembers,
}) => {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [view, setView] = useState("grid");

  const navigate = useNavigate();
const { user, logout } = useAuth();

const displayName = user?.name || userName;

const handleLogout = () => {
  logout();
  navigate("/auth", { replace: true });
};

  const totalProjects = projects.length;
  const totalTasks = projects.reduce((sum, p) => sum + p.tasks, 0);
  const completedTasks = projects.reduce((sum, p) => sum + p.completed, 0);
  const pendingTasks = totalTasks - completedTasks;

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch = project.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        status === "All" ||
        (status === "Active"
          ? project.status === "Active" || project.status === "In Progress"
          : project.status === status);

      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  const stats = [
    { title: "Total Projects", value: "12", note: "+2 this month", icon: FolderKanban },
    { title: "Total Tasks", value: "148", note: "Across 12 projects", icon: ListTodo },
    { title: "Completed Tasks", value: "96", note: "64.9% completion", icon: CheckCircle2 },
    { title: "Pending Tasks", value: "52", note: "8 due this week", icon: Clock3 },
  ];

  return (
    <div className="min-h-screen bg-[#111216] text-[#F1F0F7]">

      {/* TOP NAVIGATION */}
      <header className="sticky top-0 z-30 border-b border-[#30313B] bg-[#191A20]">
        <div className="mx-auto flex h-14 max-w-[1600px] items-center gap-4 px-5">

          <div className="flex shrink-0 items-center gap-2 border-r border-[#30313B] pr-5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#927CFF] font-bold text-[#15131E]">
              N
            </div>
            <span className="text-base font-bold">Nexus</span>
          </div>

          <button className="hidden items-center gap-2 rounded-lg border border-[#30313B] px-3 py-2 text-xs text-[#D3D0DF] sm:flex">
            <span className="h-2 w-2 rounded-full bg-[#927CFF]" />
            {workspaceName}
            <ChevronDown size={13} />
          </button>

          <div className="flex max-w-lg flex-1 items-center gap-2 rounded-lg border border-[#30313B] bg-[#111216] px-3 py-2">
            <Search size={15} className="shrink-0 text-[#92919E]" />
            <input
              placeholder="Search projects, tasks, or members..."
              className="w-full bg-transparent text-xs outline-none placeholder:text-[#777684]"
            />
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <button
              onClick={() => onInviteMembers?.()}
              className="hidden items-center gap-2 rounded-lg border border-[#383744] px-3 py-2 text-xs transition hover:bg-[#292832] sm:flex"
            >
              <Users size={13} />
              Invite Members
            </button>

            <button
              onClick={() => onCreateProject?.()}
              className="flex items-center gap-1.5 rounded-lg bg-[#927CFF] px-3 py-2 text-xs font-semibold text-[#171322] transition hover:bg-[#A997FF]"
            >
              <Plus size={14} />
              <span className="hidden sm:inline">Create Project</span>
            </button>

            <button className="relative rounded-lg p-2 text-[#B8B5C5] hover:bg-[#292832]">
              <Bell size={17} />
              <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#927CFF]" />
            </button>

            <button
  onClick={handleLogout}
  title="Logout"
  className="flex items-center gap-2 rounded-lg border border-[#383744] px-3 py-2 text-xs text-[#C5C2D0] transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
>
  <LogOut size={14} />
  <span className="hidden sm:inline">Logout</span>
</button>

<div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#725B9B] text-xs font-bold">
  {displayName.slice(0, 1).toUpperCase()}
</div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1600px] space-y-5 px-5 py-6">

        {/* WELCOME */}
        <section className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#B29FFF]">
              Workspace Overview · {workspaceName}
            </p>
            <h1 className="text-2xl font-bold tracking-tight">
              Good morning, {displayName} 👋
            </h1>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-[#30313B] bg-[#1B1C22] px-3 py-2 text-xs text-[#C5C2D0]">
            <CalendarDays size={14} className="text-[#B29FFF]" />
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </div>
        </section>

        {/* STATISTICS */}
        <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            const value = [
              totalProjects,
              totalTasks,
              completedTasks,
              pendingTasks,
            ][index];

            return (
              <div
                key={stat.title}
                className="rounded-xl border border-[#30313B] bg-[#1B1C22] p-4"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[11px] text-[#C1BFCC]">{stat.title}</p>
                  <div className="rounded-lg border border-[#383744] p-1.5 text-[#B29FFF]">
                    <Icon size={15} />
                  </div>
                </div>

                <div className="mt-3 flex items-end justify-between gap-2">
                  <h2 className="text-2xl font-bold">{value}</h2>
                  <span className="text-[10px] text-[#B9A8FF]">{stat.note}</span>
                </div>
              </div>
            );
          })}
        </section>

        {/* PROJECTS */}
        <section>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-semibold">All Projects</h2>
              <span className="rounded-full border border-[#383744] bg-[#24232D] px-2 py-0.5 text-[10px] text-[#B9A8FF]">
                {projects.filter(p => p.status !== "Completed").length} active
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-2 rounded-lg border border-[#30313B] bg-[#1B1C22] px-2.5 py-2">
                <Search size={13} className="text-[#92919E]" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search projects..."
                  className="w-28 bg-transparent text-[11px] outline-none placeholder:text-[#777684] sm:w-32"
                />
              </div>

              <div className="flex rounded-lg border border-[#30313B] bg-[#1B1C22] p-1">
                {["All", "Active", "In Review", "Completed"].map((item) => (
                  <button
                    key={item}
                    onClick={() => setStatus(item)}
                    className={`rounded-md px-2 py-1 text-[10px] ${
                      status === item
                        ? "bg-[#343044] text-[#C6B7FF]"
                        : "text-[#A5A3B0] hover:text-white"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="flex rounded-lg border border-[#30313B] bg-[#1B1C22] p-1">
                <button
                  onClick={() => setView("grid")}
                  className={`rounded p-1 ${view === "grid" ? "bg-[#343044] text-[#C6B7FF]" : "text-[#92919E]"}`}
                >
                  <LayoutGrid size={14} />
                </button>
                <button
                  onClick={() => setView("list")}
                  className={`rounded p-1 ${view === "list" ? "bg-[#343044] text-[#C6B7FF]" : "text-[#92919E]"}`}
                >
                  <List size={14} />
                </button>
              </div>

              <button className="hidden items-center gap-1 rounded-lg border border-[#30313B] bg-[#1B1C22] px-2.5 py-2 text-[10px] sm:flex">
                Sort: Due Date <ChevronDown size={12} />
              </button>
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#383744] p-8 text-center text-sm text-[#92919E]">
              No projects found.
            </div>
          ) : (
            <div className={view === "grid" ? "grid gap-3 md:grid-cols-2" : "flex flex-col gap-3"}>
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={onOpenProject}
                />
              ))}
            </div>
          )}
        </section>

        {/* BOTTOM THREE COLUMNS */}
        <section className="grid grid-cols-1 gap-3 lg:grid-cols-3">

          {/* TEAM MEMBERS */}
          <div className="rounded-xl border border-[#30313B] bg-[#1B1C22] p-4">
            <div className="mb-1 flex items-center justify-between">
              <h2 className="text-sm font-semibold">Team Members</h2>
              <button
                onClick={() => onInviteMembers?.()}
                className="flex items-center gap-1 rounded-md border border-[#383744] px-2 py-1.5 text-[10px] hover:bg-[#292832]"
              >
                <Plus size={12} /> Invite Member
              </button>
            </div>

            {members.map((member) => (
              <TeamMemberCard key={member.initials} member={member} />
            ))}
          </div>

          {/* RECENT ACTIVITY */}
          <div className="rounded-xl border border-[#30313B] bg-[#1B1C22] p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold">Recent Activity</h2>
              <button className="text-[10px] text-[#B9A8FF]">Workspace feed</button>
            </div>

            <div className="space-y-4">
              {activities.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div key={index} className="flex gap-2.5">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#383744] bg-[#24232D] text-[#B9A8FF]">
                      <Icon size={13} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] leading-4 text-[#D3D1DC]">
                        {item.text}
                      </p>
                      <p className="mt-0.5 text-[10px] text-[#858391]">
                        {item.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* DEADLINES AND MEETINGS */}
          <div className="rounded-xl border border-[#30313B] bg-[#1B1C22] p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-semibold">
                Upcoming Deadlines & Meetings
              </h2>
              <CalendarDays size={15} className="text-[#B9A8FF]" />
            </div>

            <div className="space-y-2">
              {upcomingItems.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-2 rounded-lg border border-[#30313B] bg-[#202128] p-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <Icon size={14} className="shrink-0 text-[#B29FFF]" />
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-medium">
                          {item.title}
                        </p>
                        <p className="text-[9px] text-[#92919E]">
                          {item.type}
                        </p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-full border border-[#393747] bg-[#302D3B] px-2 py-1 text-[9px] text-[#C6B7FF]">
                      {item.date}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <footer className="border-t border-[#30313B] pt-4 text-center text-[10px] text-[#777684]">
          © 2026 Nexus · Everything your team needs. One connected workspace.
        </footer>
      </main>
    </div>
  );
};

export default DashboardPage;
