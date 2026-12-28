import { Download } from "lucide-react";

const StockPageHeader = ({ onExport }) => {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">
          Stock Management
        </h1>

        <p className="mt-1 text-sm text-muted">
          Manage global inventory, monitor stock levels, and oversee export compliance.
        </p>
      </div>

      <button
        type="button"
        onClick={onExport}
        className="flex shrink-0 items-center justify-center gap-2 self-start rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white sm:self-auto"
      >
        <Download size={16} />
        Export Report
      </button>
    </div>
  );
};

export default StockPageHeader;