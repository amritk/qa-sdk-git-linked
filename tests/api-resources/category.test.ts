// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource category', () => {
  smokeCase(
    'category.listList:required',
    { operation: 'listList', path: '/accounts/{account_id}/cloudforce-one/events/categories' },
    'listList: only required params',
    async () => {
      const category = await client.category.listList('accountId');
    },
  );
  smokeCase(
    'category.listList:all',
    { operation: 'listList', path: '/accounts/{account_id}/cloudforce-one/events/categories' },
    'listList: required and optional params',
    async () => {
      const category = await client.category.listList('accountId', {
        datasetIds: ['datasetId'],
      });
    },
  );
  smokeCase(
    'category.listListComplete:single',
    {
      operation: 'listListComplete',
      path: '/accounts/{account_id}/cloudforce-one/events/categories/catalog',
    },
    'listListComplete',
    async () => {
      const category = await client.category.listListComplete('accountId');
    },
  );
  smokeCase(
    'category.create:required',
    { operation: 'create', path: '/accounts/{account_id}/cloudforce-one/events/categories/create' },
    'create: only required params',
    async () => {
      const category = await client.category.create('accountId', {
        killChain: 0,
        name: 'name',
      });
    },
  );
  smokeCase(
    'category.create:all',
    { operation: 'create', path: '/accounts/{account_id}/cloudforce-one/events/categories/create' },
    'create: required and optional params',
    async () => {
      const category = await client.category.create('accountId', {
        killChain: 0,
        mitreAttack: ['T1234'],
        mitreCapec: ['123'],
        name: 'name',
        shortname: 'shortname',
      });
    },
  );
  smokeCase(
    'category.deleteDelete:single',
    {
      operation: 'deleteDelete',
      path: '/accounts/{account_id}/cloudforce-one/events/categories/{category_id}',
    },
    'deleteDelete',
    async () => {
      const category = await client.category.deleteDelete('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'category.retrieveRead:single',
    {
      operation: 'retrieveRead',
      path: '/accounts/{account_id}/cloudforce-one/events/categories/{category_id}',
    },
    'retrieveRead',
    async () => {
      const category = await client.category.retrieveRead('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'category.patchUpdate:required',
    {
      operation: 'patchUpdate',
      path: '/accounts/{account_id}/cloudforce-one/events/categories/{category_id}',
    },
    'patchUpdate: only required params',
    async () => {
      const category = await client.category.patchUpdate('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'category.patchUpdate:all',
    {
      operation: 'patchUpdate',
      path: '/accounts/{account_id}/cloudforce-one/events/categories/{category_id}',
    },
    'patchUpdate: required and optional params',
    async () => {
      const category = await client.category.patchUpdate('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        killChain: 0,
        mitreAttack: ['T1234'],
        mitreCapec: ['123'],
        name: 'name',
        shortname: 'shortname',
      });
    },
  );
  smokeCase(
    'category.postUpdate:required',
    {
      operation: 'postUpdate',
      path: '/accounts/{account_id}/cloudforce-one/events/categories/{category_id}',
    },
    'postUpdate: only required params',
    async () => {
      const category = await client.category.postUpdate('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'category.postUpdate:all',
    {
      operation: 'postUpdate',
      path: '/accounts/{account_id}/cloudforce-one/events/categories/{category_id}',
    },
    'postUpdate: required and optional params',
    async () => {
      const category = await client.category.postUpdate('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        killChain: 0,
        mitreAttack: ['T1234'],
        mitreCapec: ['123'],
        name: 'name',
        shortname: 'shortname',
      });
    },
  );
});
