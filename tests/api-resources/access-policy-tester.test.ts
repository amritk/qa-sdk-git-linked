// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accessPolicyTester', () => {
  smokeCase(
    'accessPolicyTester.tests:single',
    { operation: 'tests', path: '/accounts/{account_id}/access/policy-tests' },
    'tests',
    async () => {
      const response = await client.accessPolicyTester.tests('accountId', {});
    },
  );
  smokeCase(
    'accessPolicyTester.testsGetAnUpdate:single',
    { operation: 'testsGetAnUpdate', path: '/accounts/{account_id}/access/policy-tests/{policy_test_id}' },
    'testsGetAnUpdate',
    async () => {
      const response = await client.accessPolicyTester.testsGetAnUpdate('policyTestId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'accessPolicyTester.testsGetAUserPage:required',
    {
      operation: 'testsGetAUserPage',
      path: '/accounts/{account_id}/access/policy-tests/{policy_test_id}/users',
    },
    'testsGetAUserPage: only required params',
    async () => {
      const response = await client.accessPolicyTester.testsGetAUserPage('policyTestId', {
        account_id: {},
        per_page: 25,
      });
    },
  );
  smokeCase(
    'accessPolicyTester.testsGetAUserPage:all',
    {
      operation: 'testsGetAUserPage',
      path: '/accounts/{account_id}/access/policy-tests/{policy_test_id}/users',
    },
    'testsGetAUserPage: required and optional params',
    async () => {
      const response = await client.accessPolicyTester.testsGetAUserPage('policyTestId', {
        account_id: {},
        per_page: 25,
        status: 'success',
      });
    },
  );
});
