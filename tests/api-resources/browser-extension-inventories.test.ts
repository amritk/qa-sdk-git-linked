// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource browserExtensionInventories', () => {
  smokeCase(
    'browserExtensionInventories.accountsList:required',
    { operation: 'accountsList', path: '/accounts/{account_id}/browser-extension/config/inventories' },
    'accountsList: only required params',
    async () => {
      const response = await client.browserExtensionInventories.accountsList('accountId', {
        per_page: 50,
      });
    },
  );
  smokeCase(
    'browserExtensionInventories.accountsList:all',
    { operation: 'accountsList', path: '/accounts/{account_id}/browser-extension/config/inventories' },
    'accountsList: required and optional params',
    async () => {
      const response = await client.browserExtensionInventories.accountsList('accountId', {
        '': '_',
        cursor: 'cursor',
        per_page: 50,
      });
    },
  );
  smokeCase(
    'browserExtensionInventories.accountsGet:required',
    {
      operation: 'accountsGet',
      path: '/accounts/{account_id}/browser-extension/config/inventories/{registration_id}',
    },
    'accountsGet: only required params',
    async () => {
      const response = await client.browserExtensionInventories.accountsGet('registrationId', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'browserExtensionInventories.accountsGet:all',
    {
      operation: 'accountsGet',
      path: '/accounts/{account_id}/browser-extension/config/inventories/{registration_id}',
    },
    'accountsGet: required and optional params',
    async () => {
      const response = await client.browserExtensionInventories.accountsGet('registrationId', {
        account_id: 'accountId',
        '': '_',
      });
    },
  );
});
