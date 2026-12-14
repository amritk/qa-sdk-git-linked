// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accessCustomPages', () => {
  smokeCase(
    'accessCustomPages.list:single',
    { operation: 'list', path: '/accounts/{account_id}/access/custom_pages' },
    'list',
    async () => {
      const response = await client.accessCustomPages.list('accountId', {
        per_page: 50,
      });
    },
  );
  smokeCase(
    'accessCustomPages.createA:required',
    { operation: 'createA', path: '/accounts/{account_id}/access/custom_pages' },
    'createA: only required params',
    async () => {
      const response = await client.accessCustomPages.createA('accountId');
    },
  );
  smokeCase(
    'accessCustomPages.createA:all',
    { operation: 'createA', path: '/accounts/{account_id}/access/custom_pages' },
    'createA: required and optional params',
    async () => {
      const response = await client.accessCustomPages.createA('accountId', {});
    },
  );
  smokeCase(
    'accessCustomPages.validateATemplate:required',
    { operation: 'validateATemplate', path: '/accounts/{account_id}/access/custom_pages/validate' },
    'validateATemplate: only required params',
    async () => {
      const response = await client.accessCustomPages.validateATemplate('accountId');
    },
  );
  smokeCase(
    'accessCustomPages.validateATemplate:all',
    { operation: 'validateATemplate', path: '/accounts/{account_id}/access/custom_pages/validate' },
    'validateATemplate: required and optional params',
    async () => {
      const response = await client.accessCustomPages.validateATemplate('accountId', {});
    },
  );
  smokeCase(
    'accessCustomPages.deleteA:single',
    { operation: 'deleteA', path: '/accounts/{account_id}/access/custom_pages/{custom_page_id}' },
    'deleteA',
    async () => {
      const response = await client.accessCustomPages.deleteA('customPageId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessCustomPages.retrieveA:single',
    { operation: 'retrieveA', path: '/accounts/{account_id}/access/custom_pages/{custom_page_id}' },
    'retrieveA',
    async () => {
      const response = await client.accessCustomPages.retrieveA('customPageId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessCustomPages.updateA:required',
    { operation: 'updateA', path: '/accounts/{account_id}/access/custom_pages/{custom_page_id}' },
    'updateA: only required params',
    async () => {
      const response = await client.accessCustomPages.updateA('customPageId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessCustomPages.updateA:all',
    { operation: 'updateA', path: '/accounts/{account_id}/access/custom_pages/{custom_page_id}' },
    'updateA: required and optional params',
    async () => {
      const response = await client.accessCustomPages.updateA('customPageId', {
        account_id: {},
        body: {},
      });
    },
  );
});
