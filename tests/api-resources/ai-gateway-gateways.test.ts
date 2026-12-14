// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource aiGatewayGateways', () => {
  smokeCase(
    'aiGatewayGateways.aigConfigList:required',
    { operation: 'aigConfigList', path: '/accounts/{account_id}/ai-gateway/gateways' },
    'aigConfigList: only required params',
    async () => {
      const aiGatewayGateway = await client.aiGatewayGateways.aigConfigList(
        '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        {
          page: 1,
          per_page: 20,
        },
      );
    },
  );
  smokeCase(
    'aiGatewayGateways.aigConfigList:all',
    { operation: 'aigConfigList', path: '/accounts/{account_id}/ai-gateway/gateways' },
    'aigConfigList: required and optional params',
    async () => {
      const aiGatewayGateway = await client.aiGatewayGateways.aigConfigList(
        '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        {
          page: 1,
          per_page: 20,
          search: 'search',
        },
      );
    },
  );
  smokeCase(
    'aiGatewayGateways.aigConfigCreate:required',
    { operation: 'aigConfigCreate', path: '/accounts/{account_id}/ai-gateway/gateways' },
    'aigConfigCreate: only required params',
    async () => {
      const aiGatewayGateway = await client.aiGatewayGateways.aigConfigCreate(
        '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        {
          cache_invalidate_on_update: false,
          cache_ttl: 0,
          collect_logs: false,
          id: 'my-gateway',
          rate_limiting_interval: 0,
          rate_limiting_limit: 0,
          workers_ai_billing_mode: 'postpaid',
        },
      );
    },
  );
  smokeCase(
    'aiGatewayGateways.aigConfigCreate:all',
    { operation: 'aigConfigCreate', path: '/accounts/{account_id}/ai-gateway/gateways' },
    'aigConfigCreate: required and optional params',
    async () => {
      const aiGatewayGateway = await client.aiGatewayGateways.aigConfigCreate(
        '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        {
          authentication: false,
          byok_only: false,
          cache_invalidate_on_update: false,
          cache_ttl: 0,
          collect_logs: false,
          id: 'my-gateway',
          log_management: 10000,
          log_management_strategy: 'STOP_INSERTING',
          logpush: false,
          logpush_public_key: 'xxxxxxxxxxxxxxxx',
          rate_limiting_interval: 0,
          rate_limiting_limit: 0,
          rate_limiting_technique: 'fixed',
          retry_backoff: 'constant',
          retry_delay: 0,
          retry_max_attempts: 1,
          store_id: '',
          workers_ai_billing_mode: 'postpaid',
          zdr: false,
        },
      );
    },
  );
  smokeCase(
    'aiGatewayGateways.aigConfigGetUrl:single',
    {
      operation: 'aigConfigGetUrl',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/url/{provider}',
    },
    'aigConfigGetUrl',
    async () => {
      const aiGatewayGateway = await client.aiGatewayGateways.aigConfigGetURL('workers-ai', {
        gateway_id: 'my-gateway',
        account_id: '0d37909e38d3e99c29fa2cd343ac421a',
      });
    },
  );
  smokeCase(
    'aiGatewayGateways.aigConfigDelete:single',
    { operation: 'aigConfigDelete', path: '/accounts/{account_id}/ai-gateway/gateways/{id}' },
    'aigConfigDelete',
    async () => {
      const aiGatewayGateway = await client.aiGatewayGateways.aigConfigDelete('my-gateway', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
      });
    },
  );
  smokeCase(
    'aiGatewayGateways.aigConfigFetch:single',
    { operation: 'aigConfigFetch', path: '/accounts/{account_id}/ai-gateway/gateways/{id}' },
    'aigConfigFetch',
    async () => {
      const aiGatewayGateway = await client.aiGatewayGateways.aigConfigFetch('my-gateway', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
      });
    },
  );
  smokeCase(
    'aiGatewayGateways.aigConfigUpdate:required',
    { operation: 'aigConfigUpdate', path: '/accounts/{account_id}/ai-gateway/gateways/{id}' },
    'aigConfigUpdate: only required params',
    async () => {
      const aiGatewayGateway = await client.aiGatewayGateways.aigConfigUpdate('my-gateway', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        cache_invalidate_on_update: false,
        cache_ttl: 0,
        collect_logs: false,
        rate_limiting_interval: 0,
        rate_limiting_limit: 0,
        workers_ai_billing_mode: 'postpaid',
      });
    },
  );
  smokeCase(
    'aiGatewayGateways.aigConfigUpdate:all',
    { operation: 'aigConfigUpdate', path: '/accounts/{account_id}/ai-gateway/gateways/{id}' },
    'aigConfigUpdate: required and optional params',
    async () => {
      const aiGatewayGateway = await client.aiGatewayGateways.aigConfigUpdate('my-gateway', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        authentication: false,
        byok_only: false,
        cache_invalidate_on_update: false,
        cache_ttl: 0,
        collect_logs: false,
        dlp: {
          action: 'BLOCK',
          enabled: false,
          profiles: [''],
        },
        guardrails: {
          prompt: {},
          response: {},
        },
        log_classification: false,
        log_management: 10000,
        log_management_strategy: 'STOP_INSERTING',
        logpush: false,
        logpush_public_key: 'xxxxxxxxxxxxxxxx',
        otel: [
          {
            content_type: 'json',
            headers: {},
            url: 'https://example.com',
          },
        ],
        rate_limiting_interval: 0,
        rate_limiting_limit: 0,
        rate_limiting_technique: 'fixed',
        retry_backoff: 'constant',
        retry_delay: 0,
        retry_max_attempts: 1,
        spend_limits: {
          enabled: false,
          rules: [],
        },
        store_id: '',
        stripe: {
          authorization: '',
          usage_events: [
            {
              payload: '',
            },
          ],
        },
        workers_ai_billing_mode: 'postpaid',
        zdr: false,
      });
    },
  );
});
