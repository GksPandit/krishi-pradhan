import { useState } from "react";
import { CloudUpload, FileText, X } from "lucide-react";
import Dialog from "../../common/Dialog";
import { formatDate } from "../../../utils/formatDate";

const allowedTypes = [
  "application/pdf",
  "image/jpeg",
  "image/png",
];

const ComplianceActionDialog = ({
  action,
  mode,
  onClose,
  onSaveDocuments,
  onSubmitRenewal,
}) => {
  const [documents, setDocuments] = useState(
    action.documents || []
  );

  const [error, setError] = useState("");

  const titles = {
    upload: "Upload Documents",
    renew: "Renew Registration",
    view: "Compliance Details",
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);

    setError("");

    const invalidFile = files.find(
      (file) =>
        !allowedTypes.includes(file.type) ||
        file.size > 5 * 1024 * 1024
    );

    if (invalidFile) {
      setError(
        "Only PDF, JPG and PNG files up to 5 MB are allowed."
      );

      e.target.value = "";
      return;
    }

    const newDocuments = files.map((file) => ({
      id: crypto.randomUUID(),
      name: file.name,
      size: file.size,
      type: file.type,
    }));

    setDocuments((previous) => {
      const combined = [...previous, ...newDocuments];

      return combined.filter(
        (document, index, array) =>
          array.findIndex(
            (item) =>
              item.name === document.name &&
              item.size === document.size
          ) === index
      );
    });

    e.target.value = "";
  };

  const handleRemoveDocument = (id) => {
    setDocuments((previous) =>
      previous.filter((document) => document.id !== id)
    );
  };

  return (
    <Dialog
      isOpen={true}
      onClose={onClose}
      title={titles[mode]}
    >
      <div className="space-y-5">
        {/* Action Information */}
        <div>
          <h3 className="text-lg font-semibold text-ink">
            {action.title}
          </h3>

          <p className="mt-1 text-sm text-muted">
            {action.description}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 rounded-md bg-panel p-3">
          <div>
            <p className="text-xs text-muted">Due Date</p>

            <p className="mt-1 text-sm font-medium text-ink">
              {formatDate(action.dueDate)}
            </p>
          </div>

          <div>
            <p className="text-xs text-muted">Status</p>

            <p className="mt-1 text-sm font-medium text-ink">
              {action.status}
            </p>
          </div>
        </div>

        {/* Required Documents */}
        <div>
          <h4 className="mb-2 text-sm font-semibold text-ink">
            Required Documents
          </h4>

          <ul className="list-disc space-y-1 pl-5 text-sm text-muted">
            {action.requiredDocuments.map((document) => (
              <li key={document}>{document}</li>
            ))}
          </ul>
        </div>

        {/* File Selection */}
        {mode === "upload" && (
          <div>
            <label className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 border-dashed border-line bg-panel p-6 text-center hover:border-primary">
              <CloudUpload
                size={32}
                className="text-primary"
              />

              <span className="text-sm font-medium text-ink">
                Click to select documents
              </span>

              <span className="text-xs text-muted">
                PDF, JPG, PNG — up to 5 MB per file
              </span>

              <input
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={handleFileChange}
                className="sr-only"
              />
            </label>

            {error && (
              <p className="mt-2 text-xs text-red-600">
                {error}
              </p>
            )}

            <p className="mt-2 text-xs text-muted">
              Demo only. Files are not uploaded or stored.
            </p>
          </div>
        )}

        {/* Attached Documents */}
        <div>
          <h4 className="mb-2 text-sm font-semibold text-ink">
            Attached Documents ({documents.length})
          </h4>

          {documents.length === 0 ? (
            <p className="text-sm text-muted">
              No documents attached.
            </p>
          ) : (
            <div className="space-y-2">
              {documents.map((document) => (
                <div
                  key={document.id}
                  className="flex items-center gap-3 rounded-md border border-line p-3"
                >
                  <FileText
                    size={20}
                    className="shrink-0 text-primary"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-ink">
                      {document.name}
                    </p>

                    <p className="text-xs text-muted">
                      {(document.size / 1024).toFixed(1)} KB
                    </p>
                  </div>

                  {mode === "upload" && (
                    <button
                      type="button"
                      aria-label={`Remove ${document.name}`}
                      onClick={() =>
                        handleRemoveDocument(document.id)
                      }
                      className="cursor-pointer rounded p-1 text-muted hover:bg-red-50 hover:text-red-600"
                    >
                      <X size={17} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Renewal Information */}
        {mode === "renew" && (
          <div className="rounded-md bg-amber-50 p-3 text-sm text-amber-800">
            {documents.length === 0
              ? "Attach supporting documents before requesting renewal."
              : "Confirm that you have selected the required documents. This will simulate a renewal request without contacting any authority."}
          </div>
        )}

        {/* Footer */}
        <div className="flex flex-wrap justify-end gap-2 border-t border-line pt-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-md border border-line px-4 py-2 text-sm text-ink hover:bg-panel"
          >
            {mode === "view" ? "Close" : "Cancel"}
          </button>

          {mode === "upload" && (
            <button
              type="button"
              onClick={() =>
                onSaveDocuments(action.id, documents)
              }
              className="cursor-pointer rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-sidebar"
            >
              Save Documents
            </button>
          )}

          {mode === "renew" && (
            <button
              type="button"
              disabled={documents.length === 0}
              onClick={() => onSubmitRenewal(action)}
              className="cursor-pointer rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-sidebar disabled:cursor-not-allowed disabled:opacity-50"
            >
              Confirm Renewal
            </button>
          )}
        </div>
      </div>
    </Dialog>
  );
};

export default ComplianceActionDialog;