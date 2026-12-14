// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource dataset', () => {
  smokeCase(
    'dataset.listList:required',
    { operation: 'listList', path: '/accounts/{account_id}/cloudforce-one/events/dataset' },
    'listList: only required params',
    async () => {
      const dataset = await client.dataset.listList('accountId');
    },
  );
  smokeCase(
    'dataset.listList:all',
    { operation: 'listList', path: '/accounts/{account_id}/cloudforce-one/events/dataset' },
    'listList: required and optional params',
    async () => {
      const dataset = await client.dataset.listList('accountId', {
        includeDeleted: true,
      });
    },
  );
  smokeCase(
    'dataset.create:single',
    { operation: 'create', path: '/accounts/{account_id}/cloudforce-one/events/dataset/create' },
    'create',
    async () => {
      const dataset = await client.dataset.create('accountId', {
        isPublic: false,
        name: 'x',
      });
    },
  );
  smokeCase(
    'dataset.deleteDelete:single',
    { operation: 'deleteDelete', path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}' },
    'deleteDelete',
    async () => {
      const dataset = await client.dataset.deleteDelete('datasetId', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'dataset.retrieveRead:single',
    { operation: 'retrieveRead', path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}' },
    'retrieveRead',
    async () => {
      const dataset = await client.dataset.retrieveRead('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'dataset.patchUpdate:single',
    { operation: 'patchUpdate', path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}' },
    'patchUpdate',
    async () => {
      const dataset = await client.dataset.patchUpdate('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        isPublic: false,
        name: 'x',
      });
    },
  );
  smokeCase(
    'dataset.postUpdate:single',
    { operation: 'postUpdate', path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}' },
    'postUpdate',
    async () => {
      const dataset = await client.dataset.postUpdate('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        isPublic: false,
        name: 'x',
      });
    },
  );
});
