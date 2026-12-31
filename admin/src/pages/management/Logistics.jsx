import { useState } from "react";
import { useOutletContext } from "react-router-dom";

import LogisticsPageHeader from "../../components/management/logistics/LogisticsPageHeader";
import LogisticsStats from "../../components/management/logistics/LogisticsStats";
import GlobalRoutes from "../../components/management/logistics/GlobalRoutes";
import CriticalTemperature from "../../components/management/logistics/CriticalTemperature";
import PortUpdates from "../../components/management/logistics/PortUpdates";
import ShipmentTable from "../../components/management/logistics/ShipmentTable";
import ShipmentDetailsDialog from "../../components/management/logistics/ShipmentDetailsDialog";

import { initialShipments } from "../../data/shipments";
import { exportToCSV } from "../../utils/exportToCSV";

const Logistics = () => {
  const { searchQuery } = useOutletContext();

  const shipments = initialShipments;

  const [status, setStatus] = useState("all");
  const [selectedShipment, setSelectedShipment] = useState(null);

  // Summary Statistics
  const activeShipments = shipments.filter(
    (shipment) => shipment.status !== "Delivered"
  ).length;

  const inTransit = shipments.filter(
    (shipment) => shipment.status === "In Transit"
  ).length;

  const delayed = shipments.filter(
    (shipment) => shipment.status === "Delayed"
  ).length;

  // Search and Filtering
  const normalizedQuery = (searchQuery || "")
    .trim()
    .toLowerCase();

  const filteredShipments = shipments.filter((shipment) => {
    const matchesStatus =
      status === "all" || shipment.status === status;

    const matchesSearch = [
      shipment.billOfLading,
      shipment.product,
      shipment.category,
      shipment.origin,
      shipment.destination,
      shipment.port,
    ].some((value) =>
      value.toLowerCase().includes(normalizedQuery)
    );

    return matchesStatus && matchesSearch;
  });

  // Export Manifest
  const handleExportManifest = () => {
    if (filteredShipments.length === 0) return;

    const columns = [
      { label: "Bill of Lading", key: "billOfLading" },
      { label: "Product", key: "product" },
      { label: "Category", key: "category" },
      { label: "Origin", key: "origin" },
      { label: "Destination", key: "destination" },
      { label: "Port", key: "port" },
      { label: "Expected Arrival", key: "expectedArrival" },
      { label: "Freight Status", key: "status" },
      { label: "Quantity", key: "quantity" },
      { label: "Unit", key: "unit" },
      { label: "Temperature (°C)", key: "temperature" },
      { label: "Progress (%)", key: "progress" },
    ];

    exportToCSV(
      filteredShipments,
      columns,
      "shipment-manifest.csv"
    );
  };

  return (
    <section className="flex flex-col gap-6">
      {/* Page Header */}
      <LogisticsPageHeader
        onExport={handleExportManifest}
        disabled={filteredShipments.length === 0}
      />

      {/* Summary Cards */}
      <LogisticsStats
        active={activeShipments}
        inTransit={inTransit}
        delayed={delayed}
      />

      {/* Routes and Monitoring */}
      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-3">
        <div className="min-w-0 xl:col-span-2">
          <GlobalRoutes />
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-1">
          <CriticalTemperature />
          <PortUpdates />
        </div>
      </div>

      {/* Shipments Table */}
      <ShipmentTable
        shipments={filteredShipments}
        totalShipments={shipments.length}
        status={status}
        setStatus={setStatus}
        onView={setSelectedShipment}
      />

      {/* Shipment Details Dialog */}
      {selectedShipment && (
        <ShipmentDetailsDialog
          shipment={selectedShipment}
          isOpen={true}
          onClose={() => setSelectedShipment(null)}
        />
      )}
    </section>
  );
};

export default Logistics;