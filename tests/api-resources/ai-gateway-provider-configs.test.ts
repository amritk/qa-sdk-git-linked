// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource aiGatewayProviderConfigs', () => {
  smokeCase(
    'aiGatewayProviderConfigs.aigList:single',
    {
      operation: 'aigList',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/provider_configs',
    },
    'aigList',
    async () => {
      const aiGatewayProviderConfig = await client.aiGatewayProviderConfigs.aigList('my-gateway', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        page: 1,
        per_page: 20,
      });
    },
  );
  smokeCase(
    'aiGatewayProviderConfigs.aigCreate:required',
    {
      operation: 'aigCreate',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/provider_configs',
    },
    'aigCreate: only required params',
    async () => {
      const aiGatewayProviderConfig = await client.aiGatewayProviderConfigs.aigCreate('my-gateway', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        alias: '',
        default_config: false,
        provider_slug: '',
        rate_limit_period: 60,
      });
    },
  );
  smokeCase(
    'aiGatewayProviderConfigs.aigCreate:all',
    {
      operation: 'aigCreate',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/provider_configs',
    },
    'aigCreate: required and optional params',
    async () => {
      const aiGatewayProviderConfig = await client.aiGatewayProviderConfigs.aigCreate('my-gateway', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        alias: '',
        default_config: false,
        provider_slug: '',
        rate_limit: 0,
        rate_limit_period: 60,
        secret: '',
        secret_id: '',
      });
    },
  );
  smokeCase(
    'aiGatewayProviderConfigs.aigDelete:single',
    {
      operation: 'aigDelete',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/provider_configs/{id}',
    },
    'aigDelete',
    async () => {
      const aiGatewayProviderConfig = await client.aiGatewayProviderConfigs.aigDelete('id', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        gateway_id: 'my-gateway',
      });
    },
  );
  smokeCase(
    'aiGatewayProviderConfigs.aigUpdate:single',
    {
      operation: 'aigUpdate',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/provider_configs/{id}',
    },
    'aigUpdate',
    async () => {
      const aiGatewayProviderConfig = await client.aiGatewayProviderConfigs.aigUpdate('id', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        gateway_id: 'my-gateway',
        secret: '',
      });
    },
  );
});
