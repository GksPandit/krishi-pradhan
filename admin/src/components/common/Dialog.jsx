import { useEffect, useRef } from "react";
import { X } from "lucide-react";

const Dialog = ({ isOpen, onClose, title, children }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-xl border border-line bg-panel p-0 text-ink shadow-xl backdrop:bg-black/50"
    >
      <div>
        {/* Dialog Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-panel px-6 py-4">
          <h2 className="text-lg font-semibold">
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="cursor-pointer rounded-md p-1.5 text-muted hover:bg-primary/10 hover:text-primary"
          >
            <X size={20} />
          </button>
        </div>

        {/* Dialog Content */}
        <div className="p-6">
          {children}
        </div>
      </div>
    </dialog>
  );
};

export default Dialog;