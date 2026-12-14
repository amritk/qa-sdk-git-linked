// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource aiSearchTokens', () => {
  smokeCase(
    'aiSearchTokens.list:required',
    { operation: 'list', path: '/accounts/{account_id}/ai-search/tokens' },
    'list: only required params',
    async () => {
      const aiSearchToken = await client.aiSearchTokens.list('c3dc5f0b34a14ff8e1b3ec04895e1b22', {
        page: 1,
        per_page: 20,
      });
    },
  );
  smokeCase(
    'aiSearchTokens.list:all',
    { operation: 'list', path: '/accounts/{account_id}/ai-search/tokens' },
    'list: required and optional params',
    async () => {
      const aiSearchToken = await client.aiSearchTokens.list('c3dc5f0b34a14ff8e1b3ec04895e1b22', {
        page: 1,
        per_page: 20,
        search: 'my-token',
      });
    },
  );
  smokeCase(
    'aiSearchTokens.create:single',
    { operation: 'create', path: '/accounts/{account_id}/ai-search/tokens' },
    'create',
    async () => {
      const aiSearchToken = await client.aiSearchTokens.create('c3dc5f0b34a14ff8e1b3ec04895e1b22', {
        cf_api_id: 'a1b2c3d4e5f6',
        cf_api_key: 'abc123',
        legacy: true,
        name: 'my-token',
      });
    },
  );
  smokeCase(
    'aiSearchTokens.delete:single',
    { operation: 'delete', path: '/accounts/{account_id}/ai-search/tokens/{id}' },
    'delete',
    async () => {
      const aiSearchToken = await client.aiSearchTokens.delete('62af0db3-c410-40b2-9ee3-0e93f6dd1de0', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      });
    },
  );
  smokeCase(
    'aiSearchTokens.fetch:single',
    { operation: 'fetch', path: '/accounts/{account_id}/ai-search/tokens/{id}' },
    'fetch',
    async () => {
      const aiSearchToken = await client.aiSearchTokens.fetch('62af0db3-c410-40b2-9ee3-0e93f6dd1de0', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      });
    },
  );
  smokeCase(
    'aiSearchTokens.update:single',
    { operation: 'update', path: '/accounts/{account_id}/ai-search/tokens/{id}' },
    'update',
    async () => {
      const aiSearchToken = await client.aiSearchTokens.update('62af0db3-c410-40b2-9ee3-0e93f6dd1de0', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        cf_api_id: 'a1b2c3d4e5f6',
        cf_api_key: 'abc123',
        legacy: true,
        name: 'my-token',
      });
    },
  );
});
