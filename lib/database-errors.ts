interface PostgresError {
  code?: string;
  constraint?: string;
  cause?: unknown;
}

export function isUniqueViolation(error: unknown, constraintName: string): boolean {
  if (!error || typeof error !== "object") return false;
  const postgresError = error as PostgresError;
  // Drizzle wraps the pg error, so the constraint details can sit one or more levels down in `cause`.
  if (postgresError.code === "23505" && postgresError.constraint === constraintName) return true;
  return isUniqueViolation(postgresError.cause, constraintName);
}
