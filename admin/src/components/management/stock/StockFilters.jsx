import { Table2, LayoutGrid } from "lucide-react";

const categories = [
  "Nuts & Seeds",
  "Spices",
  "Meat & Poultry",
  "Vegetables",
  "Fruits",
  "Grains",
];

const licenseStatuses = ["Approved", "Pending", "Expired"];

const StockFilters = ({
  category,
  setCategory,
  licenseStatus,
  setLicenseStatus,
  view,
  setView,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-line bg-panel p-4">
      {/* Filters */}
      <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
        <select
          aria-label="Filter by category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="min-w-0 flex-1 cursor-pointer rounded-md border border-line bg-white/50 px-3 py-2 text-sm text-ink outline-none focus:border-primary sm:min-w-40"
        >
          <option value="all">All Categories</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          aria-label="Filter by license status"
          value={licenseStatus}
          onChange={(e) => setLicenseStatus(e.target.value)}
          className="min-w-0 flex-1 cursor-pointer rounded-md border border-line bg-white/50 px-3 py-2 text-sm text-ink outline-none focus:border-primary sm:min-w-40"
        >
          <option value="all">License Status</option>

          {licenseStatuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>

      {/* View Switcher */}
      <div className="ml-auto flex items-center gap-2">
        <span className="mr-1 text-sm text-muted">View:</span>

        <button
          type="button"
          aria-label="Table view"
          aria-pressed={view === "table"}
          onClick={() => setView("table")}
          className={`cursor-pointer rounded-md p-2 transition-colors ${
            view === "table"
              ? "bg-primary/10 text-primary"
              : "text-muted hover:bg-primary/5"
          }`}
        >
          <Table2 size={20} />
        </button>

        <button
          type="button"
          aria-label="Grid view"
          aria-pressed={view === "grid"}
          onClick={() => setView("grid")}
          className={`cursor-pointer rounded-md p-2 transition-colors ${
            view === "grid"
              ? "bg-primary/10 text-primary"
              : "text-muted hover:bg-primary/5"
          }`}
        >
          <LayoutGrid size={20} />
        </button>
      </div>
    </div>
  );
};

export default StockFilters;