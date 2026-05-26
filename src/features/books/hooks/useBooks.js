import { useQuery } from '@tanstack/react-query';
import { fetchBooks } from '../api/booksApi';

export default function useBooks() {
  const {
    data: books = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ['books'],
    queryFn: fetchBooks,
  });

  return {
    books,  
    isLoading,
    error,
  };
}
