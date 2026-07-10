import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Layout from "../../components/Layout";
import {
  getUsers,
  getProjectMembers,
  assignMember,
  removeMember,
} from "../../services/projectMemberService";

type User = { id: number; fullName: string; email: string };
type Member = { id: number; user: User };

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");
}

export default function AssignMembers() {
  const { id } = useParams();
  const [users, setUsers] = useState<User[]>([]);
  const [members, setMembers] = useState<Member[]>([]);
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(true);
  const [assigning, setAssigning] = useState(false);
  const [removingId, setRemovingId] = useState<number | null>(null);

  const loadData = async () => {
    const [usersData, membersData] = await Promise.all([
      getUsers(),
      getProjectMembers(Number(id)),
    ]);
    setUsers(usersData);
    setMembers(membersData);
  };

  useEffect(() => {
    loadData().finally(() => setLoading(false));
  }, []);

  const assignedIds = new Set(members.map((m) => m.user.id));
  const availableUsers = users.filter((u) => !assignedIds.has(u.id));

  const handleAssign = async () => {
    if (!userId) return;
    setAssigning(true);
    try {
      await assignMember({
        projectId: Number(id),
        userId: Number(userId),
        role: "TEAM_MEMBER",
      });
      setUserId("");
      await loadData();
    } finally {
      setAssigning(false);
    }
  };

  const handleRemove = async (memberId: number) => {
    setRemovingId(memberId);
    try {
      await removeMember(memberId);
      await loadData();
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <Layout>
      {/* Title Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-black tracking-tight text-[#1E293B]">
          Assign <span className="text-[#7C3AED]">Members</span>
        </h1>
        <p className="mt-1 text-sm font-medium text-slate-400">
          Add or remove team operators from this workspace's tracking roster.
        </p>
      </div>

      {/* Assignment Control Box */}
      <div className="rounded-2xl border border-slate-200/60 bg-white p-5 shadow-[0_4px_25px_rgba(24,28,47,0.01)]">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <select
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              disabled={loading || availableUsers.length === 0}
              className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm font-semibold text-[#1E293B] placeholder-slate-400 outline-none transition-all duration-200 focus:border-[#7C3AED] focus:ring-4 focus:ring-purple-500/10 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400"
            >
              <option value="">
                {loading
                  ? "Loading team catalog…"
                  : availableUsers.length === 0
                    ? "Everyone has been successfully assigned"
                    : "Select a team member"}
              </option>
              {availableUsers.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.fullName}
                </option>
              ))}
            </select>
            <ChevronIcon className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />
          </div>

          <button
            onClick={handleAssign}
            disabled={!userId || assigning}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#6366F1] px-6 py-3 text-sm font-bold text-white shadow-[0_4px_12px_rgba(124,58,237,0.15)] transition-all duration-200 hover:shadow-[0_6px_16px_rgba(124,58,237,0.25)] hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {assigning && (
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            )}
            <span>{assigning ? "Assigning…" : "Assign"}</span>
          </button>
        </div>
      </div>

      {/* Members Management Panel */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/60 bg-white shadow-[0_4px_25px_rgba(24,28,47,0.01)]">
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/50 px-5 py-3.5">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Assigned Workspace Members
          </span>
          <span className="rounded-md bg-purple-50 px-2 py-0.5 text-xs font-bold text-[#7C3AED]">
            {members.length} Total
          </span>
        </div>

        {/* Loading Content Slots */}
        {loading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-4 border-b border-slate-100 p-4 last:border-0 animate-pulse"
            >
              <div className="h-10 w-10 rounded-xl bg-slate-100" />
              <div className="flex-1 space-y-2">
                <div className="h-3.5 w-1/4 rounded bg-slate-100" />
                <div className="h-3 w-1/3 rounded bg-slate-100" />
              </div>
            </div>
          ))
        ) : members.length === 0 ? (
          /* Empty List View */
          <div className="p-14 text-center">
            <p className="text-base font-bold text-[#1E293B]">
              No members assigned yet
            </p>
            <p className="mt-1 text-xs font-medium text-slate-400 max-w-xs mx-auto">
              Select an operator from the prompt choice above to authorize
              workspace tracking.
            </p>
          </div>
        ) : (
          /* List Array Mapping */
          members.map((member) => (
            <div
              key={member.id}
              className="group flex items-center gap-4 border-b border-slate-100 p-4 transition-colors duration-150 hover:bg-slate-50/30 last:border-0"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-50 to-indigo-50 border border-purple-100 text-xs font-bold text-[#7C3AED]">
                {initials(member.user.fullName)}
              </div>

              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-bold text-[#1E293B]">
                  {member.user.fullName}
                </div>
                <div className="truncate text-xs font-medium text-slate-400 mt-0.5">
                  {member.user.email}
                </div>
              </div>

              <button
                onClick={() => handleRemove(member.id)}
                disabled={removingId === member.id}
                className="shrink-0 rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-red-600 shadow-sm transition-all duration-200 hover:border-red-200 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {removingId === member.id ? "Removing…" : "Remove"}
              </button>
            </div>
          ))
        )}
      </div>
    </Layout>
  );
}

function ChevronIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      className={className}
    >
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
