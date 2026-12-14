// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accessTags', () => {
  smokeCase(
    'accessTags.list:single',
    { operation: 'list', path: '/accounts/{account_id}/access/tags' },
    'list',
    async () => {
      const response = await client.accessTags.list('accountId', {
        per_page: 50,
      });
    },
  );
  smokeCase(
    'accessTags.create:required',
    { operation: 'create', path: '/accounts/{account_id}/access/tags' },
    'create: only required params',
    async () => {
      const response = await client.accessTags.create('accountId');
    },
  );
  smokeCase(
    'accessTags.create:all',
    { operation: 'create', path: '/accounts/{account_id}/access/tags' },
    'create: required and optional params',
    async () => {
      const response = await client.accessTags.create('accountId', {
        name: {},
      });
    },
  );
  smokeCase(
    'accessTags.deleteA:single',
    { operation: 'deleteA', path: '/accounts/{account_id}/access/tags/{tag_name}' },
    'deleteA',
    async () => {
      const response = await client.accessTags.deleteA('tagName', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessTags.retrieveA:single',
    { operation: 'retrieveA', path: '/accounts/{account_id}/access/tags/{tag_name}' },
    'retrieveA',
    async () => {
      const response = await client.accessTags.retrieveA('tagName', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessTags.updateA:required',
    { operation: 'updateA', path: '/accounts/{account_id}/access/tags/{tag_name}' },
    'updateA: only required params',
    async () => {
      const response = await client.accessTags.updateA('tagName', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessTags.updateA:all',
    { operation: 'updateA', path: '/accounts/{account_id}/access/tags/{tag_name}' },
    'updateA: required and optional params',
    async () => {
      const response = await client.accessTags.updateA('tagName', {
        account_id: {},
        body: {},
      });
    },
  );
});
