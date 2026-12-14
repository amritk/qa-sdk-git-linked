// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource zeroTrustSeats', () => {
  smokeCase(
    'zeroTrustSeats.updateAUser:single',
    { operation: 'updateAUser', path: '/accounts/{account_id}/access/seats' },
    'updateAUser',
    async () => {
      const response = await client.zeroTrustSeats.updateAUser('accountId', {});
    },
  );
});
