"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSolution } from "../../lib/solutions";

const businessTypes = [
  "Restaurant / Food & Beverage",
  "Construction & Real Estate",
  "Retail & E-commerce",
  "Healthcare",
  "Education",
  "Manufacturing",
  "IT & Software",
  "Finance & Banking",
  "Logistics & Supply Chain",
  "Other",
];

interface FormData {
  name: string;
  businessType: string;
  phone: string;
}

interface FormErrors {
  name?: string;
  businessType?: string;
  phone?: string;
}

export default function SolutionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const solution = getSolution(id);

  const [form, setForm] = useState<FormData>({ name: "", businessType: "", phone: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  if (!solution) notFound();

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.businessType) newErrors.businessType = "Please select a business type.";
    if (!form.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^\+?[\d\s\-()]{7,15}$/.test(form.phone.trim())) {
      newErrors.phone = "Enter a valid phone number.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-violet-50 to-indigo-50">
      {/* Background orbs */}
      <div className="absolute top-[-120px] left-[-120px] w-[450px] h-[450px] bg-violet-200 opacity-40 rounded-full blur-3xl animate-float pointer-events-none" />
      <div className="absolute top-[5%] right-[-100px] w-[350px] h-[350px] bg-indigo-200 opacity-30 rounded-full blur-3xl animate-float animation-delay-2000 pointer-events-none" />
      <div className="absolute bottom-[-100px] left-[15%] w-[500px] h-[500px] bg-purple-100 opacity-50 rounded-full blur-3xl animate-float animation-delay-4000 pointer-events-none" />

      <div className="relative z-10">
        {/* Header */}
        <header className="bg-white/70 backdrop-blur-md border-b border-violet-100 shadow-sm sticky top-0 z-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                B
              </div>
              <span className="text-lg font-bold text-gray-900">BizSolutions</span>
            </Link>
            <Link
              href="/"
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-violet-600 transition-colors"
            >
              ← Back to Solutions
            </Link>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12">

          {/* ── Hero banner ── */}
          <section className={`${solution.color} rounded-2xl p-8 text-white shadow-xl`}>
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-4xl shadow-inner">
                {solution.icon}
              </div>
              <div>
                <p className="text-white/70 text-sm font-medium uppercase tracking-widest mb-1">
                  Industry Solution
                </p>
                <h1 className="text-3xl sm:text-4xl font-extrabold">{solution.title} Solution</h1>
                <p className="text-white/80 mt-1 text-sm max-w-xl">{solution.description}</p>
              </div>
            </div>
          </section>

          {/* ── Features + Live Preview ── */}
          <section className="grid md:grid-cols-2 gap-8">
            {/* Features */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-7 space-y-5">
              <h2 className="text-xl font-bold text-gray-900">Key Features</h2>
              <ul className="space-y-3">
                {solution.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <span className={`mt-0.5 w-5 h-5 rounded-full ${solution.color} text-white flex items-center justify-center text-xs font-bold flex-shrink-0`}>
                      ✓
                    </span>
                    <span className="text-sm leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                {[
                  { label: "Clients", value: "500+" },
                  { label: "Uptime", value: "99.9%" },
                  { label: "Support", value: "24/7" },
                ].map((stat, i) => (
                  <div key={i} className="bg-violet-50 rounded-xl p-3 text-center">
                    <p className="text-lg font-extrabold text-violet-700">{stat.value}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Preview */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-7 space-y-4">
              <h2 className="text-xl font-bold text-gray-900">Live Preview</h2>
              {solution.mockUI}
            </div>
          </section>

          {/* ── Client Query Form ── */}
          <section id="contact" className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden">
            {/* Form header */}
            <div className={`${solution.color} px-8 py-6 text-white`}>
              <h2 className="text-2xl font-bold">Get This Solution</h2>
              <p className="text-white/75 text-sm mt-1">
                Fill in your details and our team will reach out within 24 hours.
              </p>
            </div>

            <div className="p-8">
              {submitted ? (
                /* ── Success state ── */
                <div className="text-center py-10 space-y-4">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-4xl mx-auto">
                    ✅
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">Request Submitted!</h3>
                  <p className="text-gray-500 max-w-sm mx-auto">
                    Thanks, <span className="font-semibold text-gray-700">{form.name}</span>! Our team will contact
                    you shortly about the{" "}
                    <span className="font-semibold text-gray-700">{solution.title}</span> solution.
                  </p>
                  <div className="flex gap-3 justify-center pt-2">
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: "", businessType: "", phone: "" });
                      }}
                      className="px-6 py-2.5 border border-gray-200 text-gray-600 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                    >
                      Submit Another
                    </button>
                    <Link
                      href="/"
                      className={`px-6 py-2.5 ${solution.color} text-white rounded-xl font-semibold hover:opacity-90 transition-opacity`}
                    >
                      Back to Solutions
                    </Link>
                  </div>
                </div>
              ) : (
                /* ── Form ── */
                <form onSubmit={handleSubmit} noValidate className="max-w-lg mx-auto space-y-5">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="name">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="e.g. John Smith"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 transition-colors ${
                        errors.name ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50 hover:border-gray-300"
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                        <span>⚠</span> {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Business Type */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="businessType">
                      Business Type <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="businessType"
                      value={form.businessType}
                      onChange={(e) => handleChange("businessType", e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 transition-colors appearance-none ${
                        errors.businessType
                          ? "border-red-400 bg-red-50"
                          : "border-gray-200 bg-gray-50 hover:border-gray-300"
                      }`}
                    >
                      <option value="">Select your business type</option>
                      {businessTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.businessType && (
                      <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                        <span>⚠</span> {errors.businessType}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="phone">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="e.g. +1 555 000 1234"
                      value={form.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 transition-colors ${
                        errors.phone
                          ? "border-red-400 bg-red-50"
                          : "border-gray-200 bg-gray-50 hover:border-gray-300"
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                        <span>⚠</span> {errors.phone}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className={`w-full py-3.5 rounded-xl text-white font-bold text-base
                      transition-all duration-200 hover:opacity-90 hover:shadow-lg hover:scale-[1.01]
                      focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-400
                      ${solution.color}`}
                  >
                    Submit Request →
                  </button>
                </form>
              )}
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-violet-100 mt-8 py-8 text-center text-sm text-gray-400">
          © 2026 BizSolutions. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
