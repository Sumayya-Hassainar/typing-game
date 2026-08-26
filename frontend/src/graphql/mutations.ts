import { gql } from "graphql-request";

export const REGISTER_MUTATION = gql`
  mutation Register($input: RegisterInput!) {
    register(input: $input) {
      token
      user {
        id
        username
      }
    }
  }
`;

export const LOGIN_MUTATION = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      token
      user {
        id
        username
      }
    }
  }
`;

export const SAVE_GAME_RESULT_MUTATION = gql`
  mutation SaveGameResult($input: SaveGameResultInput!) {
    saveGameResult(input: $input) {
      id
      totalTimeMs
      rawTimeMs
      penaltyMs
      correctCount
      wrongAttempts
      createdAt
    }
  }
`;
