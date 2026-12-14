// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accountBillingProfile', () => {
  smokeCase(
    'accountBillingProfile.delete:single',
    { operation: 'delete', path: '/accounts/{account_id}/billing/profile' },
    'delete',
    async () => {
      await client.accountBillingProfile.delete('accountId');
    },
  );
  smokeCase(
    'accountBillingProfile.list:single',
    { operation: 'list', path: '/accounts/{account_id}/billing/profile' },
    'list',
    async () => {
      const response = await client.accountBillingProfile.list('accountId');
    },
  );
  smokeCase(
    'accountBillingProfile.updateEmail:required',
    { operation: 'updateEmail', path: '/accounts/{account_id}/billing/profile' },
    'updateEmail: only required params',
    async () => {
      const response = await client.accountBillingProfile.updateEmail('accountId', {});
    },
  );
  smokeCase(
    'accountBillingProfile.updateEmail:all',
    { operation: 'updateEmail', path: '/accounts/{account_id}/billing/profile' },
    'updateEmail: required and optional params',
    async () => {
      const response = await client.accountBillingProfile.updateEmail('accountId', {
        billing_email: 'billing@example.com',
        preferred_locale: 'en-US',
        secondary_billing_email: 'secondary@example.com',
      });
    },
  );
  smokeCase(
    'accountBillingProfile.create:single',
    { operation: 'create', path: '/accounts/{account_id}/billing/profile' },
    'create',
    async () => {
      const response = await client.accountBillingProfile.create('accountId', {});
    },
  );
  smokeCase(
    'accountBillingProfile.update:single',
    { operation: 'update', path: '/accounts/{account_id}/billing/profile' },
    'update',
    async () => {
      const response = await client.accountBillingProfile.update('accountId', {});
    },
  );
});
