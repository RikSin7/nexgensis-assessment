import { AlertTriangle, Trash2 } from "lucide-react";
import Button from "../../../shared/components/ui/Button";

function DeleteModal({
  book,
  onConfirm,
  onClose,
  isDeleting,
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-overlay p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-surface border border-border p-8 shadow-lg">
        {/* Icon */}
        <div className="flex items-center justify-center w-14 h-14 mx-auto rounded-2xl bg-danger-muted mb-5">
          <AlertTriangle className="w-7 h-7 text-danger" />
        </div>

        {/* Content */}
        <h2 className="text-xl font-bold text-text text-center mb-2">Delete Book</h2>
        <p className="text-sm text-text-muted text-center mb-6">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-text">
            &ldquo;{book.title}&rdquo;
          </span>
          ? This action cannot be undone.
        </p>

        {/* Actions */}
        <div className="flex justify-center gap-3">
          <Button
            variant="secondary"
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button
            variant="danger"
            onClick={onConfirm}
            disabled={isDeleting}
          >
            <Trash2 className="w-4 h-4" />
            {isDeleting ? "Deleting…" : "Delete"}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;