import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import { createReport } from "../../services/reportService";
import { getProjects } from "../../services/projectService";

type Project = {
  id: number;
  name: string;
};

const EMPTY_FORM = {
  projectId: 0,
  weekStartDate: "",
  weekEndDate: "",
  tasksCompleted: "",
  tasksPlanned: "",
  blockers: "",
  hoursWorked: 0,
  notesLinks: "",
};

export default function CreateReport() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    getProjects()
      .then(setProjects)
      .catch(() => setError("Unable to load projects"));
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!form.projectId)
      return setError("Please select a valid workspace project.");
    if (!form.weekStartDate || !form.weekEndDate)
      return setError("Please select report parameters.");
    if (form.weekEndDate < form.weekStartDate)
      return setError("End date cannot precede the baseline start date.");
    if (!form.tasksCompleted.trim())
      return setError("Completed operations logging is mandatory.");

    setLoading(true);
    try {
      await createReport(form);
      setForm(EMPTY_FORM);
      setSuccess(true);
    } catch {
      setError("Unable to submit report payload.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#1E293B] font-semibold placeholder-slate-300 outline-none transition-all duration-200 focus:border-[#7C3AED] focus:ring-4 focus:ring-purple-500/10 disabled:bg-slate-50 disabled:cursor-not-allowed";

  return (
    <Layout>
      <div className="relative max-w-3xl">
        {/* Soft Modern Page Title Block */}
        <div className="mb-6">
          <h1 className="text-3xl font-black tracking-tight text-[#1E293B]">
            Create Weekly <span className="text-[#7C3AED]">Report</span>
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-400">
            Log your functional breakthroughs, blocks, and scheduled velocity
            tracks below.
          </p>
        </div>

        {/* Premium Form Body Base Card */}
        <form
          onSubmit={submit}
          className="rounded-[2rem] border border-slate-200/60 bg-white p-6 shadow-[0_8px_30px_rgba(24,28,47,0.015)] md:p-8"
        >
          {success && (
            <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
              <span>Weekly report successfully filed into repository.</span>
            </div>
          )}

          {error && (
            <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-xs font-bold text-red-700">
              <span className="flex h-2 w-2 rounded-full bg-red-500" />
              <span>{error}</span>
            </div>
          )}

          {/* Metadata Parameters Grid */}
          <div className="grid gap-4 sm:grid-cols-3 mb-6">
            <label className="block">
              <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
                Project Track
              </span>
              <select
                value={form.projectId}
                onChange={(e) =>
                  setForm({ ...form, projectId: Number(e.target.value) })
                }
                className={inputClass}
              >
                <option value={0}>Choose Scope</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
                Week Start
              </span>
              <input
                type="date"
                value={form.weekStartDate}
                onChange={(e) =>
                  setForm({ ...form, weekStartDate: e.target.value })
                }
                className={inputClass}
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
                Week End
              </span>
              <input
                type="date"
                value={form.weekEndDate}
                onChange={(e) =>
                  setForm({ ...form, weekEndDate: e.target.value })
                }
                className={inputClass}
              />
            </label>
          </div>

          {/* Deep Logs Areas */}
          <div className="space-y-5">
            <TextArea
              label="Tasks Completed"
              placeholder="Detail your operational completions and feature flags closed this week..."
              value={form.tasksCompleted}
              onChange={(v) => setForm({ ...form, tasksCompleted: v })}
            />

            <TextArea
              label="Tasks Planned"
              placeholder="Outline pending actions items and sprint targets for next sequence..."
              value={form.tasksPlanned}
              onChange={(v) => setForm({ ...form, tasksPlanned: v })}
            />

            <TextArea
              label="Identified Roadblocks / Blockers"
              placeholder="List any system bottlenecks, dependencies or infrastructure hurdles (Optional)..."
              value={form.blockers}
              onChange={(v) => setForm({ ...form, blockers: v })}
            />

            <TextArea
              label="Documentation Notes / Links"
              placeholder="Paste relevant URLs, pull requests links or workspace context records (Optional)..."
              value={form.notesLinks}
              onChange={(v) => setForm({ ...form, notesLinks: v })}
            />
          </div>

          {/* Metric Track Control Section */}
          <div className="my-6 max-w-xs">
            <label className="block">
              <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
                Hours Contributed
              </span>
              <input
                type="number"
                min="0"
                max="168"
                value={form.hoursWorked || ""}
                onChange={(e) =>
                  setForm({ ...form, hoursWorked: Number(e.target.value) })
                }
                placeholder="0"
                className={inputClass}
              />
            </label>
          </div>

          {/* Action Interactive Execution Row */}
          <button
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#6366F1] py-3.5 text-sm font-bold text-white shadow-[0_4px_14px_rgba(124,58,237,0.2)] transition-all duration-200 hover:shadow-[0_6px_20px_rgba(124,58,237,0.35)] hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            )}
            <span>
              {loading ? "Filing System Report..." : "Submit Weekly Report"}
            </span>
          </button>
        </form>
      </div>
    </Layout>
  );
}

interface TextAreaProps {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (v: string) => void;
}

function TextArea({ label, value, placeholder = "", onChange }: TextAreaProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
        {label}
      </span>
      <textarea
        rows={4}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#1E293B] font-medium placeholder-slate-300 outline-none transition-all duration-200 focus:border-[#7C3AED] focus:ring-4 focus:ring-purple-500/10 leading-relaxed"
      />
    </label>
  );
}
