import { Eye, ListFilter, PackageSearch } from "lucide-react";
import ShipmentProductIcon from "./ShipmentProductIcon";
import {
  FreightStatusBadge,
  TemperatureBadge,
} from "./ShipmentBadges";
import { formatDate } from "../../../utils/formatDate";

const statuses = [
  "In Transit",
  "Customs Hold",
  "Delayed",
  "Pending",
  "Delivered",
];

const columns = [
  "Bill of Lading #",
  "Destination",
  "Expected Arrival",
  "Freight Status",
  "Temp Control",
  "Actions",
];

const ShipmentTable = ({
  shipments,
  totalShipments,
  status,
  setStatus,
  onView,
}) => {
  return (
    <section className="min-w-0 overflow-hidden rounded-lg border border-line bg-panel">
      {/* Table Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-4">
        <h2 className="font-semibold text-ink">
          Active Shipments Table
        </h2>

        <div className="flex items-center gap-2 rounded-md border border-line bg-white/50 px-3">
          <ListFilter size={16} className="text-muted" />

          <select
            aria-label="Filter shipments by status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="cursor-pointer bg-transparent py-2 text-sm text-ink outline-none"
          >
            <option value="all">All Statuses</option>

            {statuses.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Scrollable Table */}
      <div className="scrollbar-thin-custom overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
          <thead className="border-b border-line bg-white/40">
            <tr>
              {columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="whitespace-nowrap px-4 py-3 text-xs font-semibold text-muted"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-line">
            {shipments.map((shipment) => (
              <tr
                key={shipment.id}
                className="transition-colors hover:bg-primary/5"
              >
                {/* Bill of Lading */}
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <ShipmentProductIcon
                      category={shipment.category}
                    />

                    <div>
                      <p className="whitespace-nowrap text-sm font-semibold text-ink">
                        {shipment.billOfLading}
                      </p>

                      <p className="mt-0.5 text-xs text-muted">
                        {shipment.product}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Destination */}
                <td className="px-4 py-4">
                  <p className="whitespace-nowrap text-sm font-medium text-ink">
                    {shipment.destination}
                  </p>

                  <p className="mt-0.5 text-xs text-muted">
                    {shipment.port}
                  </p>
                </td>

                {/* Expected Arrival */}
                <td className="whitespace-nowrap px-4 py-4 text-sm text-ink">
                  {formatDate(shipment.expectedArrival)}
                </td>

                {/* Freight Status */}
                <td className="px-4 py-4">
                  <FreightStatusBadge
                    status={shipment.status}
                  />
                </td>

                {/* Temperature Control */}
                <td className="px-4 py-4">
                  <TemperatureBadge
                    temperature={shipment.temperature}
                    minTemperature={shipment.minTemperature}
                    maxTemperature={shipment.maxTemperature}
                  />
                </td>

                {/* Actions */}
                <td className="px-4 py-4">
                  <button
                    type="button"
                    title="View shipment details"
                    aria-label={`View ${shipment.billOfLading}`}
                    onClick={() => onView(shipment)}
                    className="cursor-pointer rounded-md p-2 text-muted transition-colors hover:bg-primary/10 hover:text-primary"
                  >
                    <Eye size={18} />
                  </button>
                </td>
              </tr>
            ))}

            {/* Empty State */}
            {shipments.length === 0 && (
              <tr>
                <td colSpan={columns.length}>
                  <div className="flex flex-col items-center justify-center gap-2 px-4 py-14 text-center">
                    <PackageSearch
                      size={36}
                      strokeWidth={1.5}
                      className="text-muted"
                    />

                    <p className="font-medium text-ink">
                      No shipments found
                    </p>

                    <p className="text-sm text-muted">
                      Try changing your search or status filter.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Table Footer */}
      <div className="border-t border-line px-4 py-3">
        <p className="text-xs text-muted">
          Showing {shipments.length} of {totalShipments} shipments
        </p>
      </div>
    </section>
  );
};

export default ShipmentTable;