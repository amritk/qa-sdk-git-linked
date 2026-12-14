// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource customAssetsForAnAccount', () => {
  smokeCase(
    'customAssetsForAnAccount.list:single',
    { operation: 'list', path: '/accounts/{account_identifier}/custom_pages/assets' },
    'list',
    async () => {
      const response = await client.customAssetsForAnAccount.list('accountIdentifier', {
        page: 1,
        per_page: 20,
      });
    },
  );
  smokeCase(
    'customAssetsForAnAccount.createA:single',
    { operation: 'createA', path: '/accounts/{account_identifier}/custom_pages/assets' },
    'createA',
    async () => {
      const response = await client.customAssetsForAnAccount.createA('accountIdentifier', {
        description: {},
        name: {},
        url: {},
      });
    },
  );
  smokeCase(
    'customAssetsForAnAccount.deleteA:single',
    { operation: 'deleteA', path: '/accounts/{account_identifier}/custom_pages/assets/{asset_name}' },
    'deleteA',
    async () => {
      await client.customAssetsForAnAccount.deleteA('assetName', {
        account_identifier: {},
      });
    },
  );
  smokeCase(
    'customAssetsForAnAccount.retrieveA:single',
    { operation: 'retrieveA', path: '/accounts/{account_identifier}/custom_pages/assets/{asset_name}' },
    'retrieveA',
    async () => {
      const response = await client.customAssetsForAnAccount.retrieveA('assetName', {
        account_identifier: {},
      });
    },
  );
  smokeCase(
    'customAssetsForAnAccount.updateA:single',
    { operation: 'updateA', path: '/accounts/{account_identifier}/custom_pages/assets/{asset_name}' },
    'updateA',
    async () => {
      const response = await client.customAssetsForAnAccount.updateA('assetName', {
        account_identifier: {},
        description: {},
        url: {},
      });
    },
  );
});
