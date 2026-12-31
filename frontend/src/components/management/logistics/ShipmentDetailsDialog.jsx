import { Ship } from "lucide-react";
import Dialog from "../../common/Dialog";
import ShipmentProductIcon from "./ShipmentProductIcon";
import {
  FreightStatusBadge,
  TemperatureBadge,
} from "./ShipmentBadges";
import { formatDate } from "../../../utils/formatDate";

const ShipmentDetailsDialog = ({
  shipment,
  isOpen,
  onClose,
}) => {
  if (!shipment) return null;

  const isTemperatureMonitored =
    shipment.temperature != null &&
    shipment.minTemperature != null &&
    shipment.maxTemperature != null;

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      title="Shipment Details"
    >
      <div className="space-y-6">
        {/* Product Information */}
        <div className="flex items-center gap-4">
          <ShipmentProductIcon
            category={shipment.category}
          />

          <div className="min-w-0 space-y-1">
            <h3 className="text-xl font-semibold text-ink">
              {shipment.billOfLading}
            </h3>

            <p className="text-sm text-muted">
              {shipment.product} · {shipment.category}
            </p>

            <FreightStatusBadge status={shipment.status} />
          </div>
        </div>

        {/* Shipment Route */}
        <div className="space-y-4 rounded-lg border border-line bg-white/50 p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-xs text-muted">Origin</p>

              <p className="mt-1 text-sm font-semibold text-ink">
                {shipment.origin}
              </p>
            </div>

            <Ship
              size={24}
              className="shrink-0 text-primary"
            />

            <div className="min-w-0 flex-1 text-right">
              <p className="text-xs text-muted">
                Destination
              </p>

              <p className="mt-1 text-sm font-semibold text-ink">
                {shipment.destination}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs text-muted">
                Shipment Progress
              </span>

              <span className="text-sm font-semibold text-primary">
                {shipment.progress}%
              </span>
            </div>

            <div className="h-2 overflow-hidden rounded-full bg-primary/10">
              <div
                className="h-full rounded-full bg-primary"
                style={{
                  width: `${shipment.progress}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Shipment Information */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <p className="mb-1 text-sm text-muted">
              Destination Port
            </p>

            <p className="font-medium text-ink">
              {shipment.port}
            </p>
          </div>

          <div>
            <p className="mb-1 text-sm text-muted">
              Expected Arrival
            </p>

            <p className="font-medium text-ink">
              {formatDate(shipment.expectedArrival)}
            </p>
          </div>

          <div>
            <p className="mb-1 text-sm text-muted">
              Shipment Quantity
            </p>

            <p className="text-xl font-semibold text-ink">
              {shipment.quantity.toLocaleString("en-IN")}{" "}
              {shipment.unit}
            </p>
          </div>

          <div>
            <p className="mb-2 text-sm text-muted">
              Temperature Control
            </p>

            <TemperatureBadge
              temperature={shipment.temperature}
              minTemperature={shipment.minTemperature}
              maxTemperature={shipment.maxTemperature}
            />
          </div>

          {isTemperatureMonitored && (
            <>
              <div>
                <p className="mb-1 text-sm text-muted">
                  Current Temperature
                </p>

                <p className="font-medium text-ink">
                  {shipment.temperature}°C
                </p>
              </div>

              <div>
                <p className="mb-1 text-sm text-muted">
                  Target Temperature
                </p>

                <p className="font-medium text-ink">
                  {shipment.minTemperature} to{" "}
                  {shipment.maxTemperature}°C
                </p>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-line pt-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-sidebar"
          >
            Close
          </button>
        </div>
      </div>
    </Dialog>
  );
};

export default ShipmentDetailsDialog;