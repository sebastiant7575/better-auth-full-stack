import { createClient, fetchExchange, cacheExchange } from "urql";

const API_URL = import.meta.env.VITE_AUTH_URL || "http://localhost:3002";

export const graphqlClient = createClient({
  url: `${API_URL}/graphql`,
  preferGetMethod: false,
  exchanges: [cacheExchange, fetchExchange],
  fetchOptions: {
    credentials: "include",
  },
});
