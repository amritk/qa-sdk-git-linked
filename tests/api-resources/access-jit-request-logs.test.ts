// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accessJitRequestLogs', () => {
  smokeCase(
    'accessJitRequestLogs.list:required',
    { operation: 'list', path: '/accounts/{account_id}/access/logs/jit_requests' },
    'list: only required params',
    async () => {
      const response = await client.accessJitRequestLogs.list('accountId', {
        per_page: 25,
      });
    },
  );
  smokeCase(
    'accessJitRequestLogs.list:all',
    { operation: 'list', path: '/accounts/{account_id}/access/logs/jit_requests' },
    'list: required and optional params',
    async () => {
      const response = await client.accessJitRequestLogs.list('accountId', {
        per_page: 25,
        status: {},
        search: 'search',
        since: '2024-01-01T00:00:00.000Z',
        until: '2024-01-01T00:00:00.000Z',
      });
    },
  );
  smokeCase(
    'accessJitRequestLogs.retrieve:single',
    { operation: 'retrieve', path: '/accounts/{account_id}/access/logs/jit_requests/{knock_request_id}' },
    'retrieve',
    async () => {
      const response = await client.accessJitRequestLogs.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: {},
      });
    },
  );
});
