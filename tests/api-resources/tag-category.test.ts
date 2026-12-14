// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource tagCategory', () => {
  smokeCase(
    'tagCategory.listList:required',
    { operation: 'listList', path: '/accounts/{account_id}/cloudforce-one/events/tags/categories' },
    'listList: only required params',
    async () => {
      const tagCategory = await client.tagCategory.listList('accountId');
    },
  );
  smokeCase(
    'tagCategory.listList:all',
    { operation: 'listList', path: '/accounts/{account_id}/cloudforce-one/events/tags/categories' },
    'listList: required and optional params',
    async () => {
      const tagCategory = await client.tagCategory.listList('accountId', {
        search: 'search',
      });
    },
  );
  smokeCase(
    'tagCategory.create:required',
    { operation: 'create', path: '/accounts/{account_id}/cloudforce-one/events/tags/categories/create' },
    'create: only required params',
    async () => {
      const tagCategory = await client.tagCategory.create('accountId', {
        name: 'Actor',
      });
    },
  );
  smokeCase(
    'tagCategory.create:all',
    { operation: 'create', path: '/accounts/{account_id}/cloudforce-one/events/tags/categories/create' },
    'create: required and optional params',
    async () => {
      const tagCategory = await client.tagCategory.create('accountId', {
        description: '',
        name: 'Actor',
        schema: [{}],
      });
    },
  );
  smokeCase(
    'tagCategory.deleteDelete:single',
    {
      operation: 'deleteDelete',
      path: '/accounts/{account_id}/cloudforce-one/events/tags/categories/{category_uuid}',
    },
    'deleteDelete',
    async () => {
      const tagCategory = await client.tagCategory.deleteDelete('categoryUuid', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'tagCategory.retrieveDetail:single',
    {
      operation: 'retrieveDetail',
      path: '/accounts/{account_id}/cloudforce-one/events/tags/categories/{category_uuid}',
    },
    'retrieveDetail',
    async () => {
      const tagCategory = await client.tagCategory.retrieveDetail('categoryUuid', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'tagCategory.patchUpdate:required',
    {
      operation: 'patchUpdate',
      path: '/accounts/{account_id}/cloudforce-one/events/tags/categories/{category_uuid}',
    },
    'patchUpdate: only required params',
    async () => {
      const tagCategory = await client.tagCategory.patchUpdate('categoryUuid', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'tagCategory.patchUpdate:all',
    {
      operation: 'patchUpdate',
      path: '/accounts/{account_id}/cloudforce-one/events/tags/categories/{category_uuid}',
    },
    'patchUpdate: required and optional params',
    async () => {
      const tagCategory = await client.tagCategory.patchUpdate('categoryUuid', {
        account_id: 'accountId',
        description: '',
        name: '',
        schema: [{}],
      });
    },
  );
});
