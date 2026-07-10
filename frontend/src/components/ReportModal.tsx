import { useEffect } from "react";
import type { ManagerReport } from "../types/Notification";



interface Props {
  report: ManagerReport | null;
  onClose: () => void;
}

const STATUS_MAP: { match: RegExp; className: string; dot: string }[] = [
  {
    match: /approve|submit|complete|done/i,
    className: "bg-emerald-50 text-emerald-700",
    dot: "bg-emerald-500",
  },
  {
    match: /pending|draft|progress|review/i,
    className: "bg-amber-50 text-amber-700",
    dot: "bg-amber-500",
  },
  {
    match: /reject|overdue|late|miss/i,
    className: "bg-rose-50 text-rose-700",
    dot: "bg-rose-500",
  },
];
function statusStyle(status: string) {
  const found = STATUS_MAP.find((s) => s.match.test(status));
  return {
    className: found?.className ?? "bg-[#F1F3F9] text-[#4B5566]",
    dot: found?.dot ?? "bg-[#9AA2B1]",
  };
}
function formatDate(d: string) {
  const date = new Date(d);
  return isNaN(date.getTime())
    ? d
    : date.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
}
function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");
}

export default function ReportDetailsModal({ report, onClose }: Props) {
  useEffect(() => {
    if (!report) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [report, onClose]);

  if (!report) return null;
  const status = statusStyle(report.status);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12172B]/50 p-4 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="report-details-title"
        className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 shadow-[0_24px_64px_-16px_rgba(18,23,43,0.35)]"
      >
        <div className="mb-5 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#12172B] text-sm font-semibold text-[#FFB020]">
              {initials(report.user.fullName)}
            </div>
            <div>
              <h2
                id="report-details-title"
                className="font-display text-lg font-semibold text-[#12172B]"
              >
                {report.user.fullName}
              </h2>
              <p className="text-xs text-[#6B7280]">{report.user.email}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-1.5 text-[#9AA2B1] transition hover:bg-[#F1F3F9] hover:text-[#12172B]"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Key facts */}
        <div className="mb-5 grid grid-cols-2 gap-3 rounded-xl border border-[#E2E5F0] bg-[#F7F8FA] p-4 sm:grid-cols-4">
          <Field label="Project" value={report.project.name} />
          <Field
            label="Status"
            value={
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ${status.className}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                {report.status}
              </span>
            }
          />
          <Field
            label="Week"
            value={`${formatDate(report.weekStartDate)} – ${formatDate(report.weekEndDate)}`}
          />
          <Field label="Hours worked" value={String(report.hoursWorked)} />
        </div>

        <div className="space-y-4">
          <Section label="Tasks completed" text={report.tasksCompleted} />
          <Section label="Tasks planned" text={report.tasksPlanned} />
          <Section
            label="Blockers"
            text={report.blockers}
            empty="No blockers reported."
          />
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <div className="text-[11px] font-medium uppercase tracking-wide text-[#9AA2B1]">
        {label}
      </div>
      <div className="mt-0.5 truncate text-sm font-medium text-[#12172B]">
        {value}
      </div>
    </div>
  );
}

function Section({
  label,
  text,
  empty,
}: {
  label: string;
  text: string;
  empty?: string;
}) {
  return (
    <div>
      <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-[#9AA2B1]">
        {label}
      </div>
      <p className="whitespace-pre-line rounded-lg bg-[#F7F8FA] p-3.5 text-sm text-[#374151]">
        {text?.trim() ? (
          text
        ) : (
          <span className="text-[#9AA2B1]">{empty ?? "Nothing added."}</span>
        )}
      </p>
    </div>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M6 6l12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
