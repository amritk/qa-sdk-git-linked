// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource country', () => {
  smokeCase(
    'country.listRead:single',
    { operation: 'listRead', path: '/accounts/{account_id}/cloudforce-one/events/countries' },
    'listRead',
    async () => {
      const country = await client.country.listRead('accountId');
    },
  );
});
