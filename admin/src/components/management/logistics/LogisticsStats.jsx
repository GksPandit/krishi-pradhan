import {
  Ship,
  Truck,
  PackageX,
  TrendingUp,
  Clock,
  TriangleAlert,
} from "lucide-react";

const LogisticsStats = ({
  active = 42,
  inTransit = 38,
  delayed = 4,
}) => {
  const stats = [
    {
      label: "Active Shipments",
      value: active,
      icon: Ship,
      iconStyles: "bg-primary text-white",
      valueStyles: "text-primary",
      description: "+12% this week",
      descriptionIcon: TrendingUp,
      descriptionStyles: "text-green-700",
    },
    {
      label: "In Transit",
      value: inTransit,
      icon: Truck,
      iconStyles: "bg-primary/10 text-primary",
      valueStyles: "text-ink",
      description: "On schedule",
      descriptionIcon: Clock,
      descriptionStyles: "text-muted",
    },
    {
      label: "Delayed",
      value: delayed,
      icon: PackageX,
      iconStyles: "bg-red-100 text-red-600",
      valueStyles: "text-red-600",
      description: "Action required",
      descriptionIcon: TriangleAlert,
      descriptionStyles: "text-red-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {stats.map((stat) => {
        const Icon = stat.icon;
        const DescriptionIcon = stat.descriptionIcon;

        return (
          <article
            key={stat.label}
            className="rounded-lg border border-line bg-panel p-5"
          >
            <p className="text-sm font-medium text-muted">
              {stat.label}
            </p>

            <div className="my-2 flex items-center justify-between gap-3">
              <p className={`text-3xl font-semibold tracking-tight ${stat.valueStyles}`}>
                {stat.value}
              </p>

              <div className={`flex size-11 shrink-0 items-center justify-center rounded-lg ${stat.iconStyles}`}>
                <Icon size={22} strokeWidth={1.8} />
              </div>
            </div>

            <div className={`flex items-center gap-1.5 text-xs ${stat.descriptionStyles}`}>
              <DescriptionIcon size={14} />
              <span>{stat.description}</span>
            </div>
          </article>
        );
      })}
    </div>
  );
};

export default LogisticsStats;