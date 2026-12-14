// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource ipAddressManagementPrefixDelegation', () => {
  smokeCase(
    'ipAddressManagementPrefixDelegation.list:single',
    { operation: 'list', path: '/accounts/{account_id}/addressing/prefixes/{prefix_id}/delegations' },
    'list',
    async () => {
      const response = await client.ipAddressManagementPrefixDelegation.list('prefixId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementPrefixDelegation.create:single',
    { operation: 'create', path: '/accounts/{account_id}/addressing/prefixes/{prefix_id}/delegations' },
    'create',
    async () => {
      const response = await client.ipAddressManagementPrefixDelegation.create('prefixId', {
        account_id: {},
        cidr: {},
        delegated_account_id: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementPrefixDelegation.delete:single',
    {
      operation: 'delete',
      path: '/accounts/{account_id}/addressing/prefixes/{prefix_id}/delegations/{delegation_id}',
    },
    'delete',
    async () => {
      const response = await client.ipAddressManagementPrefixDelegation.delete('delegationId', {
        prefix_id: {},
        account_id: {},
      });
    },
  );
});
