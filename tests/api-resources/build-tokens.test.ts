// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource buildTokens', () => {
  smokeCase(
    'buildTokens.list:single',
    { operation: 'list', path: '/accounts/{account_id}/builds/tokens' },
    'list',
    async () => {
      const buildToken = await client.buildTokens.list('accountId');
    },
  );
  smokeCase(
    'buildTokens.create:single',
    { operation: 'create', path: '/accounts/{account_id}/builds/tokens' },
    'create',
    async () => {
      const buildToken = await client.buildTokens.create('accountId', {});
    },
  );
  smokeCase(
    'buildTokens.delete:single',
    { operation: 'delete', path: '/accounts/{account_id}/builds/tokens/{build_token_uuid}' },
    'delete',
    async () => {
      await client.buildTokens.delete('buildTokenUuid', {
        account_id: 'accountId',
      });
    },
  );
});
