import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false, // Prevents excessive API calls during dev
      staleTime: 1000 * 60 * 5, // 5 minutes 
    },
  },
});