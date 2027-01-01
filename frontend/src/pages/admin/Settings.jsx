import { useCallback, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  User,
  Calendar,
  Clock,
  Pencil,
  Store,
  Truck,
  Award,
  ShoppingBag,
  IndianRupee,
  FileText,
  CreditCard,
  Shield,
  Banknote,
  Wallet,
  Settings as Cog,
  ChevronRight,
  ArrowRight,
} from "lucide-react";
import Modal from "../../components/admin/Modal";
import { downloadCsv } from "../../utils/downloadCsv";

// Demo data. Replace with the company profile API.
const initialCompany = {
  "Company Name": "Wazirz SM India Pvt Ltd.",
  "Owner Name": "Smith Joes",
  "GST Number": "29AABCW1234R1Z5",
  "PAN Number": "AABCW1234R",
  "CIN Number": "U72200MH2020PTC123456",
  "Registered Address": "42, Business Park, Andheri East, Mumbai - 400069",
  Email: "admin@wazirz.com",
  "Phone Number": "+91 98765 43210",
  Website: "www.wazirz.com",
};

const statistics = [
  { label: "Retailers", value: "248", icon: Store, style: "bg-orange-50 text-orange-500" },
  { label: "Distributors", value: "64", icon: Truck, style: "bg-violet-50 text-violet-500" },
  { label: "Brands", value: "32", icon: Award, style: "bg-amber-50 text-amber-500" },
  { label: "Orders", value: "12,450", icon: ShoppingBag, style: "bg-emerald-50 text-emerald-600" },
  { label: "Pending", value: "18", icon: Clock, style: "bg-orange-50 text-orange-500" },
  { label: "Revenue", value: "₹96.2L", icon: IndianRupee, style: "bg-blue-50 text-blue-600" },
];

const documents = [
  { name: "GST Certificate", date: "20 Jan 2025", icon: FileText, style: "bg-red-50 text-red-500" },
  { name: "PAN Card", date: "20 Jan 2025", icon: CreditCard, style: "bg-amber-50 text-amber-500" },
  { name: "Company Registration", date: "15 Jan 2025", icon: Shield, style: "bg-blue-50 text-blue-500" },
  { name: "Bank Details", date: "22 Jan 2025", icon: Banknote, style: "bg-emerald-50 text-emerald-600" },
];

const logs = [
  { text: "Logged in from Chrome, Mumbai", time: "21 May 2026 • 11:23 AM", dot: "bg-emerald-500" },
  { text: "Wallet recharged ₹50,000", time: "19 May 2026 • 03:15 PM", dot: "bg-orange-500" },
  { text: "Uploaded 500 vouchers for Brand XYZ", time: "17 May 2026 • 10:00 AM", dot: "bg-violet-500" },
  { text: "Approved order #ORD-8821 for ₹12,500", time: "15 May 2026 • 02:45 PM", dot: "bg-amber-500" },
];

const card = "rounded-xl bg-white p-5 shadow-sm";
const title = "text-[15px] font-bold";
const darkButton = "rounded-lg bg-[#222] text-[13px] font-semibold text-white hover:bg-black";
const lightButton = "rounded-lg border border-gray-200 bg-white text-[13px] font-semibold text-slate-700 hover:bg-gray-50";
const paleLink = "text-xs font-semibold text-[#fff0c2] hover:text-amber-600";

function Toggle({ label, initial }) {
  const [on, setOn] = useState(initial);

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => setOn(!on)}
      className={`flex h-[18px] w-8 items-center rounded-full p-0.5 transition-colors ${on ? "justify-end bg-[#fff0c9]" : "justify-start bg-slate-300"}`}
    >
      <span className="size-3.5 rounded-full bg-white shadow" />
    </button>
  );
}

export default function Settings() {
  const { notify } = useOutletContext();
  const [company, setCompany] = useState(initialCompany);
  const [dialog, setDialog] = useState("");
  const closeDialog = useCallback(() => setDialog(""), []);

  const needsBackend = () => notify("This action will work once the backend is connected.");

  const downloadProfile = () =>
    downloadCsv("krishi-pradhan-company-profile.csv", ["Field", "Value"], Object.entries(company));

  const saveCompany = (event) => {
    event.preventDefault();
    setCompany(Object.fromEntries(new FormData(event.currentTarget)));
    closeDialog();
    notify("Company information updated.");
  };

  return (
    <div className="min-h-full bg-panel p-4 text-slate-900 lg:p-5">
      <div className="mx-auto max-w-[1400px]">
        <h1 className="text-[22px] font-bold">Company Profile</h1>
        <p className="mt-0.5 text-[13px] text-slate-500">Manage your company information and business settings.</p>

        {/* Profile banner */}
        <section className={`${card} mt-4 flex flex-wrap items-center gap-5 !p-6`}>
          <span className="flex size-[72px] items-center justify-center rounded-full bg-accent">
            <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
            </svg>
          </span>
          <div className="min-w-60 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-lg font-bold">Krishi Pradhan Bharat&nbsp; Pvt Ltd.</h2>
              <span className="rounded bg-violet-50 px-2 py-0.5 text-[11px] font-semibold text-[#5a6b10]">Super Admin</span>
              <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-600">Active</span>
            </div>
            <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-slate-500">
              <span className="flex items-center gap-1.5"><User size={13} />Krishi Pradhan</span>
              <span className="flex items-center gap-1.5"><Calendar size={13} />Member Since: 15 Jan 2024</span>
              <span className="flex items-center gap-1.5"><Clock size={13} />Last Login: 21 May 2026 • 11:23 AM</span>
            </p>
          </div>
          <button type="button" onClick={() => setDialog("edit")} className={`${lightButton} h-9 px-4`}>Edit Profile</button>
          <button type="button" onClick={downloadProfile} className={`${darkButton} h-9 px-4`}>Download Profile</button>
        </section>

        <div className="mt-5 grid items-start gap-5 lg:grid-cols-2 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          {/* Left column */}
          <div className="space-y-5">
            <section className={card}>
              <div className="flex items-center justify-between">
                <h2 className={title}>Company Information</h2>
                <button type="button" onClick={() => setDialog("edit")} className={`${paleLink} flex items-center gap-1`}>
                  <Pencil size={13} />Edit
                </button>
              </div>
              <dl className="mt-4 grid items-start gap-x-8 sm:grid-cols-2">
                {Object.entries(company).map(([label, value]) => (
                  <div key={label} className="mb-3">
                    <dt className="text-[11px] uppercase text-slate-400">{label}</dt>
                    <dd className="text-[13px] font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className={card}>
              <h2 className={title}>Business Statistics</h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {statistics.map(({ label, value, icon: Icon, style }) => (
                  <div key={label} className="rounded-lg border border-gray-200 bg-panel p-2.5">
                    <span className={`flex size-7 items-center justify-center rounded-md ${style}`}>
                      <Icon size={15} />
                    </span>
                    <p className="mt-2 text-base font-bold">{value}</p>
                    <p className="text-[11px] text-slate-500">{label}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className={card}>
              <h2 className={title}>Company Documents</h2>
              <ul className="mt-2">
                {documents.map(({ name, date, icon: Icon, style }) => (
                  <li key={name} className="flex items-center gap-3 border-b border-gray-200 py-4">
                    <span className={`flex size-9 items-center justify-center rounded-lg ${style}`}>
                      <Icon size={17} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-semibold">{name}</p>
                      <p className="text-[11px] text-slate-400">Uploaded: {date}</p>
                    </div>
                    <button type="button" onClick={needsBackend} className={paleLink}>View</button>
                    <button type="button" onClick={needsBackend} className="text-xs font-semibold text-slate-700 hover:underline">Download</button>
                  </li>
                ))}
              </ul>
            </section>

            <section className={card}>
              <div className="flex items-center justify-between">
                <h2 className={title}>Activity Logs</h2>
                <button type="button" onClick={needsBackend} className={`${paleLink} flex items-center gap-1`}>
                  View All Logs<ArrowRight size={13} />
                </button>
              </div>
              <ul className="mt-4">
                {logs.map((log) => (
                  <li key={log.text} className="relative border-l border-gray-200 pb-3 pl-5 last:border-transparent">
                    <span className={`absolute -left-[5px] top-0.5 size-2.5 rounded-full ${log.dot}`} />
                    <p className="text-[13px]">{log.text}</p>
                    <p className="text-[11px] text-slate-400">{log.time}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Wallet */}
          <section className={card}>
            <div className="flex items-center justify-between">
              <h2 className={title}>Business Wallet</h2>
              <button type="button" onClick={needsBackend} aria-label="Wallet settings" className="text-slate-500">
                <Cog size={15} />
              </button>
            </div>
            <div className="mt-4 rounded-xl bg-sidebar p-4 text-white">
              <div className="flex items-center justify-between text-xs text-white/70">
                Current Balance
                <Wallet size={16} className="text-white" />
              </div>
              <p className="mt-2 text-2xl font-bold">₹1,25,00,000</p>
            </div>
            <dl className="mt-2 divide-y divide-gray-100 text-xs">
              {[
                ["Total Wallet Credit", "₹3,50,00,000", "text-emerald-600"],
                ["Total Wallet Debit", "₹2,25,00,000", "text-red-600"],
                ["Last Recharge Date", "19 May 2026", ""],
              ].map(([label, value, style]) => (
                <div key={label} className="flex justify-between gap-2 py-2.5">
                  <dt className="text-slate-500">{label}</dt>
                  <dd className={`font-semibold ${style}`}>{value}</dd>
                </div>
              ))}
            </dl>
            <button type="button" onClick={needsBackend} className={`${darkButton} mt-3 h-9 w-full`}>Add Wallet Balance</button>
            <button type="button" onClick={needsBackend} className={`${lightButton} mt-3 h-9 w-full`}>Wallet History</button>
          </section>

          {/* Right column */}
          <div className="space-y-5">
            <section className={card}>
              <h2 className={title}>Team Management</h2>
              <div className="mt-3 divide-y divide-gray-200 border-b border-gray-200">
                {[["Top Admins", 3], ["Total Staff", 24], ["Active Users", 21]].map(([label, count]) => (
                  <button key={label} type="button" onClick={needsBackend} className="flex w-full items-center justify-between py-3.5 text-[13px]">
                    {label}
                    <span className="flex items-center gap-1.5 text-xs text-slate-500">
                      {count}
                      <ChevronRight size={14} />
                    </span>
                  </button>
                ))}
              </div>
              <button type="button" onClick={needsBackend} className={`${darkButton} mt-4 h-9 w-full`}>Manage Users</button>
            </section>

            <section className={card}>
              <div className="flex items-center justify-between">
                <h2 className={title}>Security</h2>
                <Shield size={15} className="text-[#fff0c2]" />
              </div>
              <div className="mt-3 divide-y divide-gray-200 text-[13px]">
                <button type="button" onClick={needsBackend} className="flex w-full items-center justify-between py-3">
                  Change Password
                  <ChevronRight size={14} className="text-slate-500" />
                </button>
                <div className="flex items-center justify-between py-3">
                  Two-Factor Auth
                  <Toggle label="Two-Factor Auth" initial />
                </div>
                <div className="flex items-start justify-between pt-3">
                  <div>
                    <p>Active Sessions</p>
                    <p className="text-[11px] text-slate-400">Logged in on 2 devices</p>
                  </div>
                  <button type="button" onClick={needsBackend} className="text-xs font-semibold text-red-600">Revoke All</button>
                </div>
              </div>
            </section>

            <section className={card}>
              <h2 className={title}>Notification Preferences</h2>
              <div className="mt-3 divide-y divide-gray-200 border-b border-gray-200 text-[13px]">
                {[["Email Notifications", true], ["SMS Notifications", true], ["WhatsApp Notifications", true], ["Push Notifications", false]].map(([label, initial]) => (
                  <div key={label} className="flex items-center justify-between py-3">
                    {label}
                    <Toggle label={label} initial={initial} />
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      {dialog === "edit" && (
        <Modal title="Edit Company Information" onClose={closeDialog}>
          <form onSubmit={saveCompany} className="space-y-3">
            {Object.entries(company).map(([label, value]) => (
              <label key={label} className="block text-sm font-medium">
                {label}
                <input name={label} defaultValue={value} required className="mt-1 w-full rounded-md border border-line px-3 py-2 font-normal outline-none focus:border-primary" />
              </label>
            ))}
            <button type="submit" className="w-full rounded-md bg-primary py-2.5 text-sm font-semibold text-white">Save Changes</button>
          </form>
        </Modal>
      )}
    </div>
  );
}
