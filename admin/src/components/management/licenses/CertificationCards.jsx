import { FileSearch } from "lucide-react";
import CertificationCard from "./CertificationCard";

const CertificationCards = ({
  certifications,
  onView,
}) => {
  if (certifications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-line bg-white p-10 text-center">
        <FileSearch
          size={32}
          strokeWidth={1.5}
          className="text-muted"
        />

        <p className="font-medium text-ink">
          No certifications found
        </p>

        <p className="text-sm text-muted">
          Try searching with another keyword.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 2xl:grid-cols-4">
      {certifications.map((certification) => (
        <CertificationCard
          key={certification.id}
          certification={certification}
          onView={onView}
        />
      ))}
    </div>
  );
};

export default CertificationCards;