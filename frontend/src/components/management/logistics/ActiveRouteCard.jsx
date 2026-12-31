import { Ship } from "lucide-react";

const ActiveRouteCard = ({ route }) => {
  if (!route) return null;

  return (
    <div className="absolute bottom-7 left-3 z-[500] w-56 max-w-[calc(100%-1.5rem)] rounded-lg border border-line bg-white/95 p-3 shadow-md backdrop-blur-sm sm:left-4 sm:w-64 sm:p-4">
      <p className="mb-3 text-xs font-semibold text-muted">
        Active Route Highlight
      </p>

      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-semibold text-ink">
          {route.origin}
        </span>

        <Ship size={17} className="shrink-0 text-primary" />

        <span className="text-sm font-semibold text-ink">
          {route.destination}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-primary/10">
        <div
          className="h-full rounded-full bg-primary transition-all duration-500"
          style={{ width: `${route.progress}%` }}
        />
      </div>

      <div className="mt-1 flex justify-end">
        <span className="text-[10px] text-muted">
          {route.progress}%
        </span>
      </div>

      <p className="mt-2 text-[11px] text-muted">
        Est. Arrival: {route.estimatedArrival}
      </p>
    </div>
  );
};

export default ActiveRouteCard;