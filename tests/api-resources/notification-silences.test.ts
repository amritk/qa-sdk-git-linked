// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource notificationSilences', () => {
  smokeCase(
    'notificationSilences.list:single',
    { operation: 'list', path: '/accounts/{account_id}/alerting/v3/silences' },
    'list',
    async () => {
      const response = await client.notificationSilences.list('accountId');
    },
  );
  smokeCase(
    'notificationSilences.create:single',
    { operation: 'create', path: '/accounts/{account_id}/alerting/v3/silences' },
    'create',
    async () => {
      const response = await client.notificationSilences.create('accountId', {
        body: [{}],
      });
    },
  );
  smokeCase(
    'notificationSilences.update:single',
    { operation: 'update', path: '/accounts/{account_id}/alerting/v3/silences' },
    'update',
    async () => {
      const response = await client.notificationSilences.update('accountId', {
        body: [{}],
      });
    },
  );
  smokeCase(
    'notificationSilences.delete:single',
    { operation: 'delete', path: '/accounts/{account_id}/alerting/v3/silences/{silence_id}' },
    'delete',
    async () => {
      const response = await client.notificationSilences.delete('silenceId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'notificationSilences.retrieve:single',
    { operation: 'retrieve', path: '/accounts/{account_id}/alerting/v3/silences/{silence_id}' },
    'retrieve',
    async () => {
      const response = await client.notificationSilences.retrieve('silenceId', {
        account_id: {},
      });
    },
  );
});
