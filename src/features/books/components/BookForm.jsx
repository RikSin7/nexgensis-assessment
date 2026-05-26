import { useEffect, useState } from "react";
import { X } from "lucide-react";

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
    publicationYear: "",
  });

  useEffect(() => {
    if (book) {
      //eslint-disable-next-line
      setFormData(book);
    }
  }, [book]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSubmit({
      ...formData,
      publicationYear: Number(
        formData.publicationYear
      ),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-md rounded-xl bg-white p-6">
        <h2 className="mb-6 text-2xl font-bold">
          {book ? "Edit Book" : "Add Book"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <Input
            name="title"
            placeholder="Book title"
            value={formData.title}
            onChange={handleChange}
            required
          />

          <Input
            name="author"
            placeholder="Author"
            value={formData.author}
            onChange={handleChange}
            required
          />

          <Input
            name="genre"
            placeholder="Genre"
            value={formData.genre}
            onChange={handleChange}
            required
          />

          <Input
            name="publicationYear"
            type="number"
            placeholder="Publication year"
            value={formData.publicationYear}
            onChange={handleChange}
            required
          />

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              onClick={onClose}
              className="bg-gray-500 hover:bg-gray-600"
            >
              <X className="w-5 h-5" />
            </Button>

            <Button
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Saving..."
                : "Save"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BookForm;