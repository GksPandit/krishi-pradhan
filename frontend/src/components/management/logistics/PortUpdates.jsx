import { shipmentUpdates } from "../../../data/shipmentUpdates";

const updateStyles = {
  success: {
    dot: "bg-primary",
    reference: "text-primary",
  },
  info: {
    dot: "bg-muted",
    reference: "text-muted",
  },
  danger: {
    dot: "bg-red-600",
    reference: "text-red-600",
  },
};

const PortUpdates = () => {
  return (
    <section className="rounded-lg border border-line bg-panel p-4">
      <h2 className="mb-5 font-semibold text-ink">
        Port Updates
      </h2>

      <div>
        {shipmentUpdates.map((update, index) => {
          const styles = updateStyles[update.type];
          const isLast = index === shipmentUpdates.length - 1;

          return (
            <div key={update.id} className="relative flex gap-3">
              {/* Timeline */}
              <div className="relative flex w-3 shrink-0 justify-center">
                <span className={`relative z-10 mt-1.5 size-2.5 rounded-full ${styles.dot}`} />

                {!isLast && (
                  <span className="absolute bottom-0 top-2 w-px bg-line" />
                )}
              </div>

              {/* Update Content */}
              <div className={`min-w-0 flex-1 ${isLast ? "" : "pb-5"}`}>
                <p className="text-xs text-muted">
                  {update.time}
                </p>

                <p className="mt-1 text-sm font-medium leading-relaxed text-ink">
                  {update.message}
                </p>

                <p className={`mt-1 text-xs ${styles.reference}`}>
                  {update.reference}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PortUpdates;