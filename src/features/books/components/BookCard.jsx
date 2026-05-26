import { Pencil, Trash2, Calendar, User, BookOpen } from 'lucide-react';

export default function BookCard({ book, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-900 mb-2 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600" />
            {book.title}
          </h3>
          
          <div className="space-y-2 mt-3">
            <p className="text-gray-600 flex items-center gap-2">
              <User className="w-4 h-4" />
              <span className="font-medium">Author:</span> {book.author}
            </p>
            
            <p className="text-gray-600 flex items-center gap-2">
              <span className="font-medium">Genre:</span> {book.genre}
            </p>
            
            <p className="text-gray-600 flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span className="font-medium">Year:</span> {book.publicationYear}
            </p>
          </div>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(book)}
            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Edit book"
          >
            <Pencil className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => onDelete(book)}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete book"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}