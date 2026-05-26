import { useState } from 'react';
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

function BooksPage() {
  //states
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [deletingBook, setDeletingBook] = useState(null);

  //hooks 
  const { books, isLoading, error } = useBooks();
  const { addBook, updateBook, deleteBook, isAdding, isDeleting } = useBookMutations();

  const filteredBooks = filterBooks(books, searchTerm, selectedGenre);
  const availableGenres = [
    ...new Set((books ?? []).map(book => book.genre)),
  ];  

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
    <div>
      <Navbar />
      <Container>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Book Collection</h1>
          <Button onClick={handleAddBook}>Add New Book</Button>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
          <GenreFilter
            value={selectedGenre}
            onChange={setSelectedGenre}
            genres={availableGenres}
          />
        </div>

        <BookList
          books={filteredBooks}
          isLoading={isLoading}
          error={error}
          onEdit={handleEditBook}
          onDelete={setDeletingBook}
        />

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
    </div>
  );
}

export default BooksPage;