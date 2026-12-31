import { ShieldCheck } from "lucide-react";
import Dialog from "../../common/Dialog";
import CertificationStatusBadge from "./CertificationStatusBadge";
import { formatDate } from "../../../utils/formatDate";
import { getDaysRemaining } from "../../../utils/getDaysRemaining";

const CertificateDetailsDialog = ({
  certification,
  onClose,
}) => {
  if (!certification) return null;

  const daysRemaining = getDaysRemaining(
    certification.expiresAt
  );

  const isExpired =
    daysRemaining !== null && daysRemaining < 0;

  const status = isExpired
    ? "Expired"
    : certification.status;

  return (
    <Dialog
      isOpen={true}
      onClose={onClose}
      title="Certificate Details"
    >
      <div className="space-y-5">
        <div className="flex items-center gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
            <ShieldCheck size={26} />
          </div>

          <div className="min-w-0 space-y-1">
            <h3 className="text-xl font-semibold text-ink">
              {certification.name}
            </h3>

            <p className="text-sm text-muted">
              {certification.certificateNumber}
            </p>

            <CertificationStatusBadge status={status} />
          </div>
        </div>

        <div className="rounded-md border border-line bg-panel p-3">
          <p className="text-xs text-muted">
            Issuing Authority
          </p>

          <p className="mt-1 text-sm font-medium text-ink">
            {certification.authority}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-muted">Issue Date</p>

            <p className="mt-1 text-sm font-medium text-ink">
              {formatDate(certification.issuedAt)}
            </p>
          </div>

          <div>
            <p className="text-xs text-muted">Expiry Date</p>

            <p className="mt-1 text-sm font-medium text-ink">
              {certification.expiresAt
                ? formatDate(certification.expiresAt)
                : "Not applicable"}
            </p>
          </div>
        </div>

        {daysRemaining !== null && (
          <div className={`rounded-md p-3 text-sm ${isExpired ? "bg-red-50 text-red-700" : daysRemaining <= 30 ? "bg-amber-50 text-amber-700" : "bg-green-50 text-green-700"}`}>
            {isExpired
              ? `Expired ${Math.abs(daysRemaining)} days ago`
              : daysRemaining === 0
                ? "Expires today"
                : `${daysRemaining} days remaining`}
          </div>
        )}

        <div>
          <p className="text-xs text-muted">Description</p>

          <p className="mt-1 text-sm leading-relaxed text-ink">
            {certification.description}
          </p>
        </div>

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

export default CertificateDetailsDialog;