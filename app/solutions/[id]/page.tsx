"use client";

import { use, useState, useRef } from "react";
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

const budgetOptions = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $50,000",
  "$50,000 – $100,000",
  "Above $100,000",
  "Not sure yet",
];

const timelineOptions = [
  "ASAP (within 1 month)",
  "1 – 3 months",
  "3 – 6 months",
  "6 – 12 months",
  "More than 12 months",
  "Flexible",
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  companyName: string;
  website: string;
  businessType: string;
  location: string;
  budget: string;
  timeline: string;
  projectRequirement: string;
  message: string;
  file: File | null;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  businessType?: string;
}

const inputClass = "w-full px-3 py-2 rounded-lg border text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-400 transition-colors border-gray-200 bg-white hover:border-violet-300";
const errorInputClass = "w-full px-3 py-2 rounded-lg border text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-400 transition-colors border-red-400 bg-red-50";
const labelClass = "block text-xs font-semibold text-gray-700 mb-1";

export default function SolutionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const solution = getSolution(id);
  const fileRef = useRef<HTMLInputElement>(null);

  const emptyForm: FormData = {
    name: "", email: "", phone: "", companyName: "", website: "",
    businessType: "", location: "", budget: "", timeline: "",
    projectRequirement: "", message: "", file: null,
  };

  const [form, setForm] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  if (!solution) notFound();

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = "Name is required.";
    if (!form.email.trim()) {
      e.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      e.email = "Enter a valid email address.";
    }
    if (!form.phone.trim()) {
      e.phone = "Phone number is required.";
    } else if (!/^\+?[\d\s\-()]{7,15}$/.test(form.phone.trim())) {
      e.phone = "Enter a valid phone number.";
    }
    if (!form.businessType) e.businessType = "Please select a business type.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in errors) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setForm((prev) => ({ ...prev, file }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  const Field = ({ id, label, required, error, children }: {
    id: string; label: string; required?: boolean; error?: string; children: React.ReactNode;
  }) => (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
          <span>⚠</span> {error}
        </p>
      )}
    </div>
  );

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
              <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">B</div>
              <span className="text-lg font-bold text-gray-900">BizSolutions</span>
            </Link>
            <Link href="/" className="text-sm text-gray-500 hover:text-violet-600 transition-colors">
              ← Back to Solutions
            </Link>
          </div>
        </header>

        <main className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 space-y-8">

          {/* Hero banner */}
          <section className={`${solution.color} rounded-2xl p-8 text-white shadow-xl`}>
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-4xl shadow-inner">
                {solution.icon}
              </div>
              <div>
                <p className="text-white/70 text-sm font-medium uppercase tracking-widest mb-1">Industry Solution</p>
                <h1 className="text-3xl sm:text-4xl font-extrabold">{solution.title} Solution</h1>
                <p className="text-white/80 mt-1 text-sm max-w-xl">{solution.description}</p>
              </div>
            </div>
          </section>

          {/* 3-Column Row: Live Preview | Key Features | Contact Form */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

            {/* Column 1 — Live Preview */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 space-y-4">
              <h2 className="text-lg font-bold text-gray-900">Live Preview</h2>
              {solution.mockUI}
            </div>

            {/* Column 2 — Key Features */}
            <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 space-y-4">
              <h2 className="text-lg font-bold text-gray-900">Key Features</h2>
              <ul className="space-y-2.5">
                {solution.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-gray-700">
                    <span className={`mt-0.5 w-5 h-5 rounded-full ${solution.color} text-white flex items-center justify-center text-xs font-bold flex-shrink-0`}>✓</span>
                    <span className="text-sm leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-3 gap-2 pt-2">
                {[{ label: "Clients", value: "500+" }, { label: "Uptime", value: "99.9%" }, { label: "Support", value: "24/7" }].map((stat, i) => (
                  <div key={i} className="bg-violet-50 rounded-xl p-2.5 text-center">
                    <p className="text-base font-extrabold text-violet-700">{stat.value}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 3 — Contact Form */}
            <div id="contact" className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden flex flex-col">
              <div className={`${solution.color} px-5 py-4 text-white`}>
                <h2 className="text-lg font-bold">Get This Solution</h2>
                <p className="text-white/75 text-xs mt-0.5">Fill in your details and our team will reach out within 24 hours.</p>
              </div>

              <div className="p-5 overflow-y-auto">
                {submitted ? (
                  <div className="text-center py-8 space-y-4">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-3xl mx-auto">✅</div>
                    <h3 className="text-xl font-bold text-gray-800">Request Submitted!</h3>
                    <p className="text-gray-500 text-sm max-w-xs mx-auto">
                      Thanks, <span className="font-semibold text-gray-700">{form.name}</span>! Our team will contact you shortly about the{" "}
                      <span className="font-semibold text-gray-700">{solution.title}</span> solution.
                    </p>
                    <div className="flex gap-3 justify-center pt-2">
                      <button
                        onClick={() => { setSubmitted(false); setForm(emptyForm); }}
                        className="px-4 py-2 border border-gray-200 text-gray-600 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors"
                      >
                        Submit Another
                      </button>
                      <Link href="/" className={`px-4 py-2 ${solution.color} text-white rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity`}>
                        Back to Solutions
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-3">

                    {/* Personal Info */}
                    <div>
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                        <span className="h-px flex-1 bg-gray-100" />Personal Info<span className="h-px flex-1 bg-gray-100" />
                      </h3>
                      <div className="grid grid-cols-2 gap-2">
                        <Field id="name" label="Full Name" required error={errors.name}>
                          <input id="name" type="text" placeholder="John Smith" value={form.name}
                            onChange={(e) => handleChange("name", e.target.value)}
                            className={errors.name ? errorInputClass : inputClass} />
                        </Field>
                        <Field id="email" label="Email" required error={errors.email}>
                          <input id="email" type="email" placeholder="john@company.com" value={form.email}
                            onChange={(e) => handleChange("email", e.target.value)}
                            className={errors.email ? errorInputClass : inputClass} />
                        </Field>
                        <Field id="phone" label="Phone" required error={errors.phone}>
                          <input id="phone" type="tel" placeholder="+1 555 000 1234" value={form.phone}
                            onChange={(e) => handleChange("phone", e.target.value)}
                            className={errors.phone ? errorInputClass : inputClass} />
                        </Field>
                        <Field id="location" label="Location">
                          <input id="location" type="text" placeholder="New York, USA" value={form.location}
                            onChange={(e) => handleChange("location", e.target.value)}
                            className={inputClass} />
                        </Field>
                      </div>
                    </div>

                    {/* Business Info */}
                    <div>
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                        <span className="h-px flex-1 bg-gray-100" />Business Info<span className="h-px flex-1 bg-gray-100" />
                      </h3>
                      <div className="grid grid-cols-2 gap-2">
                        <Field id="companyName" label="Company">
                          <input id="companyName" type="text" placeholder="Acme Corp" value={form.companyName}
                            onChange={(e) => handleChange("companyName", e.target.value)}
                            className={inputClass} />
                        </Field>
                        <Field id="website" label="Website">
                          <input id="website" type="url" placeholder="https://yourcompany.com" value={form.website}
                            onChange={(e) => handleChange("website", e.target.value)}
                            className={inputClass} />
                        </Field>
                        <Field id="businessType" label="Business Type" required error={errors.businessType}>
                          <select id="businessType" value={form.businessType}
                            onChange={(e) => handleChange("businessType", e.target.value)}
                            className={`appearance-none ${errors.businessType ? errorInputClass : inputClass}`}>
                            <option value="">Select type</option>
                            {businessTypes.map((t) => <option key={t}>{t}</option>)}
                          </select>
                        </Field>
                        <Field id="location2" label="City / Country">
                          <input id="location2" type="text" placeholder="City, Country" value={form.location}
                            onChange={(e) => handleChange("location", e.target.value)}
                            className={inputClass} />
                        </Field>
                      </div>
                    </div>

                    {/* Project Details */}
                    <div>
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                        <span className="h-px flex-1 bg-gray-100" />Project Details<span className="h-px flex-1 bg-gray-100" />
                      </h3>
                      <div className="grid grid-cols-2 gap-2">
                        <Field id="budget" label="Budget Range">
                          <select id="budget" value={form.budget}
                            onChange={(e) => handleChange("budget", e.target.value)}
                            className={`appearance-none ${inputClass}`}>
                            <option value="">Select budget</option>
                            {budgetOptions.map((b) => <option key={b}>{b}</option>)}
                          </select>
                        </Field>
                        <Field id="timeline" label="Timeline">
                          <select id="timeline" value={form.timeline}
                            onChange={(e) => handleChange("timeline", e.target.value)}
                            className={`appearance-none ${inputClass}`}>
                            <option value="">Select timeline</option>
                            {timelineOptions.map((t) => <option key={t}>{t}</option>)}
                          </select>
                        </Field>
                        <div className="col-span-2">
                          <Field id="projectRequirement" label="Project Requirements">
                            <textarea id="projectRequirement" rows={2}
                              placeholder="Describe what you need — features, integrations, scale, etc."
                              value={form.projectRequirement}
                              onChange={(e) => handleChange("projectRequirement", e.target.value)}
                              className={`${inputClass} resize-none`} />
                          </Field>
                        </div>
                        <div className="col-span-2">
                          <Field id="message" label="Additional Message">
                            <textarea id="message" rows={2}
                              placeholder="Any other details or questions…"
                              value={form.message}
                              onChange={(e) => handleChange("message", e.target.value)}
                              className={`${inputClass} resize-none`} />
                          </Field>
                        </div>
                      </div>
                    </div>

                    {/* Attachments */}
                    <div>
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                        <span className="h-px flex-1 bg-gray-100" />Attachments<span className="h-px flex-1 bg-gray-100" />
                      </h3>
                      <div
                        onClick={() => fileRef.current?.click()}
                        className="border-2 border-dashed border-violet-200 rounded-xl p-3 text-center cursor-pointer hover:border-violet-400 hover:bg-violet-50 transition-colors"
                      >
                        <input ref={fileRef} type="file" className="hidden" onChange={handleFile}
                          accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg" />
                        <div className="text-xl mb-0.5">📎</div>
                        {form.file ? (
                          <p className="text-xs font-semibold text-violet-700">{form.file.name}</p>
                        ) : (
                          <>
                            <p className="text-xs font-semibold text-gray-700">Click to upload a file</p>
                            <p className="text-xs text-gray-400">PDF, DOC, XLS, PNG, JPG — max 10MB</p>
                          </>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className={`w-full py-2.5 rounded-xl text-white font-bold text-sm
                        transition-all duration-200 hover:opacity-90 hover:shadow-lg hover:scale-[1.01]
                        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-violet-400
                        ${solution.color}`}
                    >
                      Submit Request →
                    </button>
                  </form>
                )}
              </div>
            </div>

          </section>
        </main>

        <footer className="border-t border-violet-100 mt-8 py-8 text-center text-sm text-gray-400">
          © 2026 BizSolutions. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
