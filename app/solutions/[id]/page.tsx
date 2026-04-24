"use client";

import { use, useState, useRef, useEffect } from "react";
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

const servicesOptions = [
  "Restaurant",
  "Construction",
  "CRM",
  "HR Payroll / Attendance",
  "School Software Management",
  "Manufacturing & Supervisory Control System",
];

const referenceSources = [
  "Instagram",
  "YouTube",
  "Facebook",
  "Google Search",
  "Friend / Referral",
  "Other",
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
  servicesRequired: string;
  referenceSource: string;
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

// ─── Analytics data per filter ───────────────────────────────────────────────
interface KpiData {
  label: string;
  raw: number;
  display: string;
  change: string;
  vsLabel: string;
  up: boolean;
  icon: string;
  spark: number[];
}

interface BarData {
  label: string;
  cur: number;
  prev: number;
  curVal: string;
  prevVal: string;
}

interface FilterData {
  kpis: KpiData[];
  bars: BarData[];
  barLabel: string;
}

const analyticsData: Record<string, FilterData> = {
  Week: {
    kpis: [
      { label: "Total Revenue", raw: 12480, display: "$12,480", change: "+12.4%", vsLabel: "vs last week", up: true, icon: "💰", spark: [40,55,48,70,65,80,72] },
      { label: "Orders Served", raw: 941,   display: "941",     change: "+8.1%",  vsLabel: "vs last week", up: true, icon: "🍽️", spark: [30,45,38,60,55,70,62] },
      { label: "Avg Order Value",raw: 13.26, display: "$13.26", change: "-2.3%",  vsLabel: "vs last week", up: false,icon: "📊", spark: [55,50,52,48,46,44,45] },
      { label: "Table Turnover", raw: 4.2,   display: "4.2×",   change: "+0.6×",  vsLabel: "vs last week", up: true, icon: "🔄", spark: [30,35,32,40,38,45,42] },
    ],
    bars: [
      { label: "Mon", cur: 65, prev: 50, curVal: "$1,820", prevVal: "$1,400" },
      { label: "Tue", cur: 80, prev: 60, curVal: "$2,240", prevVal: "$1,680" },
      { label: "Wed", cur: 55, prev: 70, curVal: "$1,540", prevVal: "$1,960" },
      { label: "Thu", cur: 90, prev: 75, curVal: "$2,520", prevVal: "$2,100" },
      { label: "Fri", cur: 100,prev: 85, curVal: "$2,800", prevVal: "$2,380" },
      { label: "Sat", cur: 95, prev: 90, curVal: "$2,660", prevVal: "$2,520" },
      { label: "Sun", cur: 70, prev: 65, curVal: "$1,960", prevVal: "$1,820" },
    ],
    barLabel: "This Week vs Last Week",
  },
  Month: {
    kpis: [
      { label: "Total Revenue", raw: 48320, display: "$48,320", change: "+9.2%",  vsLabel: "vs last month", up: true, icon: "💰", spark: [50,55,60,58,65,70,75] },
      { label: "Orders Served", raw: 3841,  display: "3,841",   change: "+6.5%",  vsLabel: "vs last month", up: true, icon: "🍽️", spark: [40,45,50,48,55,60,65] },
      { label: "Avg Order Value",raw: 12.58, display: "$12.58", change: "-1.8%",  vsLabel: "vs last month", up: false,icon: "📊", spark: [60,58,55,54,52,50,51] },
      { label: "Table Turnover", raw: 4.0,   display: "4.0×",   change: "+0.4×",  vsLabel: "vs last month", up: true, icon: "🔄", spark: [28,30,32,31,35,38,40] },
    ],
    bars: [
      { label: "Wk 1", cur: 70, prev: 60, curVal: "$11,200", prevVal: "$9,600" },
      { label: "Wk 2", cur: 85, prev: 70, curVal: "$13,600", prevVal: "$11,200" },
      { label: "Wk 3", cur: 75, prev: 80, curVal: "$12,000", prevVal: "$12,800" },
      { label: "Wk 4", cur: 95, prev: 75, curVal: "$15,200", prevVal: "$12,000" },
    ],
    barLabel: "This Month vs Last Month",
  },
  Year: {
    kpis: [
      { label: "Total Revenue", raw: 541200, display: "$541K", change: "+18.3%", vsLabel: "vs last year", up: true, icon: "💰", spark: [40,48,55,60,65,72,80] },
      { label: "Orders Served", raw: 43200,  display: "43,200",change: "+14.1%", vsLabel: "vs last year", up: true, icon: "🍽️", spark: [35,42,48,52,58,65,72] },
      { label: "Avg Order Value",raw: 12.52, display: "$12.52",change: "+3.5%",  vsLabel: "vs last year", up: true, icon: "📊", spark: [45,47,50,52,54,56,58] },
      { label: "Table Turnover", raw: 3.8,   display: "3.8×",  change: "+0.8×",  vsLabel: "vs last year", up: true, icon: "🔄", spark: [25,28,30,32,35,37,38] },
    ],
    bars: [
      { label: "Jan", cur: 55, prev: 45, curVal: "$38K", prevVal: "$31K" },
      { label: "Mar", cur: 65, prev: 50, curVal: "$45K", prevVal: "$35K" },
      { label: "May", cur: 80, prev: 65, curVal: "$55K", prevVal: "$45K" },
      { label: "Jul", cur: 90, prev: 75, curVal: "$62K", prevVal: "$52K" },
      { label: "Sep", cur: 85, prev: 80, curVal: "$59K", prevVal: "$55K" },
      { label: "Nov", cur: 100,prev: 85, curVal: "$69K", prevVal: "$59K" },
      { label: "Dec", cur: 95, prev: 90, curVal: "$66K", prevVal: "$62K" },
    ],
    barLabel: "This Year vs Last Year",
  },
};

type FilterKey = "Week" | "Month" | "Year";

// ─── Animated count-up hook ───────────────────────────────────────────────────
function useCountUp(target: number, duration = 1200) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setVal(target); clearInterval(timer); }
      else setVal(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return val;
}

// ─── Sparkline ────────────────────────────────────────────────────────────────
function Sparkline({ data, up }: { data: number[]; up: boolean }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const w = 56, h = 24;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / (max - min || 1)) * h;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
      <polyline points={pts} fill="none" stroke={up ? "#22c55e" : "#ef4444"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── KPI Card ─────────────────────────────────────────────────────────────────
function KpiCard({ kpi }: { kpi: KpiData }) {
  const counted = useCountUp(kpi.raw);
  const display = kpi.display.startsWith("$")
    ? kpi.display.includes("K")
      ? `$${Math.round(counted / 1000)}K`
      : `$${counted.toLocaleString()}`
    : kpi.display.endsWith("×")
    ? `${(counted / 10).toFixed(1)}×`
    : counted.toLocaleString();

  return (
    <div className="group bg-white rounded-2xl shadow-sm border border-orange-50 p-5 flex flex-col gap-2 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-default">
      <div className="flex items-center justify-between">
        <span className="text-2xl">{kpi.icon}</span>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-0.5 ${kpi.up ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
          {kpi.up ? "↑" : "↓"} {kpi.change}
        </span>
      </div>
      <p className="text-2xl font-extrabold text-gray-900 tabular-nums">{display}</p>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold text-gray-700">{kpi.label}</p>
          <p className="text-[10px] text-gray-400">{kpi.vsLabel}</p>
        </div>
        <Sparkline data={kpi.spark} up={kpi.up} />
      </div>
    </div>
  );
}

// ─── Construction Analytics ───────────────────────────────────────────────────
const constructionData: Record<string, FilterData> = {
  Week: {
    kpis: [
      { label: "Active Projects",  raw: 8,      display: "8",       change: "+2",     vsLabel: "vs last week", up: true,  icon: "🏗️", spark: [4,5,5,6,7,7,8] },
      { label: "Budget Utilised",  raw: 68,     display: "68%",     change: "+4%",    vsLabel: "vs last week", up: false, icon: "💰", spark: [55,58,60,62,64,66,68] },
      { label: "Tasks Completed",  raw: 34,     display: "34",      change: "+11",    vsLabel: "vs last week", up: true,  icon: "✅", spark: [18,20,22,25,28,30,34] },
      { label: "Safety Incidents", raw: 1,      display: "1",       change: "-2",     vsLabel: "vs last week", up: true,  icon: "⚠️", spark: [5,4,4,3,3,2,1] },
    ],
    bars: [
      { label: "Mon", cur: 60, prev: 45, curVal: "12 tasks", prevVal: "9 tasks" },
      { label: "Tue", cur: 75, prev: 55, curVal: "15 tasks", prevVal: "11 tasks" },
      { label: "Wed", cur: 50, prev: 65, curVal: "10 tasks", prevVal: "13 tasks" },
      { label: "Thu", cur: 85, prev: 70, curVal: "17 tasks", prevVal: "14 tasks" },
      { label: "Fri", cur: 90, prev: 75, curVal: "18 tasks", prevVal: "15 tasks" },
      { label: "Sat", cur: 40, prev: 30, curVal: "8 tasks",  prevVal: "6 tasks" },
      { label: "Sun", cur: 20, prev: 15, curVal: "4 tasks",  prevVal: "3 tasks" },
    ],
    barLabel: "Tasks This Week vs Last Week",
  },
  Month: {
    kpis: [
      { label: "Active Projects",  raw: 8,      display: "8",       change: "+3",     vsLabel: "vs last month", up: true,  icon: "🏗️", spark: [3,4,5,5,6,7,8] },
      { label: "Budget Utilised",  raw: 72,     display: "72%",     change: "+8%",    vsLabel: "vs last month", up: false, icon: "💰", spark: [50,55,58,62,65,68,72] },
      { label: "Tasks Completed",  raw: 142,    display: "142",     change: "+38",    vsLabel: "vs last month", up: true,  icon: "✅", spark: [80,90,100,110,120,130,142] },
      { label: "Safety Incidents", raw: 3,      display: "3",       change: "-5",     vsLabel: "vs last month", up: true,  icon: "⚠️", spark: [10,9,8,7,6,4,3] },
    ],
    bars: [
      { label: "Wk 1", cur: 65, prev: 50, curVal: "32 tasks", prevVal: "25 tasks" },
      { label: "Wk 2", cur: 80, prev: 65, curVal: "40 tasks", prevVal: "32 tasks" },
      { label: "Wk 3", cur: 70, prev: 75, curVal: "35 tasks", prevVal: "37 tasks" },
      { label: "Wk 4", cur: 90, prev: 70, curVal: "45 tasks", prevVal: "35 tasks" },
    ],
    barLabel: "Tasks This Month vs Last Month",
  },
  Year: {
    kpis: [
      { label: "Active Projects",  raw: 24,     display: "24",      change: "+9",     vsLabel: "vs last year", up: true,  icon: "🏗️", spark: [10,12,14,16,18,21,24] },
      { label: "Budget Utilised",  raw: 81,     display: "81%",     change: "+13%",   vsLabel: "vs last year", up: false, icon: "💰", spark: [55,60,65,68,72,76,81] },
      { label: "Tasks Completed",  raw: 1840,   display: "1,840",   change: "+420",   vsLabel: "vs last year", up: true,  icon: "✅", spark: [1000,1100,1200,1350,1500,1650,1840] },
      { label: "Safety Incidents", raw: 18,     display: "18",      change: "-22",    vsLabel: "vs last year", up: true,  icon: "⚠️", spark: [45,40,38,32,28,22,18] },
    ],
    bars: [
      { label: "Jan", cur: 50, prev: 40, curVal: "120 tasks", prevVal: "96 tasks" },
      { label: "Mar", cur: 65, prev: 50, curVal: "156 tasks", prevVal: "120 tasks" },
      { label: "May", cur: 80, prev: 65, curVal: "192 tasks", prevVal: "156 tasks" },
      { label: "Jul", cur: 90, prev: 75, curVal: "216 tasks", prevVal: "180 tasks" },
      { label: "Sep", cur: 85, prev: 80, curVal: "204 tasks", prevVal: "192 tasks" },
      { label: "Nov", cur: 95, prev: 85, curVal: "228 tasks", prevVal: "204 tasks" },
      { label: "Dec", cur: 75, prev: 70, curVal: "180 tasks", prevVal: "168 tasks" },
    ],
    barLabel: "Tasks This Year vs Last Year",
  },
};

// ─── CRM Analytics ────────────────────────────────────────────────────────────
const crmData: Record<string, FilterData> = {
  Week: {
    kpis: [
      { label: "New Leads",      raw: 47,    display: "47",      change: "+12",   vsLabel: "vs last week", up: true,  icon: "🎯", spark: [20,25,28,32,35,40,47] },
      { label: "Deals Closed",   raw: 9,     display: "9",       change: "+3",    vsLabel: "vs last week", up: true,  icon: "🤝", spark: [4,5,5,6,7,8,9] },
      { label: "Revenue Won",    raw: 61500, display: "$61,500", change: "+18.2%",vsLabel: "vs last week", up: true,  icon: "💰", spark: [30,38,42,48,52,56,62] },
      { label: "Avg Deal Size",  raw: 6833,  display: "$6,833",  change: "-4.1%", vsLabel: "vs last week", up: false, icon: "📊", spark: [75,72,70,68,66,65,63] },
    ],
    bars: [
      { label: "Mon", cur: 55, prev: 40, curVal: "8 leads",  prevVal: "6 leads" },
      { label: "Tue", cur: 70, prev: 55, curVal: "10 leads", prevVal: "8 leads" },
      { label: "Wed", cur: 45, prev: 60, curVal: "7 leads",  prevVal: "9 leads" },
      { label: "Thu", cur: 85, prev: 65, curVal: "12 leads", prevVal: "10 leads" },
      { label: "Fri", cur: 90, prev: 75, curVal: "13 leads", prevVal: "11 leads" },
      { label: "Sat", cur: 35, prev: 25, curVal: "5 leads",  prevVal: "4 leads" },
      { label: "Sun", cur: 20, prev: 15, curVal: "3 leads",  prevVal: "2 leads" },
    ],
    barLabel: "New Leads This Week vs Last Week",
  },
  Month: {
    kpis: [
      { label: "New Leads",      raw: 184,   display: "184",     change: "+31",   vsLabel: "vs last month", up: true,  icon: "🎯", spark: [120,130,140,150,160,172,184] },
      { label: "Deals Closed",   raw: 38,    display: "38",      change: "+9",    vsLabel: "vs last month", up: true,  icon: "🤝", spark: [22,25,27,30,32,35,38] },
      { label: "Revenue Won",    raw: 248000,display: "$248K",   change: "+22.4%",vsLabel: "vs last month", up: true,  icon: "💰", spark: [150,165,180,195,210,228,248] },
      { label: "Avg Deal Size",  raw: 6526,  display: "$6,526",  change: "-2.8%", vsLabel: "vs last month", up: false, icon: "📊", spark: [72,71,70,69,68,67,65] },
    ],
    bars: [
      { label: "Wk 1", cur: 60, prev: 48, curVal: "44 leads", prevVal: "35 leads" },
      { label: "Wk 2", cur: 75, prev: 60, curVal: "55 leads", prevVal: "44 leads" },
      { label: "Wk 3", cur: 65, prev: 70, curVal: "48 leads", prevVal: "51 leads" },
      { label: "Wk 4", cur: 90, prev: 68, curVal: "66 leads", prevVal: "50 leads" },
    ],
    barLabel: "New Leads This Month vs Last Month",
  },
  Year: {
    kpis: [
      { label: "New Leads",      raw: 2140,  display: "2,140",   change: "+38%",  vsLabel: "vs last year", up: true,  icon: "🎯", spark: [1000,1150,1300,1450,1600,1800,2140] },
      { label: "Deals Closed",   raw: 412,   display: "412",     change: "+28%",  vsLabel: "vs last year", up: true,  icon: "🤝", spark: [250,280,300,330,360,385,412] },
      { label: "Revenue Won",    raw: 2800000,display: "$2.8M",  change: "+34%",  vsLabel: "vs last year", up: true,  icon: "💰", spark: [1500,1700,1900,2100,2300,2550,2800] },
      { label: "Avg Deal Size",  raw: 6796,  display: "$6,796",  change: "+4.8%", vsLabel: "vs last year", up: true,  icon: "📊", spark: [58,60,62,64,65,66,68] },
    ],
    bars: [
      { label: "Jan", cur: 50, prev: 38, curVal: "142 leads", prevVal: "108 leads" },
      { label: "Mar", cur: 65, prev: 50, curVal: "185 leads", prevVal: "142 leads" },
      { label: "May", cur: 78, prev: 62, curVal: "222 leads", prevVal: "176 leads" },
      { label: "Jul", cur: 88, prev: 72, curVal: "250 leads", prevVal: "205 leads" },
      { label: "Sep", cur: 82, prev: 78, curVal: "233 leads", prevVal: "222 leads" },
      { label: "Nov", cur: 95, prev: 82, curVal: "270 leads", prevVal: "233 leads" },
      { label: "Dec", cur: 72, prev: 68, curVal: "205 leads", prevVal: "193 leads" },
    ],
    barLabel: "New Leads This Year vs Last Year",
  },
};

// ─── HR Payroll / Attendance Analytics ───────────────────────────────────────
const hrData: Record<string, FilterData> = {
  Week: {
    kpis: [
      { label: "Total Employees", raw: 245,   display: "245",     change: "+3",    vsLabel: "vs last week", up: true,  icon: "👥", spark: [238,239,240,241,242,244,245] },
      { label: "Attendance Rate", raw: 94,    display: "94%",     change: "+1.2%", vsLabel: "vs last week", up: true,  icon: "📋", spark: [88,89,90,91,92,93,94] },
      { label: "Payroll Processed",raw: 142400,display: "$142K",  change: "+2.8%", vsLabel: "vs last week", up: true,  icon: "💰", spark: [130,133,135,137,139,141,142] },
      { label: "Late Arrivals",   raw: 8,     display: "8",       change: "-5",    vsLabel: "vs last week", up: true,  icon: "⏰", spark: [18,16,15,13,12,10,8] },
    ],
    bars: [
      { label: "Mon", cur: 96, prev: 88, curVal: "235 present", prevVal: "216 present" },
      { label: "Tue", cur: 94, prev: 90, curVal: "230 present", prevVal: "221 present" },
      { label: "Wed", cur: 92, prev: 86, curVal: "225 present", prevVal: "211 present" },
      { label: "Thu", cur: 95, prev: 91, curVal: "233 present", prevVal: "223 present" },
      { label: "Fri", cur: 90, prev: 85, curVal: "221 present", prevVal: "208 present" },
      { label: "Sat", cur: 40, prev: 35, curVal: "98 present",  prevVal: "86 present" },
      { label: "Sun", cur: 15, prev: 12, curVal: "37 present",  prevVal: "29 present" },
    ],
    barLabel: "Attendance This Week vs Last Week",
  },
  Month: {
    kpis: [
      { label: "Total Employees", raw: 245,   display: "245",     change: "+8",    vsLabel: "vs last month", up: true,  icon: "👥", spark: [230,233,236,238,240,242,245] },
      { label: "Attendance Rate", raw: 93,    display: "93%",     change: "+0.8%", vsLabel: "vs last month", up: true,  icon: "📋", spark: [88,89,90,91,91,92,93] },
      { label: "Payroll Processed",raw: 568000,display: "$568K",  change: "+4.1%", vsLabel: "vs last month", up: true,  icon: "💰", spark: [510,520,530,540,550,558,568] },
      { label: "Late Arrivals",   raw: 34,    display: "34",      change: "-18",   vsLabel: "vs last month", up: true,  icon: "⏰", spark: [65,60,55,50,45,40,34] },
    ],
    bars: [
      { label: "Wk 1", cur: 92, prev: 85, curVal: "225 avg/day", prevVal: "208 avg/day" },
      { label: "Wk 2", cur: 94, prev: 88, curVal: "230 avg/day", prevVal: "216 avg/day" },
      { label: "Wk 3", cur: 91, prev: 87, curVal: "223 avg/day", prevVal: "213 avg/day" },
      { label: "Wk 4", cur: 95, prev: 90, curVal: "233 avg/day", prevVal: "221 avg/day" },
    ],
    barLabel: "Attendance This Month vs Last Month",
  },
  Year: {
    kpis: [
      { label: "Total Employees", raw: 245,   display: "245",     change: "+42",   vsLabel: "vs last year", up: true,  icon: "👥", spark: [180,190,200,210,220,232,245] },
      { label: "Attendance Rate", raw: 92,    display: "92%",     change: "+3.5%", vsLabel: "vs last year", up: true,  icon: "📋", spark: [82,84,86,88,89,91,92] },
      { label: "Payroll Processed",raw: 6800000,display: "$6.8M", change: "+11.2%",vsLabel: "vs last year", up: true,  icon: "💰", spark: [5500,5700,5900,6100,6300,6550,6800] },
      { label: "Late Arrivals",   raw: 312,   display: "312",     change: "-148",  vsLabel: "vs last year", up: true,  icon: "⏰", spark: [520,490,460,430,400,360,312] },
    ],
    bars: [
      { label: "Jan", cur: 88, prev: 82, curVal: "216 avg/day", prevVal: "201 avg/day" },
      { label: "Mar", cur: 91, prev: 85, curVal: "223 avg/day", prevVal: "208 avg/day" },
      { label: "May", cur: 93, prev: 88, curVal: "228 avg/day", prevVal: "216 avg/day" },
      { label: "Jul", cur: 89, prev: 84, curVal: "218 avg/day", prevVal: "206 avg/day" },
      { label: "Sep", cur: 94, prev: 89, curVal: "230 avg/day", prevVal: "218 avg/day" },
      { label: "Nov", cur: 92, prev: 87, curVal: "225 avg/day", prevVal: "213 avg/day" },
      { label: "Dec", cur: 90, prev: 86, curVal: "221 avg/day", prevVal: "211 avg/day" },
    ],
    barLabel: "Attendance This Year vs Last Year",
  },
};

// ─── School Software Analytics ───────────────────────────────────────────────
const schoolData: Record<string, FilterData> = {
  Week: {
    kpis: [
      { label: "Total Students",  raw: 842,  display: "842",    change: "+12",   vsLabel: "vs last week", up: true,  icon: "🎓", spark: [810,815,820,825,830,836,842] },
      { label: "Attendance Rate", raw: 91,   display: "91%",    change: "+1.5%", vsLabel: "vs last week", up: true,  icon: "📋", spark: [85,86,87,88,89,90,91] },
      { label: "Fees Collected",  raw: 28400,display: "$28,400",change: "+8.2%", vsLabel: "vs last week", up: true,  icon: "💰", spark: [22,23,24,25,26,27,28] },
      { label: "Avg Grade Score", raw: 78,   display: "78%",    change: "+2.1%", vsLabel: "vs last week", up: true,  icon: "📊", spark: [70,71,72,74,75,76,78] },
    ],
    bars: [
      { label: "Mon", cur: 93, prev: 85, curVal: "783 present", prevVal: "716 present" },
      { label: "Tue", cur: 91, prev: 83, curVal: "766 present", prevVal: "699 present" },
      { label: "Wed", cur: 89, prev: 80, curVal: "749 present", prevVal: "674 present" },
      { label: "Thu", cur: 92, prev: 86, curVal: "775 present", prevVal: "724 present" },
      { label: "Fri", cur: 88, prev: 82, curVal: "741 present", prevVal: "690 present" },
      { label: "Sat", cur: 45, prev: 38, curVal: "379 present", prevVal: "320 present" },
      { label: "Sun", cur: 0,  prev: 0,  curVal: "Closed",      prevVal: "Closed" },
    ],
    barLabel: "Student Attendance This Week vs Last Week",
  },
  Month: {
    kpis: [
      { label: "Total Students",  raw: 842,  display: "842",    change: "+28",   vsLabel: "vs last month", up: true,  icon: "🎓", spark: [790,800,810,818,824,832,842] },
      { label: "Attendance Rate", raw: 90,   display: "90%",    change: "+2.0%", vsLabel: "vs last month", up: true,  icon: "📋", spark: [82,84,85,86,87,89,90] },
      { label: "Fees Collected",  raw: 112000,display: "$112K", change: "+11.4%",vsLabel: "vs last month", up: true,  icon: "💰", spark: [88,92,96,100,104,108,112] },
      { label: "Avg Grade Score", raw: 76,   display: "76%",    change: "+1.8%", vsLabel: "vs last month", up: true,  icon: "📊", spark: [68,70,71,72,73,75,76] },
    ],
    bars: [
      { label: "Wk 1", cur: 88, prev: 80, curVal: "741 avg/day", prevVal: "674 avg/day" },
      { label: "Wk 2", cur: 91, prev: 83, curVal: "766 avg/day", prevVal: "699 avg/day" },
      { label: "Wk 3", cur: 89, prev: 82, curVal: "749 avg/day", prevVal: "690 avg/day" },
      { label: "Wk 4", cur: 93, prev: 86, curVal: "783 avg/day", prevVal: "724 avg/day" },
    ],
    barLabel: "Student Attendance This Month vs Last Month",
  },
  Year: {
    kpis: [
      { label: "Total Students",  raw: 842,  display: "842",    change: "+124",  vsLabel: "vs last year", up: true,  icon: "🎓", spark: [680,700,720,740,760,800,842] },
      { label: "Attendance Rate", raw: 89,   display: "89%",    change: "+4.5%", vsLabel: "vs last year", up: true,  icon: "📋", spark: [78,80,82,84,85,87,89] },
      { label: "Fees Collected",  raw: 1340000,display: "$1.34M",change: "+18.6%",vsLabel: "vs last year", up: true, icon: "💰", spark: [900,980,1040,1100,1160,1240,1340] },
      { label: "Avg Grade Score", raw: 75,   display: "75%",    change: "+5.2%", vsLabel: "vs last year", up: true,  icon: "📊", spark: [62,65,67,69,71,73,75] },
    ],
    bars: [
      { label: "Jan", cur: 85, prev: 78, curVal: "716 avg/day", prevVal: "657 avg/day" },
      { label: "Mar", cur: 88, prev: 80, curVal: "741 avg/day", prevVal: "674 avg/day" },
      { label: "May", cur: 92, prev: 84, curVal: "775 avg/day", prevVal: "708 avg/day" },
      { label: "Jul", cur: 60, prev: 55, curVal: "505 avg/day", prevVal: "463 avg/day" },
      { label: "Sep", cur: 91, prev: 83, curVal: "766 avg/day", prevVal: "699 avg/day" },
      { label: "Nov", cur: 90, prev: 82, curVal: "758 avg/day", prevVal: "690 avg/day" },
      { label: "Dec", cur: 75, prev: 68, curVal: "632 avg/day", prevVal: "573 avg/day" },
    ],
    barLabel: "Student Attendance This Year vs Last Year",
  },
};

// ─── Manufacturing & SCADA Analytics ─────────────────────────────────────────
const manufacturingData: Record<string, FilterData> = {
  Week: {
    kpis: [
      { label: "Units Produced",  raw: 18340, display: "18,340", change: "+6.2%",  vsLabel: "vs last week", up: true,  icon: "🏭", spark: [14000,15000,15500,16200,17000,17800,18340] },
      { label: "OEE Score",       raw: 87,    display: "87%",    change: "+3.1%",  vsLabel: "vs last week", up: true,  icon: "⚙️", spark: [78,80,81,83,84,86,87] },
      { label: "Defect Rate",     raw: 1.4,   display: "1.4%",   change: "-0.8%",  vsLabel: "vs last week", up: true,  icon: "🔍", spark: [3.2,2.8,2.5,2.2,1.9,1.6,1.4] },
      { label: "Active Alarms",   raw: 2,     display: "2",      change: "-5",     vsLabel: "vs last week", up: true,  icon: "🚨", spark: [9,8,7,6,5,4,2] },
    ],
    bars: [
      { label: "Mon", cur: 72, prev: 60, curVal: "2,620 units", prevVal: "2,184 units" },
      { label: "Tue", cur: 85, prev: 70, curVal: "3,094 units", prevVal: "2,548 units" },
      { label: "Wed", cur: 78, prev: 75, curVal: "2,838 units", prevVal: "2,730 units" },
      { label: "Thu", cur: 90, prev: 80, curVal: "3,276 units", prevVal: "2,912 units" },
      { label: "Fri", cur: 88, prev: 82, curVal: "3,203 units", prevVal: "2,985 units" },
      { label: "Sat", cur: 65, prev: 55, curVal: "2,366 units", prevVal: "2,002 units" },
      { label: "Sun", cur: 25, prev: 20, curVal: "910 units",   prevVal: "728 units" },
    ],
    barLabel: "Units Produced This Week vs Last Week",
  },
  Month: {
    kpis: [
      { label: "Units Produced",  raw: 74200, display: "74,200", change: "+9.4%",  vsLabel: "vs last month", up: true,  icon: "🏭", spark: [58000,62000,65000,68000,70000,72000,74200] },
      { label: "OEE Score",       raw: 85,    display: "85%",    change: "+2.4%",  vsLabel: "vs last month", up: true,  icon: "⚙️", spark: [76,78,79,81,82,84,85] },
      { label: "Defect Rate",     raw: 1.8,   display: "1.8%",   change: "-1.2%",  vsLabel: "vs last month", up: true,  icon: "🔍", spark: [4.0,3.5,3.0,2.8,2.4,2.0,1.8] },
      { label: "Active Alarms",   raw: 8,     display: "8",      change: "-14",    vsLabel: "vs last month", up: true,  icon: "🚨", spark: [28,24,20,18,15,11,8] },
    ],
    bars: [
      { label: "Wk 1", cur: 78, prev: 65, curVal: "17,160 units", prevVal: "14,300 units" },
      { label: "Wk 2", cur: 85, prev: 72, curVal: "18,700 units", prevVal: "15,840 units" },
      { label: "Wk 3", cur: 80, prev: 70, curVal: "17,600 units", prevVal: "15,400 units" },
      { label: "Wk 4", cur: 92, prev: 78, curVal: "20,240 units", prevVal: "17,160 units" },
    ],
    barLabel: "Units Produced This Month vs Last Month",
  },
  Year: {
    kpis: [
      { label: "Units Produced",  raw: 892000,display: "892K",   change: "+22.1%", vsLabel: "vs last year", up: true,  icon: "🏭", spark: [580000,640000,700000,740000,790000,840000,892000] },
      { label: "OEE Score",       raw: 83,    display: "83%",    change: "+8.5%",  vsLabel: "vs last year", up: true,  icon: "⚙️", spark: [68,71,74,76,78,81,83] },
      { label: "Defect Rate",     raw: 2.1,   display: "2.1%",   change: "-3.4%",  vsLabel: "vs last year", up: true,  icon: "🔍", spark: [6.5,5.8,5.0,4.2,3.5,2.8,2.1] },
      { label: "Active Alarms",   raw: 42,    display: "42",     change: "-68",    vsLabel: "vs last year", up: true,  icon: "🚨", spark: [140,120,105,90,75,58,42] },
    ],
    bars: [
      { label: "Jan", cur: 65, prev: 52, curVal: "58K units",  prevVal: "46K units" },
      { label: "Mar", cur: 75, prev: 60, curVal: "67K units",  prevVal: "54K units" },
      { label: "May", cur: 85, prev: 70, curVal: "76K units",  prevVal: "63K units" },
      { label: "Jul", cur: 90, prev: 78, curVal: "80K units",  prevVal: "70K units" },
      { label: "Sep", cur: 88, prev: 80, curVal: "79K units",  prevVal: "72K units" },
      { label: "Nov", cur: 95, prev: 85, curVal: "85K units",  prevVal: "76K units" },
      { label: "Dec", cur: 80, prev: 72, curVal: "72K units",  prevVal: "64K units" },
    ],
    barLabel: "Units Produced This Year vs Last Year",
  },
};

function ManufacturingAnalytics() {
  const [filter, setFilter] = useState<FilterKey>("Week");
  const [tooltip, setTooltip] = useState<{ i: number; which: "cur" | "prev" } | null>(null);
  const data = manufacturingData[filter];

  // OEE breakdown donut (Availability / Performance / Quality)
  const oeeBreakdown = [
    { label: "Availability", pct: 92, value: "92%", color: "#0f766e" },
    { label: "Performance",  pct: 88, value: "88%", color: "#0d9488" },
    { label: "Quality",      pct: 96, value: "96%", color: "#14b8a6" },
  ];
  // Simplified donut — equal thirds with opacity variation
  const circ = 99.9;
  let offset = 0;
  const arcs = oeeBreakdown.map((item) => {
    const dash = (item.pct / 276) * circ; // proportional to sum
    const arc = { ...item, dash, offset };
    offset += dash;
    return arc;
  });

  // Production lines
  const lines = [
    { name: "Line A — CNC Mill",   icon: "🔩", units: 6240, oee: 91, status: "Running",  statusColor: "bg-green-100 text-green-700",  uptime: "99.2%" },
    { name: "Line B — Assembly",   icon: "🔧", units: 5820, oee: 88, status: "Running",  statusColor: "bg-green-100 text-green-700",  uptime: "98.7%" },
    { name: "Line C — Packaging",  icon: "📦", units: 4180, oee: 79, status: "Warning",  statusColor: "bg-yellow-100 text-yellow-700",uptime: "94.1%" },
    { name: "Line D — Welding",    icon: "⚡", units: 3640, oee: 85, status: "Running",  statusColor: "bg-green-100 text-green-700",  uptime: "97.3%" },
    { name: "Line E — Inspection", icon: "🔬", units: 2460, oee: 72, status: "Delayed",  statusColor: "bg-red-100 text-red-600",      uptime: "88.5%" },
  ];

  // Alarm categories
  const alarmTypes = [
    { type: "Temperature",  count: 8,  color: "bg-red-400",    pct: 100 },
    { type: "Pressure",     count: 5,  color: "bg-orange-400", pct: 62 },
    { type: "Speed",        count: 4,  color: "bg-yellow-400", pct: 50 },
    { type: "Power",        count: 3,  color: "bg-blue-400",   pct: 37 },
    { type: "Vibration",    count: 2,  color: "bg-purple-400", pct: 25 },
  ];

  // Machine utilisation heatmap (line × shift)
  const lineNames = ["CNC", "Assy", "Pack", "Weld", "Insp"];
  const shifts    = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const heatData  = [
    [92, 90, 88, 94, 91, 60],
    [88, 86, 84, 90, 87, 55],
    [78, 75, 72, 80, 76, 40],
    [85, 83, 80, 88, 84, 50],
    [70, 68, 65, 74, 71, 35],
  ];

  return (
    <section className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="w-1 h-6 bg-slate-700 rounded-full" />
        <h2 className="text-xl font-bold text-gray-900">Analytics Dashboard</h2>
        <div className="ml-auto flex items-center gap-1 bg-white border border-gray-100 shadow-sm rounded-xl p-1">
          {(["Week", "Month", "Year"] as FilterKey[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200 ${
                filter === f
                  ? "bg-slate-700 text-white shadow-sm"
                  : "text-gray-500 hover:text-slate-700"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {data.kpis.map((kpi, i) => (
          <div key={`${filter}-${i}`} className="group bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex flex-col gap-2 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-default">
            <div className="flex items-center justify-between">
              <span className="text-2xl">{kpi.icon}</span>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-0.5 ${kpi.up ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
                {kpi.up ? "↑" : "↓"} {kpi.change}
              </span>
            </div>
            <p className="text-2xl font-extrabold text-gray-900 tabular-nums">{kpi.display}</p>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-700">{kpi.label}</p>
                <p className="text-[10px] text-gray-400">{kpi.vsLabel}</p>
              </div>
              <Sparkline data={kpi.spark} up={kpi.up} />
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Production output bar chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 p-5 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-gray-800">Production Output</h3>
            <span className="text-xs text-slate-600 font-semibold">{data.barLabel}</span>
          </div>
          <div className="relative flex items-end gap-2" style={{ height: "120px" }}>
            {data.bars.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex items-end gap-0.5 justify-center" style={{ height: "96px" }}>
                  <div
                    className="w-[45%] bg-slate-200 rounded-t-md transition-all duration-500 cursor-pointer relative"
                    style={{ height: `${d.prev}%` }}
                    onMouseEnter={() => setTooltip({ i, which: "prev" })}
                    onMouseLeave={() => setTooltip(null)}
                  >
                    {tooltip?.i === i && tooltip.which === "prev" && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] font-semibold px-2 py-1 rounded-lg whitespace-nowrap z-10 shadow-lg">
                        Last: {d.prevVal}
                      </div>
                    )}
                  </div>
                  <div
                    className="w-[45%] bg-slate-700 rounded-t-md transition-all duration-500 cursor-pointer relative"
                    style={{ height: `${d.cur}%` }}
                    onMouseEnter={() => setTooltip({ i, which: "cur" })}
                    onMouseLeave={() => setTooltip(null)}
                  >
                    {tooltip?.i === i && tooltip.which === "cur" && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] font-semibold px-2 py-1 rounded-lg whitespace-nowrap z-10 shadow-lg">
                        Now: {d.curVal}
                      </div>
                    )}
                  </div>
                </div>
                <span className="text-[10px] text-gray-400">{d.label}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-3">
            <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-3 rounded-sm bg-slate-700 inline-block" />Current</span>
            <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-3 rounded-sm bg-slate-200 inline-block" />Previous</span>
            <span className="ml-auto text-[10px] text-gray-400">Hover bars for values</span>
          </div>
        </div>

        {/* OEE breakdown donut */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-sm font-bold text-gray-800 mb-3">OEE Breakdown</h3>
          <div className="flex justify-center mb-3 relative">
            <svg viewBox="0 0 36 36" className="w-32 h-32 -rotate-90">
              {arcs.map((arc, i) => (
                <circle
                  key={i}
                  cx="18" cy="18" r="15.9"
                  fill="none"
                  stroke={arc.color}
                  strokeWidth="3.8"
                  strokeDasharray={`${arc.dash} ${circ - arc.dash}`}
                  strokeDashoffset={-arc.offset}
                  className="transition-all duration-500"
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-lg font-extrabold text-gray-900 leading-none">87%</span>
              <span className="text-[9px] text-gray-400 font-medium">Overall OEE</span>
            </div>
          </div>
          <ul className="space-y-2.5">
            {oeeBreakdown.map((item, i) => (
              <li key={i} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-gray-600">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                  {item.label}
                </span>
                <span className="font-bold text-gray-800">{item.value}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 pt-3 border-t border-gray-50 text-center">
            <span className="text-[10px] text-gray-400">OEE = Availability × Performance × Quality</span>
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Production line status */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-sm font-bold text-gray-800 mb-4">Production Line Status</h3>
          <div className="space-y-3">
            {lines.map((line, i) => (
              <div key={i} className="flex items-center gap-3 hover:bg-slate-50 rounded-xl px-2 py-1.5 -mx-2 transition-colors duration-150">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold flex-shrink-0 ${
                  i === 0 ? "bg-yellow-100 text-yellow-600" :
                  i === 1 ? "bg-gray-100 text-gray-500" :
                  i === 2 ? "bg-orange-100 text-orange-500" :
                  "bg-white border border-gray-100 text-gray-400"
                }`}>
                  {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : i + 1}
                </div>
                <span className="text-xl flex-shrink-0">{line.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-semibold text-gray-700 truncate">{line.name}</span>
                    <span className="text-xs font-bold text-slate-700 ml-2 flex-shrink-0">{line.units.toLocaleString()} units</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-slate-100 rounded-full h-1.5">
                      <div
                        className="bg-gradient-to-r from-teal-500 to-slate-600 h-1.5 rounded-full transition-all duration-700"
                        style={{ width: `${line.oee}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-gray-400 flex-shrink-0">OEE: {line.oee}%</span>
                    <span className="text-[10px] text-blue-500 flex-shrink-0">↑ {line.uptime}</span>
                    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full flex-shrink-0 ${line.statusColor}`}>{line.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Machine utilisation heatmap */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-gray-800">Machine Utilisation</h3>
            <span className="text-[10px] text-gray-400">Line × Day (%)</span>
          </div>
          <div className="grid gap-1.5" style={{ gridTemplateColumns: "40px repeat(6, 1fr)" }}>
            <div />
            {shifts.map((d) => (
              <div key={d} className="text-center text-[10px] font-semibold text-gray-400">{d}</div>
            ))}
            {lineNames.map((line, ri) => (
              <>
                <div key={`label-${ri}`} className="text-[10px] text-gray-500 flex items-center font-medium">{line}</div>
                {heatData[ri].map((v, ci) => (
                  <div
                    key={`${ri}-${ci}`}
                    className="aspect-square rounded-md cursor-default transition-transform duration-150 hover:scale-110 relative group/cell"
                    style={{ backgroundColor: `rgba(51,65,85,${v / 100})` }}
                  >
                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[9px] font-semibold px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover/cell:opacity-100 transition-opacity z-10 pointer-events-none">
                      {v}% utilised
                    </div>
                  </div>
                ))}
              </>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-3 justify-end">
            <span className="text-[10px] text-gray-400">Low</span>
            <div className="flex gap-0.5">
              {[0.15, 0.3, 0.5, 0.7, 0.9].map((o, i) => (
                <div key={i} className="w-4 h-3 rounded-sm" style={{ backgroundColor: `rgba(51,65,85,${o})` }} />
              ))}
            </div>
            <span className="text-[10px] text-gray-400">High</span>
          </div>
        </div>
      </div>

      {/* Alarm breakdown + SCADA summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Alarm type breakdown */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-sm font-bold text-gray-800 mb-4">Alarm Categories (This Week)</h3>
          <div className="space-y-3">
            {alarmTypes.map((alarm, i) => (
              <div key={i} className="flex items-center gap-3 hover:bg-slate-50 rounded-xl px-2 py-1.5 -mx-2 transition-colors duration-150">
                <span className="text-xs font-bold text-gray-400 w-4 flex-shrink-0">{i + 1}</span>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-semibold text-gray-700">{alarm.type}</span>
                    <span className="text-xs font-bold text-gray-600">{alarm.count} alarms</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div className={`${alarm.color} h-1.5 rounded-full transition-all duration-700`} style={{ width: `${alarm.pct}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SCADA system summary */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-sm font-bold text-gray-800 mb-4">SCADA System Summary</h3>
          <div className="space-y-2">
            {[
              { label: "System Uptime",       value: "99.9%",    icon: "🟢", highlight: true },
              { label: "Active Sensors",       value: "248 / 252",icon: "📡", highlight: false },
              { label: "Data Points / sec",    value: "4,820",    icon: "⚡", highlight: false },
              { label: "Avg Response Time",    value: "12ms",     icon: "⏱️", highlight: false },
              { label: "Maintenance Due",      value: "3 lines",  icon: "🔧", highlight: false },
              { label: "Energy Consumption",   value: "1,842 kWh",icon: "💡", highlight: false },
            ].map((row, i) => (
              <div key={i} className={`flex items-center justify-between px-3 py-2 rounded-xl ${row.highlight ? "bg-teal-50 border border-teal-100" : "hover:bg-slate-50"} transition-colors`}>
                <span className="flex items-center gap-2 text-xs text-gray-600">
                  <span>{row.icon}</span>
                  {row.label}
                </span>
                <span className={`text-xs font-bold ${row.highlight ? "text-teal-700" : "text-gray-800"}`}>{row.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between">
            <span className="text-xs text-gray-500">Overall plant health</span>
            <span className="text-xs font-bold text-teal-700">✓ Optimal — 99.9% uptime</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function SchoolAnalytics() {
  const [filter, setFilter] = useState<FilterKey>("Week");
  const [tooltip, setTooltip] = useState<{ i: number; which: "cur" | "prev" } | null>(null);
  const data = schoolData[filter];

  // Fee collection by category donut
  const feeCategories = [
    { label: "Tuition",    pct: 55, amount: "$61,600", color: "#0d9488" },
    { label: "Transport",  pct: 18, amount: "$20,160", color: "#0891b2" },
    { label: "Activities", pct: 14, amount: "$15,680", color: "#14b8a6" },
    { label: "Exam Fees",  pct: 8,  amount: "$8,960",  color: "#5eead4" },
    { label: "Other",      pct: 5,  amount: "$5,600",  color: "#ccfbf1" },
  ];
  const circ = 99.9;
  let offset = 0;
  const arcs = feeCategories.map((item) => {
    const dash = (item.pct / 100) * circ;
    const arc = { ...item, dash, offset };
    offset += dash;
    return arc;
  });

  // Top performing classes
  const classes = [
    { name: "Grade 10-A", icon: "🏆", students: 38, avgScore: 84, attendance: 95, status: "Top Class",  statusColor: "bg-teal-100 text-teal-700" },
    { name: "Grade 9-B",  icon: "⭐", students: 36, avgScore: 81, attendance: 93, status: "Excellent",  statusColor: "bg-green-100 text-green-700" },
    { name: "Grade 11-A", icon: "📚", students: 40, avgScore: 79, attendance: 91, status: "Good",       statusColor: "bg-green-100 text-green-700" },
    { name: "Grade 8-C",  icon: "📖", students: 34, avgScore: 72, attendance: 88, status: "Average",    statusColor: "bg-yellow-100 text-yellow-700" },
    { name: "Grade 7-B",  icon: "✏️", students: 32, avgScore: 68, attendance: 84, status: "Needs Attn", statusColor: "bg-red-100 text-red-600" },
  ];

  // Subject performance
  const subjects = [
    { name: "Mathematics", icon: "🔢", avgScore: 74, passRate: 88, color: "bg-teal-500",  pct: 74 },
    { name: "Science",     icon: "🔬", avgScore: 79, passRate: 92, color: "bg-cyan-500",  pct: 79 },
    { name: "English",     icon: "📝", avgScore: 82, passRate: 95, color: "bg-blue-500",  pct: 82 },
    { name: "History",     icon: "🏛️", avgScore: 71, passRate: 85, color: "bg-indigo-400",pct: 71 },
    { name: "Arts",        icon: "🎨", avgScore: 88, passRate: 97, color: "bg-purple-400", pct: 88 },
  ];

  // Attendance heatmap (grade × day)
  const grades    = ["Gr 7", "Gr 8", "Gr 9", "Gr 10", "Gr 11"];
  const heatDays  = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const heatData  = [
    [88, 86, 84, 89, 82, 42],
    [90, 88, 86, 91, 85, 48],
    [93, 91, 89, 94, 88, 50],
    [95, 93, 91, 96, 90, 55],
    [92, 90, 88, 93, 87, 45],
  ];

  return (
    <section className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="w-1 h-6 bg-teal-600 rounded-full" />
        <h2 className="text-xl font-bold text-gray-900">Analytics Dashboard</h2>
        <div className="ml-auto flex items-center gap-1 bg-white border border-gray-100 shadow-sm rounded-xl p-1">
          {(["Week", "Month", "Year"] as FilterKey[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200 ${
                filter === f
                  ? "bg-teal-600 text-white shadow-sm"
                  : "text-gray-500 hover:text-teal-600"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {data.kpis.map((kpi, i) => (
          <div key={`${filter}-${i}`} className="group bg-white rounded-2xl shadow-sm border border-teal-50 p-5 flex flex-col gap-2 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-default">
            <div className="flex items-center justify-between">
              <span className="text-2xl">{kpi.icon}</span>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-0.5 ${kpi.up ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
                {kpi.up ? "↑" : "↓"} {kpi.change}
              </span>
            </div>
            <p className="text-2xl font-extrabold text-gray-900 tabular-nums">{kpi.display}</p>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-700">{kpi.label}</p>
                <p className="text-[10px] text-gray-400">{kpi.vsLabel}</p>
              </div>
              <Sparkline data={kpi.spark} up={kpi.up} />
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Attendance bar chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-teal-50 p-5 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-gray-800">Student Attendance</h3>
            <span className="text-xs text-teal-600 font-semibold">{data.barLabel}</span>
          </div>
          <div className="relative flex items-end gap-2" style={{ height: "120px" }}>
            {data.bars.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex items-end gap-0.5 justify-center" style={{ height: "96px" }}>
                  <div
                    className="w-[45%] bg-teal-200 rounded-t-md transition-all duration-500 cursor-pointer relative"
                    style={{ height: `${d.prev}%` }}
                    onMouseEnter={() => setTooltip({ i, which: "prev" })}
                    onMouseLeave={() => setTooltip(null)}
                  >
                    {tooltip?.i === i && tooltip.which === "prev" && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] font-semibold px-2 py-1 rounded-lg whitespace-nowrap z-10 shadow-lg">
                        Last: {d.prevVal}
                      </div>
                    )}
                  </div>
                  <div
                    className="w-[45%] bg-teal-600 rounded-t-md transition-all duration-500 cursor-pointer relative"
                    style={{ height: `${d.cur}%` }}
                    onMouseEnter={() => setTooltip({ i, which: "cur" })}
                    onMouseLeave={() => setTooltip(null)}
                  >
                    {tooltip?.i === i && tooltip.which === "cur" && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-teal-700 text-white text-[10px] font-semibold px-2 py-1 rounded-lg whitespace-nowrap z-10 shadow-lg">
                        Now: {d.curVal}
                      </div>
                    )}
                  </div>
                </div>
                <span className="text-[10px] text-gray-400">{d.label}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-3">
            <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-3 rounded-sm bg-teal-600 inline-block" />Current</span>
            <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-3 rounded-sm bg-teal-200 inline-block" />Previous</span>
            <span className="ml-auto text-[10px] text-gray-400">Hover bars for values</span>
          </div>
        </div>

        {/* Fee collection donut */}
        <div className="bg-white rounded-2xl shadow-sm border border-teal-50 p-5 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-sm font-bold text-gray-800 mb-3">Fee Collection</h3>
          <div className="flex justify-center mb-3 relative">
            <svg viewBox="0 0 36 36" className="w-32 h-32 -rotate-90">
              {arcs.map((arc, i) => (
                <circle
                  key={i}
                  cx="18" cy="18" r="15.9"
                  fill="none"
                  stroke={arc.color}
                  strokeWidth="3.8"
                  strokeDasharray={`${arc.dash} ${circ - arc.dash}`}
                  strokeDashoffset={-arc.offset}
                  className="transition-all duration-500"
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-base font-extrabold text-gray-900 leading-none">$112K</span>
              <span className="text-[9px] text-gray-400 font-medium">This Month</span>
            </div>
          </div>
          <ul className="space-y-2">
            {feeCategories.map((item, i) => (
              <li key={i} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-gray-600">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                  {item.label}
                </span>
                <div className="text-right">
                  <span className="font-bold text-gray-800">{item.pct}%</span>
                  <span className="text-gray-400 ml-1">({item.amount})</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Top performing classes */}
        <div className="bg-white rounded-2xl shadow-sm border border-teal-50 p-5 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-sm font-bold text-gray-800 mb-4">Top Performing Classes</h3>
          <div className="space-y-3">
            {classes.map((cls, i) => (
              <div key={i} className="flex items-center gap-3 hover:bg-teal-50 rounded-xl px-2 py-1.5 -mx-2 transition-colors duration-150">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold flex-shrink-0 ${
                  i === 0 ? "bg-yellow-100 text-yellow-600" :
                  i === 1 ? "bg-gray-100 text-gray-500" :
                  i === 2 ? "bg-orange-100 text-orange-500" :
                  "bg-white border border-gray-100 text-gray-400"
                }`}>
                  {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : i + 1}
                </div>
                <span className="text-xl flex-shrink-0">{cls.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-semibold text-gray-700">{cls.name}</span>
                    <span className="text-xs font-bold text-teal-700 ml-2 flex-shrink-0">{cls.students} students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-teal-50 rounded-full h-1.5">
                      <div
                        className="bg-gradient-to-r from-teal-400 to-teal-600 h-1.5 rounded-full transition-all duration-700"
                        style={{ width: `${cls.avgScore}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-gray-400 flex-shrink-0">Avg: {cls.avgScore}%</span>
                    <span className="text-[10px] text-cyan-600 flex-shrink-0">Att: {cls.attendance}%</span>
                    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full flex-shrink-0 ${cls.statusColor}`}>{cls.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Attendance heatmap */}
        <div className="bg-white rounded-2xl shadow-sm border border-teal-50 p-5 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-gray-800">Attendance Heatmap</h3>
            <span className="text-[10px] text-gray-400">Grade × Day (%)</span>
          </div>
          <div className="grid gap-1.5" style={{ gridTemplateColumns: "44px repeat(6, 1fr)" }}>
            <div />
            {heatDays.map((d) => (
              <div key={d} className="text-center text-[10px] font-semibold text-gray-400">{d}</div>
            ))}
            {grades.map((grade, ri) => (
              <>
                <div key={`label-${ri}`} className="text-[10px] text-gray-500 flex items-center font-medium">{grade}</div>
                {heatData[ri].map((v, ci) => (
                  <div
                    key={`${ri}-${ci}`}
                    className="aspect-square rounded-md cursor-default transition-transform duration-150 hover:scale-110 relative group/cell"
                    style={{ backgroundColor: `rgba(13,148,136,${v / 100})` }}
                  >
                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[9px] font-semibold px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover/cell:opacity-100 transition-opacity z-10 pointer-events-none">
                      {v}% present
                    </div>
                  </div>
                ))}
              </>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-3 justify-end">
            <span className="text-[10px] text-gray-400">Low</span>
            <div className="flex gap-0.5">
              {[0.15, 0.3, 0.5, 0.7, 0.9].map((o, i) => (
                <div key={i} className="w-4 h-3 rounded-sm" style={{ backgroundColor: `rgba(13,148,136,${o})` }} />
              ))}
            </div>
            <span className="text-[10px] text-gray-400">High</span>
          </div>
        </div>
      </div>

      {/* Subject performance */}
      <div className="bg-white rounded-2xl shadow-sm border border-teal-50 p-5 hover:shadow-md transition-shadow duration-200">
        <h3 className="text-sm font-bold text-gray-800 mb-4">Subject Performance</h3>
        <div className="space-y-3">
          {subjects.map((sub, i) => (
            <div key={i} className="flex items-center gap-3 hover:bg-teal-50 rounded-xl px-2 py-1.5 -mx-2 transition-colors duration-150">
              <span className="text-xl flex-shrink-0">{sub.icon}</span>
              <span className="text-xs font-semibold text-gray-700 w-24 flex-shrink-0">{sub.name}</span>
              <div className="flex-1 bg-teal-50 rounded-full h-4 relative overflow-hidden">
                <div
                  className={`${sub.color} h-4 rounded-full flex items-center justify-end pr-2 transition-all duration-700`}
                  style={{ width: `${sub.pct}%` }}
                >
                  <span className="text-[10px] font-bold text-white">{sub.avgScore}%</span>
                </div>
              </div>
              <div className="text-right flex-shrink-0 w-20">
                <p className="text-xs font-bold text-teal-700">Pass: {sub.passRate}%</p>
                <p className="text-[10px] text-gray-400">Avg score</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between">
          <span className="text-xs text-gray-500">Overall school average</span>
          <span className="text-xs font-bold text-teal-700">78.4% — ↑ +3.2% vs last term</span>
        </div>
      </div>
    </section>
  );
}

function HrAnalytics() {
  const [filter, setFilter] = useState<FilterKey>("Week");
  const [tooltip, setTooltip] = useState<{ i: number; which: "cur" | "prev" } | null>(null);
  const data = hrData[filter];

  // Department payroll breakdown donut
  const deptPayroll = [
    { label: "Engineering", pct: 35, amount: "$49,840", color: "#16a34a" },
    { label: "Sales",       pct: 25, amount: "$35,600", color: "#22c55e" },
    { label: "Operations",  pct: 20, amount: "$28,480", color: "#4ade80" },
    { label: "HR & Admin",  pct: 12, amount: "$17,088", color: "#86efac" },
    { label: "Finance",     pct: 8,  amount: "$11,392", color: "#bbf7d0" },
  ];
  const circ = 99.9;
  let offset = 0;
  const arcs = deptPayroll.map((item) => {
    const dash = (item.pct / 100) * circ;
    const arc = { ...item, dash, offset };
    offset += dash;
    return arc;
  });

  // Top departments by attendance
  const departments = [
    { name: "Engineering", icon: "💻", headcount: 58, attendance: 96, overtime: "142h", status: "Excellent", statusColor: "bg-green-100 text-green-700" },
    { name: "Sales",       icon: "📈", headcount: 42, attendance: 93, overtime: "98h",  status: "Good",      statusColor: "bg-green-100 text-green-700" },
    { name: "Operations",  icon: "⚙️", headcount: 65, attendance: 91, overtime: "210h", status: "Good",      statusColor: "bg-green-100 text-green-700" },
    { name: "HR & Admin",  icon: "🗂️", headcount: 28, attendance: 88, overtime: "45h",  status: "Fair",      statusColor: "bg-yellow-100 text-yellow-700" },
    { name: "Finance",     icon: "💼", headcount: 22, attendance: 85, overtime: "62h",  status: "Fair",      statusColor: "bg-yellow-100 text-yellow-700" },
  ];

  // Leave type breakdown
  const leaveTypes = [
    { type: "Annual Leave",  days: 142, color: "bg-green-400",  pct: 100 },
    { type: "Sick Leave",    days: 68,  color: "bg-red-400",    pct: 48 },
    { type: "Maternity",     days: 45,  color: "bg-purple-400", pct: 32 },
    { type: "Unpaid Leave",  days: 18,  color: "bg-gray-400",   pct: 13 },
    { type: "Study Leave",   days: 12,  color: "bg-blue-400",   pct: 8 },
  ];

  // Attendance heatmap (dept × day)
  const heatDepts = ["Eng", "Sales", "Ops", "HR", "Fin"];
  const heatDays  = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const heatData  = [
    [96, 94, 92, 95, 90, 45],
    [93, 91, 89, 94, 88, 30],
    [91, 90, 88, 92, 86, 55],
    [88, 87, 85, 89, 84, 20],
    [85, 84, 82, 86, 80, 15],
  ];

  return (
    <section className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="w-1 h-6 bg-green-600 rounded-full" />
        <h2 className="text-xl font-bold text-gray-900">Analytics Dashboard</h2>
        <div className="ml-auto flex items-center gap-1 bg-white border border-gray-100 shadow-sm rounded-xl p-1">
          {(["Week", "Month", "Year"] as FilterKey[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200 ${
                filter === f
                  ? "bg-green-600 text-white shadow-sm"
                  : "text-gray-500 hover:text-green-600"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {data.kpis.map((kpi, i) => (
          <div key={`${filter}-${i}`} className="group bg-white rounded-2xl shadow-sm border border-green-50 p-5 flex flex-col gap-2 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-default">
            <div className="flex items-center justify-between">
              <span className="text-2xl">{kpi.icon}</span>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-0.5 ${kpi.up ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
                {kpi.up ? "↑" : "↓"} {kpi.change}
              </span>
            </div>
            <p className="text-2xl font-extrabold text-gray-900 tabular-nums">{kpi.display}</p>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-700">{kpi.label}</p>
                <p className="text-[10px] text-gray-400">{kpi.vsLabel}</p>
              </div>
              <Sparkline data={kpi.spark} up={kpi.up} />
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Attendance bar chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-green-50 p-5 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-gray-800">Attendance Overview</h3>
            <span className="text-xs text-green-600 font-semibold">{data.barLabel}</span>
          </div>
          <div className="relative flex items-end gap-2" style={{ height: "120px" }}>
            {data.bars.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex items-end gap-0.5 justify-center" style={{ height: "96px" }}>
                  <div
                    className="w-[45%] bg-green-200 rounded-t-md transition-all duration-500 cursor-pointer relative"
                    style={{ height: `${d.prev}%` }}
                    onMouseEnter={() => setTooltip({ i, which: "prev" })}
                    onMouseLeave={() => setTooltip(null)}
                  >
                    {tooltip?.i === i && tooltip.which === "prev" && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] font-semibold px-2 py-1 rounded-lg whitespace-nowrap z-10 shadow-lg">
                        Last: {d.prevVal}
                      </div>
                    )}
                  </div>
                  <div
                    className="w-[45%] bg-green-600 rounded-t-md transition-all duration-500 cursor-pointer relative"
                    style={{ height: `${d.cur}%` }}
                    onMouseEnter={() => setTooltip({ i, which: "cur" })}
                    onMouseLeave={() => setTooltip(null)}
                  >
                    {tooltip?.i === i && tooltip.which === "cur" && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-green-700 text-white text-[10px] font-semibold px-2 py-1 rounded-lg whitespace-nowrap z-10 shadow-lg">
                        Now: {d.curVal}
                      </div>
                    )}
                  </div>
                </div>
                <span className="text-[10px] text-gray-400">{d.label}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-3">
            <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-3 rounded-sm bg-green-600 inline-block" />Current</span>
            <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-3 rounded-sm bg-green-200 inline-block" />Previous</span>
            <span className="ml-auto text-[10px] text-gray-400">Hover bars for values</span>
          </div>
        </div>

        {/* Payroll by dept donut */}
        <div className="bg-white rounded-2xl shadow-sm border border-green-50 p-5 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-sm font-bold text-gray-800 mb-3">Payroll by Department</h3>
          <div className="flex justify-center mb-3 relative">
            <svg viewBox="0 0 36 36" className="w-32 h-32 -rotate-90">
              {arcs.map((arc, i) => (
                <circle
                  key={i}
                  cx="18" cy="18" r="15.9"
                  fill="none"
                  stroke={arc.color}
                  strokeWidth="3.8"
                  strokeDasharray={`${arc.dash} ${circ - arc.dash}`}
                  strokeDashoffset={-arc.offset}
                  className="transition-all duration-500"
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-base font-extrabold text-gray-900 leading-none">$142K</span>
              <span className="text-[9px] text-gray-400 font-medium">This Month</span>
            </div>
          </div>
          <ul className="space-y-2">
            {deptPayroll.map((item, i) => (
              <li key={i} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-gray-600">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                  {item.label}
                </span>
                <div className="text-right">
                  <span className="font-bold text-gray-800">{item.pct}%</span>
                  <span className="text-gray-400 ml-1">({item.amount})</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Department attendance tracker */}
        <div className="bg-white rounded-2xl shadow-sm border border-green-50 p-5 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-sm font-bold text-gray-800 mb-4">Department Overview</h3>
          <div className="space-y-3">
            {departments.map((dept, i) => (
              <div key={i} className="flex items-center gap-3 hover:bg-green-50 rounded-xl px-2 py-1.5 -mx-2 transition-colors duration-150">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold flex-shrink-0 ${
                  i === 0 ? "bg-yellow-100 text-yellow-600" :
                  i === 1 ? "bg-gray-100 text-gray-500" :
                  i === 2 ? "bg-orange-100 text-orange-500" :
                  "bg-white border border-gray-100 text-gray-400"
                }`}>
                  {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : i + 1}
                </div>
                <span className="text-xl flex-shrink-0">{dept.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-semibold text-gray-700 truncate">{dept.name}</span>
                    <span className="text-xs font-bold text-green-700 ml-2 flex-shrink-0">{dept.headcount} staff</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-green-50 rounded-full h-1.5">
                      <div
                        className="bg-gradient-to-r from-green-400 to-green-600 h-1.5 rounded-full transition-all duration-700"
                        style={{ width: `${dept.attendance}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-gray-400 flex-shrink-0">{dept.attendance}%</span>
                    <span className="text-[10px] text-purple-500 flex-shrink-0">OT: {dept.overtime}</span>
                    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full flex-shrink-0 ${dept.statusColor}`}>{dept.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Attendance heatmap */}
        <div className="bg-white rounded-2xl shadow-sm border border-green-50 p-5 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-gray-800">Attendance Heatmap</h3>
            <span className="text-[10px] text-gray-400">Dept × Day (%)</span>
          </div>
          <div className="grid gap-1.5" style={{ gridTemplateColumns: "40px repeat(6, 1fr)" }}>
            <div />
            {heatDays.map((d) => (
              <div key={d} className="text-center text-[10px] font-semibold text-gray-400">{d}</div>
            ))}
            {heatDepts.map((dept, ri) => (
              <>
                <div key={`label-${ri}`} className="text-[10px] text-gray-500 flex items-center font-medium">{dept}</div>
                {heatData[ri].map((v, ci) => (
                  <div
                    key={`${ri}-${ci}`}
                    className="aspect-square rounded-md cursor-default transition-transform duration-150 hover:scale-110 relative group/cell"
                    style={{ backgroundColor: `rgba(22,163,74,${v / 100})` }}
                  >
                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[9px] font-semibold px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover/cell:opacity-100 transition-opacity z-10 pointer-events-none">
                      {v}% present
                    </div>
                  </div>
                ))}
              </>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-3 justify-end">
            <span className="text-[10px] text-gray-400">Low</span>
            <div className="flex gap-0.5">
              {[0.15, 0.3, 0.5, 0.7, 0.9].map((o, i) => (
                <div key={i} className="w-4 h-3 rounded-sm" style={{ backgroundColor: `rgba(22,163,74,${o})` }} />
              ))}
            </div>
            <span className="text-[10px] text-gray-400">High</span>
          </div>
        </div>
      </div>

      {/* Leave breakdown + payroll summary row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Leave type breakdown */}
        <div className="bg-white rounded-2xl shadow-sm border border-green-50 p-5 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-sm font-bold text-gray-800 mb-4">Leave Breakdown (This Month)</h3>
          <div className="space-y-3">
            {leaveTypes.map((leave, i) => (
              <div key={i} className="flex items-center gap-3 hover:bg-green-50 rounded-xl px-2 py-1.5 -mx-2 transition-colors duration-150">
                <span className="text-xs font-bold text-gray-400 w-4 flex-shrink-0">{i + 1}</span>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-semibold text-gray-700">{leave.type}</span>
                    <span className="text-xs font-bold text-gray-600">{leave.days} days</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div className={`${leave.color} h-1.5 rounded-full transition-all duration-700`} style={{ width: `${leave.pct}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payroll summary table */}
        <div className="bg-white rounded-2xl shadow-sm border border-green-50 p-5 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-sm font-bold text-gray-800 mb-4">Payroll Summary</h3>
          <div className="space-y-2">
            {[
              { label: "Base Salaries",    amount: "$118,400", pct: 83, color: "bg-green-500" },
              { label: "Overtime Pay",     amount: "$12,800",  pct: 9,  color: "bg-green-400" },
              { label: "Bonuses",          amount: "$7,200",   pct: 5,  color: "bg-emerald-400" },
              { label: "Deductions (Tax)", amount: "-$18,600", pct: 13, color: "bg-red-400" },
              { label: "Net Payroll",      amount: "$142,400", pct: 100,color: "bg-green-600" },
            ].map((row, i) => (
              <div key={i} className={`flex items-center justify-between px-3 py-2 rounded-xl ${i === 4 ? "bg-green-50 border border-green-100" : "hover:bg-gray-50"} transition-colors`}>
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${row.color}`} />
                  <span className={`text-xs ${i === 4 ? "font-bold text-green-800" : "text-gray-600"}`}>{row.label}</span>
                </div>
                <span className={`text-xs font-bold ${i === 4 ? "text-green-700" : row.amount.startsWith("-") ? "text-red-600" : "text-gray-800"}`}>
                  {row.amount}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between">
            <span className="text-xs text-gray-500">Payroll accuracy</span>
            <span className="text-xs font-bold text-green-700">✓ 100% — Zero errors</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function CrmAnalytics() {
  const [filter, setFilter] = useState<FilterKey>("Week");
  const [tooltip, setTooltip] = useState<{ i: number; which: "cur" | "prev" } | null>(null);
  const data = crmData[filter];

  // Pipeline stages
  const pipeline = [
    { stage: "Prospecting",    icon: "🔍", deals: 24, value: "$96,000",  pct: 100, color: "bg-blue-200",   textColor: "text-blue-700" },
    { stage: "Qualified",      icon: "✅", deals: 18, value: "$81,000",  pct: 75,  color: "bg-blue-400",   textColor: "text-blue-800" },
    { stage: "Proposal Sent",  icon: "📄", deals: 12, value: "$61,500",  pct: 50,  color: "bg-indigo-400", textColor: "text-indigo-800" },
    { stage: "Negotiation",    icon: "🤝", deals: 7,  value: "$38,200",  pct: 29,  color: "bg-violet-500", textColor: "text-violet-800" },
    { stage: "Closed Won",     icon: "🏆", deals: 9,  value: "$61,500",  pct: 38,  color: "bg-green-500",  textColor: "text-green-800" },
  ];

  // Deal source breakdown donut
  const sources = [
    { label: "Inbound",   pct: 42, count: "78 deals", color: "#2563eb" },
    { label: "Referral",  pct: 28, count: "52 deals", color: "#6366f1" },
    { label: "Outbound",  pct: 18, count: "33 deals", color: "#818cf8" },
    { label: "Events",    pct: 12, count: "22 deals", color: "#c7d2fe" },
  ];
  const circ = 99.9;
  let offset = 0;
  const arcs = sources.map((item) => {
    const dash = (item.pct / 100) * circ;
    const arc = { ...item, dash, offset };
    offset += dash;
    return arc;
  });

  // Top reps
  const reps = [
    { name: "Sarah Chen",    avatar: "SC", deals: 14, revenue: "$94,200", rate: "82%", trend: true },
    { name: "Marcus Webb",   avatar: "MW", deals: 11, revenue: "$71,500", rate: "73%", trend: true },
    { name: "Priya Nair",    avatar: "PN", deals: 9,  revenue: "$58,400", rate: "69%", trend: false },
    { name: "James Okafor",  avatar: "JO", deals: 8,  revenue: "$52,100", rate: "65%", trend: true },
    { name: "Lena Müller",   avatar: "LM", deals: 6,  revenue: "$38,800", rate: "58%", trend: false },
  ];

  // Activity heatmap (activity type × day)
  const activityTypes = ["Calls", "Emails", "Meetings", "Follow-ups"];
  const heatDays = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const activityHeat = [
    [70, 85, 60, 90, 80],
    [55, 65, 75, 70, 60],
    [40, 50, 85, 55, 45],
    [60, 70, 65, 80, 75],
  ];

  return (
    <section className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="w-1 h-6 bg-blue-600 rounded-full" />
        <h2 className="text-xl font-bold text-gray-900">Analytics Dashboard</h2>
        <div className="ml-auto flex items-center gap-1 bg-white border border-gray-100 shadow-sm rounded-xl p-1">
          {(["Week", "Month", "Year"] as FilterKey[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200 ${
                filter === f
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-gray-500 hover:text-blue-600"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {data.kpis.map((kpi, i) => (
          <div key={`${filter}-${i}`} className="group bg-white rounded-2xl shadow-sm border border-blue-50 p-5 flex flex-col gap-2 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-default">
            <div className="flex items-center justify-between">
              <span className="text-2xl">{kpi.icon}</span>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-0.5 ${kpi.up ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
                {kpi.up ? "↑" : "↓"} {kpi.change}
              </span>
            </div>
            <p className="text-2xl font-extrabold text-gray-900 tabular-nums">{kpi.display}</p>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-700">{kpi.label}</p>
                <p className="text-[10px] text-gray-400">{kpi.vsLabel}</p>
              </div>
              <Sparkline data={kpi.spark} up={kpi.up} />
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Lead volume bar chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-blue-50 p-5 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-gray-800">Lead Volume</h3>
            <span className="text-xs text-blue-600 font-semibold">{data.barLabel}</span>
          </div>
          <div className="relative flex items-end gap-2" style={{ height: "120px" }}>
            {data.bars.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex items-end gap-0.5 justify-center" style={{ height: "96px" }}>
                  <div
                    className="w-[45%] bg-blue-200 rounded-t-md transition-all duration-500 cursor-pointer relative"
                    style={{ height: `${d.prev}%` }}
                    onMouseEnter={() => setTooltip({ i, which: "prev" })}
                    onMouseLeave={() => setTooltip(null)}
                  >
                    {tooltip?.i === i && tooltip.which === "prev" && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] font-semibold px-2 py-1 rounded-lg whitespace-nowrap z-10 shadow-lg">
                        Last: {d.prevVal}
                      </div>
                    )}
                  </div>
                  <div
                    className="w-[45%] bg-blue-600 rounded-t-md transition-all duration-500 cursor-pointer relative"
                    style={{ height: `${d.cur}%` }}
                    onMouseEnter={() => setTooltip({ i, which: "cur" })}
                    onMouseLeave={() => setTooltip(null)}
                  >
                    {tooltip?.i === i && tooltip.which === "cur" && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-blue-700 text-white text-[10px] font-semibold px-2 py-1 rounded-lg whitespace-nowrap z-10 shadow-lg">
                        Now: {d.curVal}
                      </div>
                    )}
                  </div>
                </div>
                <span className="text-[10px] text-gray-400">{d.label}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-3">
            <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-3 rounded-sm bg-blue-600 inline-block" />Current</span>
            <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-3 rounded-sm bg-blue-200 inline-block" />Previous</span>
            <span className="ml-auto text-[10px] text-gray-400">Hover bars for values</span>
          </div>
        </div>

        {/* Deal source donut */}
        <div className="bg-white rounded-2xl shadow-sm border border-blue-50 p-5 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-sm font-bold text-gray-800 mb-3">Deal Sources</h3>
          <div className="flex justify-center mb-3 relative">
            <svg viewBox="0 0 36 36" className="w-32 h-32 -rotate-90">
              {arcs.map((arc, i) => (
                <circle
                  key={i}
                  cx="18" cy="18" r="15.9"
                  fill="none"
                  stroke={arc.color}
                  strokeWidth="3.8"
                  strokeDasharray={`${arc.dash} ${circ - arc.dash}`}
                  strokeDashoffset={-arc.offset}
                  className="transition-all duration-500"
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-lg font-extrabold text-gray-900 leading-none">185</span>
              <span className="text-[9px] text-gray-400 font-medium">Total Deals</span>
            </div>
          </div>
          <ul className="space-y-2.5">
            {sources.map((item, i) => (
              <li key={i} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-gray-600">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                  {item.label}
                </span>
                <div className="text-right">
                  <span className="font-bold text-gray-800">{item.pct}%</span>
                  <span className="text-gray-400 ml-1">({item.count})</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Top sales reps */}
        <div className="bg-white rounded-2xl shadow-sm border border-blue-50 p-5 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-sm font-bold text-gray-800 mb-4">Top Sales Reps</h3>
          <div className="space-y-3">
            {reps.map((rep, i) => (
              <div key={i} className="flex items-center gap-3 hover:bg-blue-50 rounded-xl px-2 py-1.5 -mx-2 transition-colors duration-150">
                {/* Rank badge */}
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold flex-shrink-0 ${
                  i === 0 ? "bg-yellow-100 text-yellow-600" :
                  i === 1 ? "bg-gray-100 text-gray-500" :
                  i === 2 ? "bg-orange-100 text-orange-500" :
                  "bg-white border border-gray-100 text-gray-400"
                }`}>
                  {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : i + 1}
                </div>
                {/* Avatar */}
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold flex-shrink-0">
                  {rep.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-semibold text-gray-700 truncate">{rep.name}</span>
                    <span className="text-xs font-bold text-blue-600 ml-2 flex-shrink-0">{rep.revenue}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-blue-50 rounded-full h-1.5">
                      <div
                        className="bg-gradient-to-r from-blue-400 to-blue-600 h-1.5 rounded-full transition-all duration-700"
                        style={{ width: rep.rate }}
                      />
                    </div>
                    <span className="text-[10px] text-gray-400 flex-shrink-0">{rep.deals} deals</span>
                    <span className={`text-[10px] font-semibold flex-shrink-0 ${rep.trend ? "text-green-600" : "text-red-500"}`}>
                      {rep.trend ? "↑" : "↓"} {rep.rate}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity heatmap */}
        <div className="bg-white rounded-2xl shadow-sm border border-blue-50 p-5 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-gray-800">Activity Heatmap</h3>
            <span className="text-[10px] text-gray-400">Activity Type × Day</span>
          </div>
          <div className="grid gap-1.5" style={{ gridTemplateColumns: "72px repeat(5, 1fr)" }}>
            <div />
            {heatDays.map((d) => (
              <div key={d} className="text-center text-[10px] font-semibold text-gray-400">{d}</div>
            ))}
            {activityTypes.map((type, ri) => (
              <>
                <div key={`label-${ri}`} className="text-[10px] text-gray-500 flex items-center font-medium pr-1">{type}</div>
                {activityHeat[ri].map((v, ci) => (
                  <div
                    key={`${ri}-${ci}`}
                    className="aspect-square rounded-md cursor-default transition-transform duration-150 hover:scale-110 relative group/cell"
                    style={{ backgroundColor: `rgba(37,99,235,${v / 100})` }}
                  >
                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[9px] font-semibold px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover/cell:opacity-100 transition-opacity z-10 pointer-events-none">
                      {v}% active
                    </div>
                  </div>
                ))}
              </>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-3 justify-end">
            <span className="text-[10px] text-gray-400">Low</span>
            <div className="flex gap-0.5">
              {[0.1, 0.25, 0.45, 0.65, 0.85].map((o, i) => (
                <div key={i} className="w-4 h-3 rounded-sm" style={{ backgroundColor: `rgba(37,99,235,${o})` }} />
              ))}
            </div>
            <span className="text-[10px] text-gray-400">High</span>
          </div>
        </div>
      </div>

      {/* Sales pipeline funnel */}
      <div className="bg-white rounded-2xl shadow-sm border border-blue-50 p-5 hover:shadow-md transition-shadow duration-200">
        <h3 className="text-sm font-bold text-gray-800 mb-4">Sales Pipeline Funnel</h3>
        <div className="space-y-2.5">
          {pipeline.map((stage, i) => (
            <div key={i} className="flex items-center gap-3 hover:bg-blue-50 rounded-xl px-2 py-1.5 -mx-2 transition-colors duration-150">
              <span className="text-lg flex-shrink-0">{stage.icon}</span>
              <span className="text-xs font-semibold text-gray-700 w-28 flex-shrink-0">{stage.stage}</span>
              <div className="flex-1 bg-blue-50 rounded-full h-5 relative overflow-hidden">
                <div
                  className={`${stage.color} h-5 rounded-full flex items-center justify-end pr-2 transition-all duration-700`}
                  style={{ width: `${stage.pct}%` }}
                >
                  <span className="text-[10px] font-bold text-white">{stage.deals} deals</span>
                </div>
              </div>
              <span className="text-xs font-bold text-blue-700 w-16 text-right flex-shrink-0">{stage.value}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-50">
          <span className="text-xs text-gray-500">Pipeline conversion:</span>
          <span className="text-xs font-bold text-blue-700">Prospecting → Closed Won = 37.5%</span>
          <span className="ml-auto text-xs font-bold text-green-600">↑ +4.2% vs last period</span>
        </div>
      </div>
    </section>
  );
}

function ConstructionAnalytics() {
  const [filter, setFilter] = useState<FilterKey>("Week");
  const [tooltip, setTooltip] = useState<{ i: number; which: "cur" | "prev" } | null>(null);
  const data = constructionData[filter];

  const projects = [
    { name: "Tower Block A",    icon: "🏢", progress: 72, budget: "$2.4M", status: "On Track",   statusColor: "bg-green-100 text-green-700" },
    { name: "Bridge Renovation",icon: "🌉", progress: 45, budget: "$1.8M", status: "At Risk",    statusColor: "bg-yellow-100 text-yellow-700" },
    { name: "Mall Extension",   icon: "🏬", progress: 90, budget: "$3.1M", status: "On Track",   statusColor: "bg-green-100 text-green-700" },
    { name: "Highway Overpass", icon: "🛣️", progress: 28, budget: "$5.2M", status: "Delayed",    statusColor: "bg-red-100 text-red-600" },
    { name: "Office Complex",   icon: "🏛️", progress: 61, budget: "$1.2M", status: "On Track",   statusColor: "bg-green-100 text-green-700" },
  ];

  const budgetBreakdown = [
    { label: "Labour",    pct: 38, count: "$912K",  color: "#ca8a04" },
    { label: "Materials", pct: 32, count: "$768K",  color: "#d97706" },
    { label: "Equipment", pct: 18, count: "$432K",  color: "#f59e0b" },
    { label: "Overhead",  pct: 12, count: "$288K",  color: "#fcd34d" },
  ];
  const circ = 99.9;
  let offset = 0;
  const arcs = budgetBreakdown.map((item) => {
    const dash = (item.pct / 100) * circ;
    const arc = { ...item, dash, offset };
    offset += dash;
    return arc;
  });

  // Gantt-style timeline rows
  const gantt = [
    { name: "Tower Block A",     start: 0,  width: 72, color: "bg-yellow-500" },
    { name: "Bridge Renovation", start: 10, width: 45, color: "bg-orange-400" },
    { name: "Mall Extension",    start: 5,  width: 90, color: "bg-green-500" },
    { name: "Highway Overpass",  start: 20, width: 28, color: "bg-red-400" },
    { name: "Office Complex",    start: 15, width: 61, color: "bg-blue-400" },
  ];

  // Resource utilisation heatmap (teams × days)
  const teams = ["Civil", "Electrical", "Plumbing", "Safety", "Mgmt"];
  const heatDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const heatData = [
    [80, 90, 75, 85, 95, 40],
    [60, 70, 80, 65, 75, 30],
    [50, 55, 60, 70, 65, 20],
    [30, 35, 40, 45, 50, 15],
    [70, 75, 80, 85, 90, 35],
  ];

  return (
    <section className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="w-1 h-6 bg-yellow-600 rounded-full" />
        <h2 className="text-xl font-bold text-gray-900">Analytics Dashboard</h2>
        <div className="ml-auto flex items-center gap-1 bg-white border border-gray-100 shadow-sm rounded-xl p-1">
          {(["Week", "Month", "Year"] as FilterKey[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200 ${
                filter === f
                  ? "bg-yellow-600 text-white shadow-sm"
                  : "text-gray-500 hover:text-yellow-600"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {data.kpis.map((kpi, i) => (
          <div key={`${filter}-${i}`} className="group bg-white rounded-2xl shadow-sm border border-yellow-50 p-5 flex flex-col gap-2 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-default">
            <div className="flex items-center justify-between">
              <span className="text-2xl">{kpi.icon}</span>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-0.5 ${kpi.up ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
                {kpi.up ? "↑" : "↓"} {kpi.change}
              </span>
            </div>
            <p className="text-2xl font-extrabold text-gray-900 tabular-nums">{kpi.display}</p>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-700">{kpi.label}</p>
                <p className="text-[10px] text-gray-400">{kpi.vsLabel}</p>
              </div>
              <Sparkline data={kpi.spark} up={kpi.up} />
            </div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Task completion bar chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-yellow-50 p-5 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-gray-800">Task Completion</h3>
            <span className="text-xs text-yellow-600 font-semibold">{data.barLabel}</span>
          </div>
          <div className="relative flex items-end gap-2" style={{ height: "120px" }}>
            {data.bars.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex items-end gap-0.5 justify-center" style={{ height: "96px" }}>
                  <div
                    className="w-[45%] bg-yellow-200 rounded-t-md transition-all duration-500 cursor-pointer relative"
                    style={{ height: `${d.prev}%` }}
                    onMouseEnter={() => setTooltip({ i, which: "prev" })}
                    onMouseLeave={() => setTooltip(null)}
                  >
                    {tooltip?.i === i && tooltip.which === "prev" && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] font-semibold px-2 py-1 rounded-lg whitespace-nowrap z-10 shadow-lg">
                        Last: {d.prevVal}
                      </div>
                    )}
                  </div>
                  <div
                    className="w-[45%] bg-yellow-600 rounded-t-md transition-all duration-500 cursor-pointer relative"
                    style={{ height: `${d.cur}%` }}
                    onMouseEnter={() => setTooltip({ i, which: "cur" })}
                    onMouseLeave={() => setTooltip(null)}
                  >
                    {tooltip?.i === i && tooltip.which === "cur" && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-yellow-700 text-white text-[10px] font-semibold px-2 py-1 rounded-lg whitespace-nowrap z-10 shadow-lg">
                        Now: {d.curVal}
                      </div>
                    )}
                  </div>
                </div>
                <span className="text-[10px] text-gray-400">{d.label}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-3">
            <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-3 rounded-sm bg-yellow-600 inline-block" />Current</span>
            <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-3 rounded-sm bg-yellow-200 inline-block" />Previous</span>
            <span className="ml-auto text-[10px] text-gray-400">Hover bars for values</span>
          </div>
        </div>

        {/* Budget breakdown donut */}
        <div className="bg-white rounded-2xl shadow-sm border border-yellow-50 p-5 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-sm font-bold text-gray-800 mb-3">Budget Breakdown</h3>
          <div className="flex justify-center mb-3 relative">
            <svg viewBox="0 0 36 36" className="w-32 h-32 -rotate-90">
              {arcs.map((arc, i) => (
                <circle
                  key={i}
                  cx="18" cy="18" r="15.9"
                  fill="none"
                  stroke={arc.color}
                  strokeWidth="3.8"
                  strokeDasharray={`${arc.dash} ${circ - arc.dash}`}
                  strokeDashoffset={-arc.offset}
                  className="transition-all duration-500"
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-lg font-extrabold text-gray-900 leading-none">$2.4M</span>
              <span className="text-[9px] text-gray-400 font-medium">Total Budget</span>
            </div>
          </div>
          <ul className="space-y-2.5">
            {budgetBreakdown.map((item, i) => (
              <li key={i} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-gray-600">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                  {item.label}
                </span>
                <div className="text-right">
                  <span className="font-bold text-gray-800">{item.pct}%</span>
                  <span className="text-gray-400 ml-1">({item.count})</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Project progress tracker */}
        <div className="bg-white rounded-2xl shadow-sm border border-yellow-50 p-5 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-sm font-bold text-gray-800 mb-4">Project Progress</h3>
          <div className="space-y-3">
            {projects.map((p, i) => (
              <div key={i} className="flex items-center gap-3 hover:bg-yellow-50 rounded-xl px-2 py-1.5 -mx-2 transition-colors duration-150">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold flex-shrink-0 ${
                  i === 0 ? "bg-yellow-100 text-yellow-600" :
                  i === 1 ? "bg-gray-100 text-gray-500" :
                  i === 2 ? "bg-orange-100 text-orange-500" :
                  "bg-white border border-gray-100 text-gray-400"
                }`}>
                  {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : i + 1}
                </div>
                <span className="text-xl flex-shrink-0">{p.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-semibold text-gray-700 truncate">{p.name}</span>
                    <span className="text-xs font-bold text-yellow-700 ml-2 flex-shrink-0">{p.budget}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-yellow-50 rounded-full h-1.5">
                      <div
                        className="bg-gradient-to-r from-yellow-400 to-yellow-600 h-1.5 rounded-full transition-all duration-700"
                        style={{ width: `${p.progress}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-gray-400 flex-shrink-0 w-8 text-right">{p.progress}%</span>
                    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full flex-shrink-0 ${p.statusColor}`}>{p.status}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resource utilisation heatmap */}
        <div className="bg-white rounded-2xl shadow-sm border border-yellow-50 p-5 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-gray-800">Resource Utilisation</h3>
            <span className="text-[10px] text-gray-400">Teams × Days</span>
          </div>
          <div className="grid gap-1" style={{ gridTemplateColumns: "64px repeat(6, 1fr)" }}>
            {/* Day headers */}
            <div />
            {heatDays.map((d) => (
              <div key={d} className="text-center text-[10px] font-semibold text-gray-400">{d}</div>
            ))}
            {/* Rows */}
            {teams.map((team, ri) => (
              <>
                <div key={`label-${ri}`} className="text-[10px] text-gray-500 flex items-center font-medium pr-1">{team}</div>
                {heatData[ri].map((v, ci) => (
                  <div
                    key={`${ri}-${ci}`}
                    className="aspect-square rounded-md cursor-default transition-transform duration-150 hover:scale-110 relative group/cell"
                    style={{ backgroundColor: `rgba(202,138,4,${v / 100})` }}
                  >
                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[9px] font-semibold px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover/cell:opacity-100 transition-opacity z-10 pointer-events-none">
                      {v}% utilised
                    </div>
                  </div>
                ))}
              </>
            ))}
          </div>
          {/* Legend */}
          <div className="flex items-center gap-2 mt-3 justify-end">
            <span className="text-[10px] text-gray-400">Low</span>
            <div className="flex gap-0.5">
              {[0.1, 0.25, 0.45, 0.65, 0.85].map((o, i) => (
                <div key={i} className="w-4 h-3 rounded-sm" style={{ backgroundColor: `rgba(202,138,4,${o})` }} />
              ))}
            </div>
            <span className="text-[10px] text-gray-400">High</span>
          </div>
        </div>
      </div>

      {/* Gantt-style project timeline */}
      <div className="bg-white rounded-2xl shadow-sm border border-yellow-50 p-5 hover:shadow-md transition-shadow duration-200">
        <h3 className="text-sm font-bold text-gray-800 mb-4">Project Timeline (% Complete)</h3>
        <div className="space-y-3">
          {gantt.map((g, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-xs text-gray-500 w-36 truncate flex-shrink-0">{g.name}</span>
              <div className="flex-1 bg-gray-100 rounded-full h-5 relative overflow-hidden">
                <div
                  className={`${g.color} h-5 rounded-full flex items-center justify-end pr-2 transition-all duration-700`}
                  style={{ position: "absolute", left: `${g.start}%`, width: `${g.width}%`, top: 0, bottom: 0 }}
                >
                  <span className="text-[10px] font-bold text-white">{g.width}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-4 mt-3 flex-wrap">
          {[
            { label: "On Track", color: "bg-green-500" },
            { label: "At Risk",  color: "bg-yellow-500" },
            { label: "Delayed",  color: "bg-red-400" },
          ].map((s, i) => (
            <span key={i} className="flex items-center gap-1.5 text-xs text-gray-500">
              <span className={`w-2.5 h-2.5 rounded-full ${s.color}`} />{s.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Main analytics component ─────────────────────────────────────────────────
function RestaurantAnalytics() {
  const [filter, setFilter] = useState<FilterKey>("Week");
  const [tooltip, setTooltip] = useState<{ i: number; which: "cur" | "prev" } | null>(null);
  const data = analyticsData[filter];

  const dishes = [
    { name: "Pasta Carbonara", icon: "🍝", orders: 312, revenue: "$3,900", pct: 90 },
    { name: "Margherita Pizza", icon: "🍕", orders: 278, revenue: "$3,336", pct: 80 },
    { name: "Grilled Salmon",   icon: "🐟", orders: 201, revenue: "$3,618", pct: 58 },
    { name: "Caesar Salad",     icon: "🥗", orders: 165, revenue: "$1,485", pct: 47 },
    { name: "Tiramisu",         icon: "🍮", orders: 134, revenue: "$938",   pct: 38 },
  ];

  const peakRows = [
    { hour: "9AM",  vals: [15, 20, 25, 18, 12, 10] },
    { hour: "11AM", vals: [55, 65, 70, 60, 50, 45] },
    { hour: "1PM",  vals: [85, 95, 100,90, 88, 75] },
    { hour: "3PM",  vals: [40, 45, 42, 50, 38, 35] },
    { hour: "6PM",  vals: [70, 80, 85, 75, 78, 65] },
    { hour: "8PM",  vals: [90, 100,95, 85, 80, 72] },
    { hour: "10PM", vals: [45, 40, 38, 35, 30, 25] },
  ];
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const donutItems = [
    { label: "Dine-in",  pct: 45, count: 1728, color: "#f97316", stroke: "#f97316" },
    { label: "Takeaway", pct: 30, count: 1152, color: "#fb923c", stroke: "#fb923c" },
    { label: "Delivery", pct: 25, count: 961,  color: "#fed7aa", stroke: "#fdba74" },
  ];
  const totalOrders = 3841;
  // Build donut arcs: circumference = 2π×15.9 ≈ 99.9
  const circ = 99.9;
  let offset = 0;
  const arcs = donutItems.map((item) => {
    const dash = (item.pct / 100) * circ;
    const arc = { ...item, dash, offset };
    offset += dash;
    return arc;
  });

  return (
    <section className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="w-1 h-6 bg-orange-500 rounded-full" />
        <h2 className="text-xl font-bold text-gray-900">Analytics Dashboard</h2>
        <div className="ml-auto flex items-center gap-1 bg-white border border-gray-100 shadow-sm rounded-xl p-1">
          {(["Week", "Month", "Year"] as FilterKey[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200 ${
                filter === f
                  ? "bg-orange-500 text-white shadow-sm"
                  : "text-gray-500 hover:text-orange-500"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {data.kpis.map((kpi, i) => <KpiCard key={`${filter}-${i}`} kpi={kpi} />)}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

        {/* Bar chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-orange-50 p-5 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-gray-800">Revenue Overview</h3>
            <span className="text-xs text-orange-500 font-semibold">{data.barLabel}</span>
          </div>
          <div className="relative flex items-end gap-2" style={{ height: "120px" }}>
            {data.bars.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 group/bar">
                <div className="w-full flex items-end gap-0.5 justify-center" style={{ height: "96px" }}>
                  {/* prev bar */}
                  <div
                    className="w-[45%] bg-orange-200 rounded-t-md transition-all duration-500 cursor-pointer relative"
                    style={{ height: `${d.prev}%` }}
                    onMouseEnter={() => setTooltip({ i, which: "prev" })}
                    onMouseLeave={() => setTooltip(null)}
                  >
                    {tooltip?.i === i && tooltip.which === "prev" && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] font-semibold px-2 py-1 rounded-lg whitespace-nowrap z-10 shadow-lg">
                        Last: {d.prevVal}
                      </div>
                    )}
                  </div>
                  {/* cur bar */}
                  <div
                    className="w-[45%] bg-orange-500 rounded-t-md transition-all duration-500 cursor-pointer relative"
                    style={{ height: `${d.cur}%` }}
                    onMouseEnter={() => setTooltip({ i, which: "cur" })}
                    onMouseLeave={() => setTooltip(null)}
                  >
                    {tooltip?.i === i && tooltip.which === "cur" && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-orange-600 text-white text-[10px] font-semibold px-2 py-1 rounded-lg whitespace-nowrap z-10 shadow-lg">
                        Now: {d.curVal}
                      </div>
                    )}
                  </div>
                </div>
                <span className="text-[10px] text-gray-400">{d.label}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-3">
            <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-3 rounded-sm bg-orange-500 inline-block" />Current</span>
            <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-3 rounded-sm bg-orange-200 inline-block" />Previous</span>
            <span className="ml-auto text-[10px] text-gray-400">Hover bars for values</span>
          </div>
        </div>

        {/* Donut chart */}
        <div className="bg-white rounded-2xl shadow-sm border border-orange-50 p-5 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-sm font-bold text-gray-800 mb-3">Order Breakdown</h3>
          <div className="flex justify-center mb-3 relative">
            <svg viewBox="0 0 36 36" className="w-32 h-32 -rotate-90">
              {arcs.map((arc, i) => (
                <circle
                  key={i}
                  cx="18" cy="18" r="15.9"
                  fill="none"
                  stroke={arc.stroke}
                  strokeWidth="3.8"
                  strokeDasharray={`${arc.dash} ${circ - arc.dash}`}
                  strokeDashoffset={-arc.offset}
                  className="transition-all duration-500"
                />
              ))}
            </svg>
            {/* Center label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-lg font-extrabold text-gray-900 leading-none">{totalOrders.toLocaleString()}</span>
              <span className="text-[9px] text-gray-400 font-medium">Orders</span>
            </div>
          </div>
          <ul className="space-y-2.5">
            {donutItems.map((item, i) => (
              <li key={i} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-gray-600">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                  {item.label}
                </span>
                <div className="text-right">
                  <span className="font-bold text-gray-800">{item.pct}%</span>
                  <span className="text-gray-400 ml-1">({item.count.toLocaleString()})</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Top dishes */}
        <div className="bg-white rounded-2xl shadow-sm border border-orange-50 p-5 hover:shadow-md transition-shadow duration-200">
          <h3 className="text-sm font-bold text-gray-800 mb-4">Top Selling Dishes</h3>
          <div className="space-y-3">
            {dishes.map((dish, i) => (
              <div key={i} className="flex items-center gap-3 group/dish hover:bg-orange-50 rounded-xl px-2 py-1.5 -mx-2 transition-colors duration-150">
                {/* Rank badge */}
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-extrabold flex-shrink-0 ${
                  i === 0 ? "bg-yellow-100 text-yellow-600" :
                  i === 1 ? "bg-gray-100 text-gray-500" :
                  i === 2 ? "bg-orange-100 text-orange-500" :
                  "bg-white border border-gray-100 text-gray-400"
                }`}>
                  {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : i + 1}
                </div>
                <span className="text-xl flex-shrink-0">{dish.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between mb-1">
                    <span className="text-xs font-semibold text-gray-700 truncate">{dish.name}</span>
                    <span className="text-xs font-bold text-orange-600 ml-2 flex-shrink-0">{dish.revenue}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-orange-50 rounded-full h-1.5">
                      <div
                        className="bg-gradient-to-r from-orange-400 to-orange-500 h-1.5 rounded-full transition-all duration-700"
                        style={{ width: `${dish.pct}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-gray-400 flex-shrink-0">{dish.orders} orders</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Peak hours heatmap */}
        <div className="bg-white rounded-2xl shadow-sm border border-orange-50 p-5 hover:shadow-md transition-shadow duration-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-gray-800">Peak Hours</h3>
            <span className="text-[10px] text-gray-400">9AM → 10PM · Mon–Sat</span>
          </div>
          {/* Day labels */}
          <div className="grid gap-1" style={{ gridTemplateColumns: "36px repeat(6, 1fr)" }}>
            <div />
            {days.map((d) => (
              <div key={d} className="text-center text-[10px] font-semibold text-gray-400">{d}</div>
            ))}
            {peakRows.map((row, ri) => (
              <>
                <div key={`label-${ri}`} className="text-[10px] text-gray-400 flex items-center justify-end pr-1.5 font-medium">{row.hour}</div>
                {row.vals.map((v, ci) => (
                  <div
                    key={`${ri}-${ci}`}
                    className="aspect-square rounded-md cursor-default transition-transform duration-150 hover:scale-110 relative group/cell"
                    style={{ backgroundColor: `rgba(249,115,22,${v / 100})` }}
                  >
                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[9px] font-semibold px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover/cell:opacity-100 transition-opacity z-10 pointer-events-none">
                      {v}% busy
                    </div>
                  </div>
                ))}
              </>
            ))}
          </div>
          {/* Legend */}
          <div className="flex items-center gap-2 mt-3 justify-end">
            <span className="text-[10px] text-gray-400">Low traffic</span>
            <div className="flex gap-0.5">
              {[0.1, 0.25, 0.45, 0.65, 0.85].map((o, i) => (
                <div key={i} className="w-4 h-3 rounded-sm" style={{ backgroundColor: `rgba(249,115,22,${o})` }} />
              ))}
            </div>
            <span className="text-[10px] text-gray-400">High traffic</span>
          </div>
        </div>
      </div>
    </section>
  );
}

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
    projectRequirement: "", message: "", servicesRequired: "", referenceSource: "", file: null,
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
                          <Field id="servicesRequired" label="Services Required">
                            <select id="servicesRequired" value={form.servicesRequired}
                              onChange={(e) => handleChange("servicesRequired", e.target.value)}
                              className={`appearance-none ${inputClass}`}>
                              <option value="">Select service</option>
                              {servicesOptions.map((s) => <option key={s}>{s}</option>)}
                            </select>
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

                    {/* Reference Source */}
                    <div>
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                        <span className="h-px flex-1 bg-gray-100" />Reference Source<span className="h-px flex-1 bg-gray-100" />
                      </h3>
                      <Field id="referenceSource" label="How did you hear about us?" required>
                        <select id="referenceSource" value={form.referenceSource}
                          onChange={(e) => handleChange("referenceSource", e.target.value)}
                          className={`appearance-none ${inputClass}`}>
                          <option value="">Select source</option>
                          {referenceSources.map((s) => <option key={s}>{s}</option>)}
                        </select>
                      </Field>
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

          {/* Analytics Dashboard — Restaurant only */}
          {solution.id === "restaurant" && <RestaurantAnalytics />}

          {/* Analytics Dashboard — Construction only */}
          {solution.id === "construction" && <ConstructionAnalytics />}

          {/* Analytics Dashboard — CRM only */}
          {solution.id === "crm" && <CrmAnalytics />}

          {/* Analytics Dashboard — HR Payroll only */}
          {solution.id === "hr-attendance" && <HrAnalytics />}

          {/* Analytics Dashboard — School only */}
          {solution.id === "school" && <SchoolAnalytics />}

          {/* Analytics Dashboard — Manufacturing & SCADA only */}
          {solution.id === "manufacturing-scada" && <ManufacturingAnalytics />}

        </main>

        <footer className="border-t border-violet-100 mt-8 py-8 text-center text-sm text-gray-400">
          © 2026 BizSolutions. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
