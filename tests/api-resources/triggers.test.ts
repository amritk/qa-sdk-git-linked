// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource triggers', () => {
  smokeCase(
    'triggers.create:single',
    { operation: 'create', path: '/accounts/{account_id}/builds/triggers' },
    'create',
    async () => {
      const trigger = await client.triggers.create('accountId', {});
    },
  );
  smokeCase(
    'triggers.delete:single',
    { operation: 'delete', path: '/accounts/{account_id}/builds/triggers/{trigger_uuid}' },
    'delete',
    async () => {
      await client.triggers.delete('triggerUuid', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'triggers.update:single',
    { operation: 'update', path: '/accounts/{account_id}/builds/triggers/{trigger_uuid}' },
    'update',
    async () => {
      const trigger = await client.triggers.update('triggerUuid', {
        account_id: 'accountId',
        body: {},
      });
    },
  );
  smokeCase(
    'triggers.createManualBuild:single',
    { operation: 'createManualBuild', path: '/accounts/{account_id}/builds/triggers/{trigger_uuid}/builds' },
    'createManualBuild',
    async () => {
      const trigger = await client.triggers.createManualBuild('triggerUuid', {
        account_id: 'accountId',
        body: {},
      });
    },
  );
  smokeCase(
    'triggers.purgeBuildCache:single',
    {
      operation: 'purgeBuildCache',
      path: '/accounts/{account_id}/builds/triggers/{trigger_uuid}/purge_build_cache',
    },
    'purgeBuildCache',
    async () => {
      await client.triggers.purgeBuildCache('triggerUuid', {
        account_id: 'accountId',
      });
    },
  );
});
