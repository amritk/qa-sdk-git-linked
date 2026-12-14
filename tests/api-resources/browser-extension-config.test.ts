// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource browserExtensionConfig', () => {
  smokeCase(
    'browserExtensionConfig.accountsDelete:required',
    { operation: 'accountsDelete', path: '/accounts/{account_id}/browser-extension/config' },
    'accountsDelete: only required params',
    async () => {
      const response = await client.browserExtensionConfig.accountsDelete('accountId');
    },
  );
  smokeCase(
    'browserExtensionConfig.accountsDelete:all',
    { operation: 'accountsDelete', path: '/accounts/{account_id}/browser-extension/config' },
    'accountsDelete: required and optional params',
    async () => {
      const response = await client.browserExtensionConfig.accountsDelete('accountId', {
        '': '_',
      });
    },
  );
  smokeCase(
    'browserExtensionConfig.accountsGet:required',
    { operation: 'accountsGet', path: '/accounts/{account_id}/browser-extension/config' },
    'accountsGet: only required params',
    async () => {
      const response = await client.browserExtensionConfig.accountsGet('accountId');
    },
  );
  smokeCase(
    'browserExtensionConfig.accountsGet:all',
    { operation: 'accountsGet', path: '/accounts/{account_id}/browser-extension/config' },
    'accountsGet: required and optional params',
    async () => {
      const response = await client.browserExtensionConfig.accountsGet('accountId', {
        '': '_',
      });
    },
  );
  smokeCase(
    'browserExtensionConfig.accountsPost:required',
    { operation: 'accountsPost', path: '/accounts/{account_id}/browser-extension/config' },
    'accountsPost: only required params',
    async () => {
      const response = await client.browserExtensionConfig.accountsPost('accountId', {
        body: {},
      });
    },
  );
  smokeCase(
    'browserExtensionConfig.accountsPost:all',
    { operation: 'accountsPost', path: '/accounts/{account_id}/browser-extension/config' },
    'accountsPost: required and optional params',
    async () => {
      const response = await client.browserExtensionConfig.accountsPost('accountId', {
        '': '_',
        body: {},
      });
    },
  );
  smokeCase(
    'browserExtensionConfig.accountsPut:required',
    { operation: 'accountsPut', path: '/accounts/{account_id}/browser-extension/config' },
    'accountsPut: only required params',
    async () => {
      const response = await client.browserExtensionConfig.accountsPut('accountId', {
        body: {},
      });
    },
  );
  smokeCase(
    'browserExtensionConfig.accountsPut:all',
    { operation: 'accountsPut', path: '/accounts/{account_id}/browser-extension/config' },
    'accountsPut: required and optional params',
    async () => {
      const response = await client.browserExtensionConfig.accountsPut('accountId', {
        '': '_',
        body: {},
      });
    },
  );
});
