// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accessApplicationScopedPolicies', () => {
  smokeCase(
    'accessApplicationScopedPolicies.listApp:single',
    { operation: 'listApp', path: '/accounts/{account_id}/access/apps/{app_id}/policies' },
    'listApp',
    async () => {
      const response = await client.accessApplicationScopedPolicies.listApp('appId', {
        account_id: {},
        per_page: 200,
      });
    },
  );
  smokeCase(
    'accessApplicationScopedPolicies.createAn:single',
    { operation: 'createAn', path: '/accounts/{account_id}/access/apps/{app_id}/policies' },
    'createAn',
    async () => {
      const response = await client.accessApplicationScopedPolicies.createAn('appId', {
        account_id: {},
        body: {},
      });
    },
  );
  smokeCase(
    'accessApplicationScopedPolicies.deleteAn:single',
    { operation: 'deleteAn', path: '/accounts/{account_id}/access/apps/{app_id}/policies/{policy_id}' },
    'deleteAn',
    async () => {
      const response = await client.accessApplicationScopedPolicies.deleteAn('policyId', {
        app_id: {},
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessApplicationScopedPolicies.retrieveAn:single',
    { operation: 'retrieveAn', path: '/accounts/{account_id}/access/apps/{app_id}/policies/{policy_id}' },
    'retrieveAn',
    async () => {
      const response = await client.accessApplicationScopedPolicies.retrieveAn('policyId', {
        app_id: {},
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessApplicationScopedPolicies.updateAn:single',
    { operation: 'updateAn', path: '/accounts/{account_id}/access/apps/{app_id}/policies/{policy_id}' },
    'updateAn',
    async () => {
      const response = await client.accessApplicationScopedPolicies.updateAn('policyId', {
        app_id: {},
        account_id: {},
        body: {},
      });
    },
  );
  smokeCase(
    'accessApplicationScopedPolicies.convertReusable:single',
    {
      operation: 'convertReusable',
      path: '/accounts/{account_id}/access/apps/{app_id}/policies/{policy_id}/make_reusable',
    },
    'convertReusable',
    async () => {
      const response = await client.accessApplicationScopedPolicies.convertReusable('policyId', {
        app_id: {},
        account_id: {},
      });
    },
  );
});
