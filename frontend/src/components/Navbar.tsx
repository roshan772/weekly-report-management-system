import NotificationBell from "./NotificationBell";
import { useAuth } from "../context/AuthContext";

function formatRole(role?: string) {
  if (!role) return "";
  return role
    .replace(/^ROLE_/, "")
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function initials(name?: string) {
  if (!name) return "U";
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((item) => item[0]?.toUpperCase())
    .join("");
}

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 h-20 flex items-center justify-between px-4 md:px-8 bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-[0_2px_15px_rgba(24,28,47,0.02)]">
      {/* Brand Identity */}
      <div className="flex items-center gap-3">
        <div className="group flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#6366F1] shadow-[0_8px_20px_rgba(124,58,237,0.25)] transition-all duration-300 hover:scale-105">
          <span className="text-lg font-black text-white group-hover:rotate-6 transition-transform duration-300">
            W
          </span>
        </div>

        <div>
          <h1 className="text-lg font-extrabold tracking-tight text-[#1E293B]">
            Weekly <span className="text-[#7C3AED]">Reports</span>
          </h1>
          <p className="hidden md:block text-[11px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">
            Management Dashboard
          </p>
        </div>
      </div>

      {/* Right Controls Area */}
      <div className="flex items-center gap-3 md:gap-5">
        {/* Soft UI Notification Action */}
        <div className="p-1 rounded-xl transition-all duration-200 hover:bg-slate-100/80">
          <NotificationBell />
        </div>

        <div className="hidden md:block h-8 w-px bg-slate-200" />

        {/* User Profile Summary */}
        <div className="flex items-center gap-3 rounded-2xl p-1.5 transition-all duration-200 hover:bg-slate-50 border border-transparent hover:border-slate-100">
          {/* Avatar Orb with matching palette gradient */}
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-100 to-indigo-50 text-sm font-bold text-[#7C3AED] shadow-inner border border-purple-200/30">
            {initials(user?.fullName)}
          </div>

          <div className="hidden md:block leading-tight">
            <p className="text-sm font-bold text-[#1E293B]">
              {user?.fullName || "User"}
            </p>
            <p className="text-[11px] font-semibold text-slate-400 mt-0.5">
              {formatRole(user?.role)}
            </p>
          </div>
        </div>

        {/* Separator for actions */}
        <div className="h-8 w-px bg-slate-200" />

        {/* Logout Trigger with dynamic orange-red warning focus */}
        <button
          onClick={logout}
          aria-label="Logout"
          className="group flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white text-slate-400 shadow-sm transition-all duration-200 hover:border-orange-200 hover:bg-orange-50 hover:text-[#FF8A4C] hover:scale-105 active:scale-95"
        >
          <LogoutIcon />
        </button>
      </div>
    </header>
  );
}

function LogoutIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className="transition-transform group-hover:translate-x-0.5 duration-200"
    >
      <path
        d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 17l5-5-5-5M21 12H9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
