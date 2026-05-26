import BookCard from './BookCard';
import Loader from '../../../shared/components/ui/Loader';
import EmptyState from '../../../shared/components/ui/EmptyState';
import ErrorState from '../../../shared/components/ui/ErrorState';

export default function BookList({ books, isLoading, error, onEdit, onDelete }) {
  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <ErrorState message={error.message} />;
  }

  if (books.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}