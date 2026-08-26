import { GraphQLClient } from "graphql-request";

const endpoint = import.meta.env.VITE_GRAPHQL_URL || "http://localhost:4000/graphql";

export const gqlClient = new GraphQLClient(endpoint);

const TOKEN_KEY = "typing-speed-game:token";

export function setAuthToken(token: string | null) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
    gqlClient.setHeader("authorization", `Bearer ${token}`);
  } else {
    localStorage.removeItem(TOKEN_KEY);
    gqlClient.setHeader("authorization", "");
  }
}

export function loadStoredToken(): string | null {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    gqlClient.setHeader("authorization", `Bearer ${token}`);
  }
  return token;
}
