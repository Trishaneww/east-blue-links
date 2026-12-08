import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

import { buildTestDatabaseUrl } from './tests/support/test-database-url.mjs';

const TEST_FRIENDS = [
  { id: 'trishane', name: 'Trishane', isOwner: true },
  { id: 'justin', name: 'Justin' },
  { id: 'archer', name: 'Archer' },
].map((friend) => ({
  isOwner: false,
  token: `test-token-${friend.id}`.padEnd(32, '0'),
  tokenVersion: 1,
  email: `${friend.id}@example.test`,
  ...friend,
}));

export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('.', import.meta.url)),
      'server-only': fileURLToPath(
        new URL('./tests/support/server-only.ts', import.meta.url),
      ),
    },
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          environment: 'node',
          include: ['tests/**/*.test.ts'],
          exclude: ['tests/**/*.db.test.ts'],
        },
      },
      {
        extends: true,
        test: {
          name: 'db',
          environment: 'node',
          include: ['tests/**/*.db.test.ts'],
          globalSetup: ['tests/support/database-global-setup.ts'],
          fileParallelism: false,
          env: {
            DATABASE_URL: buildTestDatabaseUrl(),
            FRIENDS: JSON.stringify(TEST_FRIENDS),
            APP_URL: 'https://eastblue.test',
            SESSION_SECRET: 'test-session-secret-that-is-at-least-32-characters',
          },
        },
      },
    ],
  },
});
