// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource ipAddressManagementServiceBindings', () => {
  smokeCase(
    'ipAddressManagementServiceBindings.list2:single',
    { operation: 'list2', path: '/accounts/{account_id}/addressing/prefixes/{prefix_id}/bindings' },
    'list2',
    async () => {
      const ipAddressManagementServiceBinding = await client.ipAddressManagementServiceBindings.list2(
        'prefixId',
        {
          account_id: {},
        },
      );
    },
  );
  smokeCase(
    'ipAddressManagementServiceBindings.create:required',
    { operation: 'create', path: '/accounts/{account_id}/addressing/prefixes/{prefix_id}/bindings' },
    'create: only required params',
    async () => {
      const ipAddressManagementServiceBinding = await client.ipAddressManagementServiceBindings.create(
        'prefixId',
        {
          account_id: {},
        },
      );
    },
  );
  smokeCase(
    'ipAddressManagementServiceBindings.create:all',
    { operation: 'create', path: '/accounts/{account_id}/addressing/prefixes/{prefix_id}/bindings' },
    'create: required and optional params',
    async () => {
      const ipAddressManagementServiceBinding = await client.ipAddressManagementServiceBindings.create(
        'prefixId',
        {
          account_id: {},
          body: {},
        },
      );
    },
  );
  smokeCase(
    'ipAddressManagementServiceBindings.delete:single',
    {
      operation: 'delete',
      path: '/accounts/{account_id}/addressing/prefixes/{prefix_id}/bindings/{binding_id}',
    },
    'delete',
    async () => {
      const response = await client.ipAddressManagementServiceBindings.delete('bindingId', {
        account_id: {},
        prefix_id: {},
      });
    },
  );
  smokeCase(
    'ipAddressManagementServiceBindings.retrieve:single',
    {
      operation: 'retrieve',
      path: '/accounts/{account_id}/addressing/prefixes/{prefix_id}/bindings/{binding_id}',
    },
    'retrieve',
    async () => {
      const ipAddressManagementServiceBinding = await client.ipAddressManagementServiceBindings.retrieve(
        'bindingId',
        {
          account_id: {},
          prefix_id: {},
        },
      );
    },
  );
  smokeCase(
    'ipAddressManagementServiceBindings.list:single',
    { operation: 'list', path: '/accounts/{account_id}/addressing/services' },
    'list',
    async () => {
      const ipAddressManagementServiceBinding =
        await client.ipAddressManagementServiceBindings.list('accountId');
    },
  );
});
