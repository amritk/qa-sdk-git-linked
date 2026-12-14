// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource repositoryConnections', () => {
  smokeCase(
    'repositoryConnections.upsertRepo:single',
    { operation: 'upsertRepo', path: '/accounts/{account_id}/builds/repos/connections' },
    'upsertRepo',
    async () => {
      const repositoryConnection = await client.repositoryConnections.upsertRepo('accountId', {});
    },
  );
  smokeCase(
    'repositoryConnections.deleteRepo:single',
    {
      operation: 'deleteRepo',
      path: '/accounts/{account_id}/builds/repos/connections/{repo_connection_uuid}',
    },
    'deleteRepo',
    async () => {
      await client.repositoryConnections.deleteRepo('repoConnectionUuid', {
        account_id: 'accountId',
      });
    },
  );
});
