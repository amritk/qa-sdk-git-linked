// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource notificationPolicies', () => {
  smokeCase(
    'notificationPolicies.list:single',
    { operation: 'list', path: '/accounts/{account_id}/alerting/v3/policies' },
    'list',
    async () => {
      const response = await client.notificationPolicies.list('accountId');
    },
  );
  smokeCase(
    'notificationPolicies.createA:required',
    { operation: 'createA', path: '/accounts/{account_id}/alerting/v3/policies' },
    'createA: only required params',
    async () => {
      const response = await client.notificationPolicies.createA('accountId', {
        alert_type: {},
        enabled: {},
        mechanisms: {},
        name: {},
      });
    },
  );
  smokeCase(
    'notificationPolicies.createA:all',
    { operation: 'createA', path: '/accounts/{account_id}/alerting/v3/policies' },
    'createA: required and optional params',
    async () => {
      const response = await client.notificationPolicies.createA('accountId', {
        alert_interval: {},
        alert_type: {},
        description: {},
        enabled: {},
        filters: {},
        mechanisms: {},
        name: {},
      });
    },
  );
  smokeCase(
    'notificationPolicies.deleteA:single',
    { operation: 'deleteA', path: '/accounts/{account_id}/alerting/v3/policies/{policy_id}' },
    'deleteA',
    async () => {
      const response = await client.notificationPolicies.deleteA('policyId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'notificationPolicies.retrieveA:single',
    { operation: 'retrieveA', path: '/accounts/{account_id}/alerting/v3/policies/{policy_id}' },
    'retrieveA',
    async () => {
      const response = await client.notificationPolicies.retrieveA('policyId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'notificationPolicies.updateA:required',
    { operation: 'updateA', path: '/accounts/{account_id}/alerting/v3/policies/{policy_id}' },
    'updateA: only required params',
    async () => {
      const response = await client.notificationPolicies.updateA('policyId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'notificationPolicies.updateA:all',
    { operation: 'updateA', path: '/accounts/{account_id}/alerting/v3/policies/{policy_id}' },
    'updateA: required and optional params',
    async () => {
      const response = await client.notificationPolicies.updateA('policyId', {
        account_id: {},
        alert_interval: {},
        alert_type: {},
        description: {},
        enabled: {},
        filters: {},
        mechanisms: {},
        name: {},
      });
    },
  );
  smokeCase(
    'notificationPolicies.showEmailUnsubscribeDetails:single',
    {
      operation: 'showEmailUnsubscribeDetails',
      path: '/accounts/{account_id}/alerting/v3/policies/{policy_id}/email/unsubscribe',
    },
    'showEmailUnsubscribeDetails',
    async () => {
      const response = await client.notificationPolicies.showEmailUnsubscribeDetails('policyId', {
        account_id: {},
        email: 'user@example.com',
        token: 'token',
      });
    },
  );
  smokeCase(
    'notificationPolicies.unsubscribeEmailFrom:single',
    {
      operation: 'unsubscribeEmailFrom',
      path: '/accounts/{account_id}/alerting/v3/policies/{policy_id}/email/unsubscribe',
    },
    'unsubscribeEmailFrom',
    async () => {
      const response = await client.notificationPolicies.unsubscribeEmailFrom('policyId', {
        account_id: {},
        email: 'user@example.com',
        token: 'token',
      });
    },
  );
  smokeCase(
    'notificationPolicies.testA:required',
    { operation: 'testA', path: '/accounts/{account_id}/alerting/v3/policies/{policy_id}/test' },
    'testA: only required params',
    async () => {
      const response = await client.notificationPolicies.testA('policyId', {
        account_id: {},
      });
    },
  );
  smokeCase(
    'notificationPolicies.testA:all',
    { operation: 'testA', path: '/accounts/{account_id}/alerting/v3/policies/{policy_id}/test' },
    'testA: required and optional params',
    async () => {
      const response = await client.notificationPolicies.testA('policyId', {
        account_id: {},
        severity: 1,
        source: '',
        state_correlation_id: '',
        state_event: 0,
      });
    },
  );
});
