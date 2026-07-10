import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import {
  getManagerDashboard,
  getTaskTrend,
  getMemberSubmission,
  getProjectWorkload,
  getActivityFeed,
} from "../../services/managerService";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import AIChat from "../../components/AIChat";

interface DashboardData {
  totalReports: number;
  submittedReports: number;
  pendingReports: number;
  complianceRate: number;
  openBlockers: number;
}

export default function ManagerDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [taskTrend, setTaskTrend] = useState<any[]>([]);
  const [memberStatus, setMemberStatus] = useState<any[]>([]);
  const [projectWorkload, setProjectWorkload] = useState<any[]>([]);
  const [activity, setActivity] = useState<any[]>([]);

  useEffect(() => {
    Promise.all([
      getManagerDashboard(),
      getTaskTrend(),
      getMemberSubmission(),
      getProjectWorkload(),
      getActivityFeed(),
    ])
      .then(([dashboard, trend, members, projects, activities]) => {
        setData(dashboard);
        setTaskTrend(trend);
        setMemberStatus(members);
        setProjectWorkload(projects);
        setActivity(activities);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <Layout>
      <div className="relative">
        {/* Modern Section Header Block */}
        <div className="mb-8">
          <h1 className="text-3xl font-black tracking-tight text-[#1E293B]">
            Manager <span className="text-[#7C3AED]">Dashboard</span>
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-400">
            Monitor workspace analytics, operational status, and validation
            velocities.
          </p>
        </div>

        {/* Premium Core Metrics Ribbon */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <Card
            title="Total Reports"
            value={loading ? undefined : data?.totalReports}
            icon={<ReportsIcon />}
          />
          <Card
            title="Submitted"
            value={loading ? undefined : data?.submittedReports}
            icon={<CheckIcon />}
            variant="success"
          />
          <Card
            title="Pending"
            value={loading ? undefined : data?.pendingReports}
            icon={<ClockIcon />}
            variant="warning"
          />
          <Card
            title="Compliance"
            value={loading ? undefined : `${data?.complianceRate ?? 0}%`}
            icon={<PercentIcon />}
            variant="accent"
          />
          <Card
            title="Blockers"
            value={loading ? undefined : data?.openBlockers}
            icon={<BlockerIcon />}
            variant={data && data.openBlockers > 0 ? "danger" : "neutral"}
          />
        </div>

        {/* High-Fidelity Data Visualization Graphs Layout */}
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Line Metric Grid Block */}
          <div className="rounded-[2rem] border border-slate-200/60 bg-white p-6 shadow-[0_8px_30px_rgba(24,28,47,0.015)]">
            <h2 className="mb-6 text-sm font-bold uppercase tracking-wider text-slate-400">
              Tasks Completed Trend
            </h2>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart
                data={taskTrend}
                margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="#F1F5F9"
                  strokeDasharray="4 4"
                  vertical={false}
                />
                <XAxis
                  dataKey="week"
                  tick={{ fill: "#94A3B8", fontSize: 11, fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#94A3B8", fontSize: 11, fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1E293B",
                    borderRadius: "12px",
                    border: "none",
                    color: "#fff",
                    fontSize: "12px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="count"
                  stroke="#7C3AED"
                  strokeWidth={3}
                  dot={{ fill: "#7C3AED", r: 4 }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Project Allocation Bar Grid Block */}
          <div className="rounded-[2rem] border border-slate-200/60 bg-white p-6 shadow-[0_8px_30px_rgba(24,28,47,0.015)]">
            <h2 className="mb-6 text-sm font-bold uppercase tracking-wider text-slate-400">
              Workload By Project
            </h2>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart
                data={projectWorkload}
                margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  stroke="#F1F5F9"
                  strokeDasharray="4 4"
                  vertical={false}
                />
                <XAxis
                  dataKey="projectName"
                  tick={{ fill: "#94A3B8", fontSize: 11, fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#94A3B8", fontSize: 11, fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1E293B",
                    borderRadius: "12px",
                    border: "none",
                    color: "#fff",
                    fontSize: "12px",
                  }}
                />
                <Bar
                  dataKey="reports"
                  fill="#6366F1"
                  radius={[6, 6, 0, 0]}
                  maxBarSize={32}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Global Performance Stream Analytics */}
        <div className="mt-6 rounded-[2rem] border border-slate-200/60 bg-white p-6 shadow-[0_8px_30px_rgba(24,28,47,0.015)]">
          <h2 className="mb-6 text-sm font-bold uppercase tracking-wider text-slate-400">
            Submission Status By Member
          </h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart
              data={memberStatus}
              margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                stroke="#F1F5F9"
                strokeDasharray="4 4"
                vertical={false}
              />
              <XAxis
                dataKey="memberName"
                tick={{ fill: "#94A3B8", fontSize: 11, fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "#94A3B8", fontSize: 11, fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1E293B",
                  borderRadius: "12px",
                  border: "none",
                  color: "#fff",
                  fontSize: "12px",
                }}
              />
              <Bar
                dataKey="submitted"
                fill="#10B981"
                radius={[4, 4, 0, 0]}
                maxBarSize={20}
              />
              <Bar
                dataKey="pending"
                fill="#FF8A4C"
                radius={[4, 4, 0, 0]}
                maxBarSize={20}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Dynamic Activity Footprint Ledger */}
        <div className="mt-6 rounded-[2rem] border border-slate-200/60 bg-white p-6 shadow-[0_8px_30px_rgba(24,28,47,0.015)]">
          <h2 className="mb-5 text-sm font-bold uppercase tracking-wider text-slate-400">
            Recent Workspace Activity
          </h2>
          <div className="space-y-3">
            {activity.map((item, index) => (
              <div
                key={index}
                className="group flex flex-col justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/40 p-4 transition-colors duration-200 hover:bg-slate-50 sm:flex-row sm:items-center"
              >
                <p className="text-sm font-semibold text-[#1E293B]">
                  {item.message}
                </p>
                <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400 shrink-0">
                  {item.date}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* AI Chat Interactive Context Module */}
        <AIChat />
      </div>
    </Layout>
  );
}

interface CardProps {
  title: string;
  value: string | number | undefined;
  icon: React.ReactNode;
  variant?: "neutral" | "success" | "warning" | "accent" | "danger";
}

function Card({ title, value, icon, variant = "neutral" }: CardProps) {
  const themeStyles: Record<string, string> = {
    neutral: "bg-slate-50 text-slate-400 border-slate-100",
    success: "bg-emerald-50 text-emerald-600 border-emerald-100/60",
    warning: "bg-orange-50 text-[#FF8A4C] border-orange-100/60",
    accent: "bg-purple-50 text-[#7C3AED] border-purple-100/60",
    danger: "bg-rose-50 text-rose-600 border-rose-100/60",
  };

  return (
    <div className="rounded-[1.5rem] border border-slate-200/60 bg-white p-5 shadow-[0_4px_25px_rgba(24,28,47,0.01)]">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          {title}
        </span>
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-xl border p-2 transition-transform duration-300 ${themeStyles[variant]}`}
        >
          {icon}
        </div>
      </div>
      <div className="mt-3 text-2xl font-black tracking-tight text-[#1E293B]">
        {value === undefined ? (
          <div className="h-7 w-12 animate-pulse rounded bg-slate-100" />
        ) : (
          value
        )}
      </div>
    </div>
  );
}

function ReportsIcon() {
  return (
    <svg
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="3"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );
}

function PercentIcon() {
  return (
    <svg
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 7h.01M15 17h.01M7 17l10-10"
      />
    </svg>
  );
}

function BlockerIcon() {
  return (
    <svg
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
      />
    </svg>
  );
}
