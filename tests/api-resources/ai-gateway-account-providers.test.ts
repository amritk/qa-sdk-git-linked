// File generated from our OpenAPI spec by Scalar. See README.md for details.

// Smoke tests for one resource; see smoke-support.ts for how to run them.
import { describe } from 'vitest';

import { client, smokeCase } from '../smoke-support';

describe.concurrent('resource aiGatewayAccountProviders', () => {
  smokeCase(
    'aiGatewayAccountProviders.aigConfigList:required',
    { operation: 'aigConfigList', path: '/accounts/{account_id}/ai-gateway/custom-providers' },
    'aigConfigList: only required params',
    async () => {
      const aiGatewayAccountProvider = await client.aiGatewayAccountProviders.aigConfigList(
        '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        {
          page: 1,
          per_page: 20,
        },
      );
    },
  );
  smokeCase(
    'aiGatewayAccountProviders.aigConfigList:all',
    { operation: 'aigConfigList', path: '/accounts/{account_id}/ai-gateway/custom-providers' },
    'aigConfigList: required and optional params',
    async () => {
      const aiGatewayAccountProvider = await client.aiGatewayAccountProviders.aigConfigList(
        '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        {
          page: 1,
          per_page: 20,
          beta: true,
          enable: true,
          search: 'search',
        },
      );
    },
  );
  smokeCase(
    'aiGatewayAccountProviders.aigConfigCreate:required',
    { operation: 'aigConfigCreate', path: '/accounts/{account_id}/ai-gateway/custom-providers' },
    'aigConfigCreate: only required params',
    async () => {
      const aiGatewayAccountProvider = await client.aiGatewayAccountProviders.aigConfigCreate(
        '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        {
          base_url: 'https://example.com',
          name: '',
          slug: '',
        },
      );
    },
  );
  smokeCase(
    'aiGatewayAccountProviders.aigConfigCreate:all',
    { operation: 'aigConfigCreate', path: '/accounts/{account_id}/ai-gateway/custom-providers' },
    'aigConfigCreate: required and optional params',
    async () => {
      const aiGatewayAccountProvider = await client.aiGatewayAccountProviders.aigConfigCreate(
        '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        {
          base_url: 'https://example.com',
          beta: false,
          curl_example: '',
          description: '',
          enable: false,
          headers: '',
          js_example: '',
          link: '',
          name: '',
          position: 0,
          slug: '',
        },
      );
    },
  );
  smokeCase(
    'aiGatewayAccountProviders.aigConfigDelete:single',
    { operation: 'aigConfigDelete', path: '/accounts/{account_id}/ai-gateway/custom-providers/{id}' },
    'aigConfigDelete',
    async () => {
      const aiGatewayAccountProvider = await client.aiGatewayAccountProviders.aigConfigDelete(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        },
      );
    },
  );
  smokeCase(
    'aiGatewayAccountProviders.aigConfigFetch:single',
    { operation: 'aigConfigFetch', path: '/accounts/{account_id}/ai-gateway/custom-providers/{id}' },
    'aigConfigFetch',
    async () => {
      const aiGatewayAccountProvider = await client.aiGatewayAccountProviders.aigConfigFetch(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        },
      );
    },
  );
  smokeCase(
    'aiGatewayAccountProviders.aigConfigUpdate:required',
    { operation: 'aigConfigUpdate', path: '/accounts/{account_id}/ai-gateway/custom-providers/{id}' },
    'aigConfigUpdate: only required params',
    async () => {
      const aiGatewayAccountProvider = await client.aiGatewayAccountProviders.aigConfigUpdate(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
        },
      );
    },
  );
  smokeCase(
    'aiGatewayAccountProviders.aigConfigUpdate:all',
    { operation: 'aigConfigUpdate', path: '/accounts/{account_id}/ai-gateway/custom-providers/{id}' },
    'aigConfigUpdate: required and optional params',
    async () => {
      const aiGatewayAccountProvider = await client.aiGatewayAccountProviders.aigConfigUpdate(
        '7c9e6679-7425-40de-944b-e07fc1f90ae7',
        {
          account_id: '3ebbcb006d4d46d7bb6a8c7f14676cb0',
          base_url: 'https://example.com',
          beta: false,
          curl_example: '',
          description: '',
          enable: false,
          headers: '',
          js_example: '',
          link: '',
          logo: '',
          name: '',
          position: 0,
          slug: '',
        },
      );
    },
  );
});
