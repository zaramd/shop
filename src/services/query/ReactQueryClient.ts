import { QueryClient } from "@tanstack/react-query";


const Client = new QueryClient(
    {
        defaultOptions: {
            queries: {
                staleTime: Infinity,
            },
        }
    },
);

export default Client;
