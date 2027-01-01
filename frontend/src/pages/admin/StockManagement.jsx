import { useCallback, useState } from "react";
import { useOutletContext } from "react-router-dom";
import {
  Download,
  LayoutGrid,
  Rows3,
  MapPin,
  MoreHorizontal,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  Hourglass,
  Package,
} from "lucide-react";
import Modal, { DetailList } from "../../components/admin/Modal";
import { categories } from "../../data/inventory";
import { downloadCsv } from "../../utils/downloadCsv";

const PAGE_SIZE = 3;
// Total shown in the design; only a few demo rows exist until the API is connected.
const CATALOG_TOTAL = 248;
const CATALOG_PAGES = 12;

function getStockStatus(quantity) {
  if (quantity === 0) {
    return { label: "Out of Stock", style: "bg-red-50 text-red-700 border-red-200", dot: "bg-red-600" };
  }
  if (quantity < 5000) {
    return { label: "Low Stock", style: "bg-orange-50 text-orange-600 border-orange-200", dot: "bg-orange-500" };
  }
  return { label: "In Stock", style: "bg-green-50 text-green-700 border-green-200", dot: "bg-green-700" };
}

function StockBadge({ quantity }) {
  const stock = getStockStatus(quantity);

  return (
    <span className={`mt-1 inline-flex items-center gap-1.5 rounded border px-2 py-1 text-[11px] font-medium ${stock.style}`}>
      <span className={`size-1.5 rounded-full ${stock.dot}`} />
      {stock.label}
    </span>
  );
}

function ProductImage({ product, className }) {
  return product.image ? (
    <img src={product.image} alt={product.name} className={`${className} rounded border border-line object-cover`} />
  ) : (
    <span className={`${className} flex shrink-0 items-center justify-center rounded border border-line bg-panel text-muted`}>
      <Package size={18} />
    </span>
  );
}

function Filter({ label, value, onChange, options }) {
  return (
    <div className="relative">
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 w-40 appearance-none rounded border border-line bg-[#eef2ec] px-4 pr-9 text-sm outline-none focus:border-primary"
      >
        <option value="">{label}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <ChevronDown size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
    </div>
  );
}

const pagerButton =
  "rounded border border-line p-0.5 hover:bg-white disabled:opacity-40 disabled:cursor-default";

export default function StockManagement() {
  const { searchQuery, products } = useOutletContext();

  const [category, setCategory] = useState("");
  const [license, setLicense] = useState("");
  const [view, setView] = useState("list");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const closeDetails = useCallback(() => setSelected(null), []);

  const search = searchQuery.trim().toLowerCase();
  const filtered = products.filter(
    (product) =>
      [product.name, product.category, product.origin].some((field) =>
        field.toLowerCase().includes(search),
      ) &&
      (!category || product.category === category) &&
      (!license || product.license === license),
  );

  const isFiltered = Boolean(search || category || license);
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const start = (currentPage - 1) * PAGE_SIZE;
  const rows = filtered.slice(start, start + PAGE_SIZE);

  const total = isFiltered ? filtered.length : CATALOG_TOTAL;
  const totalPages = isFiltered ? pageCount : CATALOG_PAGES;

  const changeFilter = (setter) => (value) => {
    setter(value);
    setPage(1);
  };

  const exportReport = () =>
    downloadCsv(
      "krishi-pradhan-inventory.csv",
      ["Product", "Description", "Category", "Origin", "Stock (kg)", "Grade", "License"],
      filtered.map((p) => [p.name, p.description, p.category, p.origin, p.quantity, p.grade, p.license]),
    );

  const viewButton = (id, label, Icon) => (
    <button
      type="button"
      onClick={() => setView(id)}
      aria-label={label}
      aria-pressed={view === id}
      className={`rounded p-2 ${view === id ? "border border-line bg-[#e4e8e1] text-sidebar" : "text-muted"}`}
    >
      <Icon size={20} />
    </button>
  );

  return (
    <div className="mx-auto max-w-[1400px]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-[32px] font-semibold leading-10">Stock Management</h1>
          <p className="mt-1 text-sm text-muted">
            Manage global inventory, monitor stock levels, and oversee export compliance.
          </p>
        </div>
        <button
          type="button"
          onClick={exportReport}
          className="flex h-8 items-center gap-2 rounded border border-primary px-4 font-label text-xs font-semibold tracking-wide text-primary hover:bg-primary hover:text-white"
        >
          <Download size={15} />
          Export Report
        </button>
      </div>

      <section className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-line bg-panel px-4 py-5">
        <div className="flex flex-wrap gap-4">
          <Filter label="All Categories" value={category} onChange={changeFilter(setCategory)} options={categories} />
          <Filter label="License Status" value={license} onChange={changeFilter(setLicense)} options={["Approved", "Pending"]} />
        </div>
        <div className="flex items-center gap-3">
          <span className="font-label text-xs font-semibold text-muted">View:</span>
          {viewButton("list", "List view", Rows3)}
          {viewButton("grid", "Grid view", LayoutGrid)}
        </div>
      </section>

      <section className="mt-6 overflow-hidden rounded-lg border border-line bg-panel shadow-sm">
        {view === "list" ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead className="bg-[#eef2ec] font-label text-xs text-muted">
                <tr className="h-16 border-b border-line">
                  {["Product Details", "Category", "Origin", "Stock Qty", "Quality"].map((heading) => (
                    <th key={heading} className="px-4 font-semibold">{heading}</th>
                  ))}
                  <th className="w-24 px-4 font-semibold">Export License</th>
                  <th className="px-4 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rows.map((product) => (
                  <tr key={product.id} className="group h-[83px] hover:bg-white">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <ProductImage product={product} className="size-10" />
                        <div className="max-w-32">
                          <p className="font-semibold leading-5">{product.name}</p>
                          <p className="mt-0.5 text-xs text-muted">{product.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="max-w-32 px-4">{product.category}</td>
                    <td className="px-4">
                      <span className="flex items-center gap-1">
                        <MapPin size={14} className="shrink-0 text-muted" />
                        {product.origin}
                      </span>
                    </td>
                    <td className="px-4">
                      <p>{product.quantity.toLocaleString("en-US")} kg</p>
                      <StockBadge quantity={product.quantity} />
                    </td>
                    <td className="px-4">
                      <span
                        className={`inline-block w-14 rounded-sm px-2 py-1 font-label text-xs font-semibold leading-5 ${
                          product.grade === "A" ? "bg-accent text-[#4d5f00]" : "bg-[#e1e4de]"
                        }`}
                      >
                        Grade {product.grade}
                      </span>
                    </td>
                    <td className="px-4">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
                          product.license === "Approved"
                            ? "border-[#8fe3b5] bg-[#b4f3cf] text-[#0b5b36]"
                            : "border-line bg-[#e1e4de] text-muted"
                        }`}
                      >
                        {product.license === "Approved" ? <CircleCheck size={13} /> : <Hourglass size={13} />}
                        {product.license}
                      </span>
                    </td>
                    <td className="px-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelected(product)}
                        aria-label={`View ${product.name}`}
                        className="rounded p-2 text-muted opacity-0 hover:bg-panel focus:opacity-100 group-hover:opacity-100"
                      >
                        <MoreHorizontal size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid gap-4 p-4 sm:grid-cols-2 xl:grid-cols-3">
            {rows.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => setSelected(product)}
                className="rounded-lg border border-line bg-white p-4 text-left hover:border-primary"
              >
                <div className="flex gap-3">
                  <ProductImage product={product} className="size-16" />
                  <div>
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-xs text-muted">{product.description}</p>
                    <p className="mt-1 text-xs text-muted">{product.origin}</p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                  <span className="text-sm">{product.quantity.toLocaleString("en-US")} kg</span>
                  <StockBadge quantity={product.quantity} />
                </div>
              </button>
            ))}
          </div>
        )}

        {rows.length === 0 && (
          <p className="px-5 py-12 text-center text-sm text-muted">No inventory products found.</p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-4">
          <p className="text-sm text-muted">
            Showing {rows.length ? start + 1 : 0}-{start + rows.length} of {total} items
          </p>
          <div className="flex items-center gap-4">
            <button type="button" className={pagerButton} aria-label="Previous page" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>
              <ChevronLeft size={14} />
            </button>
            <span className="font-label text-xs font-semibold">
              Page {currentPage} of {totalPages}
            </span>
            <button type="button" className={pagerButton} aria-label="Next page" disabled={currentPage >= pageCount} onClick={() => setPage(currentPage + 1)}>
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {selected && (
        <Modal title={selected.name} onClose={closeDetails}>
          <DetailList
            rows={[
              ["Description", selected.description || "—"],
              ["Category", selected.category],
              ["Origin", selected.origin],
              ["Quantity", `${selected.quantity.toLocaleString("en-US")} kg`],
              ["Quality", `Grade ${selected.grade}`],
              ["Export License", selected.license],
            ]}
          />
        </Modal>
      )}
    </div>
  );
}
