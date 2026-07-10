import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import { useAuth } from "../../context/AuthContext";
import { getMyReports } from "../../services/reportService";
import { getUnreadCount } from "../../services/notificationService";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [total, setTotal] = useState(0);
  const [pending, setPending] = useState(0);
  const [unread, setUnread] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getMyReports(), getUnreadCount()])
      .then(([reports, unreadCount]) => {
        setTotal(reports.length);
        setPending(reports.filter((r: any) => r.status === "DRAFT").length);
        setUnread(Number(unreadCount));
      })
      .finally(() => setLoading(false));
  }, []);

  const firstName = user?.fullName?.split(" ")[0];

  return (
    <Layout>
      <div className="relative">
        {/* Soft Modern Greeting Header Banner */}
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {greeting()}
          </p>
          <h1 className="mt-1 text-3xl font-black tracking-tight text-[#1E293B]">
            {firstName ? `${firstName}, ` : ""}Welcome Back
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-400">
            Track your functional weekly updates, pending drafts, and incoming
            workspace notices.
          </p>
        </div>

        {/* Metric Cards Platform Grid Layout */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <StatCard
            label="Total Reports"
            value={total}
            loading={loading}
            icon={<DocIcon />}
            onClick={() => navigate("/reports")}
          />

          <StatCard
            label="Draft Reports"
            value={pending}
            loading={loading}
            icon={<ClockIcon />}
            accent={pending > 0}
            variant="warning"
            onClick={() => navigate("/reports")}
          />

          <StatCard
            label="Notifications"
            value={unread}
            loading={loading}
            icon={<BellIcon />}
            accent={unread > 0}
            variant="purple"
            onClick={() => navigate("/notifications")}
          />
        </div>

        {/* Action Controls Section Row */}
        <div className="mt-8 flex flex-wrap gap-4">
          <button
            onClick={() => navigate("/reports/new")}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#6366F1] px-6 py-3.5 text-sm font-bold text-white shadow-[0_4px_14px_rgba(124,58,237,0.2)] transition-all duration-200 hover:shadow-[0_6px_20px_rgba(124,58,237,0.35)] hover:scale-[1.01] active:scale-[0.99]"
          >
            <PlusIcon />
            <span>Create Report</span>
          </button>

          <button
            onClick={() => navigate("/projects")}
            className="rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-[#1E293B] shadow-sm transition-all duration-200 hover:border-slate-300 hover:bg-slate-50/50 active:scale-[0.99]"
          >
            View Projects
          </button>
        </div>
      </div>
    </Layout>
  );
}

interface StatCardProps {
  label: string;
  value: number;
  loading: boolean;
  icon: React.ReactNode;
  accent?: boolean;
  variant?: "neutral" | "warning" | "purple";
  onClick: () => void;
}

function StatCard({
  label,
  value,
  loading,
  icon,
  accent,
  variant = "neutral",
  onClick,
}: StatCardProps) {
  // Custom Tailwind mapping configurations for highlighting
  const activeStyles = {
    neutral: "bg-slate-50 text-slate-500",
    warning: "bg-orange-50 text-[#FF8A4C] border-orange-100/60",
    purple: "bg-purple-50 text-[#7C3AED] border-purple-100/60",
  };

  return (
    <button
      onClick={onClick}
      className="group flex items-center gap-4 rounded-[1.5rem] border border-slate-200/60 bg-white p-5 text-left shadow-[0_4px_25px_rgba(24,28,47,0.015)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(24,28,47,0.05)] outline-none"
    >
      <div
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 ${
          accent ? activeStyles[variant] : "bg-slate-50 text-slate-400"
        }`}
      >
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
          {label}
        </p>

        {loading ? (
          <div className="mt-2 h-7 w-12 animate-pulse rounded bg-slate-100" />
        ) : (
          <h2 className="text-2xl font-black tracking-tight text-[#1E293B] mt-0.5">
            {value}
          </h2>
        )}
      </div>
    </button>
  );
}

/* Re-styled vectors matching the minimalist aesthetic */
function DocIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M6 3.5h8l4.5 4.5V19a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 19V5A1.5 1.5 0 0 1 6 3.5Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 3.5V8h4.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M12 7.5V12l3 2"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M6 9.5a6 6 0 1 1 12 0c0 4 1.5 5.5 1.5 5.5H4.5S6 13.5 6 9.5Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 18.5a2.5 2.5 0 0 0 5 0"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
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
