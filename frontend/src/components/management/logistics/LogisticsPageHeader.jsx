import { Download } from "lucide-react";

const LogisticsPageHeader = ({ onExport, disabled = false }) => {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink">
          Export Logistics
        </h1>

        <p className="mt-1 text-sm text-muted">
          Track B2B shipments and monitor global export routes.
        </p>
      </div>

      <button
        type="button"
        onClick={onExport}
        disabled={disabled}
        className="flex shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:text-primary sm:self-auto"
      >
        <Download size={16} />
        Export Manifest
      </button>
    </div>
  );
};

export default LogisticsPageHeader;