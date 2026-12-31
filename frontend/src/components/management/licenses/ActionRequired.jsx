import {
  ClipboardCheck,
  FileText,
  TriangleAlert,
  CircleCheck,
} from "lucide-react";

import { formatDate } from "../../../utils/formatDate";
import { getDaysRemaining } from "../../../utils/getDaysRemaining";

const ActionRequired = ({
  actions,
  onUpload,
  onRenew,
  onView,
}) => {
  return (
    <section className="min-w-0 rounded-lg border border-line bg-white">
      {/* Section Header */}
      <div className="flex items-center gap-2 border-b border-line p-4">
        <ClipboardCheck size={20} className="text-primary" />

        <h2 className="font-semibold text-ink">
          Action Required
        </h2>
      </div>

      {/* Compliance Actions */}
      <div className="divide-y divide-line">
        {actions.map((action) => {
          const daysRemaining = getDaysRemaining(action.dueDate);

          const isOverdue =
            daysRemaining !== null && daysRemaining < 0;

          const isRenewal = action.type === "renewal";

          const isSubmitted = action.status === "Submitted";

          const Icon = isSubmitted
            ? CircleCheck
            : isRenewal
              ? FileText
              : TriangleAlert;

          return (
            <div key={action.id} className="flex flex-col gap-4 p-4">
              <div className="flex items-start gap-3">
                {/* Action Icon */}
                <div className={`flex size-10 shrink-0 items-center justify-center rounded-md ${isSubmitted ? "bg-green-100 text-green-700" : isRenewal ? "bg-amber-100 text-amber-600" : "bg-red-100 text-red-600"}`}>
                  <Icon size={20} />
                </div>

                {/* Action Information */}
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-ink">
                    {action.title}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-muted">
                    {action.description}
                  </p>

                  {action.documents.length > 0 && (
                    <p className="mt-2 text-xs text-primary">
                      {action.documents.length} document(s) attached
                    </p>
                  )}
                </div>

                {/* Due Date */}
                <span className={`shrink-0 text-xs font-medium ${isSubmitted ? "text-green-700" : isOverdue ? "text-red-600" : "text-amber-600"}`}>
                  {isSubmitted
                    ? "Submitted"
                    : isOverdue
                      ? "Overdue"
                      : `Due: ${formatDate(action.dueDate)}`}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap justify-end gap-2">
                {isRenewal && !isSubmitted ? (
                  <>
                    <button
                      type="button"
                      onClick={() => onUpload(action)}
                      className="cursor-pointer rounded-md border border-primary px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/5"
                    >
                      Upload Documents
                    </button>

                    <button
                      type="button"
                      onClick={() => onRenew(action)}
                      className="cursor-pointer rounded-md bg-accent px-3 py-2 text-xs font-semibold text-sidebar transition-colors hover:bg-accent/80"
                    >
                      Renew Now
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => onView(action)}
                    className="cursor-pointer rounded-md border border-primary px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/5"
                  >
                    View Details
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {actions.length === 0 && (
          <div className="flex flex-col items-center gap-2 p-10 text-center">
            <CircleCheck size={32} className="text-primary" />

            <p className="font-medium text-ink">
              No pending actions
            </p>

            <p className="text-sm text-muted">
              You're all caught up.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ActionRequired;