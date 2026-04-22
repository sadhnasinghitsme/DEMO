"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface FormErrors {
  username?: string;
  password?: string;
  general?: string;
}

// Demo credentials — replace with real auth in production
const DEMO_USERNAME = "admin";
const DEMO_PASSWORD = "admin123";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!username.trim()) {
      newErrors.username = "Username is required.";
    } else if (username.trim().length < 3) {
      newErrors.username = "Username must be at least 3 characters.";
    }
    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setErrors({});

    // Simulate network delay
    await new Promise((r) => setTimeout(r, 800));

    if (username.trim() === DEMO_USERNAME && password === DEMO_PASSWORD) {
      router.push("/admin-dashboard");
    } else {
      setErrors({ general: "Invalid username or password. Please try again." });
    }
    setLoading(false);
  };

  const handleFieldChange = (
    field: "username" | "password",
    value: string
  ) => {
    if (field === "username") setUsername(value);
    else setPassword(value);
    // Clear field error on change
    if (errors[field] || errors.general) {
      setErrors((prev) => ({ ...prev, [field]: undefined, general: undefined }));
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-violet-50 to-indigo-50 flex items-center justify-center px-4">

      {/* Background orbs */}
      <div className="absolute top-[-120px] left-[-120px] w-[450px] h-[450px] bg-violet-200 opacity-40 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-indigo-200 opacity-30 rounded-full blur-3xl animate-float animation-delay-2000 pointer-events-none" />
      <div className="absolute top-[40%] left-[60%] w-[300px] h-[300px] bg-purple-100 opacity-40 rounded-full blur-3xl animate-float animation-delay-4000 pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">

        {/* Logo / Brand */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-violet-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
              B
            </div>
            <span className="text-xl font-bold text-gray-900">BizSolutions</span>
          </Link>
          <h1 className="text-2xl font-extrabold text-gray-900 mt-2">Admin Portal</h1>
          <p className="text-gray-500 text-sm mt-1">Sign in to access the dashboard</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-violet-100 overflow-hidden">

          {/* Card header strip */}
          <div className="bg-gradient-to-r from-violet-600 to-indigo-600 px-8 py-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-xl">
                🔐
              </div>
              <div>
                <p className="text-white font-bold text-base">Secure Login</p>
                <p className="text-white/70 text-xs">Administrator access only</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="px-8 py-7">

            {/* General error */}
            {errors.general && (
              <div className="mb-5 flex items-center gap-2.5 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
                <span className="text-base">⚠️</span>
                <span>{errors.general}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">

              {/* Username */}
              <div>
                <label
                  htmlFor="username"
                  className="block text-sm font-semibold text-gray-700 mb-1.5"
                >
                  Username <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-base select-none">
                    👤
                  </span>
                  <input
                    id="username"
                    type="text"
                    autoComplete="username"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => handleFieldChange("username", e.target.value)}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl border text-sm text-gray-900 placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-violet-400
                      ${errors.username
                        ? "border-red-400 bg-red-50"
                        : "border-gray-200 bg-white hover:border-violet-300"
                      }`}
                  />
                </div>
                {errors.username && (
                  <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                    <span>⚠</span> {errors.username}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-gray-700 mb-1.5"
                >
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-base select-none">
                    🔒
                  </span>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => handleFieldChange("password", e.target.value)}
                    className={`w-full pl-10 pr-12 py-3 rounded-xl border text-sm text-gray-900 placeholder-gray-400 transition-colors focus:outline-none focus:ring-2 focus:ring-violet-400
                      ${errors.password
                        ? "border-red-400 bg-red-50"
                        : "border-gray-200 bg-white hover:border-violet-300"
                      }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors text-sm select-none"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                    <span>⚠</span> {errors.password}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3.5 rounded-xl font-bold text-white text-base
                  bg-gradient-to-r from-violet-600 to-indigo-600
                  transition-all duration-200
                  hover:shadow-lg hover:scale-[1.01] hover:opacity-95
                  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-400
                  disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100
                `}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    Signing in…
                  </span>
                ) : (
                  "Sign In →"
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Back link */}
        <p className="text-center text-sm text-gray-400 mt-6">
          <Link href="/" className="hover:text-violet-600 transition-colors">
            ← Back to BizSolutions
          </Link>
        </p>
      </div>
    </div>
  );
}
