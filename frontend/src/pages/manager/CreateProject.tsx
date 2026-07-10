import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import { createProject } from "../../services/projectService";

const EMPTY_FORM = {
  name: "",
  description: "",
};

export default function CreateProject() {
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) return setError("Project name is required.");

    setLoading(true);
    try {
      await createProject(form);
      setSuccess(true);
      setTimeout(() => {
        navigate("/manager/projects");
      }, 800);
    } catch {
      setError("Unable to create project. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="relative max-w-2xl">
        {/* Soft Minimal Page Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-black tracking-tight text-[#1E293B]">
            Create New <span className="text-[#7C3AED]">Project</span>
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-400">
            Initialize a new dedicated workspace track for your reporting team.
          </p>
        </div>

        {/* Premium Form Platform Container */}
        <form
          onSubmit={submit}
          className="rounded-[2rem] border border-slate-200/60 bg-white p-6 shadow-[0_8px_30px_rgba(24,28,47,0.015)] md:p-8"
        >
          {/* Notification Alerts */}
          {success && (
            <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-800">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500" />
              <span>
                Workspace project created successfully. Redirecting...
              </span>
            </div>
          )}

          {error && (
            <div className="mb-6 flex items-center gap-2.5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-xs font-bold text-red-700">
              <span className="flex h-2 w-2 rounded-full bg-red-500" />
              <span>{error}</span>
            </div>
          )}

          {/* Form Fields Elements */}
          <label className="mb-5 block">
            <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
              Project Name
            </span>
            <input
              type="text"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
              placeholder="e.g., Q3 Analytics Framework"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#1E293B] font-semibold placeholder-slate-300 outline-none transition-all duration-200 focus:border-[#7C3AED] focus:ring-4 focus:ring-purple-500/10"
            />
          </label>

          <label className="mb-6 block">
            <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-400">
              Description
            </span>
            <textarea
              rows={5}
              value={form.description}
              onChange={(e) =>
                setForm({
                  ...form,
                  description: e.target.value,
                })
              }
              placeholder="Outline the core milestones, sprint targets, and operational focus fields..."
              className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-[#1E293B] font-medium placeholder-slate-300 outline-none transition-all duration-200 focus:border-[#7C3AED] focus:ring-4 focus:ring-purple-500/10 leading-relaxed"
            />
          </label>

          {/* Premium Gradient Action Trigger */}
          <button
            disabled={loading || success}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#6366F1] py-3.5 text-sm font-bold text-white shadow-[0_4px_14px_rgba(124,58,237,0.2)] transition-all duration-200 hover:shadow-[0_6px_20px_rgba(124,58,237,0.35)] hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {loading && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            )}
            <span>
              {loading ? "Creating System Track..." : "Initialize Project"}
            </span>
          </button>
        </form>
      </div>
    </Layout>
  );
}
