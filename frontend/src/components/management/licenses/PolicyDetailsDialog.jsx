import { ShieldCheck } from "lucide-react";
import Dialog from "../../common/Dialog";
import { policyUpdates } from "../../../data/policyUpdates";
import { formatDate } from "../../../utils/formatDate";

const PolicyDetailsDialog = ({ policy, onClose }) => {
  const policies = policy ? [policy] : policyUpdates;

  return (
    <Dialog
      isOpen={true}
      onClose={onClose}
      title={policy ? "Policy Details" : "All Policy Updates"}
    >
      <div className="space-y-5">
        <p className="rounded-md bg-amber-50 p-3 text-xs text-amber-800">
          These are sample policies for demonstration purposes,
          not official regulatory announcements.
        </p>

        {policies.map((item) => (
          <article
            key={item.id}
            className="space-y-3 rounded-lg border border-line bg-panel p-4"
          >
            <div className="flex items-start gap-3">
              <ShieldCheck
                size={22}
                className="shrink-0 text-primary"
              />

              <div>
                <p className="text-xs text-muted">
                  {formatDate(item.publishedAt)}
                </p>

                <h3 className="mt-1 font-semibold text-ink">
                  {item.title}
                </h3>
              </div>
            </div>

            <p className="text-sm font-medium text-ink">
              {item.description}
            </p>

            <p className="text-sm leading-relaxed text-muted">
              {item.content}
            </p>
          </article>
        ))}

        <div className="flex justify-end border-t border-line pt-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-md bg-primary px-5 py-2 text-sm font-medium text-white hover:bg-sidebar"
          >
            Close
          </button>
        </div>
      </div>
    </Dialog>
  );
};

export default PolicyDetailsDialog;