import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import { getMyReports, submitReport } from "../../services/reportService";

type Report = {
  id: number;
  project: { name: string };
  status: string;
  weekStartDate?: string;
  weekEndDate?: string;
};

const STATUS_MAP = [
  {
    match: /approve|submit|complete|done/i,
    className: "bg-emerald-50 text-emerald-700 border-emerald-100/60",
    dot: "bg-emerald-500",
  },
  {
    match: /draft|pending|progress|review/i,
    className: "bg-purple-50 text-[#7C3AED] border-purple-100/60",
    dot: "bg-[#7C3AED]",
  },
  {
    match: /reject|overdue|late|miss/i,
    className: "bg-rose-50 text-rose-700 border-rose-100/60",
    dot: "bg-rose-500",
  },
];

function statusStyle(status: string) {
  const item = STATUS_MAP.find((x) => x.match.test(status));

  return {
    className: item?.className ?? "bg-slate-50 text-slate-600 border-slate-100",
    dot: item?.dot ?? "bg-slate-400",
  };
}

function formatDate(date?: string) {
  if (!date) return "";

  const d = new Date(date);

  return isNaN(d.getTime())
    ? date
    : d.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      });
}

export default function MyReports() {
  const navigate = useNavigate();

  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [submittingId, setSubmittingId] = useState<number | null>(null);
  const [filter, setFilter] = useState("ALL");

  const loadReports = async () => {
    const data = await getMyReports();
    setReports(data);
  };

  useEffect(() => {
    loadReports().finally(() => setLoading(false));
  }, []);

  const statuses = useMemo(
    () => Array.from(new Set(reports.map((r) => r.status))),
    [reports],
  );

  const filtered =
    filter === "ALL" ? reports : reports.filter((r) => r.status === filter);

  const handleSubmit = async (id: number) => {
    setSubmittingId(id);
    try {
      await submitReport(id);
      await loadReports();
    } finally {
      setSubmittingId(null);
    }
  };

  return (
    <Layout>
      <div className="relative">
        {/* Soft Modern Page Title & Primary Actions */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-[#1E293B]">
              My <span className="text-[#7C3AED]">Reports</span>
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-400">
              Manage, review, and finalize your functional weekly logs.
            </p>
          </div>

          <button
            onClick={() => navigate("/reports/new")}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#6366F1] px-5 py-3.5 text-sm font-bold text-white shadow-[0_4px_14px_rgba(124,58,237,0.2)] transition-all duration-200 hover:shadow-[0_6px_20px_rgba(124,58,237,0.35)] hover:scale-[1.01] active:scale-[0.99]"
          >
            <PlusIcon />
            <span>New Report</span>
          </button>
        </div>

        {/* Minimalist Filter Navigation Pills */}
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            onClick={() => setFilter("ALL")}
            className={`rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-all duration-200 ${
              filter === "ALL"
                ? "bg-[#1E293B] text-white shadow-sm"
                : "border border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50/50"
            }`}
          >
            All Logs
          </button>

          {statuses.map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-all duration-200 capitalize ${
                filter === status
                  ? "bg-[#1E293B] text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:bg-slate-50/50"
              }`}
            >
              {status.toLowerCase()}
            </button>
          ))}
        </div>

        {/* Operational Records List Base Layout */}
        <div className="space-y-4">
          {loading &&
            [1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm animate-pulse"
              >
                <div className="h-5 w-48 rounded bg-slate-100" />
                <div className="mt-4 flex gap-3">
                  <div className="h-5 w-16 rounded-full bg-slate-100" />
                  <div className="h-5 w-24 rounded bg-slate-100" />
                </div>
              </div>
            ))}

          {!loading && filtered.length === 0 && (
            <div className="rounded-[2rem] border border-dashed border-slate-200 bg-white p-12 text-center shadow-[0_8px_30px_rgba(24,28,47,0.008)]">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 text-xl text-slate-400">
                📄
              </div>
              <h3 className="mt-4 text-base font-bold text-[#1E293B]">
                No reports found
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-400">
                There are no structured track files available matching this
                context view.
              </p>
            </div>
          )}

          {filtered.map((report) => {
            const style = statusStyle(report.status);
            const submitting = submittingId === report.id;

            return (
              <div
                key={report.id}
                className="group rounded-[1.5rem] border border-slate-200/60 bg-white p-5 shadow-[0_4px_25px_rgba(24,28,47,0.01)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(24,28,47,0.04)]"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-base font-bold tracking-tight text-[#1E293B] group-hover:text-[#7C3AED] transition-colors duration-200">
                      {report.project.name}
                    </h2>

                    <div className="mt-2.5 flex flex-wrap items-center gap-3">
                      <span
                        className={`flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold tracking-wide uppercase ${style.className}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${style.dot}`}
                        />
                        <span>{report.status}</span>
                      </span>

                      <span className="text-xs font-semibold text-slate-400">
                        {formatDate(report.weekStartDate)}
                        {report.weekEndDate &&
                          ` — ${formatDate(report.weekEndDate)}`}
                      </span>
                    </div>
                  </div>

                  {report.status === "DRAFT" && (
                    <button
                      disabled={submitting}
                      onClick={() => handleSubmit(report.id)}
                      className="rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-2 text-xs font-bold text-emerald-800 shadow-sm transition-all duration-200 hover:bg-emerald-100 hover:border-emerald-300 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      {submitting ? "Filing..." : "Submit"}
                    </button>
                  )}
                </div>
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
        strokeLinejoin="round"
      />
    </svg>
  );
}
