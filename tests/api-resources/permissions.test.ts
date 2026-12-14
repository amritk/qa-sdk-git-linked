// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource permissions', () => {
  smokeCase(
    'permissions.listList:single',
    {
      operation: 'listList',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/permissions',
    },
    'listList',
    async () => {
      const permission = await client.permissions.listList('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'permissions.postCreate:single',
    {
      operation: 'postCreate',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/permissions',
    },
    'postCreate',
    async () => {
      const permission = await client.permissions.postCreate('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
        account_id: 'accountId',
        role: 'read',
        subjectId: '123',
        subjectType: 'account',
      });
    },
  );
  smokeCase(
    'permissions.deleteDelete:single',
    {
      operation: 'deleteDelete',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/permissions/{grant_id}',
    },
    'deleteDelete',
    async () => {
      const permission = await client.permissions.deleteDelete('12345678-1234-1234-1234-1234567890ab', {
        account_id: 'accountId',
        dataset_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      });
    },
  );
  smokeCase(
    'permissions.putUpdate:single',
    {
      operation: 'putUpdate',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/{dataset_id}/permissions/{grant_id}',
    },
    'putUpdate',
    async () => {
      const permission = await client.permissions.putUpdate('12345678-1234-1234-1234-1234567890ab', {
        account_id: 'accountId',
        dataset_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        role: 'read',
      });
    },
  );
});
