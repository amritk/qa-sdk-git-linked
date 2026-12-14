// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accessGroups', () => {
  smokeCase(
    'accessGroups.list:required',
    { operation: 'list', path: '/accounts/{account_id}/access/groups' },
    'list: only required params',
    async () => {
      const response = await client.accessGroups.list('accountId');
    },
  );
  smokeCase(
    'accessGroups.list:all',
    { operation: 'list', path: '/accounts/{account_id}/access/groups' },
    'list: required and optional params',
    async () => {
      const response = await client.accessGroups.list('accountId', {
        name: 'name',
        search: 'search',
      });
    },
  );
  smokeCase(
    'accessGroups.createAn:required',
    { operation: 'createAn', path: '/accounts/{account_id}/access/groups' },
    'createAn: only required params',
    async () => {
      const response = await client.accessGroups.createAn('accountId', {
        include: {},
        name: {},
      });
    },
  );
  smokeCase(
    'accessGroups.createAn:all',
    { operation: 'createAn', path: '/accounts/{account_id}/access/groups' },
    'createAn: required and optional params',
    async () => {
      const response = await client.accessGroups.createAn('accountId', {
        exclude: {},
        include: {},
        is_default: {},
        name: {},
        require: {},
      });
    },
  );
  smokeCase(
    'accessGroups.deleteAn:single',
    { operation: 'deleteAn', path: '/accounts/{account_id}/access/groups/{group_id}' },
    'deleteAn',
    async () => {
      const response = await client.accessGroups.deleteAn('groupId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessGroups.retrieveAn:single',
    { operation: 'retrieveAn', path: '/accounts/{account_id}/access/groups/{group_id}' },
    'retrieveAn',
    async () => {
      const response = await client.accessGroups.retrieveAn('groupId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessGroups.updateAn:required',
    { operation: 'updateAn', path: '/accounts/{account_id}/access/groups/{group_id}' },
    'updateAn: only required params',
    async () => {
      const response = await client.accessGroups.updateAn('groupId', {
        account_id: {},
        include: {},
        name: {},
      });
    },
  );
  smokeCase(
    'accessGroups.updateAn:all',
    { operation: 'updateAn', path: '/accounts/{account_id}/access/groups/{group_id}' },
    'updateAn: required and optional params',
    async () => {
      const response = await client.accessGroups.updateAn('groupId', {
        account_id: {},
        exclude: {},
        include: {},
        is_default: {},
        name: {},
        require: {},
      });
    },
  );
});
