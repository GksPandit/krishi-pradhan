import { Link } from "react-router-dom";
import {
  UsersRound,
  ReceiptText,
  Warehouse,
  ClipboardList,
  TrendingUp,
  Minus,
  TriangleAlert,
  Calendar,
  ArrowRight,
  Truck,
  BadgeCheck,
  ClipboardPaste,
  UserPlus,
} from "lucide-react";
import veggies from "../../assets/admin/category-veggies.jpg";
import makhana from "../../assets/admin/category-makhana.jpg";
import poultry from "../../assets/admin/category-poultry.jpg";
import fruits from "../../assets/admin/category-fruits.jpg";

const stats = [
  { title: "Total Users (B2B)", value: "2,482", icon: UsersRound, iconStyle: "bg-[#e3eee9] text-sidebar", note: "+12.5% this month", noteIcon: TrendingUp, noteStyle: "text-green-700" },
  { title: "Active Orders", value: "184", icon: ReceiptText, iconStyle: "bg-[#fff0c9] text-[#3d2f00]", note: "+5.2% this week", noteIcon: TrendingUp, noteStyle: "text-green-700" },
  { title: "Total Stock (Tonnes)", value: "9,847", icon: Warehouse, iconStyle: "bg-accent text-sidebar", note: "Stable inventory", noteIcon: Minus, noteStyle: "text-muted" },
  { title: "Pending Certs", value: "34", icon: ClipboardList, iconStyle: "bg-[#fff1e4] text-orange-600", note: "Requires attention", noteIcon: TriangleAlert, noteStyle: "text-orange-600", valueStyle: "text-orange-600" },
];

const origins = [
  { state: "Assam", name: "Veggies", tonnes: "2.4k Tonnes", image: veggies },
  { state: "Bihar", name: "Makhana", tonnes: "850 Tonnes", image: makhana },
  { state: "Punjab", name: "Poultry", tonnes: "1.2k Tonnes", image: poultry },
  { state: "Himachal", name: "Organic Fruits", tonnes: "3.1k Tonnes", image: fruits },
];

const activity = [
  { title: "Shipment #4024 Dispatched", text: "20 Tonnes of Makhana en route to UAE.", time: "2 mins ago", icon: Truck, style: "bg-accent text-sidebar" },
  { title: "FSSAI License Approved", text: "Assam Veggies batch #882 cleared quality check.", time: "1 hour ago", icon: BadgeCheck, style: "bg-[#dfe9e0] text-green-800" },
  { title: "Low Stock Alert", text: "Organic Apples stock below 15% threshold.", time: "3 hours ago", icon: ClipboardPaste, style: "bg-[#ffe7d1] text-orange-600" },
  { title: "New B2B Partner", text: "AgroGlobal LLC registered for wholesale.", time: "Yesterday", icon: UserPlus, style: "bg-[#e3e5e0] text-muted" },
];

const months = [
  { imports: 42, exports: 63 },
  { imports: 32, exports: 74 },
  { imports: 53, exports: 90 },
  { imports: 68, exports: 90 },
];

const card = "rounded-lg border border-line bg-white shadow-sm";
const cardTitle = "font-heading text-base font-medium text-sidebar";

function Legend({ color, label }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={`size-3 rounded-sm ${color}`} />
      {label}
    </span>
  );
}

export default function Dashboard() {
  return (
    <div className="mx-auto max-w-[1400px]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-base font-medium text-sidebar">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-base text-muted">
            Real-time agricultural trade metrics and logistics status.
          </p>
        </div>
        <p className="flex items-center gap-2 rounded border border-line bg-[#eef2ec] px-3 py-1.5 text-sm text-muted">
          <Calendar size={15} />
          Today, Oct 24
        </p>
      </div>

      <section className="mt-7 grid items-start gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ title, value, icon: Icon, iconStyle, note, noteIcon: NoteIcon, noteStyle, valueStyle }) => (
          <div key={title} className={`${card} flex min-h-40 flex-col p-6`}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="max-w-28 text-base leading-6 text-muted">{title}</p>
                <p className={`mt-1 text-base ${valueStyle ?? ""}`}>{value}</p>
              </div>
              <span className={`flex size-11 shrink-0 items-center justify-center rounded-lg ${iconStyle}`}>
                <Icon size={22} />
              </span>
            </div>
            <p className={`mt-3 flex items-center gap-1 text-sm ${noteStyle}`}>
              <NoteIcon size={14} />
              {note}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[minmax(0,616fr)_minmax(0,296fr)]">
        <div className={`${card} p-6`}>
          <div className="flex items-center justify-between">
            <h2 className={cardTitle}>Popular Origin Categories</h2>
            <Link to="/admin/stock-management" className="flex items-center gap-1 font-heading text-base font-medium text-sidebar hover:underline">
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {origins.map((origin) => (
              <article key={origin.name} className="min-h-[28rem] overflow-hidden rounded border border-line max-md:min-h-0">
                <div className="relative aspect-square">
                  <img src={origin.image} alt={origin.name} className="size-full object-cover" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-2 left-2 text-base text-white">{origin.state}</span>
                </div>
                <div className="p-3">
                  <h3 className="text-base font-semibold text-sidebar">{origin.name}</h3>
                  <p className="mt-1 text-base text-muted">{origin.tonnes}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className={`${card} p-6`}>
          <h2 className={cardTitle}>Recent Activity</h2>
          <ul className="mt-6 space-y-4">
            {activity.map(({ title, text, time, icon: Icon, style }) => (
              <li key={title} className="flex gap-3">
                <span className={`flex size-7 shrink-0 items-center justify-center rounded-md ${style}`}>
                  <Icon size={14} />
                </span>
                <div>
                  <p className="text-base font-medium leading-6">{title}</p>
                  <p className="mt-0.5 text-sm text-muted">{text}</p>
                  <p className="mt-1 text-[15px] text-gray-500">{time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-8 grid items-start gap-6 xl:grid-cols-2">
        <div className={`${card} p-6`}>
          <h2 className={cardTitle}>Export vs Import Volume</h2>
          <p className="text-base text-muted">Monthly trends (Tonnes)</p>

          <div className="relative mt-2 h-52 border-b border-l border-line/60">
            <div className="absolute right-4 top-0 flex gap-4 text-xs text-muted">
              <Legend color="bg-sidebar" label="Imports" />
              <Legend color="bg-accent" label="Exports" />
            </div>
            <div className="flex h-full items-end justify-between px-2 pb-2">
              {months.flatMap((month, index) => [
                <span key={`i${index}`} title={`Imports ${month.imports}`} className="w-[8.5%] rounded-t-sm bg-[#37765a]" style={{ height: `${month.imports}%` }} />,
                <span key={`e${index}`} title={`Exports ${month.exports}`} className="w-[8.5%] rounded-t-sm bg-[#d3f25a]" style={{ height: `${month.exports}%` }} />,
              ])}
            </div>
          </div>
        </div>

        <div className={`${card} p-6`}>
          <h2 className={cardTitle}>Category Distribution</h2>
          <p className="text-base text-muted">Active inventory share</p>

          <div className="mx-auto mt-1 flex size-48 flex-col items-center justify-center rounded-xl border-[15px] border-sidebar">
            <p className="text-base text-sidebar">4</p>
            <p className="text-base text-muted">Major Cats</p>
          </div>

          <div className="mt-6 flex justify-center gap-6 text-xs text-muted">
            <Legend color="bg-sidebar" label="Veggies" />
            <Legend color="bg-accent" label="Makhana" />
            <Legend color="bg-amber-400" label="Poultry" />
          </div>
        </div>
      </section>
    </div>
  );
}
