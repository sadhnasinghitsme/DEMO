"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { createQuery } from "../lib/api";

// ── Static data ────────────────────────────────────────────────────────────────
const timeSlots = [
  "09:00 AM","09:30 AM","10:00 AM","10:30 AM",
  "11:00 AM","11:30 AM","12:00 PM","02:00 PM",
  "02:30 PM","03:00 PM","03:30 PM","04:00 PM",
  "04:30 PM","05:00 PM",
];

const businessTypes = [
  "Restaurant / Food & Beverage","Construction & Real Estate",
  "Retail & E-commerce","Healthcare","Education",
  "Manufacturing","IT & Software","Finance & Banking",
  "Logistics & Supply Chain","Other",
];

const budgetOptions = [
  "Under $5,000","$5,000 – $15,000","$15,000 – $50,000",
  "$50,000 – $100,000","Above $100,000","Not sure yet",
];

const timelineOptions = [
  "ASAP (within 1 month)","1 – 3 months","3 – 6 months",
  "6 – 12 months","More than 12 months","Flexible",
];

const servicesOptions = [
  "Restaurant","Construction","CRM","HR Payroll / Attendance",
  "School Software Management","Manufacturing & Supervisory Control System",
];

const referenceSources = [
  "Instagram","YouTube","Facebook","Google Search","Friend / Referral","Other",
];

function getAvailableDates() {
  const dates: Date[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  let d = new Date(today);
  d.setDate(d.getDate() + 1);
  while (dates.length < 14) {
    if (d.getDay() !== 0) dates.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return dates;
}

const DAYS   = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

// ── Form state ─────────────────────────────────────────────────────────────────
interface FormState {
  fullname: string;
  email: string;
  phone: string;
  companyName: string;
  website: string;
  businessType: string;
  city: string;
  location: string;
  budgetrange: string;
  projecttimeline: string;
  projectrequirement: string;
  servicesRequired: string;
  additionalmessage: string;
  reference: string;
  file: File | null;
}

interface FormErrors {
  fullname?: string;
  email?: string;
  phone?: string;
  businessType?: string;
  reference?: string;
  date?: string;
  time?: string;
}

const emptyForm: FormState = {
  fullname: "", email: "", phone: "", companyName: "", website: "",
  businessType: "", city: "", location: "", budgetrange: "",
  projecttimeline: "", projectrequirement: "", servicesRequired: "",
  additionalmessage: "", reference: "", file: null,
};

// ── Shared input styles ────────────────────────────────────────────────────────
const inputCls = (err?: string) =>
  `w-full px-3 py-2.5 rounded-xl border text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-violet-400 transition-colors ${
    err ? "border-red-400 bg-red-50" : "border-gray-200 bg-white hover:border-violet-300"
  }`;

const labelCls = "block text-xs font-semibold text-gray-700 mb-1";

function SectionDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 pt-1">
      <span className="h-px flex-1 bg-gray-100" />
      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{label}</span>
      <span className="h-px flex-1 bg-gray-100" />
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────────
export default function BookDemoPage() {
  const availableDates = getAvailableDates();
  const fileRef = useRef<HTMLInputElement>(null);

  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [form, setForm]     = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading]     = useState(false);
  const [apiError, setApiError]   = useState<string | null>(null);

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((p) => ({ ...p, [field]: value }));
    if (field in errors) setErrors((p) => ({ ...p, [field]: undefined }));
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setForm((p) => ({ ...p, file }));
  };

  const validate = (): boolean => {
    const e: FormErrors = {};
    if (!form.fullname.trim())   e.fullname    = "Full name is required.";
    if (!form.email.trim())      e.email       = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email.";
    if (!form.phone.trim())      e.phone       = "Phone is required.";
    if (!form.businessType)      e.businessType = "Please select a business type.";
    if (!form.reference)         e.reference   = "Please select a reference source.";
    if (!selectedDate)           e.date        = "Please pick a date.";
    if (!selectedTime)           e.time        = "Please pick a time slot.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setApiError(null);

    try {
      const payload = {
        fullname:           form.fullname,
        email:              form.email,
        phone:              form.phone,
        companyname:        form.companyName,
        website:            form.website,
        businessType:       form.businessType,
        city:               form.city,
        location:           form.location,
        budgetrange:        form.budgetrange,
        projecttimeline:    form.projecttimeline,
        projectrequirement: form.projectrequirement,
        servicesrequired:   form.servicesRequired,
        additionalmessage:  form.additionalmessage,
        reference:          form.reference,
        date:               selectedDate?.toISOString(),
        preferredtime:      selectedTime,
        submitrequest:      "true",
      };
      await createQuery(payload);
      setSubmitted(true);
    } catch (err) {
      setApiError(err instanceof Error ? err.message : "Submission failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ── Success screen ───────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-violet-50 to-indigo-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-3xl shadow-xl border border-violet-100 p-10 max-w-md w-full text-center space-y-5 animate-modalPop">
          <div className="w-20 h-20 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-full flex items-center justify-center text-4xl mx-auto shadow-lg">✅</div>
          <h2 className="text-2xl font-extrabold text-gray-900">Request Submitted!</h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Thanks, <span className="font-bold text-violet-700">{form.fullname}</span>! Our team will reach out to you at{" "}
            <span className="font-bold text-violet-700">{form.email}</span> within 24 hours.
          </p>
          <div className="bg-violet-50 rounded-2xl p-4 text-left space-y-2 text-sm">
            {selectedDate && (
              <div className="flex justify-between">
                <span className="text-gray-500">Preferred Date</span>
                <span className="font-semibold text-gray-800">{DAYS[selectedDate.getDay()]}, {MONTHS[selectedDate.getMonth()]} {selectedDate.getDate()}</span>
              </div>
            )}
            {selectedTime && (
              <div className="flex justify-between">
                <span className="text-gray-500">Preferred Time</span>
                <span className="font-semibold text-gray-800">{selectedTime}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-500">Business Type</span>
              <span className="font-semibold text-gray-800">{form.businessType}</span>
            </div>
          </div>
          <div className="flex gap-3 justify-center pt-1">
            <button
              onClick={() => { setSubmitted(false); setSelectedDate(null); setSelectedTime(null); setForm(emptyForm); }}
              className="px-5 py-2.5 border border-gray-200 text-gray-600 rounded-xl text-sm font-semibold hover:bg-gray-50 transition-colors"
            >
              Submit Another
            </button>
            <Link href="/" className="px-5 py-2.5 bg-violet-600 text-white rounded-xl text-sm font-semibold hover:bg-violet-700 transition-colors">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ── Main page ────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-violet-50 to-indigo-50">
      <div className="fixed top-[-100px] left-[-100px] w-[400px] h-[400px] bg-violet-200 opacity-30 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-[-80px] right-[-80px] w-[350px] h-[350px] bg-indigo-200 opacity-25 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="bg-white/70 backdrop-blur-md border-b border-violet-100 shadow-sm sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">B</div>
            <span className="text-lg font-bold text-gray-900">BizSolutions</span>
          </Link>
          <Link href="/" className="text-sm text-gray-500 hover:text-violet-600 transition-colors">← Back to Home</Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        {/* Hero */}
        <div className="text-center mb-10 space-y-3">
          <span className="inline-block text-xs font-semibold text-violet-600 uppercase tracking-widest bg-violet-50 px-3 py-1 rounded-full border border-violet-100">
            Free 30-min session
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900">
            Book a <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-500">Live Demo</span>
          </h1>
          <p className="text-gray-500 text-sm max-w-md mx-auto leading-relaxed">
            Fill in your details and pick a slot — our team will walk you through everything within 24 hours.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            {["✅ No credit card","⚡ Instant confirmation","🎯 Tailored to your industry"].map((b, i) => (
              <span key={i} className="text-xs text-gray-500 font-medium">{b}</span>
            ))}
          </div>
        </div>

        {/* API error */}
        {apiError && (
          <div className="mb-6 flex items-center gap-3 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl max-w-3xl mx-auto">
            <span>⚠️</span><span>{apiError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">

            {/* LEFT — Date + Time (3 cols) */}
            <div className="lg:col-span-3 space-y-5">

              {/* Date picker */}
              <div className="bg-white rounded-2xl shadow-sm border border-violet-50 p-6">
                <h2 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 bg-violet-100 text-violet-600 rounded-full flex items-center justify-center text-xs font-bold">1</span>
                  Select a Date
                </h2>
                <div className="grid grid-cols-7 gap-1.5">
                  {DAYS.map((d) => (
                    <div key={d} className="text-center text-[10px] font-bold text-gray-400 pb-1">{d}</div>
                  ))}
                  {Array.from({ length: availableDates[0].getDay() === 0 ? 1 : availableDates[0].getDay() }).map((_, i) => (
                    <div key={`empty-${i}`} />
                  ))}
                  {availableDates.map((date, i) => {
                    const isSelected = selectedDate?.toDateString() === date.toDateString();
                    const isSat = date.getDay() === 6;
                    return (
                      <button key={i} type="button"
                        onClick={() => { setSelectedDate(date); setErrors((p) => ({ ...p, date: undefined })); }}
                        className={`aspect-square rounded-xl text-xs font-semibold transition-all duration-150 flex flex-col items-center justify-center gap-0.5
                          ${isSelected ? "bg-violet-600 text-white shadow-md scale-105"
                            : isSat ? "bg-violet-50 text-violet-400 hover:bg-violet-100"
                            : "bg-gray-50 text-gray-700 hover:bg-violet-50 hover:text-violet-600"}`}>
                        <span className="text-[9px] font-medium opacity-70">{MONTHS[date.getMonth()]}</span>
                        <span>{date.getDate()}</span>
                      </button>
                    );
                  })}
                </div>
                {errors.date && <p className="text-red-500 text-xs mt-2">⚠ {errors.date}</p>}
                {selectedDate && (
                  <p className="text-xs text-violet-600 font-semibold mt-3">
                    📅 {DAYS[selectedDate.getDay()]}, {MONTHS[selectedDate.getMonth()]} {selectedDate.getDate()}
                  </p>
                )}
              </div>

              {/* Time picker */}
              <div className="bg-white rounded-2xl shadow-sm border border-violet-50 p-6">
                <h2 className="text-sm font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 bg-violet-100 text-violet-600 rounded-full flex items-center justify-center text-xs font-bold">2</span>
                  Select a Time Slot
                  <span className="ml-auto text-[10px] text-gray-400 font-normal">Local timezone</span>
                </h2>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                  {timeSlots.map((slot) => (
                    <button key={slot} type="button"
                      onClick={() => { setSelectedTime(slot); setErrors((p) => ({ ...p, time: undefined })); }}
                      className={`py-2 px-1 rounded-xl text-xs font-semibold transition-all duration-150 text-center
                        ${selectedTime === slot
                          ? "bg-violet-600 text-white shadow-md scale-105"
                          : "bg-gray-50 text-gray-700 hover:bg-violet-50 hover:text-violet-600 border border-gray-100"}`}>
                      {slot}
                    </button>
                  ))}
                </div>
                {errors.time && <p className="text-red-500 text-xs mt-2">⚠ {errors.time}</p>}
                {selectedTime && <p className="text-xs text-violet-600 font-semibold mt-3">⏰ {selectedTime}</p>}
              </div>
            </div>

            {/* RIGHT — Full query form (2 cols) */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm border border-violet-50 overflow-hidden sticky top-24">

                {/* Form header */}
                <div className="bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-4">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-white text-xs font-bold">3</span>
                    <h2 className="text-sm font-bold text-white">Your Details</h2>
                  </div>
                  <p className="text-white/70 text-xs mt-0.5">Fill in your details and we'll reach out within 24 hours.</p>
                </div>

                <div className="p-5 space-y-3 max-h-[70vh] overflow-y-auto">

                  {/* ── Personal Info ── */}
                  <SectionDivider label="Personal Info" />

                  <div className="grid grid-cols-2 gap-2">
                    <div className="col-span-2 sm:col-span-1">
                      <label className={labelCls}>Full Name <span className="text-red-500">*</span></label>
                      <input type="text" placeholder="John Smith" value={form.fullname}
                        onChange={(e) => handleChange("fullname", e.target.value)}
                        className={inputCls(errors.fullname)} />
                      {errors.fullname && <p className="text-red-500 text-xs mt-1">⚠ {errors.fullname}</p>}
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className={labelCls}>Email <span className="text-red-500">*</span></label>
                      <input type="email" placeholder="john@company.com" value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        className={inputCls(errors.email)} />
                      {errors.email && <p className="text-red-500 text-xs mt-1">⚠ {errors.email}</p>}
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className={labelCls}>Phone <span className="text-red-500">*</span></label>
                      <input type="tel" placeholder="+1 555 000 1234" value={form.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        className={inputCls(errors.phone)} />
                      {errors.phone && <p className="text-red-500 text-xs mt-1">⚠ {errors.phone}</p>}
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className={labelCls}>Location</label>
                      <input type="text" placeholder="New York, USA" value={form.location}
                        onChange={(e) => handleChange("location", e.target.value)}
                        className={inputCls()} />
                    </div>
                  </div>

                  {/* ── Business Info ── */}
                  <SectionDivider label="Business Info" />

                  <div className="grid grid-cols-2 gap-2">
                    <div className="col-span-2 sm:col-span-1">
                      <label className={labelCls}>Company</label>
                      <input type="text" placeholder="Acme Corp" value={form.companyName}
                        onChange={(e) => handleChange("companyName", e.target.value)}
                        className={inputCls()} />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className={labelCls}>Website</label>
                      <input type="url" placeholder="https://yourcompany.com" value={form.website}
                        onChange={(e) => handleChange("website", e.target.value)}
                        className={inputCls()} />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className={labelCls}>Business Type <span className="text-red-500">*</span></label>
                      <select value={form.businessType}
                        onChange={(e) => handleChange("businessType", e.target.value)}
                        className={`appearance-none ${inputCls(errors.businessType)}`}>
                        <option value="">Select type</option>
                        {businessTypes.map((t) => <option key={t}>{t}</option>)}
                      </select>
                      {errors.businessType && <p className="text-red-500 text-xs mt-1">⚠ {errors.businessType}</p>}
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className={labelCls}>City</label>
                      <input type="text" placeholder="City, Country" value={form.city}
                        onChange={(e) => handleChange("city", e.target.value)}
                        className={inputCls()} />
                    </div>
                  </div>

                  {/* ── Project Details ── */}
                  <SectionDivider label="Project Details" />

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className={labelCls}>Budget Range</label>
                      <select value={form.budgetrange}
                        onChange={(e) => handleChange("budgetrange", e.target.value)}
                        className={`appearance-none ${inputCls()}`}>
                        <option value="">Select budget</option>
                        {budgetOptions.map((b) => <option key={b}>{b}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className={labelCls}>Timeline</label>
                      <select value={form.projecttimeline}
                        onChange={(e) => handleChange("projecttimeline", e.target.value)}
                        className={`appearance-none ${inputCls()}`}>
                        <option value="">Select timeline</option>
                        {timelineOptions.map((t) => <option key={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="col-span-2">
                      <label className={labelCls}>Project Requirements</label>
                      <textarea rows={2} placeholder="Describe what you need — features, integrations, scale, etc."
                        value={form.projectrequirement}
                        onChange={(e) => handleChange("projectrequirement", e.target.value)}
                        className={`${inputCls()} resize-none`} />
                    </div>
                    <div className="col-span-2">
                      <label className={labelCls}>Services Required</label>
                      <select value={form.servicesRequired}
                        onChange={(e) => handleChange("servicesRequired", e.target.value)}
                        className={`appearance-none ${inputCls()}`}>
                        <option value="">Select service</option>
                        {servicesOptions.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                    <div className="col-span-2">
                      <label className={labelCls}>Additional Message</label>
                      <textarea rows={2} placeholder="Any other details or questions…"
                        value={form.additionalmessage}
                        onChange={(e) => handleChange("additionalmessage", e.target.value)}
                        className={`${inputCls()} resize-none`} />
                    </div>
                  </div>

                  {/* ── Attachments ── */}
                  <SectionDivider label="Attachments" />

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

                  {/* ── Reference Source ── */}
                  <SectionDivider label="Reference Source" />

                  <div>
                    <label className={labelCls}>How did you hear about us? <span className="text-red-500">*</span></label>
                    <select value={form.reference}
                      onChange={(e) => handleChange("reference", e.target.value)}
                      className={`appearance-none ${inputCls(errors.reference)}`}>
                      <option value="">Select source</option>
                      {referenceSources.map((s) => <option key={s}>{s}</option>)}
                    </select>
                    {errors.reference && <p className="text-red-500 text-xs mt-1">⚠ {errors.reference}</p>}
                  </div>

                  {/* Selected slot summary */}
                  {(selectedDate || selectedTime) && (
                    <div className="bg-violet-50 rounded-xl p-3 text-xs text-violet-700 font-medium space-y-1 border border-violet-100">
                      {selectedDate && <p>📅 {DAYS[selectedDate.getDay()]}, {MONTHS[selectedDate.getMonth()]} {selectedDate.getDate()}</p>}
                      {selectedTime && <p>⏰ {selectedTime}</p>}
                    </div>
                  )}

                  {/* Submit */}
                  <button type="submit" disabled={loading}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-500 text-white font-bold text-sm
                      hover:from-violet-700 hover:to-indigo-600 hover:shadow-lg hover:scale-[1.01]
                      transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2
                      disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                    {loading ? (
                      <>
                        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        Submitting…
                      </>
                    ) : "Submit Request →"}
                  </button>

                  <p className="text-[10px] text-gray-400 text-center">
                    By submitting, you agree to our Terms & Privacy Policy.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </form>
      </main>

      <footer className="border-t border-violet-100 mt-12 py-8 text-center text-sm text-gray-400">
        © 2026 BizSolutions. All rights reserved.
      </footer>
    </div>
  );
}
