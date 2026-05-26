import { BookOpen } from 'lucide-react';

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4">
      <div className="flex items-center justify-center w-20 h-20 rounded-2xl bg-surface-hover mb-6">
        <BookOpen className="w-10 h-10 text-text-muted" />
      </div>
      <h3 className="text-lg font-semibold text-text mb-2">No books found</h3>
      <p className="text-sm text-text-muted text-center max-w-sm">
        Click &quot;Add New Book&quot; to get started or adjust your search &amp; filter criteria.
      </p>
    </div>
  );
}