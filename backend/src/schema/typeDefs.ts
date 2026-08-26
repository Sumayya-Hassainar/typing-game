export const typeDefs = /* GraphQL */ `
  type User {
    id: String!
    username: String!
    createdAt: String!
  }

  type GameResult {
    id: String!
    totalTimeMs: Int!
    rawTimeMs: Int!
    penaltyMs: Int!
    correctCount: Int!
    wrongAttempts: Int!
    createdAt: String!
  }

  type LeaderboardEntry {
    rank: Int!
    username: String!
    bestTimeMs: Int!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  input RegisterInput {
    username: String!
    password: String!
  }

  input LoginInput {
    username: String!
    password: String!
  }

  input SaveGameResultInput {
    rawTimeMs: Int!
    penaltyMs: Int!
    correctCount: Int!
    wrongAttempts: Int!
  }

  type Query {
    me: User
    myGameHistory: [GameResult!]!
    myBestScore: GameResult
    leaderboard(limit: Int = 10): [LeaderboardEntry!]!
  }

  type Mutation {
    register(input: RegisterInput!): AuthPayload!
    login(input: LoginInput!): AuthPayload!
    saveGameResult(input: SaveGameResultInput!): GameResult!
  }
`;
