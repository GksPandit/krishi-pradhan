import { useState } from "react";
import { useOutletContext } from "react-router-dom";

import LicensesPageHeader from "../../components/management/licenses/LicensesPageHeader";
import CertificationCards from "../../components/management/licenses/CertificationCards";
import ActionRequired from "../../components/management/licenses/ActionRequired";
import PolicyUpdates from "../../components/management/licenses/PolicyUpdates";
import ComplianceSupport from "../../components/management/licenses/ComplianceSupport";

import CertificateDetailsDialog from "../../components/management/licenses/CertificateDetailsDialog";
import ComplianceActionDialog from "../../components/management/licenses/ComplianceActionDialog";
import PolicyDetailsDialog from "../../components/management/licenses/PolicyDetailsDialog";
import ComplianceSupportDialog from "../../components/management/licenses/ComplianceSupportDialog";

import { initialCertifications } from "../../data/certifications";
import { initialComplianceActions } from "../../data/complianceActions";

import useLocalStorage from "../../hooks/useLocalStorage";
import { getDaysRemaining } from "../../utils/getDaysRemaining";

const Licenses = () => {
  const { searchQuery } = useOutletContext();

  // Persistent Data
  const [certifications, setCertifications] = useLocalStorage(
    "krishi-pradhan-certifications",
    initialCertifications
  );

  const [actions, setActions] = useLocalStorage(
    "krishi-pradhan-compliance-actions",
    initialComplianceActions
  );

  // Dialog States
  const [selectedCertification, setSelectedCertification] =
    useState(null);

  const [selectedAction, setSelectedAction] = useState(null);

  const [actionMode, setActionMode] = useState(null);

  const [selectedPolicy, setSelectedPolicy] = useState(null);

  const [isAllPoliciesOpen, setIsAllPoliciesOpen] =
    useState(false);

  const [isSupportOpen, setIsSupportOpen] = useState(false);

  // Search Certifications
  const normalizedQuery = (searchQuery || "")
    .trim()
    .toLowerCase();

  const filteredCertifications = certifications.filter(
    (certification) => {
      const daysRemaining = getDaysRemaining(
        certification.expiresAt
      );

      const displayStatus =
        daysRemaining !== null && daysRemaining < 0
          ? "Expired"
          : certification.status;

      return [
        certification.name,
        certification.certificateNumber,
        certification.authority,
        displayStatus,
      ].some((value) =>
        value.toLowerCase().includes(normalizedQuery)
      );
    }
  );

  // Open Action Dialogs
  const handleUpload = (action) => {
    setSelectedAction(action);
    setActionMode("upload");
  };

  const handleRenew = (action) => {
    setSelectedAction(action);
    setActionMode("renew");
  };

  const handleViewAction = (action) => {
    setSelectedAction(action);
    setActionMode("view");
  };

  const closeActionDialog = () => {
    setSelectedAction(null);
    setActionMode(null);
  };

  // Save Document Metadata
  const handleSaveDocuments = (actionId, documents) => {
    setActions((previous) =>
      previous.map((action) =>
        action.id === actionId
          ? { ...action, documents }
          : action
      )
    );

    closeActionDialog();
  };

  // Submit Demo Renewal
  const handleSubmitRenewal = (action) => {
    if (action.type !== "renewal") return;

    if (action.documents.length === 0) return;

    if (action.status === "Submitted") return;

    // Update Compliance Action
    setActions((previous) =>
      previous.map((item) =>
        item.id === action.id
          ? {
              ...item,
              status: "Submitted",
              submittedAt: new Date().toISOString(),
            }
          : item
      )
    );

    // Update Related Certification
    setCertifications((previous) =>
      previous.map((certification) =>
        certification.id === action.certificationId
          ? {
              ...certification,
              status: "Renewing",
            }
          : certification
      )
    );

    closeActionDialog();
  };

  // Close Policy Dialog
  const closePolicyDialog = () => {
    setSelectedPolicy(null);
    setIsAllPoliciesOpen(false);
  };

  return (
    <section className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_280px]">
      {/* Main Section */}
      <div className="flex min-w-0 flex-col gap-6">
        <LicensesPageHeader />

        <CertificationCards
          certifications={filteredCertifications}
          onView={setSelectedCertification}
        />

        <ActionRequired
          actions={actions}
          onUpload={handleUpload}
          onRenew={handleRenew}
          onView={handleViewAction}
        />
      </div>

      {/* Right Section */}
      <aside className="grid min-w-0 grid-cols-1 items-start gap-4 md:grid-cols-2 xl:grid-cols-1">
        <PolicyUpdates
          onView={setSelectedPolicy}
          onViewAll={() => setIsAllPoliciesOpen(true)}
        />

        <ComplianceSupport
          onContact={() => setIsSupportOpen(true)}
        />
      </aside>

      {/* Certificate Details Dialog */}
      {selectedCertification && (
        <CertificateDetailsDialog
          certification={selectedCertification}
          onClose={() => setSelectedCertification(null)}
        />
      )}

      {/* Compliance Action Dialog */}
      {selectedAction && actionMode && (
        <ComplianceActionDialog
          key={`${selectedAction.id}-${actionMode}`}
          action={selectedAction}
          mode={actionMode}
          onClose={closeActionDialog}
          onSaveDocuments={handleSaveDocuments}
          onSubmitRenewal={handleSubmitRenewal}
        />
      )}

      {/* Policy Details Dialog */}
      {(selectedPolicy || isAllPoliciesOpen) && (
        <PolicyDetailsDialog
          policy={selectedPolicy}
          onClose={closePolicyDialog}
        />
      )}

      {/* Compliance Support Dialog */}
      {isSupportOpen && (
        <ComplianceSupportDialog
          onClose={() => setIsSupportOpen(false)}
        />
      )}
    </section>
  );
};

export default Licenses;