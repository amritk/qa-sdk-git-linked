// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accessKeyConfiguration', () => {
  smokeCase(
    'accessKeyConfiguration.listThe:single',
    { operation: 'listThe', path: '/accounts/{account_id}/access/keys' },
    'listThe',
    async () => {
      const response = await client.accessKeyConfiguration.listThe('accountId');
    },
  );
  smokeCase(
    'accessKeyConfiguration.updateThe:single',
    { operation: 'updateThe', path: '/accounts/{account_id}/access/keys' },
    'updateThe',
    async () => {
      const response = await client.accessKeyConfiguration.updateThe('accountId', {
        key_rotation_interval_days: {},
      });
    },
  );
  smokeCase(
    'accessKeyConfiguration.rotate:single',
    { operation: 'rotate', path: '/accounts/{account_id}/access/keys/rotate' },
    'rotate',
    async () => {
      const response = await client.accessKeyConfiguration.rotate('accountId');
    },
  );
});
