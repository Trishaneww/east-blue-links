import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Client } from 'pg';

import {
  buildTestDatabaseUrl,
  findDatabaseName,
} from './test-database-url.mjs';

export async function setup() {
  const testDatabaseUrl = buildTestDatabaseUrl();
  await recreateDatabase(testDatabaseUrl);
  const database = drizzle(testDatabaseUrl);
  await migrate(database, { migrationsFolder: 'db/migrations' });
  await database.$client.end();
  return () => dropDatabase(testDatabaseUrl);
}

async function recreateDatabase(testDatabaseUrl: string) {
  await dropDatabase(testDatabaseUrl);
  await runOnMaintenanceDatabase(
    testDatabaseUrl,
    `CREATE DATABASE "${findDatabaseName(testDatabaseUrl)}"`,
  );
}

async function dropDatabase(testDatabaseUrl: string) {
  await runOnMaintenanceDatabase(
    testDatabaseUrl,
    `DROP DATABASE IF EXISTS "${findDatabaseName(testDatabaseUrl)}" WITH (FORCE)`,
  );
}

async function runOnMaintenanceDatabase(testDatabaseUrl: string, statement: string) {
  const maintenanceUrl = new URL(testDatabaseUrl);
  maintenanceUrl.pathname = '/postgres';
  const client = new Client({ connectionString: maintenanceUrl.toString() });
  await client.connect();
  try {
    await client.query(statement);
  } finally {
    await client.end();
  }
}
