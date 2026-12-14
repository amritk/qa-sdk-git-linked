// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource images', () => {
  smokeCase(
    'images.listList:required',
    { operation: 'listList', path: '/accounts/{accountId}/v1/images' },
    'listList: only required params',
    async () => {
      const image = await client.images.listList('accountId', {
        per_page: 1000,
        sort_order: 'desc',
      });
    },
  );
  smokeCase(
    'images.listList:all',
    { operation: 'listList', path: '/accounts/{accountId}/v1/images' },
    'listList: required and optional params',
    async () => {
      const image = await client.images.listList('accountId', {
        per_page: 1000,
        continuation_token: 'continuationToken',
        creator: 'creator',
        sort_order: 'desc',
      });
    },
  );
  smokeCase(
    'images.postUpload:required',
    { operation: 'postUpload', path: '/accounts/{accountId}/v1/images' },
    'postUpload: only required params',
    async () => {
      const image = await client.images.postUpload('accountId');
    },
  );
  smokeCase(
    'images.postUpload:all',
    { operation: 'postUpload', path: '/accounts/{accountId}/v1/images' },
    'postUpload: required and optional params',
    async () => {
      const image = await client.images.postUpload('accountId', {
        creator: '',
        file: new File(['file'], 'file'),
        id: '',
        metadata: {},
        requireSignedURLs: false,
        url: '',
      });
    },
  );
  smokeCase(
    'images.deleteDelete:single',
    { operation: 'deleteDelete', path: '/accounts/{accountId}/v1/images/{imageId}' },
    'deleteDelete',
    async () => {
      const image = await client.images.deleteDelete('imageId', {
        accountId: 'accountId',
      });
    },
  );
  smokeCase(
    'images.retrieveGet:single',
    { operation: 'retrieveGet', path: '/accounts/{accountId}/v1/images/{imageId}' },
    'retrieveGet',
    async () => {
      const image = await client.images.retrieveGet('imageId', {
        accountId: 'accountId',
      });
    },
  );
  smokeCase(
    'images.patchEdit:required',
    { operation: 'patchEdit', path: '/accounts/{accountId}/v1/images/{imageId}' },
    'patchEdit: only required params',
    async () => {
      const image = await client.images.patchEdit('imageId', {
        accountId: 'accountId',
      });
    },
  );
  smokeCase(
    'images.patchEdit:all',
    { operation: 'patchEdit', path: '/accounts/{accountId}/v1/images/{imageId}' },
    'patchEdit: required and optional params',
    async () => {
      const image = await client.images.patchEdit('imageId', {
        accountId: 'accountId',
        creator: '',
        metadata: {},
        requireSignedURLs: false,
      });
    },
  );
  smokeCase(
    'images.putDirectUpload:required',
    { operation: 'putDirectUpload', path: '/accounts/{accountId}/v1/images/{imageId}' },
    'putDirectUpload: only required params',
    async () => {
      const image = await client.images.putDirectUpload('imageId', {
        accountId: 'accountId',
      });
    },
  );
  smokeCase(
    'images.putDirectUpload:all',
    { operation: 'putDirectUpload', path: '/accounts/{accountId}/v1/images/{imageId}' },
    'putDirectUpload: required and optional params',
    async () => {
      const image = await client.images.putDirectUpload('imageId', {
        accountId: 'accountId',
        file: new File(['file'], 'file'),
        url: '',
      });
    },
  );
  smokeCase(
    'images.listGetBlob:single',
    { operation: 'listGetBlob', path: '/accounts/{accountId}/v1/images/{imageId}/blob' },
    'listGetBlob',
    async () => {
      const response = await client.images.listGetBlob('imageId', {
        accountId: 'accountId',
      });
    },
  );
  smokeCase(
    'images.listAccountsAccountV2:required',
    { operation: 'listAccountsAccountV2', path: '/accounts/{accountId}/v2/images' },
    'listAccountsAccountV2: only required params',
    async () => {
      const image = await client.images.listAccountsAccountV2('accountId', {
        per_page: 1000,
        sort_order: 'desc',
      });
    },
  );
  smokeCase(
    'images.listAccountsAccountV2:all',
    { operation: 'listAccountsAccountV2', path: '/accounts/{accountId}/v2/images' },
    'listAccountsAccountV2: required and optional params',
    async () => {
      const image = await client.images.listAccountsAccountV2('accountId', {
        per_page: 1000,
        continuation_token: 'continuationToken',
        creator: 'creator',
        sort_order: 'desc',
      });
    },
  );
  smokeCase(
    'images.postDirectUploadLink:required',
    { operation: 'postDirectUploadLink', path: '/accounts/{accountId}/v2/images/direct_upload' },
    'postDirectUploadLink: only required params',
    async () => {
      const image = await client.images.postDirectUploadLink('accountId');
    },
  );
  smokeCase(
    'images.postDirectUploadLink:all',
    { operation: 'postDirectUploadLink', path: '/accounts/{accountId}/v2/images/direct_upload' },
    'postDirectUploadLink: required and optional params',
    async () => {
      const image = await client.images.postDirectUploadLink('accountId', {
        expiry: '',
        id: '',
        metadata: {},
        requireSignedURLs: false,
      });
    },
  );
  smokeCase(
    'images.listFlowsGet:single',
    { operation: 'listFlowsGet', path: '/accounts/{accountId}/zones/{zoneId}/v1/images/flows' },
    'listFlowsGet',
    async () => {
      const image = await client.images.listFlowsGet('zoneId', {
        accountId: 'accountId',
      });
    },
  );
  smokeCase(
    'images.putFlowsUpdate:required',
    { operation: 'putFlowsUpdate', path: '/accounts/{accountId}/zones/{zoneId}/v1/images/flows' },
    'putFlowsUpdate: only required params',
    async () => {
      const image = await client.images.putFlowsUpdate('zoneId', {
        accountId: 'accountId',
        flows: [
          {
            enabled: false,
            provider: 'fastly',
            type: 'provider',
            version: 0,
          },
        ],
        version: 2,
      });
    },
  );
  smokeCase(
    'images.putFlowsUpdate:all',
    { operation: 'putFlowsUpdate', path: '/accounts/{accountId}/zones/{zoneId}/v1/images/flows' },
    'putFlowsUpdate: required and optional params',
    async () => {
      const image = await client.images.putFlowsUpdate('zoneId', {
        accountId: 'accountId',
        etag: '',
        flows: [
          {
            enabled: false,
            provider: 'fastly',
            type: 'provider',
            version: 0,
          },
        ],
        version: 2,
      });
    },
  );
});
