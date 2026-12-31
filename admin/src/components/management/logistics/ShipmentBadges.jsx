import { CircleCheck, TriangleAlert } from "lucide-react";

const freightStyles = {
  "In Transit": "bg-green-100 text-green-700",
  "Customs Hold": "bg-amber-100 text-amber-700",
  Delayed: "bg-red-100 text-red-700",
  Delivered: "bg-blue-100 text-blue-700",
  Pending: "bg-gray-100 text-gray-600",
};

export const FreightStatusBadge = ({ status }) => {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${freightStyles[status] || freightStyles.Pending}`}>
      <span className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
};

export const TemperatureBadge = ({
  temperature,
  minTemperature,
  maxTemperature,
}) => {
  if (
    temperature == null ||
    minTemperature == null ||
    maxTemperature == null
  ) {
    return (
      <span className="inline-flex whitespace-nowrap rounded-md bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600">
        Not Monitored
      </span>
    );
  }

  const isOptimal =
    temperature >= minTemperature &&
    temperature <= maxTemperature;

  if (isOptimal) {
    return (
      <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-md bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
        <CircleCheck size={13} />
        Optimal ({temperature}°C)
      </span>
    );
  }

  const deviation =
    temperature > maxTemperature
      ? temperature - maxTemperature
      : temperature - minTemperature;

  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-md bg-amber-100 px-2 py-1 text-xs font-medium text-amber-700">
      <TriangleAlert size={13} />

      Dev. {deviation > 0 ? "+" : ""}
      {deviation.toFixed(1)}°C
    </span>
  );
};