import { QueryClient } from "@tanstack/react-query";


const Client = new QueryClient(
    {
        defaultOptions: {
            queries: {
                staleTime: 1000 * 60 * 5,
            },
        }
    },
);

export default Client;
