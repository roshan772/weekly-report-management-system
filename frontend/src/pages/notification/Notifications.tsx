import { useEffect, useMemo, useState } from "react";
import Layout from "../../components/Layout";
import {
  getNotifications,
  markAsRead,
} from "../../services/notificationService";

type Notification = {
  id: number;
  title: string;
  message: string;
  type: string;
  readStatus: boolean;
  createdAt: string;
};

function relativeTime(dateStr: string) {
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;

  const diff = Date.now() - date.getTime();
  const mins = Math.floor(diff / 60000);

  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;

  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);
  return days < 7
    ? `${days}d ago`
    : date.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
      });
}

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [readingId, setReadingId] = useState<number | null>(null);
  const [markingAll, setMarkingAll] = useState(false);

  const load = async () => {
    const data = await getNotifications();
    setNotifications(data);
  };

  useEffect(() => {
    load().finally(() => setLoading(false));
  }, []);

  const unread = useMemo(() => {
    return notifications.filter((item) => !item.readStatus);
  }, [notifications]);

  const read = async (id: number) => {
    setReadingId(id);
    try {
      await markAsRead(id);
      await load();
    } finally {
      setReadingId(null);
    }
  };

  const markAll = async () => {
    setMarkingAll(true);
    try {
      await Promise.all(unread.map((item) => markAsRead(item.id)));
      await load();
    } finally {
      setMarkingAll(false);
    }
  };

  return (
    <Layout>
      <div className="relative">
        {/* Soft Modern Page Title Block */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-[#1E293B]">
              Workspace <span className="text-[#7C3AED]">Notifications</span>
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-400">
              {loading
                ? "Syncing inbox activities..."
                : unread.length > 0
                  ? `You have ${unread.length} unresolved log updates waiting.`
                  : "Your system logging ledger is completely up to date."}
            </p>
          </div>

          {unread.length > 0 && (
            <button
              onClick={markAll}
              disabled={markingAll}
              className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-xs font-bold text-[#1E293B] shadow-sm transition-all duration-200 hover:border-slate-300 hover:bg-slate-50/50 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {markingAll ? "Processing..." : "Clear All as Read"}
            </button>
          )}
        </div>

        {/* Loading Skeleton Core Feed */}
        {loading && (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-24 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Empty State Vector View */}
        {!loading && notifications.length === 0 && (
          <div className="rounded-[2rem] border border-dashed border-slate-200 bg-white p-12 text-center shadow-[0_8px_30px_rgba(24,28,47,0.008)]">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 text-xl text-slate-400">
              🔔
            </div>
            <h3 className="mt-4 text-base font-bold text-[#1E293B]">
              No notifications
            </h3>
            <p className="mt-1 text-sm font-medium text-slate-400">
              Incoming team interactions and project track approvals will
              surface here.
            </p>
          </div>
        )}

        {/* Dynamic Notification Stream Cards */}
        <div className="space-y-4">
          {notifications.map((item) => {
            const isReading = readingId === item.id;

            return (
              <div
                key={item.id}
                className={`group flex flex-col gap-4 rounded-[1.5rem] border p-5 transition-all duration-300 hover:-translate-y-0.5 md:flex-row md:items-center md:justify-between ${
                  item.readStatus
                    ? "border-slate-200/60 bg-white shadow-[0_4px_25px_rgba(24,28,47,0.006)] opacity-75 hover:opacity-100"
                    : "border-purple-100 bg-purple-50/40 shadow-[0_4px_25px_rgba(124,58,237,0.015)]"
                }`}
              >
                <div className="flex gap-4 items-start">
                  {/* Modern Active State Micro-Indicator */}
                  <div className="mt-1.5 flex h-4 w-4 shrink-0 items-center justify-center">
                    <span
                      className={`h-2 w-2 rounded-full transition-all duration-300 ${
                        item.readStatus
                          ? "bg-slate-200"
                          : "bg-[#7C3AED] ring-4 ring-purple-500/20 animate-pulse"
                      }`}
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h2
                      className={`text-sm font-bold tracking-tight text-[#1E293B] ${!item.readStatus && "text-purple-950"}`}
                    >
                      {item.title}
                    </h2>
                    <p className="mt-0.5 text-sm font-medium text-slate-500 leading-relaxed">
                      {item.message}
                    </p>
                    <p className="mt-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {relativeTime(item.createdAt)}
                    </p>
                  </div>
                </div>

                {/* Inline Action Triggers */}
                {!item.readStatus && (
                  <button
                    onClick={() => read(item.id)}
                    disabled={isReading}
                    className="self-end rounded-xl border border-purple-200 bg-purple-50 px-4 py-2 text-xs font-bold text-[#7C3AED] shadow-sm transition-all duration-200 hover:bg-purple-100/80 active:scale-[0.98] md:self-center disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {isReading ? "Filing..." : "Dismiss"}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
