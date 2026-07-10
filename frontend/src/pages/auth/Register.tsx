import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../../services/authService";

export default function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!fullName.trim()) {
      setError("Full name is required.");
      return;
    }

    if (!email.trim()) {
      setError("Email is required.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await register({
        fullName,
        email,
        password,
      });

      setSuccess("Account created successfully. Redirecting...");

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch {
      setError("Registration failed. Email may already exist.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#F4F6FA] px-4 overflow-hidden">
      {/* Background Decorative Gradient Blurs */}
      <div className="absolute top-[-10%] right-[-5%] h-[35rem] w-[35rem] rounded-full bg-purple-200/40 blur-[100px] animate-[pulse_6s_ease-in-out_infinite]" />
      <div className="absolute bottom-[-10%] left-[-5%] h-[35rem] w-[35rem] rounded-full bg-orange-100/50 blur-[100px] animate-[pulse_8s_ease-in-out_infinite]" />

      {/* Main Container Wrapper */}
      <div className="relative z-10 w-full max-w-md transition-all duration-500 transform ease-out animate-in fade-in zoom-in-95">
        {/* Soft UI Branding Header */}
        <div className="mb-8 flex justify-center text-center">
          <div className="flex flex-col items-center gap-2">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#4F46E5] text-2xl font-black text-white shadow-[0_10px_25px_rgba(124,58,237,0.3)] transform transition hover:scale-105 duration-300">
              W
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-[#1E293B]">
                Weekly <span className="text-[#7C3AED]">Reports</span>
              </h1>
              <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mt-0.5">
                Team Management System
              </p>
            </div>
          </div>
        </div>

        {/* Soft UI Matte White Card */}
        <form
          onSubmit={submit}
          className="rounded-[2rem] border border-white bg-white p-8 shadow-[0_20px_50px_rgba(24,28,47,0.06)] transition-all duration-300 hover:shadow-[0_25px_60px_rgba(24,28,47,0.09)]"
        >
          <h2 className="text-2xl font-bold text-[#1E293B] tracking-tight">
            Create Account
          </h2>
          <p className="mt-1 mb-6 text-sm text-slate-400">
            Join your team workspace
          </p>

          {/* Feedback Messages */}
          {error && (
            <div className="mb-5 flex items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 p-4 text-sm text-[#FF8A4C] animate-in slide-in-from-top-2 duration-300">
              <svg
                className="h-5 w-5 shrink-0 text-[#FF8A4C]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
              <span className="font-medium">{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-sm text-emerald-600 animate-in slide-in-from-top-2 duration-300">
              <svg
                className="h-5 w-5 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span className="font-medium">{success}</span>
            </div>
          )}

          {/* Dynamic Reusable Custom Inputs */}
          <Input
            label="Full Name"
            value={fullName}
            setValue={setFullName}
            placeholder="Nimal Perera"
          />

          <Input
            label="Email Workspace"
            type="email"
            value={email}
            setValue={setEmail}
            placeholder="nimal@gmail.com"
          />

          {/* Password Section with Visibility Toggle */}
          <div className="mb-5">
            <label className="mb-2 block text-sm font-semibold text-[#334155]">
              Password
            </label>
            <div className="relative">
              <input
                required
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 pr-12 text-sm text-[#1E293B] placeholder-slate-400 outline-none transition-all duration-200 focus:border-[#7C3AED] focus:bg-white focus:ring-4 focus:ring-purple-500/10"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#7C3AED] transition-colors p-1 rounded-md"
              >
                {showPassword ? (
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"
                    />
                  </svg>
                ) : (
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <Input
            label="Confirm Password"
            type={showPassword ? "text" : "password"}
            value={confirmPassword}
            setValue={setConfirmPassword}
            placeholder="••••••••"
          />

          {/* Core Vibrant Accent Action Button */}
          <button
            disabled={loading}
            className="group relative flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#6366F1] py-3.5 font-bold text-white shadow-[0_10px_20px_rgba(124,58,237,0.2)] transition-all duration-200 hover:shadow-[0_12px_25px_rgba(124,58,237,0.35)] hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
          >
            {loading ? (
              <>
                <svg
                  className="mr-2 h-5 w-5 animate-spin text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                <span>Creating workspace...</span>
              </>
            ) : (
              <span>Create Account</span>
            )}
          </button>

          {/* Redirection Navigation Footer */}
          <p className="mt-6 text-center text-sm text-slate-400 font-medium">
            Already have an account?
            <Link
              to="/login"
              className="ml-1.5 font-bold text-[#7C3AED] hover:text-[#4F46E5] underline underline-offset-4 transition-all"
            >
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

interface InputProps {
  label: string;
  value: string;
  setValue: (val: string) => void;
  placeholder: string;
  type?: string;
}

function Input({
  label,
  value,
  setValue,
  placeholder,
  type = "text",
}: InputProps) {
  return (
    <div className="mb-5">
      <label className="mb-2 block text-sm font-semibold text-[#334155]">
        {label}
      </label>
      <input
        required
        type={type}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#1E293B] placeholder-slate-400 outline-none transition-all duration-200 focus:border-[#7C3AED] focus:bg-white focus:ring-4 focus:ring-purple-500/10"
      />
    </div>
  );
}
