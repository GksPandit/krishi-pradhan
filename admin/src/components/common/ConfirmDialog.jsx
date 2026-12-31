import { Trash2 } from "lucide-react";
import Dialog from "./Dialog";

const ConfirmDialog = ({
    isOpen,
    onClose,
    onConfirm,
    title,
    description,
    confirmText = "Delete",
}) => {
    return (
        <Dialog
            isOpen={isOpen}
            onClose={onClose}
            title={title}
        >
            <div className="space-y-4">
                <div className="flex size-12 items-center justify-center rounded-full bg-red-100 text-red-600">
                    <Trash2 size={24} />
                </div>

                <p className="text-sm leading-relaxed text-muted">
                    {description}
                </p>

                <div className="flex flex-wrap justify-end gap-3 border-t border-line pt-4">
                    <button
                        type="button"
                        onClick={onClose}
                        className="cursor-pointer rounded-md border border-line px-4 py-2.5 text-sm font-medium hover:bg-primary/5"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        className="cursor-pointer rounded-md bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700"
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </Dialog>
    );
};

export default ConfirmDialog;