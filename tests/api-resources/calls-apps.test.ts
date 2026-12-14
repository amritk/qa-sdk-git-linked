// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource callsApps', () => {
  smokeCase(
    'callsApps.list:single',
    { operation: 'list', path: '/accounts/{account_id}/calls/apps' },
    'list',
    async () => {
      const response = await client.callsApps.list('accountId');
    },
  );
  smokeCase(
    'callsApps.createANew:single',
    { operation: 'createANew', path: '/accounts/{account_id}/calls/apps' },
    'createANew',
    async () => {
      const response = await client.callsApps.createANew('accountId', {});
    },
  );
  smokeCase(
    'callsApps.delete:single',
    { operation: 'delete', path: '/accounts/{account_id}/calls/apps/{app_id}' },
    'delete',
    async () => {
      const response = await client.callsApps.delete('appId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'callsApps.retrieveDetails:single',
    { operation: 'retrieveDetails', path: '/accounts/{account_id}/calls/apps/{app_id}' },
    'retrieveDetails',
    async () => {
      const response = await client.callsApps.retrieveDetails('appId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'callsApps.updateDetails:single',
    { operation: 'updateDetails', path: '/accounts/{account_id}/calls/apps/{app_id}' },
    'updateDetails',
    async () => {
      const response = await client.callsApps.updateDetails('appId', {
        account_id: {},
        body: {},
      });
    },
  );
});
