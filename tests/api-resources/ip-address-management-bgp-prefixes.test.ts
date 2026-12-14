// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource ipAddressManagementBgpPrefixes', () => {
  smokeCase(
    'ipAddressManagementBgpPrefixes.list:single',
    { operation: 'list', path: '/accounts/{account_id}/addressing/prefixes/{prefix_id}/bgp/prefixes' },
    'list',
    async () => {
      const response = await client.ipAddressManagementBGPPrefixes.list('prefixId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementBgpPrefixes.create:single',
    { operation: 'create', path: '/accounts/{account_id}/addressing/prefixes/{prefix_id}/bgp/prefixes' },
    'create',
    async () => {
      const response = await client.ipAddressManagementBGPPrefixes.create('prefixId', {
        account_id: {},
        body: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementBgpPrefixes.delete:single',
    {
      operation: 'delete',
      path: '/accounts/{account_id}/addressing/prefixes/{prefix_id}/bgp/prefixes/{bgp_prefix_id}',
    },
    'delete',
    async () => {
      const response = await client.ipAddressManagementBGPPrefixes.delete('bgpPrefixId', {
        account_id: {},
        prefix_id: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementBgpPrefixes.fetch:single',
    {
      operation: 'fetch',
      path: '/accounts/{account_id}/addressing/prefixes/{prefix_id}/bgp/prefixes/{bgp_prefix_id}',
    },
    'fetch',
    async () => {
      const response = await client.ipAddressManagementBGPPrefixes.fetch('bgpPrefixId', {
        account_id: {},
        prefix_id: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementBgpPrefixes.update:single',
    {
      operation: 'update',
      path: '/accounts/{account_id}/addressing/prefixes/{prefix_id}/bgp/prefixes/{bgp_prefix_id}',
    },
    'update',
    async () => {
      const response = await client.ipAddressManagementBGPPrefixes.update('bgpPrefixId', {
        account_id: {},
        prefix_id: {},
        body: {},
      });
    },
  );
});
