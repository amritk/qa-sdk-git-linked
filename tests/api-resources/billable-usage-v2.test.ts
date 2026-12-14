// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource billableUsageV2', () => {
  smokeCase(
    'billableUsageV2.listAccount:single',
    { operation: 'listAccount', path: '/accounts/{account_id}/billable/usage' },
    'listAccount',
    async () => {
      const response = await client.billableUsageV2.listAccount('accountId');
    },
  );
  smokeCase(
    'billableUsageV2.queryAccount:required',
    { operation: 'queryAccount', path: '/accounts/{account_id}/billable/usage' },
    'queryAccount: only required params',
    async () => {
      const response = await client.billableUsageV2.queryAccount('accountId');
    },
  );
  smokeCase(
    'billableUsageV2.queryAccount:all',
    { operation: 'queryAccount', path: '/accounts/{account_id}/billable/usage' },
    'queryAccount: required and optional params',
    async () => {
      const response = await client.billableUsageV2.queryAccount('accountId', {});
    },
  );
});
