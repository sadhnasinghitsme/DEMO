"use client";

import { useEffect } from "react";
import Link from "next/link";
import { SolutionData } from "../lib/solutions";

interface SolutionModalProps {
  solution: SolutionData | null;
  onClose: () => void;
}

// Industry-specific Unsplash images (free, no auth needed)
const solutionImages: Record<string, string> = {
  restaurant:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80",
  construction:
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
  crm:
    "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
  "hr-attendance":
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&q=80",
  school:
    "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80",
};

// AI / advanced features per solution
const aiFeatures: Record<string, string[]> = {
  restaurant: [
    "AI Menu Recommendations",
    "Demand Forecasting",
    "Smart Inventory Alerts",
    "Voice Order Assistant",
    "Customer Sentiment Analysis",
    "Automated Billing & GST",
  ],
  construction: [
    "OCR Pro Automation",
    "ML Predictions",
    "CV Analyzer",
    "AI Support Agent",
    "ERP RAG",
    "Voice Commands",
    "Procurement Automation",
    "Site Progress Tracking",
  ],
  crm: [
    "Lead Scoring AI",
    "Email Auto-Responder",
    "Churn Prediction",
    "Sales Forecasting",
    "Sentiment Tracking",
    "Smart Follow-up Reminders",
  ],
  "hr-attendance": [
    "Auto Payslip Generation",
    "Tax Compliance AI",
    "Face Recognition Check-in",
    "Anomaly Detection",
    "Shift Optimization AI",
    "Overtime Prediction",
    "Mobile Geo-fencing",
    "Fraud Detection",
  ],
  school: [
    "Student Performance AI",
    "Automated Report Cards",
    "Fee Defaulter Alerts",
    "Smart Timetable Builder",
    "Parent Communication Bot",
    "Exam Analytics Dashboard",
  ],
};

// Key benefits per solution
const keyBenefits: Record<string, string[]> = {
  restaurant: [
    "Reduce food waste by 30%",
    "Faster table turnover",
    "Unified POS & Delivery",
    "Real-time kitchen display",
  ],
  construction: [
    "Project Planning",
    "Procurement Management",
    "Finance & Accounting",
    "Site Progress Tracking",
  ],
  crm: [
    "Close deals 2x faster",
    "360° customer view",
    "Pipeline automation",
    "Revenue forecasting",
  ],
  "hr-attendance": [
    "Zero payroll errors",
    "99% attendance accuracy",
    "Compliance automation",
    "Employee self-service",
  ],
  school: [
    "Paperless administration",
    "Parent engagement portal",
    "Exam & grade tracking",
    "Fee collection automation",
  ],
};

export default function SolutionModal({ solution, onClose }: SolutionModalProps) {
  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = solution ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [solution]);

  if (!solution) return null;

  const imgSrc = solutionImages[solution.id] ?? solutionImages.construction;
  const aiList = aiFeatures[solution.id] ?? [];
  const benefits = keyBenefits[solution.id] ?? [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${solution.title} solution details`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-fadeIn"
        onClick={onClose}
      />

      {/* Modal panel */}
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl animate-modalPop flex flex-col md:flex-row">

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 hover:text-gray-800 transition-colors text-lg font-bold"
          aria-label="Close modal"
        >
          ✕
        </button>

        {/* ── LEFT: Content ── */}
        <div className="flex-1 p-8 md:p-10 space-y-6 min-w-0">
          {/* Icon + Title */}
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-full border-4 border-pink-200 flex items-center justify-center text-3xl bg-white shadow-sm flex-shrink-0`}>
              {solution.icon}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 uppercase tracking-tight">
              {solution.title}
            </h2>
          </div>

          {/* Description */}
          <p className="text-gray-500 text-base leading-relaxed">
            {solution.description}
          </p>

          {/* AI Features */}
          <div>
            <h3 className="text-base font-bold text-gray-900 mb-3">AI Features:</h3>
            <ul className="space-y-2">
              {aiList.map((f, i) => (
                <li key={i} className="flex items-center gap-2.5 text-gray-700 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-800 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <Link
            href={`/solutions/${solution.id}`}
            onClick={onClose}
            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold text-sm
              transition-all hover:opacity-90 hover:shadow-lg hover:scale-[1.02]
              ${solution.color}`}
          >
            Explore Full Solution →
          </Link>
        </div>

        {/* ── RIGHT: Image + Benefits ── */}
        <div className="md:w-80 lg:w-96 flex-shrink-0 bg-pink-50 rounded-b-3xl md:rounded-r-3xl md:rounded-bl-none p-6 space-y-5 flex flex-col">
          {/* Image */}
          <div className="rounded-2xl overflow-hidden shadow-md flex-shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imgSrc}
              alt={`${solution.title} industry`}
              className="w-full h-48 object-cover"
            />
          </div>

          {/* Key Benefits */}
          <div>
            <h3 className="text-base font-bold text-gray-900 mb-3">Key Benefits:</h3>
            <ul className="space-y-2">
              {benefits.map((b, i) => (
                <li key={i} className="flex items-center gap-2.5 text-gray-700 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-800 flex-shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
