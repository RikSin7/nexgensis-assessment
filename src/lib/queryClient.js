import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false, // Prevents excessive API calls during dev
      staleTime: 1000 * 60 * 5, // 5 minutes:means data is fresh until 5 minutes after fetching
      gcTime: 1000 * 60 * 10, // 10 minutes:means if data is not used for 10 minutes then it will be removed from cache
    },
  },
});