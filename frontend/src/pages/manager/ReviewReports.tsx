import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import {
  getPendingReports,
  approveReport,
  rejectReport,
} from "../../services/reportReviewService";

type ReportReview = {
  id: number;
  user: {
    id: number;
    fullName: string;
    email: string;
  };
  project: {
    id: number;
    name: string;
  };
  weekStartDate: string;
  weekEndDate: string;
  tasksCompleted: string;
  tasksPlanned: string;
  blockers: string;
  hoursWorked: number;
  status: string;
};

export default function ReviewReports() {
  const [reports, setReports] = useState<ReportReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState<number | null>(null);

  const loadReports = async () => {
    const data = await getPendingReports();
    setReports(data);
  };

  useEffect(() => {
    loadReports().finally(() => setLoading(false));
  }, []);

  const handleApprove = async (id: number) => {
    setProcessing(id);
    try {
      await approveReport(id);
      await loadReports();
    } finally {
      setProcessing(null);
    }
  };

  const handleReject = async (id: number) => {
    setProcessing(id);
    try {
      await rejectReport(id);
      await loadReports();
    } finally {
      setProcessing(null);
    }
  };

  return (
    <Layout>
      <div className="relative">
        {/* Soft Modern Header Strip */}
        <div className="mb-8">
          <h1 className="text-3xl font-black tracking-tight text-[#1E293B]">
            Review <span className="text-[#7C3AED]">Reports</span>
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-400">
            Audit, accept, or flag incoming weekly worksheets submitted by the
            team.
          </p>
        </div>

        {/* Loading Content Platform */}
        {loading && (
          <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-purple-500/30 border-t-[#7C3AED]" />
            <span className="text-sm font-bold text-slate-400">
              Fetching workspace items...
            </span>
          </div>
        )}

        {/* Clean Empty Inbox View */}
        {!loading && reports.length === 0 && (
          <div className="rounded-[2rem] border-2 border-dashed border-slate-200 bg-white p-16 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-2xl">
              ✨
            </div>
            <h2 className="mt-4 text-lg font-bold text-[#1E293B]">
              All caught up!
            </h2>
            <p className="mt-1 text-sm text-slate-400 max-w-xs mx-auto">
              There are currently no workspace updates awaiting manager
              confirmation.
            </p>
          </div>
        )}

        {/* Structured Task Review Feed */}
        <div className="space-y-6">
          {reports.map((report) => (
            <div
              key={report.id}
              className="group rounded-[2rem] border border-slate-200/60 bg-white p-6 shadow-[0_4px_25px_rgba(24,28,47,0.01)] transition-all duration-300 hover:shadow-[0_16px_35px_rgba(24,28,47,0.05)]"
            >
              {/* Profile Card Header */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between border-b border-slate-50 pb-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-100 text-sm font-black text-[#7C3AED]">
                    {report.user.fullName
                      ? report.user.fullName.charAt(0).toUpperCase()
                      : "U"}
                  </div>
                  <div>
                    <h2 className="text-lg font-black tracking-tight text-[#1E293B]">
                      {report.user.fullName}
                    </h2>
                    <p className="text-xs font-semibold text-slate-400 mt-0.5">
                      {report.user.email}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold">
                      <span className="text-[#7C3AED] bg-purple-50 px-2 py-0.5 rounded-md">
                        {report.project.name}
                      </span>
                      <span className="text-slate-400 flex items-center gap-1">
                        <CalendarIcon />
                        {report.weekStartDate} — {report.weekEndDate}
                      </span>
                    </div>
                  </div>
                </div>

                <span className="w-fit rounded-full border border-orange-100 bg-orange-50 px-3 py-0.5 text-xs font-bold text-[#FF8A4C]">
                  {report.status?.toLowerCase() === "pending"
                    ? "Awaiting Review"
                    : report.status}
                </span>
              </div>

              {/* Data Content Box Elements Grid */}
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Info
                  title="Tasks Completed"
                  value={report.tasksCompleted}
                  icon={<CheckIcon />}
                />
                <Info
                  title="Tasks Planned"
                  value={report.tasksPlanned}
                  icon={<FlagIcon />}
                />
                <Info
                  title="Identified Blockers"
                  value={
                    report.blockers ||
                    "No critical roadblocks specified this block."
                  }
                  icon={<AlertIcon />}
                  isUrgent={!!report.blockers}
                />
                <Info
                  title="Hours Contributed"
                  value={`${report.hoursWorked} hrs`}
                  icon={<ClockIcon />}
                />
              </div>

              {/* Action Decision Row */}
              <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-50 pt-5">
                <button
                  onClick={() => handleApprove(report.id)}
                  disabled={processing !== null}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 px-6 py-2.5 text-xs font-bold text-white shadow-[0_4px_12px_rgba(16,185,129,0.2)] transition-all duration-200 hover:shadow-[0_6px_16px_rgba(16,185,129,0.35)] hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {processing === report.id ? (
                    <span className="h-3 w-3 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  ) : (
                    <ApproveIcon />
                  )}
                  <span>
                    {processing === report.id
                      ? "Updating System..."
                      : "Approve Report"}
                  </span>
                </button>

                <button
                  onClick={() => handleReject(report.id)}
                  disabled={processing !== null}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-2.5 text-xs font-bold text-rose-600 shadow-sm transition-all duration-200 hover:border-rose-200 hover:bg-rose-50/50 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <RejectIcon />
                  <span>Reject</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

interface InfoProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  isUrgent?: boolean;
}

function Info({ title, value, icon, isUrgent = false }: InfoProps) {
  return (
    <div
      className={`rounded-2xl border p-4 shadow-[0_2px_8px_rgba(24,28,47,0.005)] transition-colors duration-200 ${isUrgent ? "bg-rose-50/40 border-rose-100/70" : "bg-slate-50/50 border-slate-100"}`}
    >
      <div className="flex items-center gap-2 text-slate-400">
        <div
          className={`flex h-5 w-5 items-center justify-center rounded ${isUrgent ? "text-rose-500" : "text-slate-400"}`}
        >
          {icon}
        </div>
        <span className="text-[11px] font-bold uppercase tracking-wider">
          {title}
        </span>
      </div>
      <p
        className={`mt-2.5 text-xs font-semibold leading-relaxed ${isUrgent ? "text-rose-900" : "text-[#1E293B]"}`}
      >
        {value}
      </p>
    </div>
  );
}

/* Custom Soft Svg Graphic Components */
function CalendarIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function FlagIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
      <line x1="4" y1="22" x2="4" y2="15" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function ApproveIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}

function RejectIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="15" y1="9" x2="9" y2="15" />
      <line x1="9" y1="9" x2="15" y2="15" />
    </svg>
  );
}
