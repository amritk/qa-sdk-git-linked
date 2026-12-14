// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource groups', () => {
  smokeCase(
    'groups.listList:single',
    { operation: 'listList', path: '/accounts/{account_id}/cloudforce-one/events/dataset/-/groups' },
    'listList',
    async () => {
      const group = await client.groups.listList('accountId');
    },
  );
  smokeCase(
    'groups.postCreate:single',
    { operation: 'postCreate', path: '/accounts/{account_id}/cloudforce-one/events/dataset/-/groups' },
    'postCreate',
    async () => {
      const group = await client.groups.postCreate('accountId', {
        description: 'Cloudforce subscribers',
        name: 'cloudforce-subscribers',
      });
    },
  );
  smokeCase(
    'groups.deleteDelete:single',
    {
      operation: 'deleteDelete',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/-/groups/{group_id}',
    },
    'deleteDelete',
    async () => {
      const group = await client.groups.deleteDelete('12345678-1234-1234-1234-1234567890ab', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'groups.retrieveRead:single',
    {
      operation: 'retrieveRead',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/-/groups/{group_id}',
    },
    'retrieveRead',
    async () => {
      const group = await client.groups.retrieveRead('12345678-1234-1234-1234-1234567890ab', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'groups.putUpdate:single',
    {
      operation: 'putUpdate',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/-/groups/{group_id}',
    },
    'putUpdate',
    async () => {
      const group = await client.groups.putUpdate('12345678-1234-1234-1234-1234567890ab', {
        account_id: 'accountId',
        description: 'Cloudforce subscribers',
        name: 'cloudforce-subscribers',
      });
    },
  );
  smokeCase(
    'groups.listMemberList:single',
    {
      operation: 'listMemberList',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/-/groups/{group_id}/members',
    },
    'listMemberList',
    async () => {
      const group = await client.groups.listMemberList('12345678-1234-1234-1234-1234567890ab', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'groups.postMemberCreate:required',
    {
      operation: 'postMemberCreate',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/-/groups/{group_id}/members',
    },
    'postMemberCreate: only required params',
    async () => {
      const group = await client.groups.postMemberCreate('12345678-1234-1234-1234-1234567890ab', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'groups.postMemberCreate:all',
    {
      operation: 'postMemberCreate',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/-/groups/{group_id}/members',
    },
    'postMemberCreate: required and optional params',
    async () => {
      const group = await client.groups.postMemberCreate('12345678-1234-1234-1234-1234567890ab', {
        account_id: 'accountId',
        accountId: '123',
        accountTag: '5e785ae7a11e4c3c8df4bce13f1b9c02',
      });
    },
  );
  smokeCase(
    'groups.deleteMemberDelete:single',
    {
      operation: 'deleteMemberDelete',
      path: '/accounts/{account_id}/cloudforce-one/events/dataset/-/groups/{group_id}/members/{member_id}',
    },
    'deleteMemberDelete',
    async () => {
      const group = await client.groups.deleteMemberDelete('12345678-1234-1234-1234-1234567890ab', {
        account_id: 'accountId',
        group_id: '12345678-1234-1234-1234-1234567890ab',
      });
    },
  );
});
