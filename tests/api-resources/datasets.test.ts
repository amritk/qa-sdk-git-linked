// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource datasets', () => {
  smokeCase(
    'datasets.postPopulate:single',
    { operation: 'postPopulate', path: '/accounts/{account_id}/cloudforce-one/events/datasets/populate' },
    'postPopulate',
    async () => {
      const dataset = await client.datasets.postPopulate('accountId');
    },
  );
});
