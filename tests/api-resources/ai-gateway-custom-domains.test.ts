// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource aiGatewayCustomDomains', () => {
  smokeCase(
    'aiGatewayCustomDomains.aigConfigList:required',
    {
      operation: 'aigConfigList',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/custom-domains',
    },
    'aigConfigList: only required params',
    async () => {
      const aiGatewayCustomDomain = await client.aiGatewayCustomDomains.aigConfigList('my-gateway', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        page: 1,
        per_page: 20,
      });
    },
  );
  smokeCase(
    'aiGatewayCustomDomains.aigConfigList:all',
    {
      operation: 'aigConfigList',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/custom-domains',
    },
    'aigConfigList: required and optional params',
    async () => {
      const aiGatewayCustomDomain = await client.aiGatewayCustomDomains.aigConfigList('my-gateway', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        page: 1,
        per_page: 20,
        status: 'initializing',
        search: 'search',
      });
    },
  );
  smokeCase(
    'aiGatewayCustomDomains.aigConfigCreate:required',
    {
      operation: 'aigConfigCreate',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/custom-domains',
    },
    'aigConfigCreate: only required params',
    async () => {
      const aiGatewayCustomDomain = await client.aiGatewayCustomDomains.aigConfigCreate('my-gateway', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        domain: 'ai.acme.com',
        zone_id: '395566f4c8a5b9d2a5fc0d457b007c44',
      });
    },
  );
  smokeCase(
    'aiGatewayCustomDomains.aigConfigCreate:all',
    {
      operation: 'aigConfigCreate',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/custom-domains',
    },
    'aigConfigCreate: required and optional params',
    async () => {
      const aiGatewayCustomDomain = await client.aiGatewayCustomDomains.aigConfigCreate('my-gateway', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        domain: 'ai.acme.com',
        minTLS: '1.0',
        zone_id: '395566f4c8a5b9d2a5fc0d457b007c44',
      });
    },
  );
  smokeCase(
    'aiGatewayCustomDomains.aigConfigDelete:single',
    {
      operation: 'aigConfigDelete',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/custom-domains/{hostname}',
    },
    'aigConfigDelete',
    async () => {
      const aiGatewayCustomDomain = await client.aiGatewayCustomDomains.aigConfigDelete('ai.acme.com', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        gateway_id: 'my-gateway',
      });
    },
  );
  smokeCase(
    'aiGatewayCustomDomains.aigConfigFetch:single',
    {
      operation: 'aigConfigFetch',
      path: '/accounts/{account_id}/ai-gateway/gateways/{gateway_id}/custom-domains/{hostname}',
    },
    'aigConfigFetch',
    async () => {
      const aiGatewayCustomDomain = await client.aiGatewayCustomDomains.aigConfigFetch('ai.acme.com', {
        account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        gateway_id: 'my-gateway',
      });
    },
  );
});
