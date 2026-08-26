import { createYoga } from "graphql-yoga";
import { schema } from "./schema";
import { createContext } from "./context";

const yoga = createYoga({
  schema,
  context: createContext,
  graphiql: true,
  cors: {
    origin: "*",
    methods: ["GET", "POST", "OPTIONS"],
  },
});

const port = Number(process.env.PORT) || 4000;

Bun.serve({
  fetch: yoga.fetch,
  port,
});

console.log(`GraphQL server running at http://localhost:${port}/graphql`);
