import { GraphQLError } from "graphql";

export class AuthenticationError extends GraphQLError {
  constructor(message = "You must be logged in to perform this action") {
    super(message, { extensions: { code: "UNAUTHENTICATED" } });
  }
}

export class ForbiddenError extends GraphQLError {
  constructor(message = "You do not have permission to perform this action") {
    super(message, { extensions: { code: "FORBIDDEN" } });
  }
}

export class ValidationError extends GraphQLError {
  constructor(message: string) {
    super(message, { extensions: { code: "BAD_USER_INPUT" } });
  }
}

export class ConflictError extends GraphQLError {
  constructor(message: string) {
    super(message, { extensions: { code: "CONFLICT" } });
  }
}
