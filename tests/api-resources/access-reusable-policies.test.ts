// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accessReusablePolicies', () => {
  smokeCase(
    'accessReusablePolicies.list:single',
    { operation: 'list', path: '/accounts/{account_id}/access/policies' },
    'list',
    async () => {
      const response = await client.accessReusablePolicies.list('accountId', {
        per_page: 100,
      });
    },
  );
  smokeCase(
    'accessReusablePolicies.createAn:single',
    { operation: 'createAn', path: '/accounts/{account_id}/access/policies' },
    'createAn',
    async () => {
      const response = await client.accessReusablePolicies.createAn('accountId', {});
    },
  );
  smokeCase(
    'accessReusablePolicies.deleteAn:single',
    { operation: 'deleteAn', path: '/accounts/{account_id}/access/policies/{policy_id}' },
    'deleteAn',
    async () => {
      const response = await client.accessReusablePolicies.deleteAn('policyId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessReusablePolicies.retrieveAn:single',
    { operation: 'retrieveAn', path: '/accounts/{account_id}/access/policies/{policy_id}' },
    'retrieveAn',
    async () => {
      const response = await client.accessReusablePolicies.retrieveAn('policyId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessReusablePolicies.updateAn:single',
    { operation: 'updateAn', path: '/accounts/{account_id}/access/policies/{policy_id}' },
    'updateAn',
    async () => {
      const response = await client.accessReusablePolicies.updateAn('policyId', {
        account_id: {},
        body: {},
      });
    },
  );
});
