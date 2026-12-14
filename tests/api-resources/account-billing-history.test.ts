// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accountBillingHistory', () => {
  smokeCase(
    'accountBillingHistory.list:required',
    { operation: 'list', path: '/accounts/{account_id}/billing/history' },
    'list: only required params',
    async () => {
      const response = await client.accountBillingHistory.list('accountId', {
        page: 1,
        per_page: 20,
      });
    },
  );
  smokeCase(
    'accountBillingHistory.list:all',
    { operation: 'list', path: '/accounts/{account_id}/billing/history' },
    'list: required and optional params',
    async () => {
      const response = await client.accountBillingHistory.list('accountId', {
        page: 1,
        per_page: 20,
        status: 'status',
      });
    },
  );
});
