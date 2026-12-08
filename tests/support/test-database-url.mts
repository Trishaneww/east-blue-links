import { config } from 'dotenv';

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);

/** Builds the test database URL from the local DATABASE_URL, and refuses anything that isn't a local database. */
export function buildTestDatabaseUrl() {
  config({ path: '.env.local', quiet: true });
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error('DATABASE_URL is not set in .env.local');

  const testDatabaseUrl = new URL(databaseUrl);
  if (!LOCAL_HOSTS.has(testDatabaseUrl.hostname))
    throw new Error('Database tests only run against a local database');
  testDatabaseUrl.pathname = `${testDatabaseUrl.pathname}_test`;
  return testDatabaseUrl.toString();
}

export function findDatabaseName(databaseUrl: string) {
  return new URL(databaseUrl).pathname.slice(1);
}
