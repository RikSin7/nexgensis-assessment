import { useMemo, useState } from 'react';
import { Plus, Library } from 'lucide-react';
import Navbar from '../../../shared/components/layout/Navbar';
import Container from '../../../shared/components/layout/Container';
import Button from '../../../shared/components/ui/Button';
import BookList from '../components/BookList';
import BookForm from '../components/BookForm';
import DeleteModal from '../components/DeleteModal';
import SearchBar from '../components/SearchBar';
import GenreFilter from '../components/GenreFilter';
import useBooks from '../hooks/useBooks';
import useBookMutations from '../hooks/useBookMutations';
import filterBooks from '../utils/filterBooks';
import { useDebounce } from '../../../shared/hooks/useDebounce';

function BooksPage() {
  //states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [deletingBook, setDeletingBook] = useState(null);

  //debouncing the search term
  const debouncedValue = useDebounce(searchTerm, 300);

  //hooks 
  const { books, isLoading, error } = useBooks();
  const { addBook, updateBook, deleteBook, isAdding, isDeleting } = useBookMutations();

  //debounced search term
  const filteredBooks = filterBooks(books, debouncedValue, selectedGenre);

  //available genres
  const availableGenres = useMemo(() => {
    return [
      ...new Set((books ?? []).map(book => book.genre)),
    ];
  }, [books]);

  //handlers
  const handleAddBook = () => {
    setEditingBook(null);
    setIsFormOpen(true);
  };

  const handleEditBook = (book) => {
    setEditingBook(book);
    setIsFormOpen(true);
  };

  const handleSubmit = (bookData) => {
    if (editingBook) {
      updateBook({ id: editingBook.id, ...bookData });
    } else {
      addBook(bookData);
    }
    setIsFormOpen(false);
    setEditingBook(null);
  };

  const handleDelete = () => {
    deleteBook(deletingBook.id);
    setDeletingBook(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="py-8 sm:py-10">
        <Container>
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-text flex items-center gap-3">
                <Library className="w-7 h-7 text-primary" />
                Book Collection
              </h1>
              <p className="mt-1 text-sm text-text-muted">
                Manage your personal library
              </p>
            </div>

            <Button onClick={handleAddBook} variant="primary">
              <Plus className="w-4 h-4" />
              Add New Book
            </Button>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8 p-4 rounded-xl bg-surface border border-border">
            <SearchBar value={searchTerm} onChange={setSearchTerm} />
            <GenreFilter
              value={selectedGenre}
              onChange={setSelectedGenre}
              genres={availableGenres}
            />
          </div>

          {/* Results count */}
          {!isLoading && !error && (
            <p className="text-sm text-text-muted mb-6">
              Showing <span className="font-semibold text-text">{filteredBooks.length}</span> of{' '}
              <span className="font-semibold text-text">{books.length}</span> books
            </p>
          )}

          {/* Book Grid */}
          <BookList
            books={filteredBooks}
            isLoading={isLoading}
            error={error}
            onEdit={handleEditBook}
            onDelete={setDeletingBook}
          />

          {/* Modals */}
          {isFormOpen && (
            <BookForm
              book={editingBook}
              onSubmit={handleSubmit}
              onClose={() => {
                setIsFormOpen(false);
                setEditingBook(null);
              }}
              isSubmitting={isAdding}
            />
          )}

          {deletingBook && (
            <DeleteModal
              book={deletingBook}
              onConfirm={handleDelete}
              onClose={() => setDeletingBook(null)}
              isDeleting={isDeleting}
            />
          )}
        </Container>
      </main>
    </div>
  );
}

export default BooksPage;