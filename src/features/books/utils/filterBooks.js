export default function filterBooks(books = [], searchTerm = '', selectedGenre = '') {
  if (!Array.isArray(books)) {
    return [];
  }

  let filtered = [...books].reverse();

  if (searchTerm && searchTerm.trim()) {
    const term = searchTerm.toLowerCase();
    filtered = filtered.filter(book =>
      book.title?.toLowerCase().includes(term) ||
      book.author?.toLowerCase().includes(term)
    );
  }

  if (selectedGenre) {
    filtered = filtered.filter(book => book.genre === selectedGenre);
  }

  return filtered;
}