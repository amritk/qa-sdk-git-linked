// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource accountBilling', () => {
  smokeCase(
    'accountBilling.listBadDebt:single',
    { operation: 'listBadDebt', path: '/accounts/{account_id}/billing/bad-debt' },
    'listBadDebt',
    async () => {
      const response = await client.accountBilling.listBadDebt('accountId');
    },
  );
  smokeCase(
    'accountBilling.listCredits:single',
    { operation: 'listCredits', path: '/accounts/{account_id}/billing/credits' },
    'listCredits',
    async () => {
      const response = await client.accountBilling.listCredits('accountId');
    },
  );
  smokeCase(
    'accountBilling.createPaymentIntent:single',
    { operation: 'createPaymentIntent', path: '/accounts/{account_id}/billing/profile/payment-method' },
    'createPaymentIntent',
    async () => {
      const response = await client.accountBilling.createPaymentIntent('accountId');
    },
  );
  smokeCase(
    'accountBilling.listUnpaidInvoices:single',
    { operation: 'listUnpaidInvoices', path: '/accounts/{account_id}/billing/unpaid-invoice' },
    'listUnpaidInvoices',
    async () => {
      const response = await client.accountBilling.listUnpaidInvoices('accountId');
    },
  );
  smokeCase(
    'accountBilling.createSetupIntent:single',
    { operation: 'createSetupIntent', path: '/accounts/{account_id}/client-secret' },
    'createSetupIntent',
    async () => {
      const response = await client.accountBilling.createSetupIntent('accountId');
    },
  );
});
