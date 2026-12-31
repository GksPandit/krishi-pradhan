import { Snowflake } from "lucide-react";
import { temperatureReadings } from "../../../data/temperatureReadings";

const CriticalTemperature = () => {
  return (
    <section className="rounded-lg border border-line bg-panel p-4">
      {/* Section Header */}
      <div className="mb-4 flex items-center gap-2">
        <Snowflake size={19} className="text-amber-500" />

        <h2 className="font-semibold text-ink">
          Critical Temperature
        </h2>
      </div>

      {/* Temperature Readings */}
      <div className="space-y-3">
        {temperatureReadings.map((reading) => {
          const isOptimal =
            reading.temperature >= reading.minTemperature &&
            reading.temperature <= reading.maxTemperature;

          return (
            <div
              key={reading.id}
              className={`flex items-center justify-between gap-3 rounded-md border-l-4 p-3 ${isOptimal ? "border-green-600 bg-green-50/70" : "border-amber-500 bg-amber-50/70"}`}
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink">
                  {reading.billOfLading}
                </p>

                <p className="mt-1 text-xs text-muted">
                  {reading.product}
                </p>
              </div>

              <div className="shrink-0 text-right">
                <span className={`rounded px-2 py-0.5 text-[10px] font-medium ${isOptimal ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"}`}>
                  {isOptimal ? "Optimal" : "Warning"}
                </span>

                <p className={`mt-1 text-lg font-semibold ${isOptimal ? "text-green-700" : "text-amber-600"}`}>
                  {reading.temperature.toFixed(1)}°C
                </p>

                <p className="text-[10px] text-muted">
                  Target: {reading.minTemperature} to{" "}
                  {reading.maxTemperature}°C
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CriticalTemperature;