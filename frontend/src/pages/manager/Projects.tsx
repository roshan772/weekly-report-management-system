import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import { getProjects } from "../../services/projectService";

type Project = {
  id: string | number;
  name: string;
  description?: string;
  status?: string;
};

const STATUS_MAP = [
  {
    match: /active/i,
    className: "bg-emerald-50 text-emerald-700 border-emerald-100",
    dot: "bg-emerald-500",
  },
  {
    match: /hold|pending/i,
    className: "bg-orange-50 text-[#FF8A4C] border-orange-100",
    dot: "bg-[#FF8A4C]",
  },
  {
    match: /complete|closed/i,
    className: "bg-slate-100 text-slate-600 border-slate-200",
    dot: "bg-slate-400",
  },
];

function statusStyle(status?: string) {
  if (!status) return null;

  const item = STATUS_MAP.find((x) => x.match.test(status));

  return {
    className:
      item?.className ?? "bg-slate-100 text-slate-600 border-slate-200",
    dot: item?.dot ?? "bg-slate-400",
    label: status.charAt(0).toUpperCase() + status.slice(1).toLowerCase(),
  };
}

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getProjects()
      .then(setProjects)
      .finally(() => setLoading(false));
  }, []);

  const filtered = projects.filter((project) =>
    project.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <Layout>
      <div className="relative">
        {/* Soft Modern Page Title Strip */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-[#1E293B]">
              Workspace <span className="text-[#7C3AED]">Projects</span>
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-400">
              Manage team projects and coordinate assignees.
            </p>
          </div>

          <button
            onClick={() => navigate("/manager/projects/create")}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#6366F1] px-5 py-3 text-sm font-bold text-white shadow-[0_6px_16px_rgba(124,58,237,0.2)] transition-all duration-200 hover:shadow-[0_8px_20px_rgba(124,58,237,0.35)] hover:scale-[1.02] active:scale-[0.98]"
          >
            <PlusIcon />
            <span>New Project</span>
          </button>
        </div>

        {/* Dynamic Filters Bar */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search active workspaces..."
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm text-[#1E293B] placeholder-slate-400 outline-none transition-all duration-200 focus:border-[#7C3AED] focus:ring-4 focus:ring-purple-500/10"
            />
          </div>
        </div>

        {/* Loading Skeleton Elements */}
        {loading && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-56 animate-pulse rounded-[1.75rem] bg-white border border-slate-200/50 p-6 shadow-sm"
              />
            ))}
          </div>
        )}

        {/* Empty State Card */}
        {!loading && filtered.length === 0 && (
          <div className="rounded-[2rem] border-2 border-dashed border-slate-200 bg-white p-16 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-50 text-2xl text-[#7C3AED]">
              📁
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#1E293B]">
              No Projects Found
            </h3>
            <p className="mt-1 text-sm text-slate-400 max-w-xs mx-auto">
              Create a new project to start tracking reports and team
              milestones.
            </p>
          </div>
        )}

        {/* Main Soft UI Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => {
            const status = statusStyle(project.status);

            return (
              <div
                key={project.id}
                className="group flex flex-col rounded-[1.75rem] border border-slate-200/60 bg-white p-6 shadow-[0_4px_25px_rgba(24,28,47,0.02)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_35px_rgba(24,28,47,0.07)]"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  {/* Dynamic Letter Avatar Block */}
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-100 text-base font-black text-[#7C3AED]">
                    {project.name ? project.name.charAt(0).toUpperCase() : "P"}
                  </div>

                  {status && (
                    <span
                      className={`flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-bold ${status.className}`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${status.dot}`}
                      />
                      {status.label}
                    </span>
                  )}
                </div>

                {/* Info Text Elements */}
                <h2 className="text-base font-bold text-[#1E293B] group-hover:text-[#7C3AED] transition-colors duration-200">
                  {project.name}
                </h2>

                <p className="mt-2 line-clamp-3 flex-1 text-xs font-medium leading-relaxed text-slate-400">
                  {project.description ||
                    "No customized description supplied for this project."}
                </p>

                {/* Premium Accent Inline Button */}
                <button
                  onClick={() =>
                    navigate(`/manager/projects/${project.id}/members`)
                  }
                  className="mt-6 flex items-center justify-center gap-1.5 w-full rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-bold text-[#1E293B] shadow-sm transition-all duration-200 hover:border-purple-200 hover:bg-purple-50/50 hover:text-[#7C3AED]"
                >
                  <UsersIcon />
                  <span>Assign Members</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}

function PlusIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 5v14M5 12h14"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SearchIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="m20 20-3-3"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
