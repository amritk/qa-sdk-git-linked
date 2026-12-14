// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource scans', () => {
  smokeCase(
    'scans.retrieveGetBanners:single',
    { operation: 'retrieveGetBanners', path: '/accounts/{account_id}/cloudforce-one/banner/{config_id}' },
    'retrieveGetBanners',
    async () => {
      const scan = await client.scans.retrieveGetBanners('configId', {
        account_id: 'accountId',
      });
    },
  );
});
