// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource callsTurnKeys', () => {
  smokeCase(
    'callsTurnKeys.list:single',
    { operation: 'list', path: '/accounts/{account_id}/calls/turn_keys' },
    'list',
    async () => {
      const response = await client.callsTurnKeys.list('accountId');
    },
  );
  smokeCase(
    'callsTurnKeys.create:single',
    { operation: 'create', path: '/accounts/{account_id}/calls/turn_keys' },
    'create',
    async () => {
      const response = await client.callsTurnKeys.create('accountId', {});
    },
  );
  smokeCase(
    'callsTurnKeys.delete:single',
    { operation: 'delete', path: '/accounts/{account_id}/calls/turn_keys/{key_id}' },
    'delete',
    async () => {
      const response = await client.callsTurnKeys.delete('keyId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'callsTurnKeys.retrieveDetails:single',
    { operation: 'retrieveDetails', path: '/accounts/{account_id}/calls/turn_keys/{key_id}' },
    'retrieveDetails',
    async () => {
      const response = await client.callsTurnKeys.retrieveDetails('keyId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'callsTurnKeys.update:single',
    { operation: 'update', path: '/accounts/{account_id}/calls/turn_keys/{key_id}' },
    'update',
    async () => {
      const response = await client.callsTurnKeys.update('keyId', {
        account_id: {},
        body: {},
      });
    },
  );
});
