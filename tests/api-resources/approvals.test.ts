// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource approvals', () => {
  smokeCase(
    'approvals.cloudforceOneListRule:required',
    { operation: 'cloudforceOneListRule', path: '/accounts/{account_id}/cloudforce-one/rules/approvals' },
    'cloudforceOneListRule: only required params',
    async () => {
      const response = await client.approvals.cloudforceOneListRule('accountId', {
        status: 'pending',
        latest_only: 'false',
        limit: 50,
        offset: 0,
      });
    },
  );
  smokeCase(
    'approvals.cloudforceOneListRule:all',
    { operation: 'cloudforceOneListRule', path: '/accounts/{account_id}/cloudforce-one/rules/approvals' },
    'cloudforceOneListRule: required and optional params',
    async () => {
      const response = await client.approvals.cloudforceOneListRule('accountId', {
        status: 'pending',
        latest_only: 'false',
        limit: 50,
        offset: 0,
        reviewer_scope: 'email',
        change_type: 'create',
        rule_id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
      });
    },
  );
  smokeCase(
    'approvals.cloudforceOneGetRule:single',
    { operation: 'cloudforceOneGetRule', path: '/accounts/{account_id}/cloudforce-one/rules/approvals/{id}' },
    'cloudforceOneGetRule',
    async () => {
      const response = await client.approvals.cloudforceOneGetRule('1', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'approvals.cloudforceOneCancelRule:single',
    {
      operation: 'cloudforceOneCancelRule',
      path: '/accounts/{account_id}/cloudforce-one/rules/approvals/{id}/cancel',
    },
    'cloudforceOneCancelRule',
    async () => {
      const response = await client.approvals.cloudforceOneCancelRule('1', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'approvals.cloudforceOneResubmitRule:required',
    {
      operation: 'cloudforceOneResubmitRule',
      path: '/accounts/{account_id}/cloudforce-one/rules/approvals/{id}/resubmit',
    },
    'cloudforceOneResubmitRule: only required params',
    async () => {
      const response = await client.approvals.cloudforceOneResubmitRule('1', {
        account_id: 'accountId',
      });
    },
  );
  smokeCase(
    'approvals.cloudforceOneResubmitRule:all',
    {
      operation: 'cloudforceOneResubmitRule',
      path: '/accounts/{account_id}/cloudforce-one/rules/approvals/{id}/resubmit',
    },
    'cloudforceOneResubmitRule: required and optional params',
    async () => {
      const response = await client.approvals.cloudforceOneResubmitRule('1', {
        account_id: 'accountId',
        body: {},
      });
    },
  );
});
