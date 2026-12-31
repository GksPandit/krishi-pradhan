import { CircleCheck, Hourglass, CircleX } from "lucide-react";

export const StockStatusBadge = ({ quantity }) => {
  let status;
  let styles;

  if (quantity === 0) {
    status = "Out of Stock";
    styles = "bg-red-100 text-red-700";
  } else if (quantity < 5000) {
    status = "Low Stock";
    styles = "bg-orange-100 text-orange-700";
  } else {
    status = "In Stock";
    styles = "bg-green-100 text-green-700";
  }

  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded px-2 py-1 text-xs font-medium ${styles}`}>
      <span className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
};

export const QualityBadge = ({ quality }) => {
  const styles = {
    A: "bg-accent text-sidebar",
    B: "bg-gray-200 text-gray-700",
    C: "bg-orange-100 text-orange-700",
  };

  return (
    <span className={`inline-flex whitespace-nowrap rounded px-2.5 py-1.5 text-xs font-medium ${styles[quality] || "bg-gray-100 text-gray-600"}`}>
      Grade {quality}
    </span>
  );
};

export const LicenseBadge = ({ status }) => {
  const config = {
    Approved: {
      icon: CircleCheck,
      styles: "bg-green-200 text-green-800",
    },
    Pending: {
      icon: Hourglass,
      styles: "bg-gray-200 text-gray-700",
    },
    Expired: {
      icon: CircleX,
      styles: "bg-red-100 text-red-700",
    },
  };

  const { icon: Icon, styles } = config[status] || {
    icon: Hourglass,
    styles: "bg-gray-100 text-gray-600",
  };

  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${styles}`}>
      <Icon size={13} />
      {status}
    </span>
  );
};