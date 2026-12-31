import { useState } from "react";
import { Map } from "lucide-react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Polyline,
  Tooltip,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

import {
  assamHub,
  shipmentRoutes,
} from "../../../data/shipmentRoutes";

import { createCurvedRoute } from "../../../utils/createCurvedRoute";
import ActiveRouteCard from "./ActiveRouteCard";

const GlobalRoutes = () => {
  const [activeRouteId, setActiveRouteId] = useState(1);

  const activeRoute = shipmentRoutes.find(
    (route) => route.id === activeRouteId
  );

  return (
    <div className="min-w-0 overflow-hidden rounded-lg border border-line bg-panel">
      {/* Card Header */}
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <Map size={18} className="text-primary" />

          <h2 className="font-semibold text-ink">
            Global Routes
          </h2>
        </div>

        <span className="rounded bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
          Assam Hub
        </span>
      </div>

      {/* Map Wrapper */}
      <div className="relative isolate">
        <MapContainer
          bounds={[
            [0, 0],
            [58, 110],
          ]}
          boundsOptions={{ padding: [20, 20] }}
          minZoom={2}
          maxZoom={10}
          scrollWheelZoom={false}
          className="h-[380px] w-full bg-panel sm:h-[450px] xl:h-[480px]"
        >
          {/* Map Tiles */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Shipment Routes */}
          {shipmentRoutes.map((route) => {
            const isActive = route.id === activeRouteId;

            const positions = createCurvedRoute(
              assamHub.position,
              route.position
            );

            return (
              <Polyline
                key={route.id}
                positions={positions}
                pathOptions={{
                  color: isActive ? "#003c21" : "#16834a",
                  weight: isActive ? 4 : 2.5,
                  opacity: isActive ? 1 : 0.65,
                }}
                eventHandlers={{
                  click: () => setActiveRouteId(route.id),
                }}
              >
                <Tooltip>
                  {route.origin} → {route.destination}
                </Tooltip>
              </Polyline>
            );
          })}

          {/* Assam Hub Outer Circle */}
          <CircleMarker
            center={assamHub.position}
            radius={15}
            interactive={false}
            pathOptions={{
              stroke: false,
              fillColor: "#22c55e",
              fillOpacity: 0.2,
            }}
          />

          {/* Assam Hub Marker */}
          <CircleMarker
            center={assamHub.position}
            radius={7}
            pathOptions={{
              color: "#ffffff",
              weight: 2,
              fillColor: "#16a34a",
              fillOpacity: 1,
            }}
          >
            <Tooltip permanent direction="right" offset={[8, 0]}>
              Assam Hub
            </Tooltip>
          </CircleMarker>

          {/* Destination Markers */}
          {shipmentRoutes.map((route) => (
            <CircleMarker
              key={route.id}
              center={route.position}
              radius={route.id === activeRouteId ? 8 : 5}
              pathOptions={{
                color: "#ffffff",
                weight: 2,
                fillColor: "#065435",
                fillOpacity: 1,
              }}
              eventHandlers={{
                click: () => setActiveRouteId(route.id),
              }}
            >
              <Tooltip direction="top">
                <div>
                  <strong>{route.destination}</strong>
                  <br />
                  {route.country}
                  <br />
                  {route.status}
                </div>
              </Tooltip>
            </CircleMarker>
          ))}
        </MapContainer>

        <ActiveRouteCard route={activeRoute} />
      </div>
    </div>
  );
};

export default GlobalRoutes;