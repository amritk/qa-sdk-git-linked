// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource autoRagRag', () => {
  smokeCase(
    'autoRagRag.autoragConfigFiles:required',
    { operation: 'autoragConfigFiles', path: '/accounts/{account_id}/autorag/rags/{id}/files' },
    'autoragConfigFiles: only required params',
    async () => {
      const autoRagRag = await client.autoRagRag.autoragConfigFiles('my-rag', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        page: 1,
        per_page: 20,
      });
    },
  );
  smokeCase(
    'autoRagRag.autoragConfigFiles:all',
    { operation: 'autoragConfigFiles', path: '/accounts/{account_id}/autorag/rags/{id}/files' },
    'autoragConfigFiles: required and optional params',
    async () => {
      const autoRagRag = await client.autoRagRag.autoragConfigFiles('my-rag', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
        page: 1,
        per_page: 20,
        search: 'search',
        status: 'completed',
      });
    },
  );
  smokeCase(
    'autoRagRag.autoragConfigSync:single',
    { operation: 'autoragConfigSync', path: '/accounts/{account_id}/autorag/rags/{id}/sync' },
    'autoragConfigSync',
    async () => {
      const autoRagRag = await client.autoRagRag.autoragConfigSync('my-rag', {
        account_id: 'c3dc5f0b34a14ff8e1b3ec04895e1b22',
      });
    },
  );
});
