import { BookOpen } from 'lucide-react';

export default function EmptyState() {
  return (
    <div className="text-center py-12">
      <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
      <h3 className="text-lg font-medium text-gray-900 mb-2">No books found</h3>
      <p className="text-gray-500">Click "Add New Book" to get started or adjust your search/filter criteria.</p>
    </div>
  );
}