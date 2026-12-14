// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource notificationMechanismEligibility', () => {
  smokeCase(
    'notificationMechanismEligibility.listDelivery:single',
    { operation: 'listDelivery', path: '/accounts/{account_id}/alerting/v3/destinations/eligible' },
    'listDelivery',
    async () => {
      const response = await client.notificationMechanismEligibility.listDelivery('accountId');
    },
  );
});
