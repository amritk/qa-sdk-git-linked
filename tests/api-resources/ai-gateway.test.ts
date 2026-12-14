// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource aiGateway', () => {
  smokeCase(
    'aiGateway.aigBillingGetCreditBalance:single',
    {
      operation: 'aigBillingGetCreditBalance',
      path: '/accounts/{account_id}/ai-gateway/billing/credit-balance',
    },
    'aigBillingGetCreditBalance',
    async () => {
      const response = await client.aiGateway.aigBillingGetCreditBalance('accountId');
    },
  );
  smokeCase(
    'aiGateway.aigBillingGetInvoiceHistory:single',
    {
      operation: 'aigBillingGetInvoiceHistory',
      path: '/accounts/{account_id}/ai-gateway/billing/invoice-history',
    },
    'aigBillingGetInvoiceHistory',
    async () => {
      const response = await client.aiGateway.aigBillingGetInvoiceHistory('accountId', {
        type: 'all',
      });
    },
  );
  smokeCase(
    'aiGateway.aigBillingGetInvoicePreview:single',
    {
      operation: 'aigBillingGetInvoicePreview',
      path: '/accounts/{account_id}/ai-gateway/billing/invoice-preview',
    },
    'aigBillingGetInvoicePreview',
    async () => {
      const response = await client.aiGateway.aigBillingGetInvoicePreview('accountId');
    },
  );
  smokeCase(
    'aiGateway.aigBillingDeleteSpendingLimit:single',
    {
      operation: 'aigBillingDeleteSpendingLimit',
      path: '/accounts/{account_id}/ai-gateway/billing/spending-limit',
    },
    'aigBillingDeleteSpendingLimit',
    async () => {
      const response = await client.aiGateway.aigBillingDeleteSpendingLimit('accountId');
    },
  );
  smokeCase(
    'aiGateway.aigBillingGetSpendingLimit:single',
    {
      operation: 'aigBillingGetSpendingLimit',
      path: '/accounts/{account_id}/ai-gateway/billing/spending-limit',
    },
    'aigBillingGetSpendingLimit',
    async () => {
      const response = await client.aiGateway.aigBillingGetSpendingLimit('accountId');
    },
  );
  smokeCase(
    'aiGateway.aigBillingSetSpendingLimit:single',
    {
      operation: 'aigBillingSetSpendingLimit',
      path: '/accounts/{account_id}/ai-gateway/billing/spending-limit',
    },
    'aigBillingSetSpendingLimit',
    async () => {
      const response = await client.aiGateway.aigBillingSetSpendingLimit('accountId', {
        amount: 10000,
        duration: 'monthly',
        strategy: 'fixed',
      });
    },
  );
  smokeCase(
    'aiGateway.aigBillingCreateTopup:single',
    { operation: 'aigBillingCreateTopup', path: '/accounts/{account_id}/ai-gateway/billing/topup' },
    'aigBillingCreateTopup',
    async () => {
      const response = await client.aiGateway.aigBillingCreateTopup('accountId', {
        amount: 5000,
      });
    },
  );
  smokeCase(
    'aiGateway.aigBillingDeleteTopupConfig:single',
    {
      operation: 'aigBillingDeleteTopupConfig',
      path: '/accounts/{account_id}/ai-gateway/billing/topup/config',
    },
    'aigBillingDeleteTopupConfig',
    async () => {
      const response = await client.aiGateway.aigBillingDeleteTopupConfig('accountId');
    },
  );
  smokeCase(
    'aiGateway.aigBillingGetTopupConfig:single',
    { operation: 'aigBillingGetTopupConfig', path: '/accounts/{account_id}/ai-gateway/billing/topup/config' },
    'aigBillingGetTopupConfig',
    async () => {
      const response = await client.aiGateway.aigBillingGetTopupConfig('accountId');
    },
  );
  smokeCase(
    'aiGateway.aigBillingSetTopupConfig:single',
    { operation: 'aigBillingSetTopupConfig', path: '/accounts/{account_id}/ai-gateway/billing/topup/config' },
    'aigBillingSetTopupConfig',
    async () => {
      const response = await client.aiGateway.aigBillingSetTopupConfig('accountId', {
        amount: 5000,
        threshold: 500,
      });
    },
  );
  smokeCase(
    'aiGateway.aigBillingTopupEligibility:required',
    {
      operation: 'aigBillingTopupEligibility',
      path: '/accounts/{account_id}/ai-gateway/billing/topup/eligibility',
    },
    'aigBillingTopupEligibility: only required params',
    async () => {
      const response = await client.aiGateway.aigBillingTopupEligibility('accountId');
    },
  );
  smokeCase(
    'aiGateway.aigBillingTopupEligibility:all',
    {
      operation: 'aigBillingTopupEligibility',
      path: '/accounts/{account_id}/ai-gateway/billing/topup/eligibility',
    },
    'aigBillingTopupEligibility: required and optional params',
    async () => {
      const response = await client.aiGateway.aigBillingTopupEligibility('accountId', {
        payment_methods: [{}],
      });
    },
  );
  smokeCase(
    'aiGateway.aigBillingGetTopupLimits:single',
    { operation: 'aigBillingGetTopupLimits', path: '/accounts/{account_id}/ai-gateway/billing/topup/limits' },
    'aigBillingGetTopupLimits',
    async () => {
      const response = await client.aiGateway.aigBillingGetTopupLimits('accountId');
    },
  );
  smokeCase(
    'aiGateway.aigBillingCheckTopupStatus:single',
    {
      operation: 'aigBillingCheckTopupStatus',
      path: '/accounts/{account_id}/ai-gateway/billing/topup/status',
    },
    'aigBillingCheckTopupStatus',
    async () => {
      const response = await client.aiGateway.aigBillingCheckTopupStatus('accountId', {
        payment_intent_id: 'in_1abc',
      });
    },
  );
  smokeCase(
    'aiGateway.aigBillingGetUsageHistory:required',
    {
      operation: 'aigBillingGetUsageHistory',
      path: '/accounts/{account_id}/ai-gateway/billing/usage-history',
    },
    'aigBillingGetUsageHistory: only required params',
    async () => {
      const response = await client.aiGateway.aigBillingGetUsageHistory('accountId', {
        value_grouping_window: 'day',
      });
    },
  );
  smokeCase(
    'aiGateway.aigBillingGetUsageHistory:all',
    {
      operation: 'aigBillingGetUsageHistory',
      path: '/accounts/{account_id}/ai-gateway/billing/usage-history',
    },
    'aigBillingGetUsageHistory: required and optional params',
    async () => {
      const response = await client.aiGateway.aigBillingGetUsageHistory('accountId', {
        value_grouping_window: 'day',
        start_time: 1700000000000,
        end_time: 1700086400000,
      });
    },
  );
});
