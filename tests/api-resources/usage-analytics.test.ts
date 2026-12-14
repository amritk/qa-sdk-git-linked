// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource usageAnalytics', () => {
  smokeCase(
    'usageAnalytics.listAccountBilling:single',
    { operation: 'listAccountBilling', path: '/accounts/{account_id}/billing/usage' },
    'listAccountBilling',
    async () => {
      const response = await client.usageAnalytics.listAccountBilling('accountId');
    },
  );
});
