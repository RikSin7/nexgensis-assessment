import { Pencil, Trash2, Calendar, User, BookOpen, Tag } from 'lucide-react';

export default function BookCard({ book, onEdit, onDelete }) {
  return (
    <div className="group relative rounded-xl border border-border bg-surface p-6 shadow-subtle transition-all duration-300 hover:border-border-hover hover:shadow-md hover:-translate-y-0.5">
      {/* Subtle glow on hover */}
      <div className="pointer-events-none absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ boxShadow: 'var(--shadow-glow)' }} />

      <div className="relative flex justify-between items-start gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-text mb-3 flex items-center gap-2.5 truncate">
            <BookOpen className="w-5 h-5 text-primary flex-shrink-0" />
            <span className="truncate">{book.title}</span>
          </h3>

          <div className="space-y-2.5">
            <p className="text-sm text-text-secondary flex items-center gap-2.5">
              <User className="w-4 h-4 text-text-muted flex-shrink-0" />
              <span className="text-text-muted">Author:</span>
              <span className="font-medium text-text">{book.author}</span>
            </p>

            <p className="text-sm text-text-secondary flex items-center gap-2.5">
              <Tag className="w-4 h-4 text-text-muted flex-shrink-0" />
              <span className="text-text-muted">Genre:</span>
              <span className="inline-flex items-center rounded-md bg-primary-muted px-2 py-0.5 text-xs font-medium text-primary">
                {book.genre}
              </span>
            </p>

            <p className="text-sm text-text-secondary flex items-center gap-2.5">
              <Calendar className="w-4 h-4 text-text-muted flex-shrink-0" />
              <span className="text-text-muted">Year:</span>
              <span className="font-medium text-text">{book.publicationYear}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <button
            onClick={() => onEdit(book)}
            className="p-2 rounded-lg text-text-muted hover:text-primary hover:bg-primary-muted transition-all duration-200 cursor-pointer"
            title="Edit book"
          >
            <Pencil className="w-4 h-4" />
          </button>

          <button
            onClick={() => onDelete(book)}
            className="p-2 rounded-lg text-text-muted hover:text-danger hover:bg-danger-muted transition-all duration-200 cursor-pointer"
            title="Delete book"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}