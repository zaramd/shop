import { QueryClient } from "@tanstack/react-query";

const Client = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity,
      gcTime: 30 * 60 * 1000, //30 minute
    },
  },
});

export default Client;
