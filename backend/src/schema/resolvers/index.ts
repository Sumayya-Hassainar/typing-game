import { authResolvers } from "./auth.resolver";
import { gameResolvers } from "./game.resolver";

// Deep-merge Query/Mutation from each resolver module.
export const resolvers = {
  Query: {
    ...authResolvers.Query,
    ...gameResolvers.Query,
  },
  Mutation: {
    ...authResolvers.Mutation,
    ...gameResolvers.Mutation,
  },
};
