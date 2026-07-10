import Layout from "../../components/Layout";
import { useEffect, useState } from "react";
import { getProjects } from "../../services/projectService";

type Project = {
  id: string | number;
  name: string;
  description?: string;
  status?: string;
};

const STATUS_MAP: { match: RegExp; className: string; dot: string }[] = [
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
  const found = STATUS_MAP.find((s) => s.match.test(status));
  return {
    label: status.charAt(0).toUpperCase() + status.slice(1).toLowerCase(),
    className:
      found?.className ?? "bg-slate-100 text-slate-600 border-slate-200",
    dot: found?.dot ?? "bg-slate-400",
  };
}

export default function MyProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    getProjects()
      .then(setProjects)
      .finally(() => setLoading(false));
  }, []);

  const filtered = projects.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <Layout>
      {/* Modern Soft UI Page Title Strip */}
      <div className="mb-6">
        <h1 className="text-3xl font-black tracking-tight text-[#1E293B]">
          My <span className="text-[#7C3AED]">Projects</span>
        </h1>
        <p className="mt-1 text-sm font-medium text-slate-400">
          Workspaces you are actively reporting against this week.
        </p>
      </div>

      {/* Conditional Filtering Action Bar */}
      {(loading || projects.length > 0) && (
        <div className="relative mb-6 max-w-xs">
          <SearchIcon className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search assigned projects..."
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-11 pr-4 text-sm text-[#1E293B] placeholder-slate-400 outline-none transition-all duration-200 focus:border-[#7C3AED] focus:ring-4 focus:ring-purple-500/10"
          />
        </div>
      )}

      {/* Loading Skeleton Mode */}
      {loading ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="rounded-[1.5rem] border border-slate-200/50 bg-white p-6 shadow-sm animate-pulse h-40"
            >
              <div className="h-4 w-2/3 rounded bg-slate-100" />
              <div className="mt-4 h-3 w-full rounded bg-slate-100" />
              <div className="mt-2 h-3 w-4/5 rounded bg-slate-100" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        /* Styled Empty State Platform */
        <div className="rounded-[2rem] border-2 border-dashed border-slate-200 bg-white p-16 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-xl">
            💼
          </div>
          <p className="mt-4 text-base font-bold text-[#1E293B]">
            {projects.length === 0
              ? "You aren't on any projects yet"
              : "No project matches your filter"}
          </p>
          <p className="mt-1 text-xs font-semibold text-slate-400 max-w-xs mx-auto">
            {projects.length === 0
              ? "Reach out to your coordinator or workspace manager to secure access."
              : "Try altering your keyword keywords."}
          </p>
        </div>
      ) : (
        /* Soft UI Interactive Component Cards Grid */
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {filtered.map((project) => {
            const status = statusStyle(project.status);
            return (
              <div
                key={project.id}
                className="group flex flex-col justify-between rounded-[1.5rem] border border-slate-200/60 bg-white p-6 shadow-[0_4px_25px_rgba(24,28,47,0.01)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_35px_rgba(24,28,47,0.06)]"
              >
                <div>
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <h2 className="text-base font-bold text-[#1E293B] group-hover:text-[#7C3AED] transition-colors duration-200 line-clamp-1">
                      {project.name}
                    </h2>
                    {status && (
                      <span
                        className={`flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${status.className}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${status.dot}`}
                        />
                        {status.label}
                      </span>
                    )}
                  </div>
                  <p className="line-clamp-3 text-xs font-medium leading-relaxed text-slate-400">
                    {project.description ||
                      "No customized workspace description added."}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Layout>
  );
}

function SearchIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="m20 20-3.2-3.2"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
