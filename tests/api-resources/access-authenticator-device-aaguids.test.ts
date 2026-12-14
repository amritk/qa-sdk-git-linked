// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accessAuthenticatorDeviceAaguids', () => {
  smokeCase(
    'accessAuthenticatorDeviceAaguids.list:single',
    { operation: 'list', path: '/accounts/{account_id}/access/authenticator_device_aaguids' },
    'list',
    async () => {
      const response = await client.accessAuthenticatorDeviceAaguids.list('accountId');
    },
  );
});
