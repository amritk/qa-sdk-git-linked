// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accessApplications', () => {
  smokeCase(
    'accessApplications.list:required',
    { operation: 'list', path: '/accounts/{account_id}/access/apps' },
    'list: only required params',
    async () => {
      const response = await client.accessApplications.list('accountId');
    },
  );
  smokeCase(
    'accessApplications.list:all',
    { operation: 'list', path: '/accounts/{account_id}/access/apps' },
    'list: required and optional params',
    async () => {
      const response = await client.accessApplications.list('accountId', {
        name: 'name',
        domain: 'domain',
        aud: 'aud',
        target_attributes: 'targetAttributes',
        exact: true,
        search: 'search',
      });
    },
  );
  smokeCase(
    'accessApplications.createAn:single',
    { operation: 'createAn', path: '/accounts/{account_id}/access/apps' },
    'createAn',
    async () => {
      const accessApplication = await client.accessApplications.createAn('accountId', {});
    },
  );
  smokeCase(
    'accessApplications.deleteAn:single',
    { operation: 'deleteAn', path: '/accounts/{account_id}/access/apps/{app_id}' },
    'deleteAn',
    async () => {
      const response = await client.accessApplications.deleteAn('appId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessApplications.retrieveAn:single',
    { operation: 'retrieveAn', path: '/accounts/{account_id}/access/apps/{app_id}' },
    'retrieveAn',
    async () => {
      const response = await client.accessApplications.retrieveAn('appId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessApplications.updateAn:single',
    { operation: 'updateAn', path: '/accounts/{account_id}/access/apps/{app_id}' },
    'updateAn',
    async () => {
      const accessApplication = await client.accessApplications.updateAn('appId', {
        account_id: {},
        body: {},
      });
    },
  );
  smokeCase(
    'accessApplications.revokeServiceTokens:single',
    { operation: 'revokeServiceTokens', path: '/accounts/{account_id}/access/apps/{app_id}/revoke_tokens' },
    'revokeServiceTokens',
    async () => {
      const response = await client.accessApplications.revokeServiceTokens('appId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessApplications.patchUpdateSettings:single',
    { operation: 'patchUpdateSettings', path: '/accounts/{account_id}/access/apps/{app_id}/settings' },
    'patchUpdateSettings',
    async () => {
      const response = await client.accessApplications.patchUpdateSettings('appId', {
        account_id: {},
        body: {},
      });
    },
  );
  smokeCase(
    'accessApplications.putUpdateSettings:single',
    { operation: 'putUpdateSettings', path: '/accounts/{account_id}/access/apps/{app_id}/settings' },
    'putUpdateSettings',
    async () => {
      const response = await client.accessApplications.putUpdateSettings('appId', {
        account_id: {},
        body: {},
      });
    },
  );
  smokeCase(
    'accessApplications.testPolicies:single',
    { operation: 'testPolicies', path: '/accounts/{account_id}/access/apps/{app_id}/user_policy_checks' },
    'testPolicies',
    async () => {
      const response = await client.accessApplications.testPolicies('appId', {
        account_id: {},
      });
    },
  );
});
