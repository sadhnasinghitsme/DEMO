import React from "react";

export interface SolutionData {
  id: string;
  title: string;
  icon: string;
  color: string;
  gradient: string;
  tagline?: string;
  miniFeatures?: string[];
  tag?: string;
  stat?: string;
  description: string;
  features: string[];
  mockUI: React.ReactNode;
}

export const solutions: SolutionData[] = [
  {
    id: "restaurant",
    title: "Restaurant",
    icon: "🍽️",
    color: "bg-orange-500",
    gradient: "#f97316 #ef4444",
    tagline: "Manage orders, tables & billing seamlessly",
    miniFeatures: ["Digital menu & POS", "Table reservations", "Delivery tracking"],
    tag: "Popular",
    stat: "Used by 500+ restaurants",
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
  {
    id: "construction",
    title: "Construction",
    icon: "🏗️",
    color: "bg-yellow-600",
    gradient: "#ca8a04 #f97316",
    tagline: "Plan projects, track sites & manage budgets",
    miniFeatures: ["Project scheduling", "Budget tracking", "Site compliance"],
    tag: "New",
    stat: "Trusted by 200+ firms",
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
  {
    id: "crm",
    title: "CRM",
    icon: "🤝",
    color: "bg-blue-600",
    gradient: "#2563eb #6366f1",
    tagline: "Track leads, sales & customer interactions",
    miniFeatures: ["Lead tracking", "Email automation", "Sales analytics"],
    tag: "Popular",
    stat: "10k+ deals closed",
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
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${stage.color}`}>{stage.stage}</span>
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-800">{stage.value}</p>
              <p className="text-xs text-gray-500">{stage.count} deals</p>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "hr-attendance",
    title: "HR Payroll / Attendance",
    icon: "💼",
    color: "bg-green-600",
    gradient: "#16a34a #9333ea",
    tagline: "Automate payroll, leaves & track attendance",
    miniFeatures: ["Auto payslips & tax", "Biometric check-in", "Shift & leave management"],
    tag: "Popular",
    stat: "Zero payroll errors",
    description:
      "An all-in-one HR platform that automates payroll processing, manages employee records, and tracks attendance in real time. Reduce manual errors and gain full visibility into your workforce.",
    features: [
      "Employee Onboarding & Records",
      "Automated Payroll Processing",
      "Tax & Compliance Management",
      "Biometric & Mobile Check-in",
      "Shift Scheduling & Swaps",
      "Leave & Benefits Administration",
      "Overtime & Late Tracking",
      "Payslip Generation",
      "Real-time Attendance Dashboard",
      "Automated Reports & Alerts",
    ],
    mockUI: (
      <div className="space-y-3">
        <div className="bg-green-50 rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-green-700">Payroll Summary</span>
            <span className="text-xs bg-green-200 text-green-800 px-2 py-0.5 rounded-full">April 2026</span>
          </div>
          {[
            { dept: "Engineering", employees: 18, amount: "$142,400" },
            { dept: "Sales", employees: 12, amount: "$96,800" },
          ].map((dept, i) => (
            <div key={i} className="flex items-center justify-between bg-white rounded-lg px-3 py-2 shadow-sm">
              <div>
                <p className="text-sm font-medium text-gray-800">{dept.dept}</p>
                <p className="text-xs text-gray-500">{dept.employees} employees</p>
              </div>
              <p className="text-sm font-semibold text-green-700">{dept.amount}</p>
            </div>
          ))}
        </div>
        <div className="bg-purple-50 rounded-xl p-4 space-y-2">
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
              <div key={i} className={`rounded-lg p-2 text-center ${stat.color}`}>
                <p className="text-lg font-bold">{stat.value}</p>
                <p className="text-xs font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "school",
    title: "School Software Management",
    icon: "🏫",
    color: "bg-teal-600",
    gradient: "#0d9488 #0891b2",
    tagline: "Digitize admissions, exams & fee collection",
    miniFeatures: ["Student records", "Exam & grades", "Fee automation"],
    tag: "New",
    stat: "842+ students managed",
    description:
      "A comprehensive school management system that digitizes every aspect of school operations — from admissions and academics to fees, exams, and parent communication.",
    features: [
      "Student Admissions & Enrollment",
      "Timetable & Class Scheduling",
      "Attendance Tracking (Students & Staff)",
      "Exam & Grade Management",
      "Fee Collection & Receipts",
      "Parent & Teacher Communication Portal",
    ],
    mockUI: (
      <div className="bg-teal-50 rounded-xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-teal-700">Today&apos;s Overview</span>
          <span className="text-xs bg-teal-200 text-teal-800 px-2 py-0.5 rounded-full">Live</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Students", value: "842", color: "bg-teal-100 text-teal-700" },
            { label: "Classes", value: "24", color: "bg-cyan-100 text-cyan-700" },
            { label: "Teachers", value: "56", color: "bg-blue-100 text-blue-700" },
          ].map((stat, i) => (
            <div key={i} className={`rounded-lg p-3 text-center ${stat.color}`}>
              <p className="text-xl font-bold">{stat.value}</p>
              <p className="text-xs font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
        {[
          { subject: "Mathematics", class: "Grade 10-A", time: "09:00 AM", status: "Ongoing" },
          { subject: "Science", class: "Grade 8-B", time: "10:30 AM", status: "Upcoming" },
          { subject: "English", class: "Grade 9-C", time: "12:00 PM", status: "Upcoming" },
        ].map((cls, i) => (
          <div key={i} className="flex items-center justify-between bg-white rounded-lg px-4 py-2.5 shadow-sm">
            <div>
              <p className="text-sm font-medium text-gray-800">{cls.subject}</p>
              <p className="text-xs text-gray-500">{cls.class} · {cls.time}</p>
            </div>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
              cls.status === "Ongoing" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
            }`}>
              {cls.status}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "manufacturing-scada",
    title: "Manufacturing & Supervisory Control System",
    icon: "🏭",
    color: "bg-slate-700",
    gradient: "#334155 #0f766e",
    tagline: "Monitor production lines & control plant operations",
    miniFeatures: ["Real-time SCADA monitoring", "Production scheduling", "Quality & OEE tracking"],
    tag: "New",
    stat: "99.9% uptime guaranteed",
    description:
      "An integrated manufacturing execution and supervisory control platform that gives you real-time visibility into your plant floor. Monitor machines, control processes, track production KPIs, and respond to alarms instantly.",
    features: [
      "Real-time Machine & Line Monitoring",
      "SCADA Dashboard & Alarm Management",
      "Production Scheduling & Work Orders",
      "OEE (Overall Equipment Effectiveness) Tracking",
      "Quality Control & Defect Logging",
      "Inventory & Raw Material Management",
      "Preventive Maintenance Scheduling",
      "Shift Reports & Analytics",
    ],
    mockUI: (
      <div className="bg-slate-50 rounded-xl p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-700">Plant Floor — Live</span>
          <span className="text-xs bg-green-200 text-green-800 px-2 py-0.5 rounded-full">● All Systems Online</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "OEE", value: "87%", color: "bg-teal-100 text-teal-700" },
            { label: "Units/hr", value: "340", color: "bg-slate-100 text-slate-700" },
            { label: "Alarms", value: "2", color: "bg-red-100 text-red-700" },
          ].map((stat, i) => (
            <div key={i} className={`rounded-lg p-3 text-center ${stat.color}`}>
              <p className="text-xl font-bold">{stat.value}</p>
              <p className="text-xs font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
        {[
          { line: "Line A — CNC Mill", status: "Running", throughput: "120 units/hr", color: "bg-green-100 text-green-700" },
          { line: "Line B — Assembly", status: "Running", throughput: "98 units/hr", color: "bg-green-100 text-green-700" },
          { line: "Line C — Packaging", status: "Warning", throughput: "72 units/hr", color: "bg-yellow-100 text-yellow-700" },
        ].map((line, i) => (
          <div key={i} className="flex items-center justify-between bg-white rounded-lg px-4 py-2.5 shadow-sm">
            <div>
              <p className="text-sm font-medium text-gray-800">{line.line}</p>
              <p className="text-xs text-gray-500">{line.throughput}</p>
            </div>
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${line.color}`}>{line.status}</span>
          </div>
        ))}
      </div>
    ),
  },
];

export function getSolution(id: string): SolutionData | undefined {
  return solutions.find((s) => s.id === id);
}
