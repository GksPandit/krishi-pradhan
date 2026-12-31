import {
  Shield,
  Globe,
  ShieldCheck,
  Leaf,
  FileCheck,
} from "lucide-react";

import CertificationStatusBadge from "./CertificationStatusBadge";
import { formatDate } from "../../../utils/formatDate";
import { getDaysRemaining } from "../../../utils/getDaysRemaining";

const certificationStyles = {
  fssai: {
    icon: Shield,
    className: "bg-accent text-primary",
  },
  iec: {
    icon: Globe,
    className: "bg-primary/10 text-primary",
  },
  apeda: {
    icon: ShieldCheck,
    className: "bg-amber-100 text-amber-600",
  },
  organic: {
    icon: Leaf,
    className: "bg-lime-100 text-lime-700",
  },
};

const CertificationCard = ({ certification, onView }) => {
  const styles = certificationStyles[certification.type] || {
    icon: FileCheck,
    className: "bg-primary/10 text-primary",
  };

  const Icon = styles.icon;

  const daysRemaining = getDaysRemaining(
    certification.expiresAt
  );

  const isExpired =
    daysRemaining !== null && daysRemaining < 0;

  const isExpiringSoon =
    daysRemaining !== null &&
    daysRemaining >= 0 &&
    daysRemaining <= 30;

  const displayStatus = isExpired
    ? "Expired"
    : certification.status;

  const getDescription = () => {
    if (isExpired) {
      return `Expired ${Math.abs(daysRemaining)} days ago`;
    }

    if (isExpiringSoon) {
      return daysRemaining === 0
        ? "Expires today"
        : `Expiring in ${daysRemaining} days`;
    }

    if (certification.type === "iec") {
      return `IEC: ${certification.certificateNumber}`;
    }

    if (certification.type === "organic") {
      return "NPOP Compliant";
    }

    return `Exp: ${formatDate(certification.expiresAt)}`;
  };

  return (
    <button
      type="button"
      onClick={() => onView(certification)}
      className={`flex min-w-0 cursor-pointer flex-col gap-5 rounded-lg border bg-white p-4 text-left transition-all hover:shadow-sm ${isExpired ? "border-red-300 border-t-2 border-t-red-500" : isExpiringSoon ? "border-amber-200 border-t-2 border-t-amber-500" : "border-line hover:border-primary/50"}`}
    >
      {/* Icon and Status */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className={`flex size-9 shrink-0 items-center justify-center rounded-md ${styles.className}`}>
          <Icon size={21} strokeWidth={1.8} />
        </div>

        <CertificationStatusBadge status={displayStatus} />
      </div>

      {/* Certification Information */}
      <div>
        <h3 className="text-base font-semibold leading-snug text-ink">
          {certification.name}
        </h3>

        <p className={`mt-2 wrap-break-word text-xs ${isExpired ? "text-red-600" : isExpiringSoon ? "text-amber-600" : "text-muted"}`}>
          {getDescription()}
        </p>
      </div>
    </button>
  );
};

export default CertificationCard;