// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource notificationHistory', () => {
  smokeCase(
    'notificationHistory.list:required',
    { operation: 'list', path: '/accounts/{account_id}/alerting/v3/history' },
    'list: only required params',
    async () => {
      const response = await client.notificationHistory.list('accountId', {
        page: 1,
      });
    },
  );
  smokeCase(
    'notificationHistory.list:all',
    { operation: 'list', path: '/accounts/{account_id}/alerting/v3/history' },
    'list: required and optional params',
    async () => {
      const response = await client.notificationHistory.list('accountId', {
        per_page: {},
        before: {},
        page: 1,
        since: '2022-05-19T20:29:58.679897Z',
      });
    },
  );
});
