import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const baseLink = `
  flex
  items-center
  gap-3
  px-4
  py-3
  rounded-xl
  text-sm
  font-semibold
  transition-all
  duration-200
  relative
  group
`;

const inactive = `
  text-slate-500
  hover:text-[#7C3AED]
  hover:bg-purple-50/60
`;

const active = `
  bg-purple-50
  text-[#7C3AED]
`;

function Item({
  to,
  icon,
  children,
}: {
  to: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `${baseLink} ${isActive ? active : inactive}`
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span
              className="
                absolute
                left-0
                top-1/2
                h-6
                w-1
                -translate-y-1/2
                rounded-r-full
                bg-[#7C3AED]
                shadow-[0_2px_8px_rgba(124,58,237,0.4)]
                transition-all
              "
            />
          )}

          <span
            className={`
              transition-transform
              duration-200
              group-hover:scale-110
              ${isActive ? "text-[#7C3AED]" : "text-slate-400 group-hover:text-[#7C3AED]"}
            `}
          >
            {icon}
          </span>

          <span>{children}</span>
        </>
      )}
    </NavLink>
  );
}

export default function Sidebar() {
  const { user } = useAuth();

  return (
    <aside className="sticky top-0 h-screen w-72 bg-white px-5 py-6 flex flex-col justify-between border-r border-slate-200/60">
      <div>
        {/* Brand Header */}
        <div className="mb-10 flex items-center gap-3 px-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#6366F1] shadow-[0_8px_20px_rgba(124,58,237,0.2)]">
            <span className="text-lg font-black text-white">W</span>
          </div>

          <div>
            <h1 className="text-base font-extrabold tracking-tight text-[#1E293B]">
              Weekly <span className="text-[#7C3AED]">Reports</span>
            </h1>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">
              Workspace
            </p>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1.5">
          <Item to="/dashboard" icon={<GridIcon />}>
            Dashboard
          </Item>

          <Item to="/projects" icon={<FolderIcon />}>
            Projects
          </Item>

          <Item to="/reports" icon={<DocIcon />}>
            My Reports
          </Item>

          {user?.role === "ROLE_MANAGER" && (
            <>
              <div className="mt-8 mb-2 px-4 text-[11px] font-bold uppercase tracking-widest text-slate-400">
                Management
              </div>

              <Item to="/manager" icon={<ChartIcon />}>
                Manager Dashboard
              </Item>

              <Item to="/manager/projects" icon={<FoldersIcon />}>
                Projects Management
              </Item>

              <Item to="/manager/reports/review" icon={<CheckIcon />}>
                Review Reports
              </Item>
            </>
          )}
        </nav>
      </div>

      {/* Bottom Role Card (Soft UI Neumorphic Card Base) */}
      <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/50 p-4 shadow-[0_4px_20px_rgba(24,28,47,0.02)]">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Logged in as
        </p>

        <p className="mt-0.5 font-bold text-[#1E293B] truncate text-sm">
          {user?.fullName}
        </p>

        <p className="text-xs font-semibold text-[#FF8A4C] mt-0.5">
          {user?.role
            ?.replace("ROLE_", "")
            ?.toLowerCase()
            ?.replace(/\b\w/g, (c) => c.toUpperCase())}
        </p>
      </div>
    </aside>
  );
}

function GridIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect
        x="3"
        y="3"
        width="7"
        height="7"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="14"
        y="3"
        width="7"
        height="7"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="3"
        y="14"
        width="7"
        height="7"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
      />
      <rect
        x="14"
        y="14"
        width="7"
        height="7"
        rx="2"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 7a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

function DocIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M6 3h8l4 4v14H6V3Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 3v5h5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 20V10M12 20V4M20 20v-7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FoldersIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 7h7l2 3h9v8H3V7Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
      <path
        d="m8 12 3 3 5-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
