import { AlertTriangle } from "lucide-react";
import Button from "../../../shared/components/ui/Button";

function DeleteModal({
  book,
  onConfirm,
  onClose,
  isDeleting,
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6">
        <div className="flex items-center gap-3 mb-4 text-red-600">
          <AlertTriangle className="w-6 h-6" />
          <h2 className="text-xl font-bold">Delete Book</h2>
        </div>

        <p className="mt-4 text-gray-600">
          Are you sure you want to delete{" "}
          <span className="font-semibold">
            {book.title}
          </span>
          ?
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <Button
            onClick={onClose}
            className="bg-gray-500 hover:bg-gray-600"
          >
            Cancel
          </Button>

          <Button
            onClick={onConfirm}
            disabled={isDeleting}
            className="bg-red-600 hover:bg-red-700"
          >
            {isDeleting
              ? "Deleting..."
              : "Delete"}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;