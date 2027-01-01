import { useCallback, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  Download,
  Sailboat,
  Truck,
  ClipboardPen,
  TrendingUp,
  Clock,
  TriangleAlert,
  Map,
  Snowflake,
  PlaneTakeoff,
  Fish,
  Apple,
  Grip,
  CircleCheck,
  Minus,
  Eye,
  ListFilter,
  ChevronDown,
} from "lucide-react";
import Modal, { DetailList } from "../../components/admin/Modal";
import routeMap from "../../assets/admin/route-map.jpg";
import { downloadCsv } from "../../utils/downloadCsv";

const stats = [
  { title: "Active Shipments", value: "42", note: "+12% this week", noteIcon: TrendingUp, noteStyle: "text-green-700", icon: Sailboat, iconStyle: "bg-primary text-white", glow: "from-[#dfe9e0]" },
  { title: "In Transit", value: "38", note: "On schedule", noteIcon: Clock, noteStyle: "text-muted", icon: Truck, iconStyle: "bg-[#e4e8e1] text-sidebar", glow: "from-[#f6f1d9]" },
  { title: "Delayed", value: "4", note: "Action required", noteIcon: TriangleAlert, noteStyle: "text-red-700", icon: ClipboardPen, iconStyle: "bg-red-200 text-red-800", glow: "from-[#f6dcd8]", valueStyle: "text-red-700" },
];

const temperatures = [
  { id: "BOL-8992-V", cargo: "Fresh Vegetables", state: "Warning", reading: "4.2°C", target: "(Target: 2°C)", bar: "border-orange-500", badge: "bg-[#fbeac4] text-[#7a5a00]", text: "text-orange-500" },
  { id: "BOL-7731-M", cargo: "Poultry", state: "Optimal", reading: "-18.1°C", bar: "border-green-800", badge: "bg-[#dcefdc] text-green-800", text: "text-green-800" },
];

const portUpdates = [
  { time: "10 mins ago", text: "Customs cleared at Jebel Ali Port", ref: "BOL-9012-M", dot: "bg-sidebar", refStyle: "text-primary" },
  { time: "2 hours ago", text: "Vessel departed Nhava Sheva", ref: "Voyage 442A", dot: "bg-gray-500", refStyle: "text-gray-500" },
  { time: "5 hours ago", text: "Weather delay reported in transit", ref: "BOL-8821-S", dot: "bg-red-700", refStyle: "text-red-700" },
];

const shipments = [
  { id: "BOL-9012-M", cargo: "Premium Fish", icon: Fish, city: "Dubai, UAE", port: "Jebel Ali Port", arrival: "Oct 24, 2023", status: "In Transit", temperature: "Optimal (-18°C)", tempState: "ok" },
  { id: "BOL-8992-V", cargo: "Fresh Veggies", icon: Apple, city: "Singapore", port: "Port of Singapore", arrival: "Oct 26, 2023", status: "Customs Hold", temperature: "Dev: +2.2°C", tempState: "warn" },
  { id: "BOL-8821-S", cargo: "Makhana Bulk", icon: Grip, city: "Rotterdam, NL", port: "Europort", arrival: "Delayed (Nov 2)", status: "Delayed", temperature: "Ambient", tempState: "none" },
];

const statusStyles = {
  "In Transit": { pill: "border-line bg-[#eef2ec]", dot: "bg-green-700" },
  "Customs Hold": { pill: "border-line bg-[#eef2ec]", dot: "bg-amber-400" },
  Delayed: { pill: "border-red-300 bg-red-100 text-red-700", dot: "bg-red-700" },
};

const temperatureStyles = {
  ok: { style: "bg-[#dcefdc] text-green-800", icon: CircleCheck },
  warn: { style: "bg-[#fbeac4] text-[#7a5a00]", icon: TriangleAlert },
  none: { style: "text-gray-500", icon: Minus },
};

const card = "rounded-lg border border-line bg-panel";

export default function Logistics() {
  const { searchQuery, notify } = useOutletContext();
  const [status, setStatus] = useState("");
  const [selected, setSelected] = useState(null);
  const closeDetails = useCallback(() => setSelected(null), []);

  const search = searchQuery.trim().toLowerCase();
  const rows = shipments.filter(
    (s) =>
      (!status || s.status === status) &&
      [s.id, s.cargo, s.city, s.port].some((field) => field.toLowerCase().includes(search)),
  );

  const exportManifest = () => {
    downloadCsv(
      "krishi-pradhan-manifest.csv",
      ["Bill of Lading", "Cargo", "Destination", "Port", "Expected Arrival", "Status", "Temp Control"],
      rows.map((s) => [s.id, s.cargo, s.city, s.port, s.arrival, s.status, s.temperature]),
    );
    notify("Manifest downloaded.");
  };

  return (
    <div className="mx-auto max-w-[1400px]">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-[32px] font-semibold leading-10">Export Logistics</h1>
          <p className="mt-1 text-base text-muted">Real-time tracking of B2B shipments across global routes.</p>
        </div>
        <button
          type="button"
          onClick={exportManifest}
          className="flex h-8 items-center gap-2 rounded border border-primary px-4 font-label text-xs font-semibold tracking-wide text-primary hover:bg-primary hover:text-white"
        >
          <Download size={15} />
          Export Manifest
        </button>
      </div>

      <section className="mt-8 grid gap-6 md:grid-cols-3">
        {stats.map(({ title, value, note, noteIcon: NoteIcon, noteStyle, icon: Icon, iconStyle, glow, valueStyle }) => (
          <div key={title} className={`${card} relative h-[154px] overflow-hidden p-6`}>
            <span className={`absolute right-0 top-0 h-24 w-28 bg-gradient-to-bl ${glow} to-transparent to-70%`} />
            <p className="font-label text-xs font-semibold text-muted">{title}</p>
            <p className={`mt-2 font-heading text-[44px] font-bold leading-[52px] ${valueStyle ?? "text-sidebar"}`}>{value}</p>
            <p className={`mt-2 flex items-center gap-1 text-sm ${noteStyle}`}>
              <NoteIcon size={14} />
              {note}
            </p>
            <span className={`absolute right-6 top-[52px] flex size-12 items-center justify-center rounded-lg ${iconStyle}`}>
              <Icon size={22} />
            </span>
          </div>
        ))}
      </section>

      <section className="mt-6 grid items-start gap-6 xl:grid-cols-[minmax(0,616fr)_minmax(0,296fr)]">
        <div className="overflow-hidden rounded-lg border border-line bg-white">
          <div className="flex h-[60px] items-center justify-between border-b border-line px-4">
            <h2 className="flex items-center gap-2 font-heading text-xl font-medium">
              <Map size={19} className="text-sidebar" />
              Global Routes
            </h2>
            <span className="rounded-full bg-[#e4e8e1] px-3 py-1 font-label text-xs font-semibold">Assam Hub</span>
          </div>

          <div className="relative aspect-[577/409]">
            <img src={routeMap} alt="Shipping routes from Assam to Dubai, Rotterdam and Singapore" className="size-full object-cover" />
            <div className="absolute bottom-4 left-4 w-64 rounded-lg bg-white/95 p-4 shadow-lg">
              <p className="font-label text-xs font-semibold">Active Route Highlight</p>
              <div className="mt-2 flex items-center justify-between text-sm">
                <span>Assam</span>
                <PlaneTakeoff size={20} className="text-muted" />
                <span>Dubai</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-gray-200">
                <div className="h-full w-[65%] rounded-full bg-sidebar" />
              </div>
              <p className="mt-2 font-label text-[11px] text-muted">Est. Arrival: Tomorrow, 14:00 GST</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className={`${card} p-5`}>
            <h2 className="flex items-center gap-2 font-heading text-xl font-medium">
              <Snowflake size={20} className="text-orange-500" />
              Critical Temperature
            </h2>
            <div className="mt-3 space-y-3">
              {temperatures.map((t) => (
                <div key={t.id} className={`rounded border-l-4 bg-[#eef2ec] p-3 ${t.bar}`}>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">{t.id}</p>
                    <span className={`rounded-sm px-2 py-0.5 text-[10px] font-medium ${t.badge}`}>{t.state}</span>
                  </div>
                  <div className="flex items-end justify-between gap-2">
                    <p className="text-[13px] text-muted">{t.cargo}</p>
                    <p className={`mt-1 ${t.text}`}>
                      {t.reading}
                      <span className="text-[10px] text-muted">{t.target}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`${card} p-5`}>
            <h2 className="font-heading text-xl font-medium">Port Updates</h2>
            <ul className="mt-3">
              {portUpdates.map((update) => (
                <li key={update.text} className="relative border-l border-line pb-5 pl-4 last:pb-0">
                  <span className={`absolute -left-[5px] top-1.5 size-2.5 rounded-full ${update.dot}`} />
                  <p className="text-sm text-muted">{update.time}</p>
                  <p className="mt-0.5 text-sm font-medium">{update.text}</p>
                  <p className={`mt-0.5 font-label text-xs ${update.refStyle}`}>{update.ref}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className={`${card} mt-6 overflow-hidden`}>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-white px-5 py-5">
          <h2 className="font-heading text-xl font-medium">Active Shipments Table</h2>
          <div className="relative">
            <ListFilter size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" />
            <select
              aria-label="Filter by status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="h-10 appearance-none rounded border border-line bg-[#eef2ec] pl-9 pr-9 text-sm outline-none focus:border-primary"
            >
              <option value="">All Statuses</option>
              {Object.keys(statusStyles).map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            <ChevronDown size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead className="bg-white font-label text-xs text-muted">
              <tr className="h-12 border-b border-line">
                {["Bill of Lading #", "Destination", "Expected Arrival", "Freight Status", "Temp Control"].map((heading) => (
                  <th key={heading} className="px-4 font-semibold">{heading}</th>
                ))}
                <th className="px-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {rows.map((s) => {
                const Icon = s.icon;
                const TempIcon = temperatureStyles[s.tempState].icon;

                return (
                  <tr key={s.id} className="h-[73px] hover:bg-white">
                    <td className="px-4">
                      <div className="flex items-center gap-3">
                        <span className="flex size-8 items-center justify-center rounded bg-[#e4e8e1] text-sidebar">
                          <Icon size={16} />
                        </span>
                        <div>
                          <p className="font-semibold">{s.id}</p>
                          <p className="text-xs text-muted">{s.cargo}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4">
                      <p>{s.city}</p>
                      <p className="text-xs text-muted">{s.port}</p>
                    </td>
                    <td className={`px-4 ${s.status === "Delayed" ? "text-red-700" : ""}`}>{s.arrival}</td>
                    <td className="px-4">
                      <span className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs ${statusStyles[s.status].pill}`}>
                        <span className={`size-1.5 rounded-full ${statusStyles[s.status].dot}`} />
                        {s.status}
                      </span>
                    </td>
                    <td className="px-4">
                      <span className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs ${temperatureStyles[s.tempState].style}`}>
                        <TempIcon size={13} />
                        {s.temperature}
                      </span>
                    </td>
                    <td className="px-4 text-right">
                      <button type="button" onClick={() => setSelected(s)} aria-label={`View ${s.id}`} className="rounded p-2 text-muted hover:bg-panel">
                        <Eye size={19} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {rows.length === 0 && <p className="px-5 py-10 text-center text-sm text-muted">No shipments found.</p>}
      </section>

      {selected && (
        <Modal title={selected.id} onClose={closeDetails}>
          <DetailList
            rows={[
              ["Cargo", selected.cargo],
              ["Destination", `${selected.city} (${selected.port})`],
              ["Expected Arrival", selected.arrival],
              ["Freight Status", selected.status],
              ["Temp Control", selected.temperature],
            ]}
          />
        </Modal>
      )}
    </div>
  );
}
