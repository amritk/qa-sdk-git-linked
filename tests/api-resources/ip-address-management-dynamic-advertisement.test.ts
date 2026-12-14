// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource ipAddressManagementDynamicAdvertisement', () => {
  smokeCase(
    'ipAddressManagementDynamicAdvertisement.listStatus:single',
    { operation: 'listStatus', path: '/accounts/{account_id}/addressing/prefixes/{prefix_id}/bgp/status' },
    'listStatus',
    async () => {
      const response = await client.ipAddressManagementDynamicAdvertisement.listStatus('prefixId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementDynamicAdvertisement.updatePrefixStatus:single',
    {
      operation: 'updatePrefixStatus',
      path: '/accounts/{account_id}/addressing/prefixes/{prefix_id}/bgp/status',
    },
    'updatePrefixStatus',
    async () => {
      const response = await client.ipAddressManagementDynamicAdvertisement.updatePrefixStatus('prefixId', {
        account_id: {},
        advertised: {},
      });
    },
  );
});
