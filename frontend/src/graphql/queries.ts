import { gql } from "graphql-request";

export const ME_QUERY = gql`
  query Me {
    me {
      id
      username
      createdAt
    }
  }
`;

export const MY_BEST_SCORE_QUERY = gql`
  query MyBestScore {
    myBestScore {
      id
      totalTimeMs
      createdAt
    }
  }
`;

export const MY_GAME_HISTORY_QUERY = gql`
  query MyGameHistory {
    myGameHistory {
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

export const LEADERBOARD_QUERY = gql`
  query Leaderboard($limit: Int) {
    leaderboard(limit: $limit) {
      rank
      username
      bestTimeMs
    }
  }
`;
