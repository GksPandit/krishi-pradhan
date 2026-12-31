import { useState } from "react";
import { CircleCheck } from "lucide-react";
import Dialog from "../../common/Dialog";

const inputClass =
  "w-full rounded-md border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary";

const ComplianceSupportDialog = ({ onClose }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simulate form submission.
    setIsSubmitted(true);
  };

  return (
    <Dialog
      isOpen={true}
      onClose={onClose}
      title="Contact Legal Advisor"
    >
      {isSubmitted ? (
        <div className="flex flex-col items-center gap-3 py-8 text-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-green-100 text-green-700">
            <CircleCheck size={32} />
          </div>

          <h3 className="text-lg font-semibold text-ink">
            Demo Request Submitted
          </h3>

          <p className="max-w-sm text-sm text-muted">
            The support request simulation was successful.
            No email has been sent to a legal advisor.
          </p>

          <button
            type="button"
            onClick={onClose}
            className="mt-3 cursor-pointer rounded-md bg-primary px-5 py-2 text-sm font-medium text-white"
          >
            Done
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <p className="text-sm text-muted">
            Request assistance with export compliance and
            documentation.
          </p>

          <div>
            <label
              htmlFor="support-name"
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Full Name
            </label>

            <input
              id="support-name"
              name="name"
              type="text"
              required
              maxLength={100}
              placeholder="Enter your name"
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="support-email"
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Email Address
            </label>

            <input
              id="support-email"
              name="email"
              type="email"
              required
              placeholder="Enter your email"
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="support-subject"
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Subject
            </label>

            <select
              id="support-subject"
              name="subject"
              required
              defaultValue=""
              className={inputClass}
            >
              <option value="" disabled>
                Select a subject
              </option>

              <option>Certificate Renewal</option>
              <option>Export Documentation</option>
              <option>Audit Preparation</option>
              <option>Regulatory Compliance</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="support-message"
              className="mb-1.5 block text-sm font-medium text-ink"
            >
              Message
            </label>

            <textarea
              id="support-message"
              name="message"
              required
              rows={4}
              maxLength={1000}
              placeholder="Describe your issue..."
              className={`${inputClass} resize-y`}
            />
          </div>

          <p className="text-xs text-muted">
            Demo form. Your information will not be sent or stored.
          </p>

          <div className="flex justify-end gap-2 border-t border-line pt-4">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-md border border-line px-4 py-2 text-sm text-ink hover:bg-panel"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="cursor-pointer rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-sidebar"
            >
              Submit Request
            </button>
          </div>
        </form>
      )}
    </Dialog>
  );
};

export default ComplianceSupportDialog;