// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource billableUsage', () => {
  smokeCase(
    'billableUsage.listV1Account:single',
    { operation: 'listV1Account', path: '/accounts/{account_id}/billable-usage' },
    'listV1Account',
    async () => {
      const response = await client.billableUsage.listV1Account('accountId');
    },
  );
  smokeCase(
    'billableUsage.listV1AccountInfo:single',
    { operation: 'listV1AccountInfo', path: '/accounts/{account_id}/billable-usage/info' },
    'listV1AccountInfo',
    async () => {
      const response = await client.billableUsage.listV1AccountInfo('accountId');
    },
  );
});
