// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource customPagesForAnAccount', () => {
  smokeCase(
    'customPagesForAnAccount.list:single',
    { operation: 'list', path: '/accounts/{account_identifier}/custom_pages' },
    'list',
    async () => {
      const response = await client.customPagesForAnAccount.list('accountIdentifier');
    },
  );
  smokeCase(
    'customPagesForAnAccount.createPreviewToken:single',
    { operation: 'createPreviewToken', path: '/accounts/{account_identifier}/custom_pages/preview_tokens' },
    'createPreviewToken',
    async () => {
      const response = await client.customPagesForAnAccount.createPreviewToken('accountIdentifier', {});
    },
  );
  smokeCase(
    'customPagesForAnAccount.retrieveA:single',
    { operation: 'retrieveA', path: '/accounts/{account_identifier}/custom_pages/{identifier}' },
    'retrieveA',
    async () => {
      const response = await client.customPagesForAnAccount.retrieveA('identifier', {
        account_identifier: {},
      });
    },
  );
  smokeCase(
    'customPagesForAnAccount.updateA:single',
    { operation: 'updateA', path: '/accounts/{account_identifier}/custom_pages/{identifier}' },
    'updateA',
    async () => {
      const response = await client.customPagesForAnAccount.updateA('identifier', {
        account_identifier: {},
        state: {},
        url: {},
      });
    },
  );
});
