"use client";

import React from "react";
import { CardData } from "./Card";

interface PreviewProps {
  card: CardData;
  onGetSolution: () => void;
}

interface SolutionDetails {
  description: string;
  features: string[];
  mockUI: React.ReactNode;
}

const solutionDetails: Record<string, SolutionDetails> = {
  restaurant: {
    description:
      "A complete restaurant management platform that streamlines your operations from kitchen to table. Handle reservations, track orders in real-time, and delight your customers.",
    features: [
      "Digital Menu Management",
      "Table Reservations & Booking",
      "Order Tracking (Dine-in, Takeaway, Delivery)",
      "Kitchen Display System",
      "Billing & POS Integration",
      "Customer Loyalty Program",
    ],
    mockUI: (
      <div className="bg-orange-50 rounded-xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-orange-700">Live Orders</span>
          <span className="text-xs bg-orange-200 text-orange-800 px-2 py-0.5 rounded-full">3 Active</span>
        </div>
        {[
          { table: "Table 4", item: "Pasta Carbonara × 2", status: "Preparing", color: "bg-yellow-100 text-yellow-700" },
          { table: "Table 7", item: "Grilled Salmon × 1", status: "Ready", color: "bg-green-100 text-green-700" },
          { table: "Takeaway", item: "Margherita Pizza × 3", status: "Pending", color: "bg-gray-100 text-gray-600" },
        ].map((order, i) => (
          <div key={i} className="flex items-center justify-between bg-white rounded-lg px-4 py-2.5 shadow-sm">
            <div>
              <p className="text-sm font-medium text-gray-800">{order.table}</p>
              <p className="text-xs text-gray-500">{order.item}</p>
            </div>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${order.color}`}>{order.status}</span>
          </div>
        ))}
      </div>
    ),
  },
  construction: {
    description:
      "End-to-end construction project management software that keeps your projects on time and within budget. Coordinate teams, track materials, and manage compliance effortlessly.",
    features: [
      "Project Planning & Scheduling",
      "Resource & Equipment Tracking",
      "Budget & Cost Management",
      "Site Safety & Compliance",
      "Contractor & Vendor Management",
      "Progress Reports & Analytics",
    ],
    mockUI: (
      <div className="bg-yellow-50 rounded-xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-yellow-700">Project Overview</span>
          <span className="text-xs bg-yellow-200 text-yellow-800 px-2 py-0.5 rounded-full">2 Active</span>
        </div>
        {[
          { name: "Tower Block A", progress: 72, color: "bg-yellow-400" },
          { name: "Bridge Renovation", progress: 45, color: "bg-orange-400" },
          { name: "Mall Extension", progress: 90, color: "bg-green-400" },
        ].map((project, i) => (
          <div key={i} className="bg-white rounded-lg px-4 py-3 shadow-sm">
            <div className="flex justify-between mb-1.5">
              <p className="text-sm font-medium text-gray-800">{project.name}</p>
              <p className="text-xs font-semibold text-gray-600">{project.progress}%</p>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div className={`${project.color} h-2 rounded-full`} style={{ width: `${project.progress}%` }} />
            </div>
          </div>
        ))}
      </div>
    ),
  },
  crm: {
    description:
      "A powerful CRM solution to manage your customer relationships, track leads through the sales pipeline, and close deals faster with intelligent automation.",
    features: [
      "Lead & Contact Management",
      "Sales Pipeline Visualization",
      "Email & Communication Tracking",
      "Task & Follow-up Reminders",
      "Revenue Forecasting",
      "Customer Segmentation",
    ],
    mockUI: (
      <div className="bg-blue-50 rounded-xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-blue-700">Sales Pipeline</span>
          <span className="text-xs bg-blue-200 text-blue-800 px-2 py-0.5 rounded-full">12 Leads</span>
        </div>
        {[
          { stage: "Prospecting", count: 5, value: "$24,000", color: "bg-blue-100 text-blue-700" },
          { stage: "Proposal Sent", count: 4, value: "$61,500", color: "bg-indigo-100 text-indigo-700" },
          { stage: "Negotiation", count: 3, value: "$38,200", color: "bg-purple-100 text-purple-700" },
        ].map((stage, i) => (
          <div key={i} className="flex items-center justify-between bg-white rounded-lg px-4 py-2.5 shadow-sm">
            <div className="flex items-center gap-3">
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${stage.color}`}>{stage.stage}</span>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-800">{stage.value}</p>
              <p className="text-xs text-gray-500">{stage.count} deals</p>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  hrpayroll: {
    description:
      "Simplify your HR operations and payroll processing with an all-in-one platform. Automate salary calculations, manage employee records, and ensure compliance.",
    features: [
      "Employee Onboarding & Records",
      "Automated Payroll Processing",
      "Tax & Compliance Management",
      "Leave & Benefits Administration",
      "Performance Reviews",
      "Payslip Generation",
    ],
    mockUI: (
      <div className="bg-green-50 rounded-xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-green-700">Payroll Summary</span>
          <span className="text-xs bg-green-200 text-green-800 px-2 py-0.5 rounded-full">April 2026</span>
        </div>
        {[
          { dept: "Engineering", employees: 18, amount: "$142,400" },
          { dept: "Sales", employees: 12, amount: "$96,800" },
          { dept: "Operations", employees: 9, amount: "$67,500" },
        ].map((dept, i) => (
          <div key={i} className="flex items-center justify-between bg-white rounded-lg px-4 py-2.5 shadow-sm">
            <div>
              <p className="text-sm font-medium text-gray-800">{dept.dept}</p>
              <p className="text-xs text-gray-500">{dept.employees} employees</p>
            </div>
            <p className="text-sm font-semibold text-green-700">{dept.amount}</p>
          </div>
        ))}
      </div>
    ),
  },
  attendance: {
    description:
      "Track employee attendance, manage shifts, and monitor work hours with precision. Reduce manual errors and gain real-time visibility into your workforce.",
    features: [
      "Biometric & Mobile Check-in",
      "Shift Scheduling & Swaps",
      "Overtime & Late Tracking",
      "Leave Request Management",
      "Real-time Attendance Dashboard",
      "Automated Reports & Alerts",
    ],
    mockUI: (
      <div className="bg-purple-50 rounded-xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-purple-700">Today&apos;s Attendance</span>
          <span className="text-xs bg-purple-200 text-purple-800 px-2 py-0.5 rounded-full">Live</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Present", value: "38", color: "bg-green-100 text-green-700" },
            { label: "Absent", value: "4", color: "bg-red-100 text-red-700" },
            { label: "Late", value: "3", color: "bg-yellow-100 text-yellow-700" },
          ].map((stat, i) => (
            <div key={i} className={`rounded-lg p-3 text-center ${stat.color}`}>
              <p className="text-xl font-bold">{stat.value}</p>
              <p className="text-xs font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
        {[
          { name: "Alice Johnson", time: "09:02 AM", status: "On Time" },
          { name: "Bob Martinez", time: "09:18 AM", status: "Late" },
          { name: "Carol Smith", time: "08:55 AM", status: "On Time" },
        ].map((emp, i) => (
          <div key={i} className="flex items-center justify-between bg-white rounded-lg px-4 py-2.5 shadow-sm">
            <div>
              <p className="text-sm font-medium text-gray-800">{emp.name}</p>
              <p className="text-xs text-gray-500">{emp.time}</p>
            </div>
            <span
              className={`text-xs font-semibold px-2 py-1 rounded-full ${
                emp.status === "On Time" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {emp.status}
            </span>
          </div>
        ))}
      </div>
    ),
  },
};

export default function Preview({ card, onGetSolution }: PreviewProps) {
  const details = solutionDetails[card.id];

  return (
    <div className="animate-fadeIn bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className={`${card.color} p-6 text-white`}>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
            {card.icon}
          </div>
          <div>
            <h2 className="text-2xl font-bold">{card.title} Solution</h2>
            <p className="text-white/80 text-sm mt-0.5">Industry-specific platform</p>
          </div>
        </div>
      </div>

      <div className="p-6 grid md:grid-cols-2 gap-6">
        {/* Left: Description + Features */}
        <div className="space-y-5">
          <div>
            <h3 className="text-base font-semibold text-gray-800 mb-2">Overview</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{details.description}</p>
          </div>
          <div>
            <h3 className="text-base font-semibold text-gray-800 mb-3">Key Features</h3>
            <ul className="space-y-2">
              {details.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                  <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold flex-shrink-0">
                    ✓
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: Mock UI */}
        <div className="space-y-4">
          <h3 className="text-base font-semibold text-gray-800">Live Preview</h3>
          {details.mockUI}
        </div>
      </div>

      {/* CTA */}
      <div className="px-6 pb-6">
        <button
          onClick={onGetSolution}
          className={`
            w-full py-3.5 rounded-xl font-semibold text-white text-base
            transition-all duration-200 hover:opacity-90 hover:shadow-lg hover:scale-[1.01]
            focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-400
            ${card.color}
          `}
        >
          Get This Solution →
        </button>
      </div>
    </div>
  );
}
