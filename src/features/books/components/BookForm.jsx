import { useEffect, useState } from "react";
import { X, Save } from "lucide-react";

import Button from "../../../shared/components/ui/Button";
import Input from "../../../shared/components/ui/Input";

function BookForm({
  book,
  onSubmit,
  onClose,
  isSubmitting,
}) {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    genre: "",
    publicationYear: new Date().getFullYear(),
  });

  useEffect(() => {
    if (book) {
      //eslint-disable-next-line
      setFormData({
        title: book.title || '',
        author: book.author || '',
        genre: book.genre || '',
        publicationYear: book.publicationYear || new Date().getFullYear(),
      });
    }
  }, [book]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'publicationYear' ? parseInt(value) || 0 : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-overlay p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-surface border border-border p-8 shadow-lg animate-in">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-text">
            {book ? "Edit Book" : "Add New Book"}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-text-muted hover:text-text hover:bg-surface-hover transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <Input
            label="Title"
            name="title"
            placeholder="Enter book title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <Input
            label="Author"
            name="author"
            placeholder="Enter author name"
            value={formData.author}
            onChange={handleChange}
            required
          />

          <Input
            label="Genre"
            name="genre"
            placeholder="Enter genre"
            value={formData.genre}
            onChange={handleChange}
            required
          />

          <Input
            label="Publication Year"
            name="publicationYear"
            type="number"
            placeholder="Enter publication year"
            value={formData.publicationYear}
            onChange={handleChange}
            required
          />

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              variant="primary"
              disabled={isSubmitting}
            >
              <Save className="w-4 h-4" />
              {isSubmitting ? "Saving…" : "Save Book"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BookForm;