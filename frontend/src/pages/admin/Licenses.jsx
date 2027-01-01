import { useRef } from "react";
import { useOutletContext } from "react-router-dom";
import {
  Shield,
  Earth,
  ShieldCheck,
  Leaf,
  ClipboardClock,
  FileText,
  TriangleAlert,
  ShieldEllipsis,
  Headset,
} from "lucide-react";

const certificates = [
  { name: "FSSAI Compliance", detail: "Exp: 12 Oct 2025", status: "ACTIVE", icon: Shield, iconStyle: "bg-accent text-[#4d5f00]", badge: "bg-[#e6f0e6] text-green-800" },
  { name: "Export-Import License", detail: "IEC: 0912345678", status: "ACTIVE", icon: Earth, iconStyle: "bg-[#e4ebe6] text-sidebar", badge: "bg-[#e6f0e6] text-green-800" },
  { name: "APEDA RCMC", detail: "Expiring in 14 days", status: "RENEWING", icon: ShieldCheck, iconStyle: "bg-[#fff0e0] text-orange-600", badge: "bg-[#fff0e0] text-orange-600", warning: true },
  { name: "Organic Origin", detail: "NPOP Compliant", status: "CERTIFIED", icon: Leaf, iconStyle: "bg-[#eef0e6] text-[#4d5f00]", badge: "bg-[#e6f0e6] text-green-800" },
];

const policies = [
  { date: "AUG 2024", title: "Revised Organic Standards for EU", text: "New NPOP equivalency terms require additional", link: "Read Directive", bar: "border-[#5a6b10]" },
  { date: "JUL 2024", title: "Digital Phytosanitary Launch", text: "e-Phyto system is now mandatory for...", link: "View Guidelines", bar: "border-sidebar" },
];

const outlineButton =
  "rounded-sm border border-sidebar px-4 font-label text-xs font-semibold tracking-wide text-sidebar hover:bg-sidebar hover:text-white";

export default function Licenses() {
  const { searchQuery, notify } = useOutletContext();
  const fileInput = useRef(null);

  const search = searchQuery.trim().toLowerCase();
  const matches = (...fields) => fields.some((field) => field.toLowerCase().includes(search));
  const visible = certificates.filter((c) => matches(c.name, c.detail, c.status));

  const needsBackend = () => notify("This action will work once the backend is connected.");

  return (
    <div className="mx-auto grid max-w-[1400px] items-start gap-6 xl:grid-cols-[minmax(0,1fr)_216px]">
      <div>
        <h1 className="font-heading text-[32px] font-semibold leading-10 text-sidebar">Quality &amp; Licensing</h1>
        <p className="mt-1 text-base text-muted">
          Manage official compliance, certifications, and export readiness.
        </p>

        <section className="mt-6 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map(({ name, detail, status, icon: Icon, iconStyle, badge, warning }) => (
            <article
              key={name}
              className={`rounded-lg border bg-white p-4 ${warning ? "border-orange-200 border-t-4 border-t-orange-500" : "border-line"}`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className={`flex h-10 w-8 items-center justify-center rounded ${iconStyle}`}>
                  <Icon size={19} />
                </span>
                <span className={`flex items-center gap-1 rounded-sm px-2 py-1 text-[10px] font-medium ${badge}`}>
                  <span className="size-1.5 rounded-full bg-current" />
                  {status}
                </span>
              </div>
              <h2 className="mt-6 font-heading text-xl font-semibold leading-7">{name}</h2>
              <p className={`mt-1 text-sm ${warning ? "text-orange-600" : "text-muted"}`}>{detail}</p>
            </article>
          ))}
        </section>
        {visible.length === 0 && <p className="mt-6 text-sm text-muted">No certifications match your search.</p>}

        <section className="mt-10 min-h-[540px] overflow-hidden rounded-lg border border-line bg-white">
          <h2 className="flex h-[62px] items-center gap-2 border-b border-line px-4 font-heading text-xl font-medium">
            <ClipboardClock size={20} className="text-sidebar" />
            Action Required
          </h2>

          <input
            ref={fileInput}
            type="file"
            className="hidden"
            onChange={(event) => {
              const file = event.target.files[0];
              if (file) notify(`Selected ${file.name}. Uploading needs the backend.`);
              event.target.value = "";
            }}
          />

          <div className="flex flex-wrap items-center gap-4 border-b border-line p-4">
            <span className="flex size-9 items-center justify-center rounded bg-[#fff0e0] text-orange-600">
              <FileText size={19} />
            </span>
            <div className="min-w-48 flex-1">
              <h3 className="text-base font-medium">APEDA Registration Renewal</h3>
              <p className="text-sm text-muted">Requires updated audit report from Q3.</p>
            </div>
            <p className="w-24 text-sm font-medium text-orange-600">Due: 21 Aug 2024</p>
            <button type="button" onClick={() => fileInput.current.click()} className={`${outlineButton} ml-4 h-12 w-[138px]`}>
              Upload Documents
            </button>
            <button type="button" onClick={needsBackend} className="h-12 w-[97px] rounded-sm bg-accent px-4 font-label text-xs font-semibold text-[#4d5f00] hover:brightness-95">
              Renew Now
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 p-4">
            <span className="flex size-9 items-center justify-center rounded bg-red-100 text-red-700">
              <TriangleAlert size={19} />
            </span>
            <div className="min-w-48 flex-1">
              <h3 className="text-base font-medium">Phytosanitary Certificate - Batch #882</h3>
              <p className="text-sm text-muted">Missing laboratory clearance for EU export.</p>
            </div>
            <p className="mr-2 text-sm font-medium text-red-700">Overdue</p>
            <button type="button" onClick={needsBackend} className={`${outlineButton} h-8`}>
              View Details
            </button>
          </div>
        </section>
      </div>

      <aside className="space-y-4 font-exo">
        <div className="rounded-lg border border-line bg-[#eef2ec] p-5">
          <h2 className="flex items-center gap-1.5 text-xl font-semibold text-sidebar">
            <ShieldEllipsis size={19} />
            Policy Updates
          </h2>
          <div className="mt-4 space-y-4">
            {policies.map((policy) => (
              <article key={policy.title} className={`border-l-2 pl-3 ${policy.bar}`}>
                <p className="text-xs text-muted">{policy.date}</p>
                <h3 className="mt-1 text-sm font-semibold">{policy.title}</h3>
                <p className="mt-1 text-sm text-muted">{policy.text}</p>
                <button type="button" onClick={needsBackend} className="mt-1 text-xs font-semibold text-sidebar hover:underline">
                  {policy.link}
                </button>
              </article>
            ))}
          </div>
          <button type="button" onClick={needsBackend} className="mt-6 h-9 w-full rounded-sm border border-gray-400 text-xs font-semibold text-muted hover:bg-white">
            View All Policies
          </button>
        </div>

        <div className="relative overflow-hidden rounded-lg bg-sidebar p-5 text-white">
          <Headset size={96} className="absolute -right-4 -top-4 text-white/10" />
          <h2 className="text-xl font-semibold leading-7">
            Compliance
            <br />
            Support
          </h2>
          <p className="mt-2 text-sm text-white/80">
            Need help with export documentation or audit preparation?
          </p>
          <button type="button" onClick={needsBackend} className="mt-4 h-8 w-full rounded-sm bg-accent text-xs font-semibold text-[#4d5f00] hover:brightness-95">
            Contact Legal Advisor
          </button>
        </div>
      </aside>
    </div>
  );
}
