import { ShieldCheck } from "lucide-react";
import { policyUpdates } from "../../../data/policyUpdates";

const formatPolicyDate = (date) => {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
};

const PolicyUpdates = ({ onView, onViewAll }) => {
  return (
    <section className="rounded-lg border border-line bg-panel p-4">
      {/* Header */}
      <div className="mb-5 flex items-center gap-2 text-primary">
        <ShieldCheck size={20} />

        <h2 className="font-semibold">
          Policy Updates
        </h2>
      </div>

      {/* Policy List */}
      <div className="space-y-5">
        {policyUpdates.map((policy) => (
          <article
            key={policy.id}
            className={`border-l-2 pl-3 ${policy.type === "organic" ? "border-lime-600" : "border-primary"}`}
          >
            <p className="text-xs font-medium uppercase tracking-wide text-muted">
              {formatPolicyDate(policy.publishedAt)}
            </p>

            <h3 className="mt-1 text-sm font-semibold leading-snug text-ink">
              {policy.title}
            </h3>

            <p className="mt-2 text-xs leading-relaxed text-muted">
              {policy.description}
            </p>

            <button
              type="button"
              onClick={() => onView(policy)}
              className="mt-2 cursor-pointer text-xs font-semibold text-primary hover:underline"
            >
              {policy.linkText}
            </button>
          </article>
        ))}
      </div>

      {/* View All */}
      <button
        type="button"
        onClick={onViewAll}
        className="mt-5 w-full cursor-pointer rounded-md border border-primary px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/5"
      >
        View All Policies
      </button>
    </section>
  );
};

export default PolicyUpdates;