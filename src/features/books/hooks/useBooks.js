import { useQuery } from '@tanstack/react-query';
import { fetchBooks } from '../api/booksApi';

export default function useBooks() {
  const {
    data: books = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['books'],
    queryFn: fetchBooks,
  });

  return {
    books,  
    isLoading,
    error,
    refetchBooks: refetch,
  };
}
