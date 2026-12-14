// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource dlsRegionalServices', () => {
  smokeCase(
    'dlsRegionalServices.accountHostnamesListRegions:single',
    {
      operation: 'accountHostnamesListRegions',
      path: '/accounts/{account_id}/addressing/regional_hostnames/regions',
    },
    'accountHostnamesListRegions',
    async () => {
      const dlsRegionalService = await client.dlsRegionalServices.accountHostnamesListRegions('accountId');
    },
  );
});
